import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {compileWalkingGraph,walkingRoute} from '../src/features/offline-map/pedestrian-routing.mjs';
const load=(name)=>read(new URL('../src/features/offline-map/data/bontoc-walk'+name,import.meta.url));
const pack=load('.pack'),manifest=JSON.parse(load('-manifest.json')),raw=gunzipSync(pack);
assert.equal(pack.length,manifest.bytes);
assert.equal(raw.length,manifest.decodedBytes);
assert.equal(createHash('sha256').update(pack).digest('hex'),manifest.sha256);
const data=JSON.parse(raw), graph=compileWalkingGraph(data);
assert.equal(data.nodes.length,manifest.nodes);
assert.equal(data.edges.length,manifest.edges);
assert.equal(data.sourceSha256,manifest.sourceSha256);
const cases=JSON.parse(read(new URL('./fixtures/bontoc-walking-cases.json',import.meta.url)));
for(const c of cases){
 const route=walkingRoute(graph,c.start,c.end);
 assert.equal(route.status,'ok');
 assert.equal(route.meters,c.meters);
 assert.deepEqual(route.sections.map(s=>s.label),c.sections);
 assert.deepEqual([route.start.id,route.end.id],[c.startId,c.endId]);
}
assert.equal(walkingRoute(graph,cases[0].start,cases[1].end).status,'no-route');
assert.equal(walkingRoute(graph,cases[0].start,[122.5045515,10.9502264]).status,'outside');
console.log('PASS Bontoc source package, exact mapped distances, component and coverage limits.');
