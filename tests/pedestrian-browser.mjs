import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const base=process.env.TEST_URL??'http://127.0.0.1:4192';
const local=!process.env.TEST_URL;
const preview=local?spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4192','--strictPort'],{stdio:'ignore'}):null;
const janiuay=JSON.parse(await readFile(new URL('./fixtures/janiuay-walking-case.json',import.meta.url)));
const [bontoc]=JSON.parse(await readFile(new URL('./fixtures/bontoc-walking-cases.json',import.meta.url)));
const [talakag]=JSON.parse(await readFile(new URL('./fixtures/talakag-walking-cases.json',import.meta.url)));
const talakagGap=JSON.parse(await readFile(new URL('./fixtures/talakag-walking-disconnected.json',import.meta.url)));
const routes=[janiuay,bontoc,talakag];
const pick=async(p,[lon,lat])=>{
 const search=p.getByRole('combobox',{name:'Find a city or mapped street'});
 await search.fill(lat.toFixed(7)+', '+lon.toFixed(7));
 await p.getByRole('option',{name:/WGS84 · latitude, longitude/}).click();
};
const trip=async(p,testRoute)=>{
 await pick(p,testRoute.start);await p.getByRole('button',{name:'Set walk start'}).click();
 await pick(p,testRoute.end);await p.getByRole('button',{name:'Route to selected point'}).click();
 const line=p.locator('[data-layer=walking-route] path');
 await line.waitFor({state:'attached',timeout:18000}).catch(async error=>{ console.error(await p.locator('.offline-map-target').innerText()); throw error;});
 assert.equal(await p.locator('.offline-map-walk-summary ol li').count(),testRoute.sections.length);
 assert.match(await p.locator('.offline-map-walk-summary strong').innerText(),/mapped walk/);
 assert.match(await p.locator('.offline-map-walk-summary strong').innerText(),new RegExp('^'+Math.round(testRoute.meters)+' m'));
 return await line.getAttribute('d');
};
const profile=await mkdtemp(join(tmpdir(),'scout-walk-'));
const launch={headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox'],...(!local&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})};
let ctx;
try{
 if(local)for(let i=0;i<30;i++){if(await fetch(base).then(r=>r.ok).catch(()=>false))break;await new Promise(r=>setTimeout(r,300))}
 ctx=await chromium.launchPersistentContext(profile,launch);
 const warm=await ctx.newPage();
 await warm.goto(base+'/#/maps',{waitUntil:'domcontentloaded'});
 await warm.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const online=[];
 for(const r of routes){online.push(await trip(warm,r));await warm.getByRole('button',{name:'Clear route'}).click();}
 await ctx.close();
 ctx=await chromium.launchPersistentContext(profile,launch);
 await ctx.setOffline(true);
 const page=await ctx.newPage(),ext=[];
 page.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(base).origin)ext.push(r.url())});
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:850});
  await page.goto(base+'/#/maps',{waitUntil:'domcontentloaded'});
  for(const [i,r] of routes.entries()){
   assert.equal(await trip(page,r),online[i]);
   await page.getByRole('button',{name:'Clear route'}).click();
  }
  await pick(page,bontoc.start);
  await page.getByRole('button',{name:'Set walk start'}).click();
  await pick(page,janiuay.end);
  assert(await page.getByRole('button',{name:'Route to selected point'}).isDisabled());
  await page.getByText('Destination is outside this walking preview.',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Clear route'}).click();
  assert.equal(await page.locator('[data-layer=walking-route]').count(),0);
  await pick(page,[124.745,10.373]);
  assert.equal(await page.getByRole('button',{name:'Set walk start'}).count(),0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await pick(page,talakagGap.start);
 await page.getByRole('button',{name:'Set walk start'}).click();
 await pick(page,talakagGap.end);
 await page.getByRole('button',{name:'Route to selected point'}).click();
 await page.getByText('No connected route was found in this pack.',{exact:true}).waitFor();
 assert.equal(await page.locator('[data-layer=walking-route]').count(),0);
 await page.getByRole('button',{name:'Clear route'}).click();
 await pick(page,talakag.start);
 const download=page.waitForEvent('download');
 await page.getByRole('button',{name:'Walking data (ODbL)'}).click();
 const exportFile=await download;
 assert.equal(exportFile.suggestedFilename(),'talakag-pedestrian-odbl.json');
 const exportData=JSON.parse(await readFile(await exportFile.path(),'utf8'));
 assert.equal(exportData.name,'Central Talakag, Bukidnon');
 assert.equal(exportData.license,'ODbL 1.0');
 assert.equal(exportData.nodes.length,225);
 assert.equal(exportData.edges.length,424);
 if(local){
   await page.evaluate(async()=>{
    for(const k of await caches.keys()){
     const c=await caches.open(k);
     for(const req of await c.keys())if(new URL(req.url).pathname.includes('janiuay-walk-')){
      const body=new Uint8Array(await (await c.match(req)).arrayBuffer()); body[0]^=1;
      await c.put(req,new Response(body)); return;
     }
    }
    throw Error('Walking graph was not cached');
   });
   await page.reload({waitUntil:'domcontentloaded'});
   await pick(page,janiuay.start);await page.getByRole('button',{name:'Set walk start'}).click();
   await pick(page,janiuay.end);await page.getByRole('button',{name:'Route to selected point'}).click();
   await page.getByText('Offline route data is unavailable.',{exact:true}).waitFor();
   assert.equal(await page.locator('[data-layer=walking-route]').count(),0);
  }
 assert.deepEqual(ext,[]);
 console.log('PASS Janiuay, Bontoc and Talakag real graph routes match in cold offline mode at three viewport sizes, outside area fails closed, no external calls.');
}finally{await ctx?.close();preview?.kill();await rm(profile,{recursive:true,force:true})}
