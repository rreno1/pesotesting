import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const url=process.env.TEST_URL||'http://127.0.0.1:4173';
const server=process.env.TEST_URL?null:spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'ignore'});
let context,profile;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function run(){
 for(let i=0;i<20;i++){try{if((await fetch(url)).ok)break}catch{}await wait(400)}
 profile=await mkdtemp(join(tmpdir(),'cyberscout-regression-'));
 context=await chromium.launchPersistentContext(profile,{headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox'],viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,geolocation:{latitude:10.373,longitude:124.749},permissions:['geolocation']});
 const page=await context.newPage(),errors=[];page.setDefaultTimeout(9000);page.on('pageerror',e=>errors.push(e.message));
 const check=async(label,fn)=>{try{await fn();console.log('PASS '+label)}catch(e){console.error('FAIL '+label+': '+e.message);console.error('URL',page.url(),'BODY',(await page.locator('body').innerText().catch(()=>'' )).slice(0,500));throw e}};
 async function go(name){await page.getByRole('button',{name:'Open navigation'}).click();await page.locator('nav').getByRole('button',{name,exact:true}).click()}
 await page.goto(new URL('/manifest.webmanifest',url).href);
 await page.evaluate(async()=>{
  const stale=await caches.open('cyberscout-shell-legacy-test');
  await stale.put('/maps/manifest.json',new Response('{}'));
  await stale.put('/geography/manifest.json',new Response('{}'));
  const downloads=await caches.open('cyberscout-map-data-legacy-test');
  await downloads.put('/maps/full/manifest.json',new Response('{}'));
  const unrelated=await caches.open('unrelated-test-cache');
  await unrelated.put('/keep',new Response('keep'));
  localStorage.setItem('cyberscout:articles',JSON.stringify([{pageid:1,title:'Saved article fixture'}]));
 });
 await page.goto(url,{waitUntil:'load'});
 await check('chat startup',async()=>{await page.getByText('Ready for the field.').waitFor();assert.equal(new URL(page.url()).hash,'#/chat')});
 await check('retired route returns to chat without a navigation entry',async()=>{await page.goto(url+'/#/maps');await page.waitForURL('**/#/chat');await page.getByText('Ready for the field.').waitFor();await page.getByRole('button',{name:'Open navigation'}).click();assert.equal(await page.locator('nav').getByRole('button',{name:'Maps',exact:true}).count(),0);await page.getByRole('button',{name:'Close navigation'}).click()});
 await check('offline shell complete',async()=>{await page.waitForFunction(()=>!!navigator.serviceWorker.controller);const ready=await page.evaluate(()=>new Promise(resolve=>{const c=new MessageChannel();c.port1.onmessage=e=>resolve(e.data);navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[c.port2]);setTimeout(()=>resolve(null),8000)}));assert.equal(ready?.ready,true);assert.equal(ready.count,ready.total);console.log('Cached '+ready.count+'/'+ready.total+' assets')});
 await check('official branding is available offline',async()=>{await context.setOffline(true);try{await page.reload();await page.getByText('Ready for the field.').waitFor();const logos=await page.evaluate(async()=>{const files=['/icon-192.png','/icon-512.png','/brand-horizontal.png','/brand-stacked.png'];return Promise.all(files.map(async src=>{const img=new Image();img.src=src;await img.decode();return img.naturalWidth>0}))});assert(logos.every(Boolean));}finally{await context.setOffline(false)}});
 await check('obsolete downloads retire without deleting saved data',async()=>{
  const status=await page.evaluate(async()=>({
   oldBase:!!(await caches.match('/maps/manifest.json')),
   oldGeography:!!(await caches.match('/geography/manifest.json')),
   oldDownload:(await caches.keys()).includes('cyberscout-map-data-legacy-test'),
   unrelated:await (await caches.match('/keep'))?.text(),
   article:JSON.parse(localStorage.getItem('cyberscout:articles'))[0]?.title
  }));
  assert.deepEqual(status,{oldBase:false,oldGeography:false,oldDownload:false,unrelated:'keep',article:'Saved article fixture'});
 });
 await check('editorial guides and offline article reload',async()=>{await go('Survival Guides');await page.locator('.guide-featured').waitFor();assert(await page.locator('.guide-featured img').count()===1);const cards=page.locator('.guide-card img');assert.equal(await cards.count(),17);for(const img of await cards.all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert.equal(await img.getAttribute('data-photo'),'true');assert(await img.evaluate(el=>el.naturalWidth>0));}await page.getByRole('link',{name:/Wilderness survival and rescue/i}).click();await page.getByRole('heading',{name:'Wilderness survival and rescue',exact:true}).waitFor();assert((await page.locator('.guide-section').count())>=10);assert(parseFloat(await page.locator('.guide-section p').first().evaluate(el=>getComputedStyle(el).textIndent))>0);const typography=await page.locator('.guide-section p').first().evaluate(el=>{const style=getComputedStyle(el);return {family:style.fontFamily,system:getComputedStyle(document.body).fontFamily,size:parseFloat(style.fontSize),align:style.textAlign,line:parseFloat(style.lineHeight),width:el.scrollWidth,client:el.clientWidth}});assert.equal(typography.family,typography.system);assert(typography.size<=16&&typography.size>=15);assert.equal(typography.align,'justify');assert.equal(await page.locator('.guide-quick-actions li').count(),4);assert((await page.locator('.guide-section').count())>=12);assert((await page.locator('.guide-steps li').count())>=4);assert((await page.locator('.guide-section strong').count())>0);assert.equal(await page.locator('.guide-steps').first().evaluate(el=>el.tagName),'OL');assert(typography.line/typography.size>=1.6);assert(typography.width<=typography.client+1);assert.equal(new URL(page.url()).hash,'#/survival-guides/wilderness');await page.getByRole('button',{name:'Bookmark guide'}).click();await context.setOffline(true);await page.reload();await page.getByRole('heading',{name:'Wilderness survival and rescue',exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'Remove bookmark'}).getAttribute('aria-pressed'),'true');await page.locator('.guide-hero').evaluate(img=>img.decode());assert(await page.locator('.guide-hero').evaluate(img=>img.complete&&img.naturalWidth>0));if(process.env.STRICT_GUIDE_PHOTOS==='1')assert.equal(await page.locator('.guide-hero').getAttribute('data-photo'),'true');await page.getByRole('link',{name:'Survival Guides'}).click();await page.getByRole('button',{name:'Show bookmarked guides'}).click();assert.equal(await page.locator('.guide-card').count(),1);await page.getByRole('button',{name:'Show bookmarked guides'}).click();await page.getByRole('textbox',{name:'Search survival guides'}).fill('tsunami');await page.getByRole('link',{name:/Earthquakes and tsunami evacuation/i}).waitFor()});
 await check('all modules open in airplane mode',async()=>{for(const name of ['Encyclopedia','Plants & Agriculture','First Aid','Engineering & Repairs','Personal Documents','Utilities','Settings']){await go(name);await page.getByRole('heading',{name,exact:true}).waitFor()}});
 await check('offline encyclopedia discovery and deep links',async()=>{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();assert((await page.locator('.ency-card').count())>=16);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kalamunggay');await page.getByRole('link',{name:/Malunggay/}).click();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(new URL(page.url()).hash,'#/encyclopedia/malunggay');assert.equal(await page.locator('.ency-facts li').count(),3);await page.getByRole('button',{name:'Bookmark entry'}).click();await page.reload();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'Remove bookmark'}).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('.ency-safety').count(),1);await page.locator('.ency-toolbar a').click();await page.getByRole('button',{name:'Saved (1)',exact:true}).click();assert.equal(await page.locator('.ency-card').count(),1);await page.getByRole('button',{name:'Saved (1)',exact:true}).click();assert.equal(await page.getByRole('link',{name:'Wikipedia',exact:true}).count(),0);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('bowline');await page.getByRole('link',{name:/Bowline knot/}).first().click();await page.getByRole('heading',{name:'Bowline knot',exact:true}).waitFor();assert.equal(await page.locator('.ency-prose ol li').count(),5);await page.locator('.ency-toolbar a').click();await page.getByRole('button',{name:'Random article'}).click();await page.waitForURL('**/#/encyclopedia/*');await page.locator('.ency-facts').waitFor();assert((await page.locator('.ency-facts li').count())>=3)});
 await check('encyclopedia never queries external services even online',async()=>{await context.setOffline(false);const external=[];const observe=req=>{const u=new URL(req.url());if(['http:','https:'].includes(u.protocol)&&u.origin!==new URL(url).origin)external.push(req.url())};page.on('request',observe);try{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('nonexistent-encyclopedia-test-phrase');await page.getByText(/No bundled entries match/).waitFor();assert.equal(await page.locator('.ency-library a[href^="http"]').count(),0);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kalamunggay');await page.getByRole('link',{name:/Malunggay/}).click();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(await page.locator('.ency-reader a[href^="http"]').count(),0);await page.evaluate(()=>{location.hash='#/encyclopedia/wikipedia'});await page.waitForURL('**/#/encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();assert.deepEqual(external,[])}finally{page.off('request',observe);await context.setOffline(true)}});
 await check('offline document import and reader',async()=>{await go('Personal Documents');await page.locator('input[type=file]').setInputFiles({name:'field-test.txt',mimeType:'text/plain',buffer:Buffer.from('Offline test document')});await page.getByRole('button',{name:'Read file'}).click();await page.getByText('Offline test document',{exact:true}).waitFor()});
 await check('offline reference chat',async()=>{await go('AI Chat');await page.getByRole('textbox',{name:'Message'}).fill('earthquake');await page.getByRole('button',{name:'Send message'}).click();await page.getByText(/Relevant references from the local library/).waitFor();assert(await page.getByRole('link',{name:/Earthquake Preparedness/}).count()>0)});
 await check('offline coordinates stay in chat',async()=>{await page.getByRole('textbox',{name:'Message'}).fill('Where are we right now?');await page.getByRole('button',{name:'Send message'}).click();await page.getByText(/Device position: 10.373000/).waitFor();assert.equal(await page.getByRole('button',{name:'View current location'}).count(),0)});
 await check('historical coordinate messages render without retired instructions',async()=>{
  await page.evaluate(()=>{
   const text='Device position: 10.000000°, 125.000000° (accuracy approximately 10 m). Open the map to inspect the location.';
   localStorage.setItem('cyberscout:chat-history',JSON.stringify([{role:'assistant',text,position:{lat:10,lon:125},tool:true}]));
  });
  await page.reload();
  await page.getByText('Device position: 10.000000°, 125.000000° (accuracy approximately 10 m).',{exact:true}).waitFor();
  assert.equal(await page.getByText('Open the map',{exact:false}).count(),0);
 });
 await check('no uncaught page errors',()=>assert.deepEqual(errors,[]));
}
try{await run()}finally{await context?.close();if(profile)await rm(profile,{recursive:true,force:true});server?.kill()}
