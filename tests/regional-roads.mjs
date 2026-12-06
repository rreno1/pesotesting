import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const base=process.env.TEST_URL??'http://127.0.0.1:4199';
const testCorruption=base.startsWith('http://');
const browser=await chromium.launch({
 headless:true,executablePath:process.env.CHROMIUM_PATH??'/tmp/chromium',args:['--no-sandbox'],
 ...(!testCorruption&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})
});
const checks=[
 ['bontoc',17.057001,121.002544,205],
 ['janiuay',10.986437,122.479881,747],
 ['talakag',8.255774,124.573735,352]
];
const openMap=async p=>{
 await p.goto(base+'/#/maps');
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
};
const visit=async(p,lat,lon)=>{
 const search=p.getByRole('combobox',{name:'Find a city or mapped street'});
 await search.fill(lat+', '+lon);await p.getByRole('option',{name:/WGS84 · latitude, longitude/}).click();
 const display=p.locator('.offline-map-canvas');
 await p.waitForFunction(([a,b])=>{
  const [x,y,w,h]=document.querySelector('.offline-map-canvas').getAttribute('viewBox').split(' ').map(Number);
  return Math.abs(x+w/2-b)<1e-7&&Math.abs(y+h/2+a)<1e-7;
 },[lat,lon]);
 return display;
};
try{
 for(const width of [390,768,1440]){
  const ctx=await browser.newContext({viewport:{width,height:840},hasTouch:width!==1440,acceptDownloads:true});
  const external=[];ctx.on('request',r=>{if(r.url().startsWith('http')&&new URL(r.url()).origin!==new URL(base).origin)external.push(r.url())});
  let p=await ctx.newPage();await openMap(p);
  const online={};
  for(const [key,lat,lon] of checks){
   const t=Date.now();await visit(p,lat,lon);
   const group=p.locator('[data-layer=regional-roads][data-pack="'+key+'"]');
   await group.waitFor({state:'attached'});
   online[key]=await group.locator('path.offline-map-road').evaluateAll(v=>v.map(e=>e.getAttribute('d')));
   assert(online[key].some(s=>s.length>20),key);
   assert.equal(await p.locator('[data-layer=philippine-streets]').count(),0);
   console.log(width,key,'online pick ms',Date.now()-t);
  }
  await p.close();await ctx.setOffline(true);p=await ctx.newPage();await openMap(p);
  for(const [key,lat,lon,count] of checks){
   const t=Date.now();await visit(p,lat,lon);
   const layer=p.locator('[data-layer=regional-roads][data-pack="'+key+'"]');
   await layer.waitFor({state:'attached'});
   assert.deepEqual(await layer.locator('path.offline-map-road').evaluateAll(v=>v.map(e=>e.getAttribute('d'))),online[key]);
   const dl=p.waitForEvent('download');await p.getByRole('button',{name:'Source data',exact:true}).click();const d=await dl;
   assert.equal(d.suggestedFilename(),key+'-regional-roads-odbl.json');
   const snapshot=JSON.parse(await readFile(await d.path(),'utf8'));
   assert.equal(snapshot.regional.license,'ODbL 1.0');assert.equal(snapshot.regional.lines.length,count);
   assert.equal(snapshot.localPreview,null);
   console.log(width,key,'offline pick and export ms',Date.now()-t);
  }
  await visit(p,8.33,124.61);
  assert.equal(await p.locator('[data-layer=regional-roads]').count(),0);
  assert.deepEqual(external,[]);
  if(testCorruption&&width===390){
   await p.evaluate(async()=>{
    for(const key of await caches.keys()){
     const c=await caches.open(key);
     for(const req of await c.keys())if(new URL(req.url).pathname.includes('bontoc.roads-')){
      const prior=await c.match(req);const body=new Uint8Array(await prior.arrayBuffer());
      body[0]^=16;await c.put(req,new Response(body,{headers:{'Content-Type':'application/gzip'}}));return;
     }
    }
    throw Error('The Bontoc cache entry was not found.');
   });
   await p.close();p=await ctx.newPage();await openMap(p);await visit(p,17.057001,121.002544);
   await p.getByText('Detailed road coverage unavailable',{exact:true}).waitFor();
   assert.equal(await p.locator('[data-layer=regional-roads]').count(),0);
   await visit(p,10.986437,122.479881);
   await p.locator('[data-layer=regional-roads][data-pack=janiuay]').waitFor({state:'attached'});
   console.log('Invalid Bontoc digest rejected without breaking the Janiuay pack.');
  }
  await ctx.close();
 }
}finally{await browser.close();}
