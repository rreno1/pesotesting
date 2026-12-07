import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright';

const local=!process.env.TEST_URL;
const url=new URL(process.env.TEST_URL??'http://127.0.0.1:4200');
const child=local?spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4200','--strictPort'],{stdio:'ignore'}):null;
const cache=await mkdtemp(join(tmpdir(),'catchup-'));
const manifests=JSON.parse(await readFile(new URL('../src/features/encyclopedia/photo-sources.json',import.meta.url)));
const imported=await readFile(new URL('../src/features/encyclopedia/catch-up-1429.ts',import.meta.url),'utf8');
const entries=JSON.parse(imported.slice(imported.indexOf('Entry[]=')+'Entry[]='.length).trim().replace(/;$/,''));
assert.equal(entries.length,25);
assert.equal(new Set(entries.map(x=>x.id)).size,25);
assert(entries.every(x=>x.category!=='Biology'&&x.facts.length===3));
const base={headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox'],...(!local&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})};
let ctx;
try{
 if(local){
  for(let n=0;n<30;n++){if(await fetch(url).then(r=>r.ok).catch(()=>false))break;await new Promise(r=>setTimeout(r,300));}
 }
 ctx=await chromium.launchPersistentContext(cache,base);
 const warm=await ctx.newPage();
 await warm.goto(new URL('/#/encyclopedia',url).href);
 await warm.waitForFunction(()=>!!navigator.serviceWorker.controller);
 assert(await warm.evaluate(()=>new Promise(resolve=>{
  const ch=new MessageChannel();
  const timeout=setTimeout(()=>resolve(false),70000);
  ch.port1.onmessage=({data})=>{clearTimeout(timeout);resolve(data.ready&&data.count===data.total)};
  navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[ch.port2]);
 })), 'Offline shell did not fully provision');

 await ctx.close();
 ctx=await chromium.launchPersistentContext(cache,base);
 await ctx.setOffline(true);
 const page=await ctx.newPage(),external=[],errors=[];
 ctx.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==url.origin)external.push(r.url())});
 page.on('pageerror',e=>errors.push(e.message));
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:850});
  await page.goto(new URL('/#/encyclopedia',url).href);
  const search=page.getByRole('textbox',{name:'Search offline encyclopedia'});
  await search.fill('Abacá');
  await page.locator('a[href="#/encyclopedia/abaca-historical-preparation"]').waitFor();
  await search.fill('');
  await page.getByRole('button',{name:'Biology (166)',exact:true}).waitFor();
  for(const row of entries){
   const m=manifests.find(p=>p.id===row.id);
   assert(m?.pinnedSha256&&m.credit&&m.description);
   await page.goto(new URL('/#/encyclopedia/'+row.id,url).href);
   await page.getByRole('heading',{name:row.title,level:1,exact:true}).waitFor();
   if(width===390&&row.id==='abaca-historical-preparation')await page.reload({waitUntil:'domcontentloaded'});
   const picture=page.locator('.ency-figure img');
   await picture.waitFor();
   const info=await picture.evaluate(async im=>{
    await im.decode();
    const res=await fetch(im.currentSrc),bytes=await res.arrayBuffer();
    return {sha:Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join(''),width:im.naturalWidth,alt:im.alt,url:im.currentSrc};
   });
   assert.equal(new URL(info.url).origin,url.origin);
   assert.equal(info.sha,m.pinnedSha256);
   assert(info.width>=(row.id==="titan-radar-river-valley"?194:210));
   assert.equal(info.alt,m.description);
   const credit=await page.locator('.ency-figure figcaption').innerText();
   assert(credit.includes(m.credit)&&credit.includes(m.licenseUrl));
   if(m.sourceUrl)assert(credit.includes(m.sourceUrl));
   assert.equal(await page.locator('.ency-facts li').count(),3);
   assert.equal(await page.locator('.ency-reader a[href^="http"]').count(),0);
   assert.equal(await page.locator('.ency-reader svg[role="img"]').count(),0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  console.log('PASS 25 exact photographic assets, offline entries, credits and search at '+width+'px.');
 }
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 const paths=await page.evaluate(async()=>{const a=[];for(const key of await caches.keys())for(const req of await (await caches.open(key)).keys())a.push(new URL(req.url).pathname);return a;});
 assert(paths.some(p=>p.includes('adjustable-')&&p.endsWith('.webp')));
 assert(paths.some(p=>p.includes('talakag-walk-')&&p.endsWith('.pack')));
}finally{
 await ctx?.close();
 child?.kill();
 await rm(cache,{recursive:true,force:true});
}
