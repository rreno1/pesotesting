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
 await check('home shows unavailable chat on startup',async()=>{await page.getByRole('heading',{name:'AI Chat is in development'}).waitFor();assert.equal(new URL(page.url()).hash,'#/home');assert.equal(await page.getByRole('textbox',{name:'Message'}).isDisabled(),true);assert.equal(await page.getByRole('button',{name:'Send message'}).isDisabled(),true)});
 await check('Maps initially fits the Philippines',async()=>{
  await page.goto(url+'/#/maps');await page.getByRole('main',{name:'Offline map',exact:true}).waitFor();
  assert.equal(await page.locator('[data-layer=philippines-overview]').count(),1);
  await page.waitForFunction(()=>{const [x,y,w,h]=document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ').map(Number);return Math.abs(x+w/2-122.3)<.01&&Math.abs(y+h/2+12.35)<.01&&h>=17});
  assert.equal(await page.locator('.offline-map-reticle circle').count(),1);
  assert.equal(await page.getByText('Elevation',{exact:true}).count(),1);
  assert.equal(await page.locator('.offline-map h1').count(),0);
  assert.equal(await page.locator('.offline-map-reticle').count(),1);
  assert.equal(await page.locator('[data-layer=philippine-streets]').count(),0);
  assert.equal(await page.locator('header button').count(),1);
  await page.getByRole('button',{name:'Open navigation'}).click();
  const nav=page.locator('nav');
  assert.deepEqual((await nav.getByRole('button').allTextContents()).slice(0,2),['AI Chats','Maps']);
  assert.equal(await nav.getByRole('button',{name:'Maps',exact:true}).getAttribute('aria-current'),'page');
  await page.getByRole('button',{name:'Close navigation'}).click();
  await page.goto(url+'/#/maps/full');await page.waitForURL('**/#/home');
 });
 await check('offline shell complete',async()=>{await page.waitForFunction(()=>!!navigator.serviceWorker.controller);const ready=await page.evaluate(()=>new Promise(resolve=>{const c=new MessageChannel();c.port1.onmessage=e=>resolve(e.data);navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[c.port2]);setTimeout(()=>resolve(null),8000)}));assert.equal(ready?.ready,true);assert.equal(ready.count,ready.total);console.log('Cached '+ready.count+'/'+ready.total+' assets')});
 await check('official branding is available offline',async()=>{await context.setOffline(true);try{await page.reload();await page.getByRole('heading',{name:'AI Chat is in development'}).waitFor();const logos=await page.evaluate(async()=>{const files=['/icon-192.png','/icon-512.png','/brand-horizontal.png','/brand-stacked.png'];return Promise.all(files.map(async src=>{const img=new Image();img.src=src;await img.decode();return img.naturalWidth>0}))});assert(logos.every(Boolean));}finally{await context.setOffline(false)}});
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
 await check('each survival guide photo decodes offline with attribution',async()=>{
  const base=new URL(url).origin;
  await page.goto(url+'/#/survival-guides');
  await page.getByRole('textbox',{name:'Search survival guides'}).fill('');
  await page.locator('.guide-featured').waitFor();
  const links=[...new Set(await page.locator('.guide-card').evaluateAll(cards=>cards.map(a=>a.href)))];
  assert.equal(links.length,17);
  await context.setOffline(true);
  const photos=new Set();
  for(const link of links){
   await page.goto(link);
   await page.locator('figure.editorial-hero img[data-photo="true"]').waitFor();
   const figures=page.locator('article figure.editorial-hero,article figure.editorial-figure');
   for(const fig of await figures.all()){
    const img=fig.locator('img[data-photo="true"]');
    assert.equal(await img.count(),1);
    await img.scrollIntoViewIfNeeded();
    const info=await img.evaluate(async el=>{await el.decode();return {url:el.currentSrc,width:el.naturalWidth,height:el.naturalHeight,alt:el.alt}});
    assert(info.width>0&&info.height>0&&info.alt.trim());
    assert.equal(new URL(info.url).origin,base);
    assert.equal(await fig.locator('figcaption a').count(),2);
    photos.add(info.url);
   }
  }
  assert(photos.size>=25,'Missing bundled survival visuals');
  console.log(photos.size+' unique guide photographs decoded offline across '+links.length+' articles');
 });
 await check('Map zooms offline to worldwide cities and Philippine streets only',async()=>{
  const external=[];const observe=req=>{if(new URL(req.url()).origin!==new URL(url).origin||/\/(tiles|geography|maps)\//.test(new URL(req.url()).pathname))external.push(req.url())};
  page.on('request',observe);
  try{
   await go('Maps');await page.reload();
   const map=page.locator('.offline-map-canvas');
   await map.waitFor();
   const card=page.getByRole('complementary',{name:'Selected location'});
   const input=page.getByRole('combobox',{name:'Find a city or mapped street'});
   const zoomTo=width=>page.waitForFunction(w=>parseFloat(document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ')[2])<w,width);
   await card.getByText('Philippines',{exact:true}).waitFor();
   assert.equal(await page.getByRole('group',{name:'Map controls'}).count(),0);
   assert.equal(await page.locator('.offline-map-stage').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(0, 0, 0)');
   await input.fill('Tokyo');
   await page.getByRole('option',{name:'Tokyo Japan',exact:true}).first().click();
   await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ')[2])-.32)<1e-8);
   await card.getByText('Tokyo',{exact:true}).waitFor();
   assert.equal(await page.locator('[data-layer=philippine-streets]').count(),0);
   const tokyo=await map.getAttribute('viewBox');
   await map.focus();await page.keyboard.press('ArrowLeft');
   assert.notEqual(await map.getAttribute('viewBox'),tokyo);
   for(const [name,coordinates] of [['Atabay',/10\.37422°N\s+124\.74226°E/],['Marangog',/10\.43707°N\s+124\.82308°E/]]){
    await input.fill(name);
    await page.getByRole('option',{name:new RegExp('^'+name+' Barangay · Hilongos, Leyte
   await page.getByRole('option',{name:/Avenida Veteranos.*Tacloban/}).click();
   await page.locator('.offline-map-highlight').waitFor();
   await card.getByText('Avenida Veteranos',{exact:true}).waitFor();
   await input.fill('Hilongos');
   await input.press('ArrowDown');await input.press('Enter');
   await card.getByText('Hilongos town center, Leyte',{exact:true}).waitFor();
   await page.getByRole('img',{name:/Hilongos town center.* offline streets/}).waitFor();
   await page.waitForFunction(()=>{const v=document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ').map(Number);return Math.abs(v[0]+v[2]/2-124.745)<1e-7&&Math.abs(v[1]+v[3]/2+10.373)<1e-7});
   // A tap is a geographic selection, not a snap to a nearby street or city.
   const point=await map.evaluate(el=>{const box=el.getBoundingClientRect(),p=el.createSVGPoint();p.x=Math.round(box.left+box.width*.50);p.y=Math.round(box.top+box.height*.60);const q=p.matrixTransform(el.getScreenCTM().inverse());return {screenX:p.x,screenY:p.y,lon:q.x,lat:-q.y};});
   await page.mouse.click(point.screenX,point.screenY);
   await card.getByText('Selected point',{exact:true}).waitFor();
   const expected=Math.abs(point.lat).toFixed(5)+'°'+(point.lat<0?'S':'N')+'  '+Math.abs(point.lon).toFixed(5)+'°'+(point.lon<0?'W':'E');
   const actual=await card.locator('dd').first().innerText();
   assert(actual.replace(/\s+/g,' ').includes(expected.replace(/\s+/g,' ')));
   assert.equal(await page.locator('[data-layer=maritime-boundaries] path').count(),1);
   assert.equal(await page.locator('.offline-map-safety').textContent(),'Reference map · not for navigation');
   await input.fill('10.375123, 124.748456');
   await page.getByRole('option',{name:/10\.375123, 124\.748456/}).click();
   await card.getByText('Selected point',{exact:true}).waitFor();
   await card.getByText(/10\.37512°N\s+124\.74846°E/).waitFor();
   await zoomTo(.04);
   assert.equal(await page.locator('.offline-map-world').count(),0);
   assert.equal(await page.locator('[data-layer=local-coastline]').count(),1);
   await page.waitForFunction(()=>{const v=document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ').map(Number);return Math.abs(v[0]+v[2]/2-124.748456)<1e-7&&Math.abs(v[1]+v[3]/2+10.375123)<1e-7});
   const beforeDrag=await map.getAttribute('viewBox');
   const drag=await map.boundingBox();
   await page.mouse.move(drag.x+drag.width*.35,drag.y+drag.height*.65);
   await page.mouse.down();await page.mouse.move(drag.x+drag.width*.45,drag.y+drag.height*.65,{steps:12});await page.mouse.up();
   assert.notEqual(await map.getAttribute('viewBox'),beforeDrag);
   await input.fill('zz-no-such-location');
   await page.getByText('No matching place in the offline map.').waitFor();
   await input.press('Escape');assert.equal(await input.getAttribute('aria-expanded'),'false');
   await page.reload();await card.getByText('Philippines',{exact:true}).waitFor();
   assert.deepEqual(external,[]);
  }finally{page.off('request',observe)}
 });
 await check('all modules open in airplane mode',async()=>{for(const name of ['Encyclopedia','Agriculture','First Aid','Engineering & Repairs','Personal Documents','Utilities','Settings']){await go(name);await page.getByRole('heading',{name,exact:true}).waitFor()}});
 await check('agriculture works offline with search, deep links and saved articles',async()=>{await go('Agriculture');await page.getByRole('heading',{name:'Agriculture',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search agriculture'}).fill('pechay');await page.getByRole('link',{name:/Growing pechay/}).click();await page.getByRole('heading',{name:'Growing pechay (bok choy)',exact:true}).waitFor();assert.equal(new URL(page.url()).hash,'#/agriculture/pechay');assert.equal(await page.locator('.agriculture a[href^="http"]').count(),0);await page.getByRole('button',{name:'Bookmark article'}).click();await page.reload();await page.getByRole('heading',{name:'Growing pechay (bok choy)',exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'Remove bookmark'}).getAttribute('aria-pressed'),'true');await page.getByRole('link',{name:'Agriculture',exact:true}).click();await page.getByRole('textbox',{name:'Search agriculture'}).fill('');await page.getByRole('button',{name:'Show bookmarked agriculture articles'}).click();assert.equal(await page.locator('.agriculture-card').count(),1);await page.goto(url+'/#/plants-agriculture');await page.waitForURL('**/#/agriculture');});
 await check('offline encyclopedia discovery and deep links',async()=>{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();assert.equal(await page.locator('.ency-card').count(),24);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kalamunggay');await page.getByRole('link',{name:/Malunggay/}).click();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(new URL(page.url()).hash,'#/encyclopedia/malunggay');assert.equal(await page.locator('.ency-facts li').count(),3);await page.getByRole('button',{name:'Bookmark entry'}).click();await page.reload();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'Remove bookmark'}).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('.ency-safety').count(),1);await page.locator('.ency-toolbar a').click();await page.getByRole('button',{name:'Saved (1)',exact:true}).click();assert.equal(await page.locator('.ency-card').count(),1);await page.getByRole('button',{name:'Saved (1)',exact:true}).click();assert.equal(await page.getByRole('link',{name:'Wikipedia',exact:true}).count(),0);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('bowline');await page.getByRole('link',{name:/Bowline knot/}).first().click();await page.getByRole('heading',{name:'Bowline knot',exact:true}).waitFor();assert.equal(await page.locator('.ency-prose ol li').count(),5);await page.locator('.ency-toolbar a').click();await page.getByRole('button',{name:'Random article'}).click();await page.waitForURL('**/#/encyclopedia/*');await page.locator('.ency-facts').waitFor();assert((await page.locator('.ency-facts li').count())>=3)});
 await check('biology expansion filters and toxic plant entry',async()=>{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('');await page.getByRole('button',{name:/Biology \(/}).click();await page.getByLabel('Subcategory').selectOption('Amphibians');assert(await page.locator('.ency-card').count()>=2);assert((await page.locator('.ency-card .ency-kicker').allTextContents()).every(group=>group==='Amphibians'));await page.getByLabel('Subcategory').selectOption('All');await page.getByLabel('Food use / safety').selectOption('toxic');assert(await page.locator('.ency-card').count()>=2);assert.equal(await page.getByRole('link',{name:/^Mango/}).count(),0);await page.getByRole('link',{name:/Oleander/}).click();await page.getByRole('heading',{name:'Oleander',exact:true}).waitFor();assert.equal(await page.locator('.ency-safety.toxic').count(),1);assert.equal(await page.locator('.ency-facts li').count(),3);await page.reload();await page.getByRole('heading',{name:'Oleander',exact:true}).waitFor();await page.locator('.ency-toolbar a').click()});
 await check('expanded biology anatomy, genetics and prehistoric life',async()=>{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('');await page.getByRole('button',{name:/Biology \(/}).click();await page.getByLabel('Subcategory').selectOption('Human anatomy');assert(await page.locator('.ency-card').count()>=13);assert((await page.locator('.ency-card .ency-kicker').allTextContents()).every(group=>group==='Human anatomy'));await page.getByLabel('Subcategory').selectOption('Prehistoric life');assert(await page.locator('.ency-card').count()>=3);assert((await page.locator('.ency-card .ency-kicker').allTextContents()).every(group=>group==='Prehistoric life'));await page.getByRole('link',{name:/Tyrannosaurus rex/}).click();await page.getByRole('heading',{name:'Tyrannosaurus rex',exact:true}).waitFor();assert.equal(await page.locator('.ency-facts li').count(),3);await page.reload();await page.getByRole('heading',{name:'Tyrannosaurus rex',exact:true}).waitFor();await page.locator('.ency-toolbar a').click();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('Naja samarensis');await page.getByRole('link',{name:/Samar cobra/}).click();await page.getByRole('heading',{name:'Samar cobra',exact:true}).waitFor();assert.equal(await page.locator('.ency-safety').count(),1);await page.locator('.ency-toolbar a').click()});
 await check('Encyclopedia leaves unverified photos blank without substituting SVG diagrams',async()=>{
  for(const [id,title] of [['human-digestion','Human digestive system'],['ph-scale-explained','What pH measures'],['pagasa-wind-signal-basics','What a PAGASA wind signal means'],['reading-contour-lines','Reading elevation contours']]){
   await page.goto(url+'/#/encyclopedia/'+id);await page.getByRole('heading',{name:title,exact:true}).waitFor();
   assert.equal(await page.locator('article figure, article svg[role=img]').count(),0);
   assert((await page.locator('.ency-prose').count())>0);
  }
  await page.reload();await page.getByRole('heading',{name:'Reading elevation contours',exact:true}).waitFor();
  await go('Encyclopedia');await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('reading elevation contours');
  const card=page.getByRole('link',{name:/Reading elevation contours/});await card.waitFor();
  assert.equal(await card.locator('img,svg[role=img]').count(),0);
 });
 await check('Authentic ropework and heritage covers work offline with credits',async()=>{
  for(const [id,by] of [['bowline','Anup Sadi'],['clove-hitch','USCG PTC Developer'],['square-knot','Anup Sadi'],['historic-city-vigan','Roniel Soriano'],['ifugao-terrace-landscape','Tyrel Fang-asan Faniswa'],['philippine-baroque-churches','Herbertkikoy']]){
   await page.goto(url+'/#/encyclopedia/'+id);const photo=page.locator('.ency-figure img');await photo.waitFor();
   assert(await photo.evaluate(async el=>{await el.decode();return el.naturalWidth>0&&el.alt.length>20}));
   assert((await page.locator('.ency-figure figcaption').textContent()).includes(by));
   assert.equal(await page.locator('article svg[role=img]').count(),0);
  }
 });
 await check('biodiversity expansion offline',async()=>{await page.goto(url+'/#/encyclopedia/mango');await page.getByRole('heading',{name:'Mango',exact:true}).waitFor();assert.equal(await page.locator('.ency-facts li').count(),3);assert.equal(await page.locator('.ency-safety.food').count(),1);await page.goto(url+'/#/encyclopedia/cone-snails');await page.getByRole('heading',{name:'Cone snails',exact:true}).waitFor();await page.getByText(/Potentially life-threatening envenomation/).waitFor();await page.goto(url+'/#/encyclopedia');await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kagwang');await page.getByRole('link',{name:/Philippine colugo/}).waitFor()});
 await check('encyclopedia never queries external services even online',async()=>{await context.setOffline(false);const external=[];const observe=req=>{const u=new URL(req.url());if(['http:','https:'].includes(u.protocol)&&u.origin!==new URL(url).origin)external.push(req.url())};page.on('request',observe);try{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('nonexistent-encyclopedia-test-phrase');await page.getByText(/No bundled entries match/).waitFor();assert.equal(await page.locator('.ency-library a[href^="http"]').count(),0);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kalamunggay');await page.getByRole('link',{name:/Malunggay/}).click();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(await page.locator('.ency-reader a[href^="http"]').count(),0);await page.evaluate(()=>{location.hash='#/encyclopedia/wikipedia'});await page.waitForURL('**/#/encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();assert.deepEqual(external,[])}finally{page.off('request',observe);await context.setOffline(true)}});
 await check('offline document import and reader',async()=>{await go('Personal Documents');await page.locator('input[type=file]').setInputFiles({name:'field-test.txt',mimeType:'text/plain',buffer:Buffer.from('Offline test document')});await page.getByRole('button',{name:'Read file'}).click();await page.getByText('Offline test document',{exact:true}).waitFor()});
 await check('legacy chat URL and offline library links work without starting chat',async()=>{
  await page.evaluate(()=>localStorage.setItem('cyberscout:chat-history',JSON.stringify([{role:'user',text:'Previously saved conversation'}])));
  await page.goto(url+'/#/chat');
  await page.waitForURL('**/#/home');
  await page.getByRole('heading',{name:'AI Chat is in development'}).waitFor();
  assert.equal(await page.getByRole('textbox',{name:'Message'}).isDisabled(),true);
  await page.getByRole('button',{name:'Open navigation'}).click();
  assert.equal(await page.locator('nav').getByRole('button',{name:'AI Chats',exact:true}).getAttribute('aria-current'),'page');
  await page.getByRole('button',{name:'Close navigation'}).click();
  assert.equal(await page.getByRole('button',{name:'Send message'}).isDisabled(),true);
  assert.equal(await page.getByText('Previously saved conversation').count(),0);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('cyberscout:chat-history'))[0].text),'Previously saved conversation');
  const references=page.getByRole('region',{name:'Offline library'});
  for(const name of ['Survival Guides','Encyclopedia','Agriculture','First Aid','Engineering & Repairs']){
   await references.getByRole('link',{name:new RegExp(name)}).click();
   await page.getByRole('heading',{name,exact:true}).waitFor();
   assert.equal(await page.locator('header button').count(),1);
   await go('AI Chats');
   await page.getByRole('heading',{name:'AI Chat is in development'}).waitFor();
  }
 });
 await check('no uncaught page errors',()=>assert.deepEqual(errors,[]));
}
try{await run()}finally{await context?.close();if(profile)await rm(profile,{recursive:true,force:true});server?.kill()}
)}).click();
    await card.getByText(name,{exact:true}).waitFor();
    await card.getByText(coordinates).waitFor();
    await card.getByText('Indicative barangay anchor · not GPS').waitFor();
   }
   await input.fill('Veteranos');
   await page.getByRole('option',{name:/Avenida Veteranos.*Tacloban/}).click();
   await page.locator('.offline-map-highlight').waitFor();
   await card.getByText('Avenida Veteranos',{exact:true}).waitFor();
   await input.fill('Hilongos');
   await input.press('ArrowDown');await input.press('Enter');
   await card.getByText('Hilongos town center, Leyte',{exact:true}).waitFor();
   await page.getByRole('img',{name:/Hilongos town center.* offline streets/}).waitFor();
   await page.waitForFunction(()=>{const v=document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ').map(Number);return Math.abs(v[0]+v[2]/2-124.745)<1e-7&&Math.abs(v[1]+v[3]/2+10.373)<1e-7});
   // A tap is a geographic selection, not a snap to a nearby street or city.
   const point=await map.evaluate(el=>{const box=el.getBoundingClientRect(),p=el.createSVGPoint();p.x=Math.round(box.left+box.width*.50);p.y=Math.round(box.top+box.height*.60);const q=p.matrixTransform(el.getScreenCTM().inverse());return {screenX:p.x,screenY:p.y,lon:q.x,lat:-q.y};});
   await page.mouse.click(point.screenX,point.screenY);
   await card.getByText('Selected point',{exact:true}).waitFor();
   const expected=Math.abs(point.lat).toFixed(5)+'°'+(point.lat<0?'S':'N')+'  '+Math.abs(point.lon).toFixed(5)+'°'+(point.lon<0?'W':'E');
   const actual=await card.locator('dd').first().innerText();
   assert(actual.replace(/\s+/g,' ').includes(expected.replace(/\s+/g,' ')));
   assert.equal(await page.locator('[data-layer=maritime-boundaries] path').count(),1);
   assert.equal(await page.locator('.offline-map-safety').textContent(),'Reference map · not for navigation');
   await input.fill('10.375123, 124.748456');
   await page.getByRole('option',{name:/10\.375123, 124\.748456/}).click();
   await card.getByText('Selected point',{exact:true}).waitFor();
   await card.getByText(/10\.37512°N\s+124\.74846°E/).waitFor();
   await zoomTo(.04);
   assert.equal(await page.locator('.offline-map-world').count(),0);
   assert.equal(await page.locator('[data-layer=local-coastline]').count(),1);
   await page.waitForFunction(()=>{const v=document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ').map(Number);return Math.abs(v[0]+v[2]/2-124.748456)<1e-7&&Math.abs(v[1]+v[3]/2+10.375123)<1e-7});
   const beforeDrag=await map.getAttribute('viewBox');
   const drag=await map.boundingBox();
   await page.mouse.move(drag.x+drag.width*.35,drag.y+drag.height*.65);
   await page.mouse.down();await page.mouse.move(drag.x+drag.width*.45,drag.y+drag.height*.65,{steps:12});await page.mouse.up();
   assert.notEqual(await map.getAttribute('viewBox'),beforeDrag);
   await input.fill('zz-no-such-location');
   await page.getByText('No matching place in the offline map.').waitFor();
   await input.press('Escape');assert.equal(await input.getAttribute('aria-expanded'),'false');
   await page.reload();await card.getByText('Philippines',{exact:true}).waitFor();
   assert.deepEqual(external,[]);
  }finally{page.off('request',observe)}
 });
 await check('all modules open in airplane mode',async()=>{for(const name of ['Encyclopedia','Agriculture','First Aid','Engineering & Repairs','Personal Documents','Utilities','Settings']){await go(name);await page.getByRole('heading',{name,exact:true}).waitFor()}});
 await check('agriculture works offline with search, deep links and saved articles',async()=>{await go('Agriculture');await page.getByRole('heading',{name:'Agriculture',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search agriculture'}).fill('pechay');await page.getByRole('link',{name:/Growing pechay/}).click();await page.getByRole('heading',{name:'Growing pechay (bok choy)',exact:true}).waitFor();assert.equal(new URL(page.url()).hash,'#/agriculture/pechay');assert.equal(await page.locator('.agriculture a[href^="http"]').count(),0);await page.getByRole('button',{name:'Bookmark article'}).click();await page.reload();await page.getByRole('heading',{name:'Growing pechay (bok choy)',exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'Remove bookmark'}).getAttribute('aria-pressed'),'true');await page.getByRole('link',{name:'Agriculture',exact:true}).click();await page.getByRole('textbox',{name:'Search agriculture'}).fill('');await page.getByRole('button',{name:'Show bookmarked agriculture articles'}).click();assert.equal(await page.locator('.agriculture-card').count(),1);await page.goto(url+'/#/plants-agriculture');await page.waitForURL('**/#/agriculture');});
 await check('offline encyclopedia discovery and deep links',async()=>{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();assert.equal(await page.locator('.ency-card').count(),24);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kalamunggay');await page.getByRole('link',{name:/Malunggay/}).click();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(new URL(page.url()).hash,'#/encyclopedia/malunggay');assert.equal(await page.locator('.ency-facts li').count(),3);await page.getByRole('button',{name:'Bookmark entry'}).click();await page.reload();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'Remove bookmark'}).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('.ency-safety').count(),1);await page.locator('.ency-toolbar a').click();await page.getByRole('button',{name:'Saved (1)',exact:true}).click();assert.equal(await page.locator('.ency-card').count(),1);await page.getByRole('button',{name:'Saved (1)',exact:true}).click();assert.equal(await page.getByRole('link',{name:'Wikipedia',exact:true}).count(),0);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('bowline');await page.getByRole('link',{name:/Bowline knot/}).first().click();await page.getByRole('heading',{name:'Bowline knot',exact:true}).waitFor();assert.equal(await page.locator('.ency-prose ol li').count(),5);await page.locator('.ency-toolbar a').click();await page.getByRole('button',{name:'Random article'}).click();await page.waitForURL('**/#/encyclopedia/*');await page.locator('.ency-facts').waitFor();assert((await page.locator('.ency-facts li').count())>=3)});
 await check('biology expansion filters and toxic plant entry',async()=>{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('');await page.getByRole('button',{name:/Biology \(/}).click();await page.getByLabel('Subcategory').selectOption('Amphibians');assert(await page.locator('.ency-card').count()>=2);assert((await page.locator('.ency-card .ency-kicker').allTextContents()).every(group=>group==='Amphibians'));await page.getByLabel('Subcategory').selectOption('All');await page.getByLabel('Food use / safety').selectOption('toxic');assert(await page.locator('.ency-card').count()>=2);assert.equal(await page.getByRole('link',{name:/^Mango/}).count(),0);await page.getByRole('link',{name:/Oleander/}).click();await page.getByRole('heading',{name:'Oleander',exact:true}).waitFor();assert.equal(await page.locator('.ency-safety.toxic').count(),1);assert.equal(await page.locator('.ency-facts li').count(),3);await page.reload();await page.getByRole('heading',{name:'Oleander',exact:true}).waitFor();await page.locator('.ency-toolbar a').click()});
 await check('expanded biology anatomy, genetics and prehistoric life',async()=>{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('');await page.getByRole('button',{name:/Biology \(/}).click();await page.getByLabel('Subcategory').selectOption('Human anatomy');assert(await page.locator('.ency-card').count()>=13);assert((await page.locator('.ency-card .ency-kicker').allTextContents()).every(group=>group==='Human anatomy'));await page.getByLabel('Subcategory').selectOption('Prehistoric life');assert(await page.locator('.ency-card').count()>=3);assert((await page.locator('.ency-card .ency-kicker').allTextContents()).every(group=>group==='Prehistoric life'));await page.getByRole('link',{name:/Tyrannosaurus rex/}).click();await page.getByRole('heading',{name:'Tyrannosaurus rex',exact:true}).waitFor();assert.equal(await page.locator('.ency-facts li').count(),3);await page.reload();await page.getByRole('heading',{name:'Tyrannosaurus rex',exact:true}).waitFor();await page.locator('.ency-toolbar a').click();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('Naja samarensis');await page.getByRole('link',{name:/Samar cobra/}).click();await page.getByRole('heading',{name:'Samar cobra',exact:true}).waitFor();assert.equal(await page.locator('.ency-safety').count(),1);await page.locator('.ency-toolbar a').click()});
 await check('Encyclopedia leaves unverified photos blank without substituting SVG diagrams',async()=>{
  for(const [id,title] of [['human-digestion','Human digestive system'],['ph-scale-explained','What pH measures'],['pagasa-wind-signal-basics','What a PAGASA wind signal means'],['reading-contour-lines','Reading elevation contours']]){
   await page.goto(url+'/#/encyclopedia/'+id);await page.getByRole('heading',{name:title,exact:true}).waitFor();
   assert.equal(await page.locator('article figure, article svg[role=img]').count(),0);
   assert((await page.locator('.ency-prose').count())>0);
  }
  await page.reload();await page.getByRole('heading',{name:'Reading elevation contours',exact:true}).waitFor();
  await go('Encyclopedia');await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('reading elevation contours');
  const card=page.getByRole('link',{name:/Reading elevation contours/});await card.waitFor();
  assert.equal(await card.locator('img,svg[role=img]').count(),0);
 });
 await check('Authentic ropework and heritage covers work offline with credits',async()=>{
  for(const [id,by] of [['bowline','Anup Sadi'],['clove-hitch','USCG PTC Developer'],['square-knot','Anup Sadi'],['historic-city-vigan','Roniel Soriano'],['ifugao-terrace-landscape','Tyrel Fang-asan Faniswa'],['philippine-baroque-churches','Herbertkikoy']]){
   await page.goto(url+'/#/encyclopedia/'+id);const photo=page.locator('.ency-figure img');await photo.waitFor();
   assert(await photo.evaluate(async el=>{await el.decode();return el.naturalWidth>0&&el.alt.length>20}));
   assert((await page.locator('.ency-figure figcaption').textContent()).includes(by));
   assert.equal(await page.locator('article svg[role=img]').count(),0);
  }
 });
 await check('biodiversity expansion offline',async()=>{await page.goto(url+'/#/encyclopedia/mango');await page.getByRole('heading',{name:'Mango',exact:true}).waitFor();assert.equal(await page.locator('.ency-facts li').count(),3);assert.equal(await page.locator('.ency-safety.food').count(),1);await page.goto(url+'/#/encyclopedia/cone-snails');await page.getByRole('heading',{name:'Cone snails',exact:true}).waitFor();await page.getByText(/Potentially life-threatening envenomation/).waitFor();await page.goto(url+'/#/encyclopedia');await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kagwang');await page.getByRole('link',{name:/Philippine colugo/}).waitFor()});
 await check('encyclopedia never queries external services even online',async()=>{await context.setOffline(false);const external=[];const observe=req=>{const u=new URL(req.url());if(['http:','https:'].includes(u.protocol)&&u.origin!==new URL(url).origin)external.push(req.url())};page.on('request',observe);try{await go('Encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('nonexistent-encyclopedia-test-phrase');await page.getByText(/No bundled entries match/).waitFor();assert.equal(await page.locator('.ency-library a[href^="http"]').count(),0);await page.getByRole('textbox',{name:'Search offline encyclopedia'}).fill('kalamunggay');await page.getByRole('link',{name:/Malunggay/}).click();await page.getByRole('heading',{name:'Malunggay',exact:true}).waitFor();assert.equal(await page.locator('.ency-reader a[href^="http"]').count(),0);await page.evaluate(()=>{location.hash='#/encyclopedia/wikipedia'});await page.waitForURL('**/#/encyclopedia');await page.getByRole('heading',{name:'Encyclopedia',exact:true}).waitFor();assert.deepEqual(external,[])}finally{page.off('request',observe);await context.setOffline(true)}});
 await check('offline document import and reader',async()=>{await go('Personal Documents');await page.locator('input[type=file]').setInputFiles({name:'field-test.txt',mimeType:'text/plain',buffer:Buffer.from('Offline test document')});await page.getByRole('button',{name:'Read file'}).click();await page.getByText('Offline test document',{exact:true}).waitFor()});
 await check('legacy chat URL and offline library links work without starting chat',async()=>{
  await page.evaluate(()=>localStorage.setItem('cyberscout:chat-history',JSON.stringify([{role:'user',text:'Previously saved conversation'}])));
  await page.goto(url+'/#/chat');
  await page.waitForURL('**/#/home');
  await page.getByRole('heading',{name:'AI Chat is in development'}).waitFor();
  assert.equal(await page.getByRole('textbox',{name:'Message'}).isDisabled(),true);
  await page.getByRole('button',{name:'Open navigation'}).click();
  assert.equal(await page.locator('nav').getByRole('button',{name:'AI Chats',exact:true}).getAttribute('aria-current'),'page');
  await page.getByRole('button',{name:'Close navigation'}).click();
  assert.equal(await page.getByRole('button',{name:'Send message'}).isDisabled(),true);
  assert.equal(await page.getByText('Previously saved conversation').count(),0);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('cyberscout:chat-history'))[0].text),'Previously saved conversation');
  const references=page.getByRole('region',{name:'Offline library'});
  for(const name of ['Survival Guides','Encyclopedia','Agriculture','First Aid','Engineering & Repairs']){
   await references.getByRole('link',{name:new RegExp(name)}).click();
   await page.getByRole('heading',{name,exact:true}).waitFor();
   assert.equal(await page.locator('header button').count(),1);
   await go('AI Chats');
   await page.getByRole('heading',{name:'AI Chat is in development'}).waitFor();
  }
 });
 await check('no uncaught page errors',()=>assert.deepEqual(errors,[]));
}
try{await run()}finally{await context?.close();if(profile)await rm(profile,{recursive:true,force:true});server?.kill()}
