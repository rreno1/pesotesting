import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {compileWalkingGraph,earthDistance,walkingRoute} from '../src/features/offline-map/pedestrian-routing.mjs';
const dir=new URL('../src/features/offline-map/data/',import.meta.url);
const meta=JSON.parse(readFileSync(new URL('janiuay-walk-manifest.json',dir)));
const compressed=readFileSync(new URL('janiuay-walk.pack',dir));
assert.equal(createHash('sha256').update(compressed).digest('hex'),meta.sha256);
assert.equal(meta.bytes,compressed.length);
const decoded=gunzipSync(compressed);
assert.equal(meta.decodedBytes,decoded.length);
const data=JSON.parse(decoded);
const graph=compileWalkingGraph(data);
const vertices=graph.vertices, all=[...vertices];
assert.equal(data.nodes.length,meta.nodes);
assert.equal(data.edges.length,meta.edges);
assert.equal(data.sourceSha256,meta.sourceSha256);
const testEdges=new Set(data.edges.map(([u,v,w])=>u+'/'+v+'/'+w));
const paths=[];
function independentShortest(start,stop){
 const d=new Map([[start,0]]);
 for(let n=0;n<vertices.size;n++){
  let changed=false;
  for(const [u,v,,, ,dm] of data.edges){
   const next=(d.get(u)??Infinity)+dm;
   if(next<(d.get(v)??Infinity)){d.set(v,next);changed=true;}
  }
  if(!changed)break;
 }
 return (d.get(stop)??Infinity)/10;
}
const cases=[
  JSON.parse(readFileSync(new URL('./fixtures/janiuay-walking-case.json',import.meta.url))),
  {start:[122.5020642,10.9495138],end:[122.4971389,10.9507512],meters:910.5,sections:['S. M. Villa Street','San Pedro Street','Unnamed mapped road','Don T. Lutero Street']},
  {start:[122.5045515,10.9502264],end:[122.502724,10.9519039],meters:363,sections:['San Pedro Street','S. M. Villa Street']},
];
for(const example of cases){
 const {start,end}=example;
 const route=walkingRoute(graph,start,end);
 assert.equal(route.status,'ok');
 const independent=independentShortest(route.start.id,route.end.id);
 assert(Math.abs(route.meters-independent)<.02);
 assert(Math.abs(route.meters-example.meters)<.02);
 assert.deepEqual(route.sections.map(x=>x.label),example.sections);
 assert(route.meters>=earthDistance(start,end)-route.edges.length*.05);
 for(const e of route.edges)assert(testEdges.has(e.u+'/'+e.v+'/'+e.way));
 paths.push({distance:route.meters,streets:example.sections});
}
assert.equal(walkingRoute(graph,[0,0],all[0][1]).status,'outside');
function fake(nodes,edges){return {schema:1,profile:'walk',bounds:[0,0,1,1],nodes,edges:edges.map(([a,b,w])=>[a,b,w,'','residential',Math.round(earthDistance(nodes.find(n=>n[0]===a).slice(1),nodes.find(n=>n[0]===b).slice(1))*10)])};}
const crossing=compileWalkingGraph(fake([[1,.4,.5],[2,.6,.5],[3,.5,.4],[4,.5,.6]],[[1,2,7],[3,4,8]]));
assert.equal(walkingRoute(crossing,[.4,.5],[.5,.6]).status,'no-route');
assert.equal(walkingRoute(crossing,[.6,.5],[.4,.5]).status,'no-route');
assert.equal(walkingRoute(crossing,[.5,.5],[.6,.5]).status,'no-access-point');
console.log(JSON.stringify({verifiedNamedRouteCandidates:paths.length,examples:paths.slice(0,3)}));
