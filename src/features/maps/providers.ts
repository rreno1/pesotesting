import type {StyleSpecification} from 'maplibre-gl';
const STYLE=import.meta.env.VITE_MAP_STYLE_URL||'https://tiles.openfreemap.org/styles/liberty';
let styleRequest:Promise<StyleSpecification>|undefined;
let styleFetchedAt=0;
let styleController:AbortController|undefined;
export function cancelPendingMapStyle(){if(styleController&&!styleFetchedAt){styleController.abort();styleController=undefined;styleRequest=undefined;}}
export function prepareMapStyle(){
 if(styleRequest&&(!styleFetchedAt||Date.now()-styleFetchedAt<300000))return styleRequest;
 styleFetchedAt=0;
 const controller=new AbortController();styleController=controller;
 styleRequest=fetch(STYLE,{signal:AbortSignal.any([controller.signal,AbortSignal.timeout(22000)]),cache:'default',credentials:'omit'}).then(async r=>{if(!r.ok)throw Error('Map style unavailable');const style=await r.json() as StyleSpecification;if(style.version!==8||!Array.isArray(style.layers)||!style.sources)throw Error('Invalid map style');if(styleController===controller){styleFetchedAt=Date.now();styleController=undefined;}return style;}).catch(e=>{if(styleController===controller){styleController=undefined;styleRequest=undefined;}throw e});
 return styleRequest;
}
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
 const q=new URLSearchParams({f:'json',where:'1=1',geometry:JSON.stringify({x:p.lon,y:p.lat,spatialReference:{wkid:4326}}),geometryType:'esriGeometryPoint',inSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:'brgy_name,reg_name,prov_name,city_name,psgc_10d',returnGeometry:'false'});
 const r=await json<{error?:unknown;features?:{attributes?:{brgy_name?:string;reg_name?:string;prov_name?:string;city_name?:string;psgc_10d?:string}}[]}>(PSA+'?'+q,signal);if(r.error)throw Error('Boundary lookup unavailable');
 const matches=r.features||[];const match=matches[0]?.attributes;return matches.length===1&&typeof match?.brgy_name==='string'&&match.brgy_name.trim()?match:null;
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

export async function dpwhRoads(p:Point,signal:AbortSignal){
 if(!validPoint(p))throw Error('Invalid location');
 const delta=0.025,lonDelta=delta/Math.max(0.1,Math.cos(p.lat*Math.PI/180));
 const geometry=[p.lon-lonDelta,p.lat-delta,p.lon+lonDelta,p.lat+delta].join(',');
 const q=new URLSearchParams({f:'geojson',where:'1=1',geometry,geometryType:'esriGeometryEnvelope',inSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:'OBJECTID',returnGeometry:'true',outSR:'4326',resultRecordCount:'500'});
 const r=await json<import('geojson').FeatureCollection&{exceededTransferLimit?:boolean;properties?:{exceededTransferLimit?:boolean}}>('https://services1.arcgis.com/IwZZTMxZCmAmFYvF/ArcGIS/rest/services/Road_Classification/FeatureServer/1/query?'+q,signal);
 if(r.type!=='FeatureCollection'||!Array.isArray(r.features)||r.exceededTransferLimit||r.properties?.exceededTransferLimit||r.features.length>=500)throw Error('Road coverage incomplete');
 return r;
}
export async function routeBetween(a:Point,b:Point,mode:'car'|'foot',signal:AbortSignal){
 if(!validPoint(a)||!validPoint(b)||distance(a,b)<10)throw Error('Choose distinct points');
 const configured=mode==='car'?import.meta.env?.VITE_MAP_CAR_ROUTE_URL:import.meta.env?.VITE_MAP_WALK_ROUTE_URL;
 const url=(configured||('https://routing.openstreetmap.de/routed-'+mode+'/route/v1/driving')).replace(/\/$/,'');
 const response=await json<{code?:string;routes?:{distance:number;duration:number;geometry:import('geojson').LineString}[];waypoints?:{distance:number}[]}>(url+'/'+a.lon+','+a.lat+';'+b.lon+','+b.lat+'?overview=full&geometries=geojson&steps=false&alternatives=false',signal);
 const route=response.routes?.[0];
 if(response.code!=='Ok'||!route||route.geometry?.type!=='LineString'||route.geometry.coordinates.length<2||!Number.isFinite(route.distance)||!Number.isFinite(route.duration)||response.waypoints?.length!==2||response.waypoints.some(w=>!Number.isFinite(w.distance)||w.distance>100))throw Error('No reliable mapped connection');
 if(route.geometry.coordinates.some(([lon,lat])=>!validPoint({lat,lon})))throw Error('Invalid route geometry');
 return route;
}
