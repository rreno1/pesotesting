import {useEffect,useMemo,useState} from 'react';
import receipt from './data/region-roads/manifest.json';
import {SpatialIndex,type Bounds} from './spatial-index';

type Region=typeof receipt.packs[number];
type Road=[number,string,number,number[],string,string,string,string];
type Data={key:string;label:string;bounds:Bounds;sourceSha256:string;license:string;lines:Road[]};
type Line={id:string;path:string;kind:number;bounds:Bounds};
type Loaded={meta:Region;data:Data;index:SpatialIndex<Line>};
const urls=import.meta.glob('./data/region-roads/*.roads.gz',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
const pending=new Map<string,Promise<Loaded>>();
const frame=(b:number[]):Bounds=>[b[0],-b[3],b[2],-b[1]];
const intersects=(a:Bounds,b:Bounds)=>a[0]<=b[2]&&a[1]<=b[3]&&a[2]>=b[0]&&a[3]>=b[1];
const hex=(buf:ArrayBuffer)=>Array.from(new Uint8Array(buf),n=>n.toString(16).padStart(2,'0')).join('');

async function build(meta:Region):Promise<Loaded>{
 const url=urls['./data/region-roads/'+meta.file];
 if(!url)throw Error('Missing road pack');
 const response=await fetch(url);
 if(!response.ok)throw Error('Road pack unavailable');
 const body=await response.arrayBuffer();
 if(body.byteLength!==meta.size||hex(await crypto.subtle.digest('SHA-256',body))!==meta.sha256)throw Error('Invalid road pack digest');
 const stream=new Blob([body]).stream().pipeThrough(new DecompressionStream('gzip'));
 const reader=stream.getReader();
 const fragments:Uint8Array<ArrayBuffer>[]=[];let bytes=0;
 for(let item=await reader.read();!item.done;item=await reader.read()){
  bytes+=item.value.byteLength;
  if(bytes>meta.rawSize){await reader.cancel();throw Error('Invalid road pack size');}
  fragments.push(new Uint8Array(item.value));
 }
 if(bytes!==meta.rawSize)throw Error('Incomplete road pack');
 const data=JSON.parse(await new Blob(fragments).text()) as Data;
 if(data.key!==meta.key||data.label!==meta.label||data.sourceSha256!==receipt.sourceSha256||data.license!=='ODbL 1.0'
  ||JSON.stringify(data.bounds)!==JSON.stringify(meta.bounds)||!Array.isArray(data.lines)||data.lines.length!==meta.lines)throw Error('Invalid road pack manifest');
 const exact=frame(meta.bounds);
 const rows=data.lines.map(([kind,,way,loc],i):Line=>{
  if(![0,1,2].includes(kind)||!Number.isSafeInteger(way)||way<=0||!Array.isArray(loc)||loc.length<4||loc.length%2)throw Error('Invalid road feature');
  const bounds:Bounds=[Infinity,Infinity,-Infinity,-Infinity];let path='';
  for(let j=0;j<loc.length;j+=2){
    const x=loc[j],y=-loc[j+1];
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<exact[0]||x>exact[2]||y<exact[1]||y>exact[3])throw Error('Road vertex outside source window');
    bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
    path+=(j?'L':'M')+x+' '+y;
  }
  return {id:way+':'+i,path,kind,bounds};
 });
 return {meta,data,index:new SpatialIndex(rows,r=>r.bounds,.01)};
}

function load(meta:Region){
 const old=pending.get(meta.key);if(old)return old;
 const work=build(meta).catch(err=>{pending.delete(meta.key);throw err;});pending.set(meta.key,work);
 // Current release has three packs; retain at most three decoded windows as coverage expands.
 if(pending.size>3)pending.delete(pending.keys().next().value!);
 return work;
}

export function useRegionalRoads(bounds:Bounds,enabled:boolean){
 const key=enabled?receipt.packs.find(x=>intersects(bounds,frame(x.bounds)))?.key:undefined;
 const [pack,setPack]=useState<Loaded>();
 useEffect(()=>{
  if(!key)return;
  const wanted=receipt.packs.find(p=>p.key===key);
  if(!wanted)return;
  let active=true;void load(wanted).then(result=>{if(active)setPack(result);}).catch(()=>{if(active)setPack(undefined);});
  return()=>{active=false;};
 },[key]);
 return useMemo(()=>pack&&pack.meta.key===key?{...pack,paths:pack.index.query(bounds)}:undefined,[pack,key,bounds[0],bounds[1],bounds[2],bounds[3]]);
}
