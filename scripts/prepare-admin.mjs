import {mkdir,readFile,writeFile,stat,rename,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {boundingBox,interiorPoint,contains} from '../src/core/location/polygon.mjs';
const RELEASE='v2026.4.13.0',ROOT='public/maps/admin/2023-11-06',SOURCE='https://github.com/bendlikeabamboo/barangay-boundaries-repository/releases/download/'+RELEASE+'/barangays.geojson',SHA='10606e46cd7b4b34a61f4975f3568bb3c11a48fa355cbe3c4d78c3737e0fcfa9';
const hash=b=>createHash('sha256').update(b).digest('hex');
await mkdir(ROOT,{recursive:true});
try{const m=JSON.parse(await readFile(join(ROOT,'manifest.json'),'utf8'));if(m.sourceSha===SHA&&m.format===1&&m.files.length&&(await Promise.all(m.files.map(async f=>(await stat(join(ROOT,f.name))).size===f.bytes))).every(Boolean)){console.log('Administrative dataset already prepared:',m.records);process.exit(0)}}catch{}
const raw=process.env.CYBERSCOUT_ADMIN_ARCHIVE?await readFile(process.env.CYBERSCOUT_ADMIN_ARCHIVE):await fetch(SOURCE,{signal:AbortSignal.timeout(90000)}).then(async r=>{if(!r.ok)throw Error('Boundary source unavailable: '+r.status);return Buffer.from(await r.arrayBuffer())});
if(hash(raw)!==SHA)throw Error('Barangay source checksum mismatch');
const input=JSON.parse(raw);if(input.features?.length!==42026)throw Error('Unexpected boundary feature count');
const cells=new Map(),index=[],seen=new Set(),files=[];let skipped=0;
const clean=v=>String(v??'').trim();
for(const f of input.features){
 const p=f.properties??{},g=f.geometry,code=clean(p.psgc_code),name=clean(p.psgc_name||p.ADM4_EN);
 if(!/^\d{10}$/.test(code)||!name||!g||!['Polygon','MultiPolygon'].includes(g.type)){skipped++;continue}
 const bbox=boundingBox(g);if(!bbox.every(Number.isFinite)||bbox[0]<110||bbox[2]>130||bbox[1]<3||bbox[3]>23){skipped++;continue}
 const label=interiorPoint(g);if(!label||!contains(label,g)){skipped++;continue}
 const method=clean(p.match_method||p.match_confidence),record={id:code+':'+index.length,code,name,municipality:clean(p.ADM3_EN),province:clean(p.ADM2_EN),region:clean(p.ADM1_EN),method,bbox,label,geometry:g};
 const {geometry,...summary}=record;index.push(summary);
 for(let x=Math.floor(bbox[0]);x<=Math.floor(bbox[2]);x++)for(let y=Math.floor(bbox[1]);y<=Math.floor(bbox[3]);y++){const key=x+'_'+y;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(record)}
 seen.add(code)
}
if(index.length<41000)throw Error('Unexpectedly incomplete boundary package');
async function put(name,value){const b=Buffer.from(JSON.stringify(value));await writeFile(join(ROOT,name),b);files.push({name,bytes:b.length,sha256:hash(b)})}
for(const [key,rows] of cells)await put('cell-'+key+'.json',rows);
await put('index.json',index);
const manifest={format:1,source:SOURCE,sourceSha:SHA,release:RELEASE,geometryDate:'2023-11-06',psgcDate:'2023-10-24',records:index.length,uniqueCodes:seen.size,skipped,cells:[...cells.keys()],bytes:files.reduce((n,f)=>n+f.bytes,0),files};
await writeFile(join(ROOT,'manifest.json.tmp'),JSON.stringify(manifest));await rename(join(ROOT,'manifest.json.tmp'),join(ROOT,'manifest.json'));
console.log('Administrative map:',JSON.stringify({...manifest,cells:manifest.cells.length,files:files.length}));
