import {defineConfig} from 'vite';
export default defineConfig({plugins:[{name:'cyberscout-offline-shell',apply:'build',enforce:'post',generateBundle(_,bundle){
 const paths=['/','/index.html','/manifest.webmanifest','/icon.svg',...Object.keys(bundle).filter(n=>['.js','.css','.mjs','.wasm','.woff','.woff2'].some(ext=>n.endsWith(ext))).map(n=>'/'+n)];
 const version='cyberscout-shell-'+Object.keys(bundle).join('|').split('').reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),0).toString(36);
 const source=[
 'const CACHE='+JSON.stringify(version)+';const ASSETS='+JSON.stringify([...new Set(paths)])+';',
 "self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));",
 "self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cyberscout-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));",
 "self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;if(r.mode==='navigate'&&u.pathname==='/'){e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match('/index.html')).then(x=>x||Response.error())));return}if(ASSETS.includes(u.pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(x=>x||fetch(r)));}});"
 ].join(String.fromCharCode(10));
 this.emitFile({type:'asset',fileName:'sw.js',source});
}}]});