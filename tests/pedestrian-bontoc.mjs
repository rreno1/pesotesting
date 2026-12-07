import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {compileWalkingGraph,walkingRoute} from '../src/features/offline-map/pedestrian-routing.mjs';
const pilot=process.argv[2]??'bontoc';
assert(['bontoc','talakag'].includes(pilot));
const load=(name)=>read(new URL('../src/features/offline-map/data/'+pilot+'-walk'+name,import.meta.url));
const pack=load('.pack'),manifest=JSON.parse(load('-manifest.json')),raw=gunzipSync(pack);
assert.equal(pack.length,manifest.bytes);
assert.equal(raw.length,manifest.decodedBytes);
assert.equal(createHash('sha256').update(pack).digest('hex'),manifest.sha256);
const data=JSON.parse(raw), graph=compileWalkingGraph(data);
assert.equal(data.nodes.length,manifest.nodes);
assert.equal(data.edges.length,manifest.edges);
assert.equal(data.sourceSha256,manifest.sourceSha256);
const cases=JSON.parse(read(new URL('./fixtures/'+pilot+'-walking-cases.json',import.meta.url)));
for(const c of cases){
 const route=walkingRoute(graph,c.start,c.end);
 assert.equal(route.status,'ok');
 assert.equal(Math.round(route.meters*10),Math.round(c.meters*10));
 assert.deepEqual(route.sections.map(s=>s.label),c.sections);
 assert.deepEqual([route.start.id,route.end.id],[c.startId,c.endId]);
}
const disconnected=pilot==='talakag' ? JSON.parse(read(new URL('./fixtures/talakag-walking-disconnected.json',import.meta.url))) : {start:cases[0].start,end:cases[1].end};
assert.equal(walkingRoute(graph,disconnected.start,disconnected.end).status,'no-route');
assert.equal(walkingRoute(graph,cases[0].start,[122.5045515,10.9502264]).status,'outside');
console.log('PASS '+pilot+' package, exact mapped distances, component and coverage limits.');
