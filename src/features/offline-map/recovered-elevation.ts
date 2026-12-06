// Original Copernicus GLO-30 cells recovered from the pinned r6 pilot.
// The optional assets are bundled at build time, with no external requests.
type Block={file:string;bytes:number;sha256:string;width:number;height:number};
type Manifest={encoding:string;horizontal_crs:string;vertical_crs:string;bounds:number[];pixel_degrees:number[];width:number;height:number;block_size:number;blocks:Record<string,Block>};
const manifests=import.meta.glob('./data/elevation-r6/manifest.json',{eager:true,import:'default'}) as Record<string,unknown>;
const urls=import.meta.glob('./data/elevation-r6/*.bin',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
const manifest=manifests['./data/elevation-r6/manifest.json'] as Manifest|undefined;
const cache=new Map<string,Promise<DataView|undefined>>();
function load(b:Block):Promise<DataView|undefined>{
 const url=urls['./data/elevation-r6/'+b.file];
 if(!url)return Promise.resolve(undefined);
 const old=cache.get(url);if(old){cache.delete(url);cache.set(url,old);return old}
 const request:Promise<DataView|undefined>=(async()=>{
  const response=await fetch(url);if(!response.ok)throw Error('Block unavailable');
  const compressed=await response.arrayBuffer();
  if(compressed.byteLength!==b.bytes)throw Error('Block length mismatch');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',compressed)),v=>v.toString(16).padStart(2,'0')).join('');
  if(hash!==b.sha256)throw Error('Block checksum mismatch');
  const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const decoded=await new Response(stream).arrayBuffer();
  if(decoded.byteLength!==b.width*b.height*4)throw Error('Decoded block length mismatch');
  return new DataView(decoded);
 })().catch(()=>{if(cache.get(url)===request)cache.delete(url);return undefined});
 cache.set(url,request);if(cache.size>8)cache.delete(cache.keys().next().value!);
 return request;
}
export async function lookupRecoveredElevation(lon:number,lat:number):Promise<{covered:boolean;elevation?:number}>{
 const m=manifest;
 if(!m)return {covered:false};
 if(m.encoding!=='gzip-float32-le'||m.horizontal_crs!=='EPSG:4326'||m.vertical_crs!=='EPSG:3855 (EGM2008)'||m.width!==3600||m.height!==3600||m.block_size!==256||!Array.isArray(m.bounds)||m.bounds.length!==4||!m.bounds.every(Number.isFinite)||!Array.isArray(m.pixel_degrees)||m.pixel_degrees.length!==2||!m.pixel_degrees.every(v=>Number.isFinite(v)&&v>0))return {covered:true};
 const [west,south,east,north]=m.bounds,[sx,sy]=m.pixel_degrees;
 if(!Number.isFinite(lon)||!Number.isFinite(lat)||lon<west||lon>=east||lat<=south||lat>north)return {covered:false};
 const x=Math.floor((lon-west)/sx),y=Math.floor((north-lat)/sy);
 if(x<0||y<0||x>=m.width||y>=m.height)return {covered:true};
 const row=Math.floor(y/256),col=Math.floor(x/256),key=row+'_'+col,b=m.blocks?.[key];
 if(!b||b.file!=='block-'+key+'.bin'||!Number.isSafeInteger(b.bytes)||b.bytes<=0||!/^[0-9a-f]{64}$/.test(b.sha256)||b.width!==Math.min(256,m.width-col*256)||b.height!==Math.min(256,m.height-row*256))return {covered:true};
 const data=await load(b);
 if(!data)return {covered:true};
 const value=data.getFloat32(((y%256)*b.width+x%256)*4,true);
 return {covered:true,elevation:Number.isFinite(value)?value:undefined};
}
