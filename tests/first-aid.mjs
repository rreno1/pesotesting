import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp,rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const url=process.env.TEST_URL||'http://127.0.0.1:4189';
const preview=process.env.TEST_URL?null:spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4189','--strictPort'],{stdio:'ignore'});
const profile=await mkdtemp(join(tmpdir(),'cyberscout-first-aid-'));
const launch={headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})};
const articlePaths=['recognize-an-emergency','calling-for-emergency-help','possible-stroke'];
let initial,offline;
try{
 for(let n=0;n<30;n++){
  if(await fetch(url).then(r=>r.ok).catch(()=>false))break;
  await new Promise(r=>setTimeout(r,400));
 }
 initial=await chromium.launchPersistentContext(profile,launch);
 const warm=await initial.newPage();
 await warm.goto(url+'/#/home');
 await warm.waitForFunction(()=>!!navigator.serviceWorker.controller);
 assert(await warm.evaluate(()=>new Promise(resolve=>{
  const channel=new MessageChannel();
  channel.port1.onmessage=({data})=>resolve(data.ready&&data.count===data.total);
  navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[channel.port2]);
  setTimeout(()=>resolve(false),8000);
 })));
 await initial.close();initial=null;

 offline=await chromium.launchPersistentContext(profile,launch);
 await offline.setOffline(true);
 const page=await offline.newPage(),external=[],errors=[];
 page.on('request',request=>{if(/^https?:/.test(request.url())&&new URL(request.url()).origin!==new URL(url).origin)external.push(request.url())});
 page.on('pageerror',error=>errors.push(error.message));
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:850});
  await page.goto(url+'/#/first-aid');
  await page.getByRole('heading',{name:'First Aid',exact:true}).waitFor();
  assert.equal(await page.locator('.aid-card').count(),3);
  assert.equal(await page.locator('.aid-card img, .aid-card svg[role="img"]').count(),0);
  await page.getByRole('searchbox',{name:'Search first aid'}).fill('landmark');
  assert.equal(await page.locator('.aid-card').count(),1);
  await page.locator('.aid-card').click();
  await page.waitForURL('**/#/first-aid/calling-for-emergency-help');
  await page.goto(url+'/#/first-aid');
  await page.getByRole('searchbox',{name:'Search first aid'}).fill('FAST');
  assert.equal(await page.locator('.aid-card').count(),1);
  await page.getByText('Recognizing a possible stroke',{exact:true}).click();
  await page.waitForURL('**/#/first-aid/possible-stroke');
  await page.getByText(/even if the signs have gone away/).waitFor();
  await page.getByRole('img',{name:/FAST diagram/}).waitFor();
  for(const id of articlePaths){
   await page.goto(url+'/#/first-aid/'+id);
   await page.locator('.aid-diagram').first().waitFor();
   await page.reload();
   await page.locator('.aid-diagram').first().waitFor();
   assert.equal(await page.locator('.guide-section').count(),2);
   assert.equal(await page.locator('.guide-section figure svg[role=img]').count(),2);
   for(const section of await page.locator('.guide-section').all()){
    const bounds=await section.locator('svg').evaluate(svg=>{
     const box=svg.viewBox.baseVal;
     return {description:svg.getAttribute('aria-label'),width:svg.getBoundingClientRect().width,text:[...svg.querySelectorAll('text')].every(t=>t.getBBox().x+t.getBBox().width<=box.width&&t.getBBox().y+t.getBBox().height<=box.height)}
    });
    assert(bounds.description&&bounds.width>0&&bounds.text);
    assert.equal(await section.getByText('Illustrative step diagram · RR:CyberScout Field Deck').count(),1);
    assert(await section.locator('a[href^=https]').count()>=2);
   }
  }
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.goto(url+'/#/first-aid/not-found');
  await page.getByRole('heading',{name:'First Aid article not found'}).waitFor();
 }
 assert.deepEqual(external,[]);
 assert.deepEqual(errors,[]);
 console.log('PASS First Aid: cold airplane-mode restart, 3 deep links, 6 source-documented step diagrams, no cover diagrams, search, fallback, no remote requests (390/768/1440)');
}finally{
 await initial?.close();await offline?.close();preview?.kill();await rm(profile,{recursive:true,force:true});
}
