export type Point={lat:number;lon:number};
export type Nearby={name:string;category:string;meters:number;lat:number;lon:number;id:string};
export const MARINE='https://geo.vliz.be/geoserver/MarineRegions/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=eez_boundaries&STYLES=&TRANSPARENT=TRUE&SRS=EPSG:3857&BBOX={bbox-epsg-3857}&WIDTH=256&HEIGHT=256&FORMAT=image/png';
const PSA='https://portal.georisk.gov.ph/arcgis/rest/services/PSA/Barangay/MapServer/4/query';
const OVERPASS=import.meta.env?.VITE_MAP_OVERPASS_URL||'https://overpass-api.de/api/interpreter';
export async function json<T>(url:string,signal:AbortSignal,init:RequestInit={}):Promise<T>{
 const response=await fetch(url,{...init,signal:AbortSignal.any([signal,AbortSignal.timeout(22000)]),cache:'no-store',credentials:'omit'});if(!response.ok)throw Error('Provider unavailable');return response.json() as Promise<T>;
}
export function validPoint(p:Point){return Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=85.051129&&Math.abs(p.lon)<=180}
export function distance(a:Point,b:Point){const r=Math.PI/180;const h=Math.sin((b.lat-a.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lon-a.lon)*r/2)**2;return 6371008.8*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,h))))}
export function coordinateInput(input:string):Point|null{const m=input.trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!m)return null;const p={lat:Number(m[1]),lon:Number(m[2])};return validPoint(p)?p:null}
export async function barangayAt(p:Point,signal:AbortSignal){
 const q=new URLSearchParams({f:'json',where:'1=1',geometry:JSON.stringify({x:p.lon,y:p.lat,spatialReference:{wkid:4326}}),geometryType:'esriGeometryPoint',inSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:'brgy_name',returnGeometry:'false'});
 const r=await json<{error?:unknown;features?:{attributes?:{brgy_name?:string}}[]}>(PSA+'?'+q,signal);if(r.error)throw Error('Boundary lookup unavailable');
 const matches=r.features||[];const name=matches[0]?.attributes?.brgy_name;return matches.length===1&&typeof name==='string'&&name.trim()?name:null;
}
type Element={type:string;id:number;lat?:number;lon?:number;center?:{lat:number;lon:number};tags?:Record<string,string>};
export function nearbyResults(elements:Element[],p:Point):Nearby[]{
 const all:Nearby[]=[];
 for(const e of elements){const t=e.tags||{},lat=e.lat??e.center?.lat,lon=e.lon??e.center?.lon;if(typeof lat!=='number'||typeof lon!=='number'||!validPoint({lat,lon}))continue;
 const category=t.amenity==='hospital'||t.amenity==='clinic'||['hospital','clinic','doctors'].includes(t.healthcare)?'Medical facility':t.emergency==='assembly_point'||t.emergency==='evacuation_center'?'Assembly / evacuation point':t.amenity==='drinking_water'||t.man_made==='water_well'||t.natural==='spring'?'Mapped water source':t.amenity==='fire_station'?'Fire station':t.amenity==='police'?'Police station':null;
 if(!category)continue;const meters=distance(p,{lat,lon});if(meters>5000)continue;
 all.push({name:t.name||'Unnamed mapped feature',category,meters,lat,lon,id:e.type+'/'+e.id});
 }
 return all.sort((a,b)=>a.meters-b.meters).filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i).filter((v,i,a)=>a.slice(0,i).filter(x=>x.category===v.category).length<3);
}
export async function nearby(p:Point,signal:AbortSignal){
 if(!validPoint(p))throw Error('Invalid location');const at='(around:5000,'+p.lat+','+p.lon+')';
 const query='[out:json][timeout:15];(nwr["amenity"~"^(hospital|clinic|drinking_water|fire_station|police)$"]'+at+';nwr["healthcare"~"^(hospital|clinic|doctors)$"]'+at+';nwr["emergency"~"^(assembly_point|evacuation_center)$"]'+at+';nwr["man_made"="water_well"]'+at+';nwr["natural"="spring"]'+at+';);out center 300;';
 const r=await json<{elements?:Element[];remark?:string}>(OVERPASS,signal,{method:'POST',body:new URLSearchParams({data:query})});if(r.remark||!Array.isArray(r.elements))throw Error('Nearby results incomplete');return nearbyResults(r.elements,p);
}

export async function namriaLayer(kind:'ph_arch_baselines'|'EEZ',signal:AbortSignal){
 const base='https://services1.arcgis.com/a6ZiHo6on1rCIXAc/ArcGIS/rest/services/';
 const q=new URLSearchParams({f:'geojson',where:'1=1',outFields:'*',returnGeometry:'true',outSR:'4326'});
 const r=await json<import('geojson').FeatureCollection>(base+kind+'/FeatureServer/0/query?'+q,signal);
 if(r.type!=='FeatureCollection'||!Array.isArray(r.features)||!r.features.length||r.features.some(f=>!f.geometry))throw Error('Maritime source unavailable');
 return r;
}
