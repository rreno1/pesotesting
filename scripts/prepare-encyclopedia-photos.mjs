import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import sharp from 'sharp';
const dir=new URL('../src/features/encyclopedia/photos/',import.meta.url);
const source=JSON.parse(await readFile(new URL('../src/features/encyclopedia/photo-sources.json',import.meta.url),'utf8'));
await mkdir(dir,{recursive:true});
const headers={'User-Agent':'CyberScoutFieldDeck/0.4.0 (offline educational media; https://github.com/rreno1/pesotesting)'};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(url){for(let i=0;i<3;i++){await sleep(1300);const r=await fetch(url,{headers,signal:AbortSignal.timeout(20000)});if(r.ok)return r;if(![429,503].includes(r.status)||i===2)throw Error('HTTP '+r.status);const seconds=Number(r.headers.get('retry-after'));await r.body?.cancel();await sleep(Math.max(12000*(i+1),Math.min(60000,Number.isFinite(seconds)?seconds*1000:0)))}throw Error('request failed')}
const licenses=new Set(['CC BY 2.0','CC BY 2.5','CC BY 3.0','CC BY 4.0','CC BY-SA 2.0','CC BY-SA 2.5','CC BY-SA 3.0','CC BY 3.0 DE','CC BY-SA 3.0 FR','CC BY-SA 2.0 DE','CC BY-SA 4.0','CC0 1.0','Public domain','PDM']);
const results=[];
const strip=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
for(const item of source) {
  if (item.pinnedSha256) {
    const officialSources = new Set(['science.nasa.gov','eros.usgs.gov','home.nps.gov','npgallery.nps.gov','www.nps.gov','www.metmuseum.org','www.fisheries.noaa.gov']);
    const origin = item.sourceUrl ? new URL(item.sourceUrl) : null;
    if (origin && (origin.protocol !== 'https:' || !officialSources.has(origin.hostname) || origin.username || origin.password)) throw Error('Invalid official photo source for '+item.id);
    if (origin?.hostname==='www.metmuseum.org' && (!/^\/art\/collection\/search\/\d+$/.test(origin.pathname) || origin.search || origin.hash || item.license!=='CC0 1.0' || item.licenseUrl!=='https://creativecommons.org/publicdomain/zero/1.0/')) throw Error('Invalid Met Open Access photograph for '+item.id);
    if (origin?.hostname==='www.fisheries.noaa.gov' && (origin.pathname!=='/species/oceanic-whitetip-shark' || origin.search || origin.hash || item.license!=='Public domain' || item.licenseUrl!=='https://creativecommons.org/publicdomain/mark/1.0/')) throw Error('Invalid NOAA Fisheries photograph for '+item.id);
    const nasaGuidelines = item.license==='NASA media guidelines' && origin?.hostname==='science.nasa.gov' && item.licenseUrl==='https://www.nasa.gov/nasa-brand-center/images-and-media/';
    if (!/^[a-z0-9-]+$/.test(item.id) || !/^[a-f0-9]{64}$/.test(item.pinnedSha256)
      || !item.credit
      || (!nasaGuidelines && (!licenses.has(item.license) || new URL(item.licenseUrl).hostname !== 'creativecommons.org'))) {
      throw Error('Invalid pinned photograph metadata for ' + item.id);
    }
    const bytes = await readFile(new URL('../src/features/encyclopedia/pinned-photos/' + item.id + '.webp', import.meta.url));
    if (createHash('sha256').update(bytes).digest('hex') !== item.pinnedSha256
      || (await sharp(bytes).metadata()).format !== 'webp') {
      throw Error('Invalid pinned photograph file for ' + item.id);
    }
    await writeFile(new URL(item.id + '.webp', dir), bytes);
    results.push(item);
    console.log('ENCYCLOPEDIA PHOTO ' + item.id + ' ' + bytes.length + ' (pinned)');
    continue;
  }
  try{const q=new URLSearchParams({action:'query',format:'json',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'960',titles:'File:'+item.file});const r=await get('https://commons.wikimedia.org/w/api.php?'+q);const data=await r.json();const info=Object.values(data.query?.pages||{})[0]?.imageinfo?.[0];const m=info?.extmetadata;const license=item.license||m?.LicenseShortName?.value,licenseUrl=item.licenseUrl||m?.LicenseUrl?.value||(license==='Public domain'||license==='PDM'?'https://creativecommons.org/publicdomain/mark/1.0/':'');const credit=item.credit||strip(m?.Artist?.value)||strip(m?.Credit?.value);if(!licenses.has(license)||!credit||new URL(licenseUrl).hostname!=='creativecommons.org')throw Error('license or attribution not established');const name=item.file.replaceAll(' ','_');const hash=createHash('md5').update(name).digest('hex');const path=hash[0]+'/'+hash.slice(0,2)+'/'+encodeURIComponent(name);let image;try{image=await get('https://upload.wikimedia.org/wikipedia/commons/thumb/'+path+'/960px-'+encodeURIComponent(name))}catch(e){if(String(e.message).includes('429'))throw e;image=await get('https://upload.wikimedia.org/wikipedia/commons/'+path)}if(!image.headers.get('content-type')?.startsWith('image/'))throw Error('not an image');const bytes=Buffer.from(await image.arrayBuffer());if(bytes.length>25*1024*1024)throw Error('oversized image');const optimized=await sharp(bytes,{limitInputPixels:80000000}).rotate().resize({width:1000,height:850,fit:'inside',withoutEnlargement:true}).webp({quality:76}).toBuffer();await writeFile(new URL(item.id+'.webp',dir),optimized);results.push({...item,credit,license,licenseUrl});console.log('ENCYCLOPEDIA PHOTO '+item.id+' '+optimized.length)}catch(e){await rm(new URL(item.id+'.webp',dir),{force:true});console.warn('ENCYCLOPEDIA PHOTO unavailable '+item.id+': '+e.message)}}
await writeFile(new URL('available.json',dir),JSON.stringify(results));console.log('ENCYCLOPEDIA PHOTO SUMMARY '+results.length+'/'+source.length);
