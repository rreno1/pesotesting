import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const raw=readFileSync(new URL('../src/features/agriculture/content.ts',import.meta.url),'utf8');
const start=raw.indexOf(' = [')+3,end=raw.lastIndexOf('];')+1;
const articles=JSON.parse(raw.slice(start,end));
assert(articles.length>=20);assert.equal(new Set(articles.map(a=>a.id)).size,articles.length);
for(const a of articles){assert.match(a.id,/^[a-z0-9-]+$/);assert(a.title&&a.description&&a.source);assert(a.sections.length>=4);assert(a.sections.every(s=>s.title&&s.body));assert(a.checklist.length>=4);assert(!JSON.stringify(a).includes('https://')&&!JSON.stringify(a).includes('http://'));}
for(const id of ['rice','sweet-potato','tomato','eggplant','ampalaya','sitaw','cucumber','squash','chili','sweet-corn']){const a=articles.find(a=>a.id===id);assert(a?.scientific);assert(a.sections.length>=6);}
console.log('PASS Agriculture article integrity: '+articles.length+' entries');
