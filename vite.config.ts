import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {defineConfig} from 'vite';
export default defineConfig({plugins:[{name:'cyberscout-offline-shell',apply:'build',enforce:'post',generateBundle(_,bundle){
function walk(dir:string):string[]{return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])}
const packaged=walk('public/maps').filter(p=>!p.endsWith('.tmp')&&!p.includes('/full/')).map(p=>encodeURI('/'+p.slice('public/'.length)));
const assets=[...packaged,'/index.html','/manifest.webmanifest','/icon.svg',...Object.keys(bundle).filter(n=>n!=='index.html'&&n!=='sw.js').map(n=>'/'+n)];
const cache='cyberscout-shell-'+Date.now().toString(36)+'-'+Object.keys(bundle).join('|').split('').reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),0).toString(36);
const source=[
'const CACHE='+JSON.stringify(cache)+';const ASSETS='+JSON.stringify([...new Set(assets)])+';',
"self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));",
"self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>{const older=keys.filter(k=>k.startsWith('cyberscout-shell-')&&k!==CACHE);return Promise.all(older.slice(0,-1).map(k=>caches.delete(k)))}).then(()=>self.clients.claim())));",
"self.addEventListener('message',e=>{if(e.data?.type==='SHELL_STATUS'&&e.ports[0])e.waitUntil(caches.open(CACHE).then(async c=>{const found=await Promise.all(ASSETS.map(p=>c.match(p,{ignoreVary:true})));e.ports[0].postMessage({type:'SHELL_STATUS',ready:found.every(Boolean),count:found.filter(Boolean).length,total:ASSETS.length})}).catch(()=>e.ports[0].postMessage({type:'SHELL_STATUS',ready:false}))) });",
"self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;if(r.mode==='navigate'&&u.pathname==='/'){e.respondWith(caches.open(CACHE).then(c=>c.match('/index.html',{ignoreVary:true})).then(x=>x||fetch(r)));return}if(u.pathname.startsWith('/maps/fonts/')&&!ASSETS.includes(u.pathname)){e.respondWith(Promise.resolve(new Response(new ArrayBuffer(0),{headers:{'Content-Type':'application/x-protobuf'}})));return}if(ASSETS.includes(u.pathname)||u.pathname.startsWith('/assets/')){e.respondWith(caches.open(CACHE).then(c=>c.match(u.pathname,{ignoreVary:true})).then(x=>x||caches.match(u.pathname,{ignoreVary:true})).then(x=>x||fetch(r)));}});"
].join(String.fromCharCode(10));this.emitFile({type:'asset',fileName:'sw.js',source});
}}]});