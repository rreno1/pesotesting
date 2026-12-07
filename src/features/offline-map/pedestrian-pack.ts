import janiuayUrl from './data/janiuay-walk.pack?url';
import janiuay from './data/janiuay-walk-manifest.json';
import bontocUrl from './data/bontoc-walk.pack?url';
import bontoc from './data/bontoc-walk-manifest.json';
import talakagUrl from './data/talakag-walk.pack?url';
import talakag from './data/talakag-walk-manifest.json';
import {compileWalkingGraph,inBounds,type RoutePoint,type WalkingData,type WalkingGraph} from './pedestrian-routing.mjs';
const packs={janiuay:{manifest:janiuay,rawUrl:janiuayUrl},bontoc:{manifest:bontoc,rawUrl:bontocUrl},talakag:{manifest:talakag,rawUrl:talakagUrl}};
type PackKey=keyof typeof packs;
const cache=new Map<PackKey,Promise<{graph:WalkingGraph;data:WalkingData}>>();
export const walkingCoverage=(at:RoutePoint)=>(Object.keys(packs) as PackKey[]).find(key=>inBounds(at,packs[key].manifest.bounds as WalkingData['bounds']));
export const walkingName=(key:PackKey)=>packs[key].manifest.name;
export function walkingPack(key:PackKey){
 const ready=cache.get(key);
 if(ready)return ready;
 const {manifest,rawUrl}=packs[key];
 const bounds=manifest.bounds as WalkingData['bounds'];
 const pending=(async()=>{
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
  if(JSON.stringify(data.bounds)!==JSON.stringify(bounds)||data.name!==manifest.name||data.source!==manifest.source||data.sourceSha256!==manifest.sourceSha256||data.sourceDate!==manifest.sourceDate||data.nodes.length!==manifest.nodes||data.edges.length!==manifest.edges)throw Error('Wrong routing manifest');
  return {graph:compileWalkingGraph(data),data};
 })().catch(e=>{if(import.meta.env.DEV)console.warn(e);cache.delete(key);throw e});
 cache.set(key,pending);
 return pending;
}
