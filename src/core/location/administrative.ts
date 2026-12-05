import type {FeatureCollection,Polygon,MultiPolygon,Point} from 'geojson';
import type {Position} from './types';
import {contains,type Bounds,type XY} from './polygon.mjs';
const ROOT='/maps/admin/2023-11-06/';
export const ADMIN_SOURCE='NAMRIA / PSA · indicative 2023 boundaries';
type Summary={id:string;code:string;name:string;municipality:string;province:string;region:string;method:string;bbox:Bounds;label:XY};
type Record=Summary&{geometry:Polygon|MultiPolygon};
type Manifest={cells:string[];records:number};
export type AdminMatch={status:'matched'|'ambiguous'|'unmapped'|'unavailable'|'outside';matches:Summary[]};
let manifest:Promise<Manifest>|undefined,index:Promise<Summary[]>|undefined;
const cells=new Map<string,Promise<Record[]>>();
const within=(p:XY,b:Bounds)=>p[0]>=b[0]&&p[0]<=b[2]&&p[1]>=b[1]&&p[1]<=b[3];
async function json<T>(file:string):Promise<T>{const c=new AbortController(),timer=setTimeout(()=>c.abort(),15000);try{const r=await fetch(ROOT+file,{signal:c.signal});if(!r.ok)throw Error('Administrative data unavailable');return await r.json() as T}finally{clearTimeout(timer)}}
function getManifest(){return manifest??=json<Manifest>('manifest.json').catch(e=>{manifest=undefined;throw e})}
function cell(key:string){let p=cells.get(key);if(!p){p=json<Record[]>('cell-'+key+'.json').catch(e=>{cells.delete(key);throw e});cells.set(key,p);if(cells.size>12)cells.delete(cells.keys().next().value!)}return p}
async function records(bounds:Bounds){const m=await getManifest(),keys=new Set(m.cells),tasks=[];for(let x=Math.floor(Math.max(110,bounds[0]));x<=Math.floor(Math.min(130,bounds[2]));x++)for(let y=Math.floor(Math.max(3,bounds[1]));y<=Math.floor(Math.min(23,bounds[3]));y++){const k=x+'_'+y;if(keys.has(k))tasks.push(cell(k))}const found=(await Promise.all(tasks)).flat();return [...new Map(found.map(r=>[r.id,r])).values()]}
export function inPhilippines(p:Position){return p.lon>=116&&p.lon<=127&&p.lat>=4&&p.lat<=21}
export async function locateAdministrative(p:Position):Promise<AdminMatch>{
 if(!inPhilippines(p))return {status:'outside',matches:[]};
 try{const xy:XY=[p.lon,p.lat],rows=await records([p.lon,p.lat,p.lon,p.lat]);const byCode=new Map<string,Summary>();for(const r of rows)if(within(xy,r.bbox)&&contains(xy,r.geometry)){const {geometry,...summary}=r;byCode.set(r.code,summary)}
 const matches=[...byCode.values()];return {status:matches.length>1?'ambiguous':matches.length===1?'matched':'unmapped',matches};
 }catch{return {status:'unavailable',matches:[]}}
}
export function adminAddress(a:Summary){return [a.municipality,a.province,a.region,'Philippines'].filter(Boolean).join(', ')}
export function adminDescription(a:AdminMatch){if(a.status==='matched'){const p=a.matches[0];return p.name+', '+adminAddress(p)+' (PSGC '+p.code+'; indicative 2023 boundary'+(p.method==='exact'?'':'; non-exact name/code match')+')'}if(a.status==='ambiguous')return 'Overlapping indicative barangay boundaries: '+a.matches.map(p=>p.name+' ('+p.code+')').join(' / ')+'. Exact barangay uncertain.';if(a.status==='unmapped')return 'No containing barangay in the available boundary dataset.';if(a.status==='unavailable')return 'Administrative dataset unavailable.';return ''}
export type AdminSearchResult={name:string;position:Position;zoom:number;region:string};
export async function searchAdministrative(query:string):Promise<AdminSearchResult[]>{
 const words=query.toLowerCase().replace(/[,]/g,' ').trim().split(/\s+/).filter(Boolean);if(!words.length)return [];
 try{const rows=await(index??=json<Summary[]>('index.json').catch(e=>{index=undefined;throw e}));const q=words.join(' ');const found=rows.filter(r=>words.some(w=>(r.name+' '+r.code).toLowerCase().includes(w))&&words.every(w=>(r.name+' '+r.municipality+' '+r.province+' '+r.region+' '+r.code).toLowerCase().includes(w))).sort((a,b)=>Number(b.name.toLowerCase()===q)-Number(a.name.toLowerCase()===q)||Number(b.method==='exact')-Number(a.method==='exact'));const seen=new Set<string>();const out:AdminSearchResult[]=[];for(const r of found){if(seen.has(r.code))continue;seen.add(r.code);out.push({name:r.name+', '+r.municipality+', '+r.province,position:{lon:r.label[0],lat:r.label[1]},zoom:14,region:'PSGC '+r.code});if(out.length===6)break}return out}catch{return []}
}
export async function administrativeOverlay(bounds:Bounds):Promise<{polygons:FeatureCollection<Polygon|MultiPolygon>;labels:FeatureCollection<Point>}>{
 const rows=await records(bounds);const visible=rows.filter(r=>r.bbox[0]<=bounds[2]&&r.bbox[2]>=bounds[0]&&r.bbox[1]<=bounds[3]&&r.bbox[3]>=bounds[1]);
 return {polygons:{type:'FeatureCollection',features:visible.map(r=>({type:'Feature',id:r.id,geometry:r.geometry,properties:{name:r.name,code:r.code}}))},labels:{type:'FeatureCollection',features:visible.filter(r=>within(r.label,bounds)).map(r=>({type:'Feature',id:r.id,geometry:{type:'Point',coordinates:r.label},properties:{name:r.name,code:r.code}}))}}
}
