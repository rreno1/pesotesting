import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import ts from 'typescript';
const source=await readFile(new URL('../src/features/maps/providers.ts',import.meta.url),'utf8');
const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
const {validPoint,distance,coordinateInput,nearbyResults,barangayAt,namriaLayer}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const p={lat:10.373,lon:124.749};
assert.deepEqual(coordinateInput('10.373, 124.749'),p);
assert.equal(coordinateInput('92, 0'),null);
assert.equal(coordinateInput('foo'),null);
assert.equal(validPoint({lat:NaN,lon:0}),false);
assert.equal(distance(p,p),0);
assert(Math.abs(distance({lat:0,lon:0},{lat:0,lon:1})-111195)<1);
const entries=[{type:'node',id:1,...p,tags:{amenity:'hospital',name:'Fixture hospital'}},{type:'node',id:1,...p,tags:{amenity:'hospital'}},{type:'way',id:2,center:{lat:10.38,lon:124.749},tags:{natural:'spring'}},{type:'node',id:3,lat:45,lon:0,tags:{amenity:'hospital'}},{type:'node',id:4,...p,tags:{amenity:'school'}}];
const results=nearbyResults(entries,p);assert.equal(results.length,2);assert.equal(results[0].name,'Fixture hospital');assert.equal(results[1].category,'Mapped water source');
const signal=new AbortController().signal;
const saved=globalThis.fetch;try{
 globalThis.fetch=async()=>new Response(JSON.stringify({features:[{attributes:{brgy_name:'Fixture barangay'}}]}));
 assert.deepEqual(await barangayAt(p,signal),{brgy_name:'Fixture barangay'});
 globalThis.fetch=async()=>new Response(JSON.stringify({features:[{attributes:{brgy_name:'A'}},{attributes:{brgy_name:'B'}}]}));
 assert.equal(await barangayAt(p,signal),null);
 globalThis.fetch=async()=>new Response(JSON.stringify({error:{message:'unavailable'}}));
 await assert.rejects(()=>barangayAt(p,signal));
 await assert.rejects(()=>namriaLayer('EEZ',signal));
}finally{globalThis.fetch=saved;}
console.log('PASS coordinate parsing, distance, candidate validation, ambiguous barangay and provider failures (mocked).');
