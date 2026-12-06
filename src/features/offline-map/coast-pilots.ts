import {useEffect,useMemo,useState} from 'react';
import meta from './data/coast-pilots/manifest.json';
import {SpatialIndex,type Bounds} from './spatial-index';
type Receipt=typeof meta.packs[number];
type Coordinate=[number,number];
type Line={way:number;id:string;bounds:Bounds;path:string};
type CoastData={id:string;label:string;schema:number;license:string;source:string;sourceSha256:string;date:string;bounds:Bounds;lines:[number,Coordinate[]][]};
type Loaded={receipt:Receipt;data:CoastData;index:SpatialIndex<Line>};
const asset=import.meta.glob('./data/coast-pilots/*.pack',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
const loads=new Map<string,Promise<Loaded>>();
const xy=(a:number[]):Bounds=>[a[0],-a[3],a[2],-a[1]];
const intersects=(a:Bounds,b:Bounds)=>a[0]<=b[2]&&a[1]<=b[3]&&a[2]>=b[0]&&a[3]>=b[1];

function load(r:Receipt){
 const cached=loads.get(r.id);if(cached)return cached;
 const p=(async()=>{
  const path=asset['./data/coast-pilots/'+r.file];
  if(!path)throw Error('Missing shoreline package');
  const response=await fetch(path);
  if(!response.ok)throw Error('Could not read shoreline package');
  const zip=await response.arrayBuffer();
  const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',zip))].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(zip.byteLength!==r.size||digest!==r.sha256)throw Error('Shoreline checksum did not match');
  const reader=new Blob([zip]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  let total=0;const buffers:Uint8Array<ArrayBuffer>[]=[];
  for(let c=await reader.read();!c.done;c=await reader.read()){
   total+=c.value.byteLength;
   if(total>r.rawSize){await reader.cancel();throw Error('Oversized shoreline package')}
   buffers.push(new Uint8Array(c.value));
  }
  if(total!==r.rawSize)throw Error('Truncated shoreline package');
  const data=JSON.parse(await new Blob(buffers).text()) as CoastData;
  if(data.id!==r.id||data.label!==r.label||data.schema!==1||data.license!=='ODbL 1.0'||data.date!==meta.date||data.source!==meta.source||data.sourceSha256!==meta.sha256||JSON.stringify(data.bounds)!==JSON.stringify(r.bounds)||data.lines.length!==r.lines)throw Error('Unexpected shoreline dataset');
  const [w,s,e,n]=r.bounds;let count=0;
  const rows=data.lines.map(([way,coords],i):Line=>{
   if(!Number.isSafeInteger(way)||way<=0||coords.length<2)throw Error('Invalid coastline way');
   const b:Bounds=[Infinity,Infinity,-Infinity,-Infinity];
   let path='';
   coords.forEach(([lon,lat],i)=>{
    if(!Number.isFinite(lon)||!Number.isFinite(lat)||lon<w||lon>e||lat<s||lat>n)throw Error('Vertex is outside package area');
    b[0]=Math.min(b[0],lon);b[1]=Math.min(b[1],-lat);b[2]=Math.max(b[2],lon);b[3]=Math.max(b[3],-lat);
    const coord=lon+' '+(-lat);path+=(i?'L':'M')+coord;count++;
   });
   return {way,id:way+':'+i,bounds:b,path};
  });
  if(count!==r.vertices)throw Error('Unexpected coastline vertex count');
  return {receipt:r,data,index:new SpatialIndex(rows,row=>row.bounds,.02)};
 })().catch(e=>{loads.delete(r.id);throw e});
 loads.set(r.id,p);
 return p;
}

export function useCoastlinePilots(bounds:Bounds,enabled:boolean){
 const wanted=enabled?meta.packs.find(x=>intersects(bounds,xy(x.bounds))):undefined;
 const [state,setState]=useState<Loaded>();
 useEffect(()=>{
  if(!wanted)return;
  let current=true;
  void load(wanted).then(d=>{if(current)setState(d)}).catch(()=>{if(current)setState(undefined)});
  return()=>{current=false};
 },[wanted]);
 return useMemo(()=>{
  if(!enabled||!wanted||state?.receipt.id!==wanted.id)return;
  const paths=state.index.query(bounds);
  return paths.length?{...state,paths,frame:xy(wanted.bounds)}:undefined;
 },[enabled,wanted,state,bounds[0],bounds[1],bounds[2],bounds[3]]);
}
