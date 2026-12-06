import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright';
const base=process.env.TEST_URL??'http://127.0.0.1:4195',local=!process.env.TEST_URL;
const server=local?spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4195','--strictPort'],{stdio:'ignore'}):null;
const profile=await mkdtemp(join(tmpdir(),'scout-2329-'));
const launch={headless:true,executablePath:process.env.CHROMIUM_PATH??'/tmp/chromium',args:['--no-sandbox'],...(!local&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})};
const meta=JSON.parse(await readFile(new URL('../src/features/encyclopedia/photo-sources.json',import.meta.url)));
const raw=await readFile(new URL('../src/features/encyclopedia/catch-up-2329.ts',import.meta.url),'utf8');
const content=JSON.parse(raw.slice(raw.indexOf('[]=[')+3,raw.lastIndexOf(']')+1));
const entries=content.map(e=>e.id);
assert.equal(entries.length,25);assert.equal(new Set(entries).size,25);
let ctx;
try{
 if(local)for(let i=0;i<30;i++){if(await fetch(base).then(r=>r.ok).catch(()=>false))break;await new Promise(r=>setTimeout(r,300))}
 ctx=await chromium.launchPersistentContext(profile,launch);
 const warm=await ctx.newPage();await warm.goto(base+'/#/encyclopedia',{waitUntil:'domcontentloaded'});
 await warm.waitForFunction(()=>!!navigator.serviceWorker.controller);
 assert(await warm.evaluate(()=>new Promise(resolve=>{
  const ch=new MessageChannel(); ch.port1.onmessage=({data})=>resolve(data.ready&&data.count===data.total);
  navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[ch.port2]);setTimeout(()=>resolve(false),15000);
 })));
 await ctx.close();ctx=await chromium.launchPersistentContext(profile,launch);await ctx.setOffline(true);
 const p=await ctx.newPage(),off=[];
 p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(base).origin)off.push(r.url())});
 for(const width of [390,1440]){
  await p.setViewportSize({width,height:850});
  for(const id of entries){
   await p.goto(base+'/#/encyclopedia/'+id,{waitUntil:'domcontentloaded'});
   const image=p.locator('figure.ency-figure img');await image.waitFor();
   const {ok,bytes,alt}=await image.evaluate(async e=>{await e.decode();return {ok:e.naturalWidth>0,bytes:[...new Uint8Array(await (await fetch(e.src)).arrayBuffer())],alt:e.alt}});
   const record=meta.find(x=>x.id===id);
   assert(ok);assert.equal(alt,record.description);assert.equal(createHash('sha256').update(Buffer.from(bytes)).digest('hex'),record.pinnedSha256);
   const caption=await p.locator('figure.ency-figure figcaption').textContent();
   assert(caption.includes(record.credit)&&caption.includes(record.licenseUrl));
   assert(await p.locator('.ency-reference').count()>=1);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
 }
 assert.deepEqual(off,[]);
 console.log('PASS 25 distinct offline Encyclopedia entries, exact image digests, source attribution and cold offline on mobile and desktop.');
}finally{await ctx?.close();server?.kill();await rm(profile,{recursive:true,force:true})}
