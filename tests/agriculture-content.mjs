import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function readArticles(file,expectedImport){
  const raw=readFileSync(new URL('../src/features/agriculture/'+file,import.meta.url),'utf8');
  const start=raw.indexOf(' = [')+3,end=raw.lastIndexOf('];')+1;
  assert(start>=3&&end>start);
  const json=raw.slice(start,end);
  if(expectedImport)assert.match(json,/^\[\s*\.\.\.philippineFarming,/);
  return JSON.parse(expectedImport?json.replace(/^\[\s*\.\.\.philippineFarming,/,'['):json);
}
const local=readArticles('content.ts',true),philippine=readArticles('philippine-farming.ts',false);
const articles=[...philippine,...local];
assert(articles.length>=45);assert.equal(new Set(articles.map(a=>a.id)).size,articles.length);
for(const a of articles){assert.match(a.id,/^[a-z0-9-]+$/);assert(a.title&&a.description&&a.source);assert(a.sections.length>=3);assert(a.sections.every(s=>s.title&&s.body&&!/https?:\/\//.test(s.body)));assert(a.checklist.length>=3);assert(!/http:\/\//.test(a.source));}
for(const id of ['rice','sweet-potato','tomato','eggplant','ampalaya','sitaw','cucumber','squash','chili','sweet-corn']){const a=articles.find(a=>a.id===id);assert(a?.scientific);assert(a.sections.length>=6);}
console.log('PASS Agriculture article integrity: '+articles.length+' entries');
