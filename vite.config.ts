import {defineConfig} from 'vite';
export default defineConfig({plugins:[{name:'cyberscout-offline-shell',apply:'build',enforce:'post',generateBundle(_,bundle){
const assets=['/index.html','/manifest.webmanifest','/icon-192.png','/icon-512.png','/brand-horizontal.png','/brand-stacked.png',...Object.keys(bundle).filter(n=>n!=='index.html'&&n!=='sw.js').map(n=>'/'+n)];
const cache='cyberscout-shell-'+Date.now().toString(36)+'-'+Object.keys(bundle).join('|').split('').reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),0).toString(36);
const source=[
'const CACHE='+JSON.stringify(cache)+';const ASSETS='+JSON.stringify([...new Set(assets)])+';const ASSET_SET=new Set(ASSETS);',
"self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{for(let i=0;i<ASSETS.length;i+=12)await c.addAll(ASSETS.slice(i,i+12).map(p=>new Request(p,{cache:/^\\/assets\\/.*-[\\w-]{8,}\\./.test(p)?'default':'reload'})))}).then(()=>self.skipWaiting())));",
// Remove obsolete downloaded assets without touching user data or other applications' caches.
"async function retireDownloads(){const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('cyberscout-map-data-')).map(key=>caches.delete(key)))}",
"self.addEventListener('activate',e=>e.waitUntil(retireDownloads().catch(()=>{}).then(()=>caches.keys()).then(keys=>{const older=keys.filter(k=>k.startsWith('cyberscout-shell-')&&k!==CACHE);return Promise.all(older.map(k=>caches.delete(k)))}).then(()=>self.clients.claim())));",
"self.addEventListener('message',e=>{if(e.data?.type==='SHELL_STATUS'&&e.ports[0])e.waitUntil(caches.open(CACHE).then(async c=>{const keys=new Set((await c.keys()).map(r=>new URL(r.url).pathname));const count=ASSETS.filter(p=>keys.has(p)).length;e.ports[0].postMessage({type:'SHELL_STATUS',ready:count===ASSETS.length,count,total:ASSETS.length})}).catch(()=>e.ports[0].postMessage({type:'SHELL_STATUS',ready:false}))) });",
"self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;if(r.mode==='navigate'&&u.pathname==='/'){e.respondWith(caches.open(CACHE).then(c=>c.match('/index.html',{ignoreVary:true})).then(x=>x||fetch(r)));return}if(ASSET_SET.has(u.pathname)||u.pathname.startsWith('/assets/')){e.respondWith(caches.open(CACHE).then(c=>c.match(u.pathname,{ignoreVary:true})).then(x=>x||fetch(r)));}});"
].join(String.fromCharCode(10));this.emitFile({type:'asset',fileName:'sw.js',source});
}}]});