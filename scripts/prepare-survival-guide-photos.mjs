import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import sharp from 'sharp';
const folder=new URL('../src/features/survival-guides/photos/',import.meta.url);
const source=JSON.parse(await readFile(new URL('../src/features/survival-guides/photo-sources.json',import.meta.url),'utf8'));
await mkdir(folder,{recursive:true});
const headers={'User-Agent':'CyberScoutFieldDeck/0.4.0 (offline educational guide photo packaging; https://github.com/rreno1/pesotesting)'};
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const fetchSafe=async(url)=>{for(let attempt=0;attempt<3;attempt++){await wait(1100);const r=await fetch(url,{headers,signal:AbortSignal.timeout(18000)});if(r.ok)return r;if(r.status!==429&&r.status!==503)throw Error('HTTP '+r.status);if(attempt===2)throw Error('HTTP '+r.status);const seconds=Number(r.headers.get('retry-after'));await r.body?.cancel();await wait(Math.max(12000*(attempt+1),Math.min(60000,Number.isFinite(seconds)?seconds*1000:0)))}throw Error('Photo request failed')};
const metadata=async(item)=>{if(item.license!=='verify')return item;const q=new URLSearchParams({action:'query',format:'json',prop:'imageinfo',iiprop:'extmetadata',titles:'File:'+item.file});const r=await fetchSafe('https://commons.wikimedia.org/w/api.php?'+q);const j=await r.json();const m=Object.values(j.query.pages)[0]?.imageinfo?.[0]?.extmetadata;const l=m?.LicenseShortName?.value||'',u=m?.LicenseUrl?.value||'';if(!['CC BY 2.0','CC BY 3.0','CC BY 4.0','CC BY-SA 2.0','CC BY-SA 3.0','CC BY-SA 4.0','CC0 1.0'].includes(l)||new URL(u).hostname!=='creativecommons.org')throw Error('unverified license');return {...item,license:l,licenseUrl:u}};
const results=[];
for(let start=0;start<source.length;start+=1){await Promise.all(source.slice(start,start+1).map(async item=>{try{
 const entry=await metadata(item);const name=item.file.replaceAll(' ','_');const hash=createHash('md5').update(name).digest('hex');const path=hash[0]+'/'+hash.slice(0,2)+'/'+encodeURIComponent(name);
 let response;try{response=await fetchSafe('https://upload.wikimedia.org/wikipedia/commons/thumb/'+path+'/960px-'+encodeURIComponent(name))}catch(e){if(String(e.message).includes('429'))throw e;response=await fetchSafe('https://upload.wikimedia.org/wikipedia/commons/'+path)}
 if(!response.headers.get('content-type')?.startsWith('image/'))throw Error('not an image');const bytes=Buffer.from(await response.arrayBuffer());if(bytes.length>25*1024*1024)throw Error('source too large');
 const out=await sharp(bytes,{limitInputPixels:80000000}).rotate().resize({width:1200,height:1000,fit:'inside',withoutEnlargement:true}).webp({quality:76}).toBuffer();
 await writeFile(new URL(item.id+'.webp',folder),out);results.push(entry);console.log('GUIDE PHOTO '+item.id+' '+out.length+' bytes');
 }catch(e){await rm(new URL(item.id+'.webp',folder),{force:true});console.warn('GUIDE PHOTO unavailable '+item.id+': '+e.message)}}))}
results.sort((a,b)=>a.id.localeCompare(b.id));await writeFile(new URL('available.json',folder),JSON.stringify(results));
console.log('GUIDE PHOTO SUMMARY '+results.length+'/'+source.length);
const guideIds=source.slice(0,17).map(p=>p.id);const coverIds=new Set(results.map(p=>p.id));const missing=guideIds.filter(id=>!coverIds.has(id));if(missing.length)throw Error('Missing required real-photo guide covers: '+missing.join(', '));console.log('GUIDE COVER CHECK '+guideIds.length+'/'+guideIds.length+' real photo covers packaged');
if(results.length!==source.length)throw Error('Guide photo packaging incomplete: '+source.filter(p=>!coverIds.has(p.id)).map(p=>p.id).join(', '));
