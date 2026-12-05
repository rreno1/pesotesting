import type {FeatureCollection,Geometry,GeoJsonProperties} from 'geojson';
export type LocalMap={name:string;source:string;data:FeatureCollection<Geometry,GeoJsonProperties>};
function open():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open('cyberscout-map-packs',1);req.onupgradeneeded=()=>req.result.createObjectStore('maps');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function tx<T>(mode:IDBTransactionMode,fn:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{const d=await open();return new Promise((resolve,reject)=>{const t=d.transaction('maps',mode),r=fn(t.objectStore('maps'));t.oncomplete=()=>{d.close();resolve(r.result)};t.onerror=t.onabort=()=>{d.close();reject(t.error??Error('Map storage failed'))}})}
function record(v:unknown):v is Record<string,unknown>{return !!v&&typeof v==='object'&&!Array.isArray(v)}
export function validateMap(v:unknown):FeatureCollection<Geometry,GeoJsonProperties>{if(!record(v)||v.type!=='FeatureCollection'||!Array.isArray(v.features)||!v.features.length||v.features.length>25000)throw Error('Expected a GeoJSON FeatureCollection with 1–25,000 features.');let count=0;
function coord(c:unknown):boolean{if(!Array.isArray(c)||c.length<2||c.length>3||!c.every(n=>typeof n==='number'&&Number.isFinite(n)))return false;count++;return count<=500000&&Math.abs(c[0])<=180&&Math.abs(c[1])<=90}
function line(c:unknown,min=2):boolean{return Array.isArray(c)&&c.length>=min&&c.every(coord)}
function ring(c:unknown):boolean{if(!Array.isArray(c)||!line(c,4))return false;const first=c[0],last=c[c.length-1];return first[0]===last[0]&&first[1]===last[1]}
function polygon(c:unknown):boolean{return Array.isArray(c)&&c.length>0&&c.every(ring)}
function geometry(g:Record<string,unknown>):boolean{const c=g.coordinates;switch(g.type){case 'Point':return coord(c);case 'MultiPoint':return line(c,1);case 'LineString':return line(c);case 'MultiLineString':return Array.isArray(c)&&c.length>0&&c.every(x=>line(x));case 'Polygon':return polygon(c);case 'MultiPolygon':return Array.isArray(c)&&c.length>0&&c.every(polygon);default:return false}}
for(const f of v.features){if(!record(f)||f.type!=='Feature'||!record(f.geometry)||!geometry(f.geometry))throw Error('Invalid geometry, coordinates, nesting or size.');if(f.properties!==null&&!record(f.properties))throw Error('Invalid feature properties.')}return v as unknown as FeatureCollection<Geometry,GeoJsonProperties>}
export const readMap=()=>tx<LocalMap|undefined>('readonly',s=>s.get('active'));
export const saveMap=(m:LocalMap)=>tx('readwrite',s=>s.put(m,'active'));
export const deleteMap=()=>tx('readwrite',s=>s.delete('active'));
