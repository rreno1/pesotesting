import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const base=process.env.TEST_URL||'http://127.0.0.1:4178';
const server=process.env.TEST_URL?null:spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4178','--strictPort'],{stdio:'ignore'});
let browser;
try{
 let ready=false;
 for(let attempts=0;attempts<30&&!ready;attempts++){
  try{ready=(await fetch(base)).ok}catch{}
  if(!ready)await new Promise(resolve=>setTimeout(resolve,350));
 }
 assert(ready,'Expected a running build');
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 const fixtures=[
  ['survival-guides/typhoon','Survival Guides','guide-section-0'],
  ['encyclopedia/philippine-eagle','Encyclopedia','ency-section-0'],
  ['agriculture/pechay','Agriculture','agriculture-step-0'],
 ];
 const sidebar=page.getByRole('navigation',{name:'Main navigation'});
 const toc=page.getByRole('navigation',{name:'On this page'});
 const rail=page.locator('.editorial-rail');
 const article=page.locator('.editorial-body');
 const menu=page.getByRole('button',{name:'Open navigation'});
 const action=page.getByRole('region',{name:'Immediate actions'});
 const widthCheck=()=>page.locator('main').evaluate(el=>el.scrollWidth<=el.clientWidth+1);
 for(const [route,navName,id] of fixtures){
  await page.goto(new URL('/#/'+route,base).href);
  await toc.waitFor();
  assert(await sidebar.isVisible());
  assert.equal(await sidebar.getByRole('button',{name:navName}).getAttribute('aria-current'),'page');
  assert(!(await menu.isVisible()));
  assert(await widthCheck());
  assert(await page.getByText('RR:CyberScout Field Deck',{exact:true}).isVisible());
  const [left,body,right]=await Promise.all([sidebar.boundingBox(),article.boundingBox(),rail.boundingBox()]);
  assert(left.x+left.width<body.x&&body.x+body.width<right.x,'Expected navigation, article, then right rail');
  assert.equal(await rail.evaluate(el=>getComputedStyle(el).position),'sticky');
  const first=toc.getByRole('button').first();
  await first.focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.id),id);
  const mainBox=await page.locator('main').boundingBox();
  const target=await page.locator('#'+id).boundingBox();
  assert(target.y>=mainBox.y+50&&target.y<mainBox.y+170,'Section should be visible under the sticky toolbar');
 }
 console.log('PASS shared right rail, persistent left navigation, author and keyboard TOC on all three desktop readers');

 await page.goto(base+'/#/survival-guides/typhoon');
 await action.waitFor();
 assert.equal(await action.evaluate(el=>getComputedStyle(el).borderLeftColor),'rgb(242, 189, 104)');
 assert.equal(await action.locator('h2').evaluate(el=>getComputedStyle(el).color),'rgb(242, 189, 104)');
 await page.locator('main').evaluate(el=>el.scrollTo(0,1050));
 const before=await rail.boundingBox();
 await page.locator('main').evaluate(el=>el.scrollBy(0,550));
 const after=await rail.boundingBox();
 assert(Math.abs(before.y-after.y)<=1,'Right rail should stay put while reading a tall guide');
 assert(await rail.evaluate(el=>el.scrollHeight>el.clientHeight),'Long right rail should have independent scrolling');
 assert(await sidebar.isVisible());
 console.log('PASS tall article scrolling and amber Immediate actions');

 for(const width of [1024,1023,768,390]){
  await page.setViewportSize({width,height:844});
  assert(await widthCheck(),'No horizontal overflow at '+width);
  assert.equal(await sidebar.isVisible(),width>=1024);
  assert.equal(await menu.isVisible(),width<1024);
  const [block,tocBox,body]=await Promise.all([action.boundingBox(),toc.boundingBox(),article.boundingBox()]);
  if(width>=1024)assert(block.x>body.x);
  else assert(block.y+block.height<=tocBox.y&&tocBox.y+tocBox.height<=body.y);
 }
 await menu.focus();
 await page.keyboard.press('Enter');
 const drawer=page.getByRole('dialog',{name:'Navigation'});
 assert(await drawer.isVisible());
 assert.equal(await menu.getAttribute('aria-expanded'),'true');
 await page.keyboard.press('Escape');
 await drawer.waitFor({state:'hidden'});
 await page.waitForFunction(()=>document.activeElement.getAttribute('aria-label')==='Open navigation');
 await menu.click();
 await drawer.getByRole('button',{name:'Encyclopedia',exact:true}).click();
 await page.waitForURL('**/#/encyclopedia');
 await drawer.waitFor({state:'hidden'});
 console.log('PASS tablet/desktop breakpoint and mobile content order, Escape and menu navigation');

 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.evaluate(()=>new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>reject(new Error('Offline app did not finish caching')),8000);
  const channel=new MessageChannel();
  channel.port1.onmessage=e=>{clearTimeout(timeout);e.data?.ready?resolve():reject(new Error('Offline app cache is incomplete'))};
  navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[channel.port2]);
 }));
 await context.setOffline(true);
 await page.setViewportSize({width:1280,height:900});
 for(const [route] of fixtures){
  await page.goto(base+'/#/'+route);
  await page.reload();
  await toc.waitFor();
  assert(await sidebar.isVisible());
  assert.equal(await rail.evaluate(el=>getComputedStyle(el).position),'sticky');
 }
 assert.deepEqual(errors,[]);
 console.log('PASS offline cold reload preserves all three reader layouts');
}finally{
 await browser?.close();
 server?.kill();
}
