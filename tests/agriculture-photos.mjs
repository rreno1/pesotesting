import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const url=process.env.TEST_URL||'http://127.0.0.1:4191';
const server=process.env.TEST_URL?null:spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4191','--strictPort'],{stdio:'ignore'});
const profile=await mkdtemp(join(tmpdir(),'scout-agri-'));
const launch={executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})};
let ctx;
try {
 for(let i=0;i<30;i++){if(await fetch(url).then(r=>r.ok).catch(()=>false))break;await new Promise(r=>setTimeout(r,300))}
 ctx=await chromium.launchPersistentContext(profile,launch);
 let p=await ctx.newPage();
 await p.goto(url+'/#/agriculture');
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 assert(await p.evaluate(()=>new Promise(resolve=>{const c=new MessageChannel();c.port1.onmessage=({data})=>resolve(data.ready&&data.count===data.total);navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[c.port2]);setTimeout(()=>resolve(false),12000)})));
 await ctx.close();
 ctx=await chromium.launchPersistentContext(profile,launch);
 await ctx.setOffline(true);
 p=await ctx.newPage();
 const ext=[];p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)ext.push(r.url())});
 for(const width of [390,768,1440]){
  await p.setViewportSize({width,height:850});
  await p.goto(url+'/#/agriculture');
  await p.locator('.agriculture-cover').first().waitFor();
  assert.equal(await p.locator('.agriculture-card').count(),45);
  assert.equal(await p.locator('.agriculture-cover').count(),4);
  for(const [id,count] of Object.entries({'banana-establishment':1,ampalaya:1,'sweet-potato':1,rice:2,pechay:0})){
   await p.goto(url+'/#/agriculture/'+id);
   await p.locator('.editorial-heading h1').waitFor();
   const images=p.locator('.agriculture-photo img');
   assert.equal(await images.count(),count);
   for(const img of await images.all()){assert(await img.evaluate(async el=>{await el.decode();return !!el.alt && el.naturalWidth>0 && el.src.startsWith(location.origin+'/assets/')}))}
   assert.equal(await p.locator('.agriculture-photo a[href*="creativecommons.org"]').count(),count);
   assert.equal(await p.locator('.agriculture-photo a[href*="commons.wikimedia.org"]').count(),count);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
 }
 assert.deepEqual(ext,[]);
 console.log('PASS 4 exact Agriculture covers and 1 separate step photo; offline restart, image decode, attribution, no fallback or external requests (390/768/1440).');
} finally {await ctx?.close();server?.kill();await rm(profile,{recursive:true,force:true});}
