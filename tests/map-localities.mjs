import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';

const folder=new URL('../src/features/offline-map/data/',import.meta.url);
const files=readdirSync(folder);
const rows=[0,1,2,3].flatMap(i=>{
 const parts=files.filter(n=>n.startsWith('overture-'+i+'-')).sort();
 assert(parts.length>0,'missing locality shard');
 return JSON.parse(gunzipSync(Buffer.concat(parts.map(n=>readFileSync(new URL(n,folder)))))).places;
});
assert.equal(rows.length,36874);
assert.equal(rows.filter(r=>r[1]==='PH').length,1730);
assert(!files.some(n=>n.startsWith('geonames-')));
const keys=new Set();
for(const [name,code,lon,lat,rank,pop,native,division] of rows){
 assert(name && /^[A-Z]{2}$/.test(code));
 assert(Number.isFinite(lon)&&Number.isFinite(lat)&&Math.abs(lon)<=180&&Math.abs(lat)<=90);
 assert(Number.isInteger(rank)&&rank>=0&&rank<=3);
 assert(Number.isInteger(pop)&&pop>=0);
 assert(typeof native==='string'&&typeof division==='string');
 const key=JSON.stringify([name.toLowerCase(),code,lon,lat]);
 assert(!keys.has(key),key);keys.add(key);
}
const find=(label,region='PH',sub='')=>rows.find(r=>r[0]===label&&r[1]===region&&(!sub||r[7]===sub));
assert.deepEqual(find('Bontoc','PH','Mountain Province').slice(2,4),[120.976944,17.090489]);
assert.deepEqual(find('Bontoc','PH','Southern Leyte').slice(2,4),[124.970606,10.35439]);
assert.equal(find('Tokyo','JP')[6],'東京都');
assert.equal(find('Kyiv','UA')[6],'Київ');
assert(find('São Paulo','BR')&&find('Nairobi','KE')&&find('London','GB')&&find('London','CA'));
assert(find('Hilongos')&&find('Janiuay')&&find('Talakag')&&find('Davao City'));
assert(find('Adamstown','PN')&&find('Flying Fish Cove','CX'));
console.log(rows.length+' offline locality reference records passed inventory, known-location, and format checks');
