import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const url=new URL(process.env.TEST_URL||'http://127.0.0.1:4179');
const server=process.env.TEST_URL?null:spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4179','--strictPort'],{stdio:'ignore',detached:true});
const articles={
 'cross-head-screwdrivers':['Phillips and Pozidriv','Bronzaclose','CC0 1.0'],
 'combination-wrenches':['Combination wrench anatomy','Ocdp','CC BY-SA 3.0'],
 'digital-caliper-anatomy':['Digital caliper anatomy','Hardyplants','CC0 1.0'],
 'impact-tool-damage':['Mushroomed impact-tool heads','Glenn McKechnie','CC BY-SA 3.0'],
 'adjustable-wrench-jaws':['Adjustable wrench jaws','Mike Peel','CC BY-SA 4.0']
};
const link=(id='')=>new URL('/#/engineering-repairs'+(id?'/'+id:''),url).href;
let browser;
try{
 let ready=false;
 for(let i=0;i<30;i++){
  try{ready=(await fetch(url)).ok}catch{}
  if(ready)break;
  await new Promise(resolve=>setTimeout(resolve,250));
 }
 if(!ready&&!process.env.TEST_URL)throw new Error('Local preview unavailable');
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox'],...(process.env.TEST_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 for(const width of [390,768,1440]){
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width===390,hasTouch:width!==1440});
  try{
   const external=[],errors=[];
   context.on('request',request=>{if(new URL(request.url()).origin!==url.origin)external.push(request.url())});
   const first=await context.newPage();first.on('pageerror',error=>errors.push(error.message));
   await first.goto(url.href);
   await first.waitForFunction(()=>!!navigator.serviceWorker.controller);
   const status=await first.evaluate(()=>new Promise(resolve=>{
    const channel=new MessageChannel();
    channel.port1.onmessage=event=>resolve(event.data);
    navigator.serviceWorker.controller.postMessage({type:'SHELL_STATUS'},[channel.port2]);
    setTimeout(()=>resolve(null),8000);
   }));
   assert.equal(status?.ready,true);
   assert.equal(status.count,status.total);
   await first.close();
   await context.setOffline(true);
   const page=await context.newPage();page.on('pageerror',error=>errors.push(error.message));
   await page.goto(link());
   await page.getByRole('heading',{level:1,name:'Engineering & Repairs'}).waitFor();
   assert.equal(await page.locator('.engineering-card').count(),Object.keys(articles).length);
   await page.getByText('More offline reference notes',{exact:true}).click();
   const oldReference=page.getByRole('button',{name:/Practical Action/});
   await oldReference.click();
   assert.equal(await oldReference.getAttribute('aria-expanded'),'true');
   const search=page.getByRole('searchbox',{name:'Search engineering and repairs'});
   await search.fill('depth rod');
   assert.equal(await page.locator('.engineering-card').count(),1);
   await page.getByRole('link',{name:/digital caliper/i}).click();
   await page.getByRole('heading',{level:1,name:'Digital caliper anatomy'}).waitFor();
   await page.getByRole('link',{name:'Engineering & Repairs',exact:true}).click();
   await search.fill('');
   await page.getByRole('button',{name:'Hand tools',exact:true}).click();
   assert.equal(await page.locator('.engineering-card').count(),3);
   await page.getByRole('button',{name:'All',exact:true}).click();
   await search.fill('jaw opening');
   await page.getByRole('link',{name:/Adjustable wrench jaws/}).waitFor();
   await search.fill('there-is-no-match');
   await page.getByText('No matching articles.').waitFor();
   for(const [id,[title,credit,license]] of Object.entries(articles)){
    await page.goto(link(id));
    await page.reload();
    await page.getByRole('heading',{level:1,name:title}).waitFor();
    const fig=page.locator('.engineering-photo');
    const info=await fig.locator('img').evaluate(async img=>{await img.decode();return {url:img.currentSrc,width:img.naturalWidth,height:img.naturalHeight,alt:img.alt}});
    assert.equal(new URL(info.url).origin,url.origin);
    assert.equal(info.width,800);
    assert(info.height>=267&&info.alt.trim());
    assert((await fig.locator('figcaption').innerText()).includes(credit));
    assert.equal(await fig.getByRole('link',{name:license,exact:true}).count(),1);
    const noOverflow=await page.locator('.engineering').evaluate(el=>el.scrollWidth<=el.clientWidth+1);
    assert(noOverflow,'Engineering article overflows at '+width);
    const heading=page.locator('#engineering-sources');
    await page.getByRole('button',{name:'Sources',exact:true}).click();
    assert(await heading.evaluate(el=>el===document.activeElement));
   }
   await page.goto(link('not-a-guide'));await page.getByRole('heading',{name:'Article not found'}).waitFor();
   assert.deepEqual(external,[]);
   assert.deepEqual(errors,[]);
   console.log('PASS Engineering: all five photos/credits and deep links, search, filter and reader rail cold offline at '+width+'px');
  }finally{await context.close()}
 }
}finally{await browser?.close();if(server?.pid)try{process.kill(-server.pid,'SIGTERM')}catch{}}
