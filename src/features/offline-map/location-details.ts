// Optional, release-bundled, spatially indexed location data. No external requests.
type Ring=number[][];
type Polygon=Ring[];
type Area={address:string;polygons:Polygon[]};
type AreaTile={source:string;areas:Area[]};
type DemTile={source:string;datum:'EGM2008';west:number;north:number;step:number;width:number;height:number;values:(number|null)[]};
export type LocationDetails={address?:string;elevation?:number};
const assets=import.meta.glob('./data/location/*.json',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
const pending=new Map<string,Promise<unknown>>();
function load<T>(key:string):Promise<T|undefined>{
 const url=assets['./data/location/'+key+'.json'];if(!url)return Promise.resolve(undefined);
 let entry=pending.get(key);if(!entry){entry=fetch(url).then(r=>r.ok?r.json():undefined).catch(()=>undefined);pending.set(key,entry);if(pending.size>12)pending.delete(pending.keys().next().value!);}
 return entry as Promise<T|undefined>;
}
function inRing(lon:number,lat:number,ring:Ring):boolean{
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [x,y]=ring[i],[a,b]=ring[j];
  if((y>lat)!==(b>lat)&&lon<(a-x)*(lat-y)/(b-y)+x)inside=!inside;
 }return inside;
}
export async function lookupLocation(lon:number,lat:number):Promise<LocationDetails>{
 const key=Math.floor(lat)+'_'+Math.floor(lon);
 const [admin,dem]=await Promise.all([load<AreaTile>('admin_'+key),load<DemTile>('dem_'+key)]);
 // Multiple matching areas indicate ambiguity; avoid arbitrarily assigning an address.
 const addresses=[...new Set(admin?.areas.filter(a=>a.polygons.some(p=>p.length>0&&inRing(lon,lat,p[0])&&!p.slice(1).some(r=>inRing(lon,lat,r)))).map(a=>a.address)??[])];
 let elevation:number|undefined;
 if(dem?.datum==='EGM2008'&&dem.step>0){
  const x=Math.floor((lon-dem.west)/dem.step),y=Math.floor((dem.north-lat)/dem.step);
  if(x>=0&&y>=0&&x<dem.width&&y<dem.height){const z=dem.values[y*dem.width+x];if(typeof z==='number'&&Number.isFinite(z))elevation=z;}
 }
 return {address:addresses.length===1?addresses[0]:undefined,elevation};
}
