import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright';
const base=process.env.TEST_URL??'http://127.0.0.1:4193',local=!process.env.TEST_URL;
const port=4193;
const server=local?spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',String(port),'--strictPort'],{stdio:'ignore'}):null;
const profile=await mkdtemp(join(tmpdir(),'scout-shore-'));
const launch={headless:true,executablePath:process.env.CHROMIUM_PATH??'/tmp/chromium',args:['--no-sandbox'],...(!local&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})};
const locations=[['corregidor','14.3890, 120.5835',11,744],['camiguin','9.13439, 124.79558',36,1126]];
async function find(p,coordinates){
 const s=p.getByRole('combobox',{name:'Find a city or mapped street'});
 await s.fill(coordinates);await p.getByRole('option',{name:/WGS84 · latitude, longitude/}).click();
}
let ctx;
try{
 if(local)for(let i=0;i<30;i++){if(await fetch(base).then(r=>r.ok).catch(()=>false))break;await new Promise(r=>setTimeout(r,300))}
 ctx=await chromium.launchPersistentContext(profile,launch);
 const warm=await ctx.newPage(),online={};
 await warm.setViewportSize({width:1440,height:850});await warm.goto(base+'/#/maps',{waitUntil:'domcontentloaded'});
 await warm.waitForFunction(()=>!!navigator.serviceWorker.controller);
 for(const [name,coordinate] of locations){
  await find(warm,coordinate);const g=warm.locator('[data-layer=coastline-pilot][data-pack='+name+']');
  await g.waitFor({state:'attached'});online[name]=await g.locator('path').evaluateAll(e=>e.map(p=>p.getAttribute('d')));
  assert(online[name].some(s=>s.length>100));
 }
 await ctx.close();ctx=await chromium.launchPersistentContext(profile,{...launch,acceptDownloads:true});await ctx.setOffline(true);
 const p=await ctx.newPage(),ext=[];
 p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(base).origin)ext.push(r.url())});
 for(const width of [390,768,1440]){
  await p.setViewportSize({width,height:850});await p.goto(base+'/#/maps',{waitUntil:'domcontentloaded'});
  for(const [name,coord,lines,vertices] of locations){
   await find(p,coord);const g=p.locator('[data-layer=coastline-pilot][data-pack='+name+']');
   await g.waitFor({state:'attached'});
   if(width===1440)assert.deepEqual(await g.locator('path').evaluateAll(e=>e.map(p=>p.getAttribute('d'))),online[name]);
   const d=p.waitForEvent('download');await p.getByRole('button',{name:'Shoreline data'}).click();const download=await d;
   assert.equal(download.suggestedFilename(),name+'-shoreline-odbl.json');
   const data=JSON.parse(await readFile(await download.path()));
   assert.equal(data.lines.length,lines);assert.equal(data.license,'ODbL 1.0');assert.equal(data.lines.reduce((s,[,c])=>s+c.length,0),vertices);
   assert.equal(await p.locator('[data-layer=maritime-boundaries] path').count(),1);
  }
  await find(p,'10.2800, 123.9670');await p.waitForFunction(()=>!document.querySelector('[data-layer=coastline-pilot]'));
  assert(!(await p.locator('.offline-map-coast-status').textContent()).includes('Detailed OSM shoreline'));
 }
 assert.deepEqual(ext,[]);
 console.log('PASS two source-verified coastline packs, public data export and unchanged maritime layer during cold offline at 390/768/1440px');
}finally{await ctx?.close();server?.kill();await rm(profile,{recursive:true,force:true});}
