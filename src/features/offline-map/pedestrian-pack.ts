import rawUrl from './data/janiuay-walk.pack?url';
import manifest from './data/janiuay-walk-manifest.json';
import {compileWalkingGraph,inBounds,type RoutePoint,type WalkingData,type WalkingGraph} from './pedestrian-routing.mjs';
const bounds=manifest.bounds as WalkingData['bounds'];
let cache:Promise<{graph:WalkingGraph;data:WalkingData}>|undefined;
export const walkingCoverage=(at:RoutePoint)=>inBounds(at,bounds);
export function walkingPack(){
 if(cache)return cache;
 cache=(async()=>{
  const resp=await fetch(rawUrl);
  if(!resp.ok)throw Error('Walking package unavailable');
  const zipped=await resp.arrayBuffer();
  const sha=[...new Uint8Array(await crypto.subtle.digest('SHA-256',zipped))].map(v=>v.toString(16).padStart(2,'0')).join('');
  if(zipped.byteLength!==manifest.bytes||sha!==manifest.sha256)throw Error('Wrong walking package');
  const reader=new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  let seen=0;
  const parts:Uint8Array<ArrayBuffer>[]=[];
  for(let read=await reader.read();!read.done;read=await reader.read()){
   seen+=read.value.byteLength;
   if(seen>manifest.decodedBytes){await reader.cancel();throw Error('Oversized walking package')}
   parts.push(new Uint8Array(read.value));
  }
  if(seen!==manifest.decodedBytes)throw Error('Truncated walking package');
  const data=JSON.parse(await new Blob(parts).text()) as WalkingData;
  if(JSON.stringify(data.bounds)!==JSON.stringify(bounds)||data.sourceSha256!==manifest.sourceSha256||data.sourceDate!==manifest.sourceDate||data.nodes.length!==manifest.nodes||data.edges.length!==manifest.edges)throw Error('Wrong routing manifest');
  return {graph:compileWalkingGraph(data),data};
 })().catch(e=>{if(import.meta.env.DEV)console.warn(e);cache=undefined;throw e});
 return cache;
}
