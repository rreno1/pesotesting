import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
const url=process.env.TEST_URL||'http://127.0.0.1:4173';
const server=process.env.TEST_URL?null:spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'ignore'});
let browser;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function run(){
 for(let i=0;i<20;i++){try{if((await fetch(url)).ok)break}catch{}await wait(400)}
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,geolocation:{latitude:14.6,longitude:120.98},permissions:['geolocation']});
 const page=await context.newPage(),errors=[];page.setDefaultTimeout(9000);page.on('pageerror',e=>errors.push(e.message));
 const check=async(label,fn)=>{try{await fn();console.log('PASS '+label)}catch(e){console.error('FAIL '+label+': '+e.message);console.error('URL',page.url(),'BODY',(await page.locator('body').innerText().catch(()=>'' )).slice(0,500));throw e}};
 async function go(name){await page.getByRole('button',{name:'Open navigation'}).click();await page.locator('nav').getByRole('button',{name,exact:true}).click()}
 await page.goto(url,{waitUntil:'load'});
 await check('chat startup',async()=>{await page.getByText('Ready for the field.').waitFor();assert.equal(new URL(page.url()).hash,'#/chat')});
 await check('offline shell complete',async()=>{await page.waitForFunction(()=>!!navigator.serviceWorker.controller);const ready=await page.evaluate(()=>new Promise(resolve=>{const c=new MessageChannel();c.port1.onmessage=e=>resolve(e.data);navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[c.port2]);setTimeout(()=>resolve(null),8000)}));assert.equal(ready?.ready,true);assert.equal(ready.count,ready.total);console.log('Cached '+ready.count+'/'+ready.total+' assets')});
 await check('world map and online detail',async()=>{await go('Maps');await page.locator('svg.world-map').waitFor();assert((await page.locator('svg.world-map [data-place]').count())>=170);const box=await page.locator('svg.world-map').boundingBox();assert(box.width>300&&box.height>500);await page.waitForFunction(()=>document.querySelector('.online-layer.ready')||document.querySelector('.map-mode-notice'),{},{timeout:20000});console.log('Online map:',await page.locator('.online-layer.ready').count()?'ready':'fallback')});
 await check('refresh and back',async()=>{await page.reload();await page.getByRole('button',{name:'Offline map',exact:true}).waitFor();assert.equal(new URL(page.url()).hash,'#/maps');await page.goBack();await page.getByText('Ready for the field.').waitFor();assert.equal(new URL(page.url()).hash,'#/chat')});
 await check('card and offline reload',async()=>{await go('Survival Guides');await page.getByRole('button',{name:/Wilderness Survival/}).click();await page.getByText(/Before travel: leave a route/).waitFor();await context.setOffline(true);await page.reload();await page.getByRole('button',{name:/Wilderness Survival/}).click();await page.getByText(/Before travel: leave a route/).waitFor();assert.equal(new URL(page.url()).hash,'#/survival-guides')});
 await check('offline map search and GPS',async()=>{await go('Maps');await page.locator('svg.world-map').waitFor();await page.getByRole('textbox',{name:'Search offline countries'}).fill('Philippines');await page.getByRole('button',{name:'Go',exact:true}).click();await page.getByRole('button',{name:'Philippines',exact:true}).click();await page.locator('.location-card h2').filter({hasText:'Philippines'}).waitFor();await page.getByRole('button',{name:'Zoom in',exact:true}).click();await page.getByRole('button',{name:'Current location',exact:true}).click();await page.locator('.location-card h2').filter({hasText:'Device position'}).waitFor();await page.goBack();await page.getByRole('heading',{name:'Survival Guides',exact:true}).waitFor()});
 await check('all modules open in airplane mode',async()=>{for(const name of ['Encyclopedia','Plants & Agriculture','First Aid','Engineering & Repairs','Personal Documents','Utilities','Settings']){await go(name);await page.getByRole('heading',{name,exact:true}).waitFor()}});
 await check('offline document import and reader',async()=>{await go('Personal Documents');await page.locator('input[type=file]').setInputFiles({name:'field-test.txt',mimeType:'text/plain',buffer:Buffer.from('Offline test document')});await page.getByRole('button',{name:'Read file'}).click();await page.getByText('Offline test document',{exact:true}).waitFor()});
 await check('offline reference chat',async()=>{await go('AI Chat');await page.getByRole('textbox',{name:'Message'}).fill('earthquake');await page.getByRole('button',{name:'Send message'}).click();await page.getByText(/Relevant references from the local library/).waitFor();assert(await page.getByRole('button',{name:/Earthquake Preparedness/}).count()>0)});
 await check('no uncaught page errors',()=>assert.deepEqual(errors,[]));
}
try{await run()}finally{await browser?.close();server?.kill()}
