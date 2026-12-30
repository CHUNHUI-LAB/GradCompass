import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url));
const data=JSON.parse(read('observations/young-pi-watch-20261230.json'));
const catalog=JSON.parse(read('data/catalog.json'));
const records=data.records;
const idSet=new Set(catalog.advisors.map(x=>x.id));
const sha=p=>crypto.createHash('sha256').update(read(p)).digest('hex').slice(0,12);
test('observation batch is distinct from cumulative searches and existing catalog',()=>{
 assert.equal(records.length,179);assert.equal(data.searchObservations.total,486);
 assert.equal(new Set(records.map(r=>r.id)).size,records.length);
 assert.equal(new Set(records.map(r=>r.school+'|'+r.name)).size,records.length);
 assert.equal(catalog.advisors.length,1551);
 assert.equal(records.filter(r=>r.catalogStatus==='outside').length,126);
 assert.equal(records.filter(r=>r.catalogStatus==='existing').length,53);
 assert.equal(records.filter(r=>r.region==='mainland').length,130);
 assert.equal(records.filter(r=>r.region==='hongkong').length,49);
 for(const r of records){
  assert(r.name&&r.direction&&r.researchEvidence&&r.intakeEvidence);
  assert.match(r.source,/^https?:\/\//);
  if(r.researchSource)assert.match(r.researchSource,/^https?:\/\//);
  assert.equal(r.remainingQuotaVerified,false);
  assert.equal(r.externalMastersRouteVerified,false);
  assert.equal(r.firstPersonalCohortVerified,false);
  if(r.advisorId){assert(idSet.has(r.advisorId));assert.equal(r.catalogStatus,'existing');}else assert.equal(r.catalogStatus,'outside');
 }
});
test('explicit Fall excludes joint, ambiguous and spring signals',()=>{
 const fall=records.filter(r=>r.intakeStatus==='fall');
 assert.equal(fall.length,7); assert(fall.some(r=>r.name==='刘云辉'));
 assert(!fall.some(r=>['孙陈','王鹤','弋力','卢宗青','洪耀烨 Yaoye Hong'].includes(r.name)));
 assert(records.filter(r=>r.roleStatus==='postdoc').every(r=>r.intakeStatus==='unknown'));
});
test('homepage and dependency versions point to published files',()=>{
 assert(read('index.html').toString().includes('href="./young-pi.html"'));
 const page=read('young-pi.html').toString();
 for(const x of ['young-pi.js','young-pi.css'])assert(page.includes(x+'?v='+sha('assets/'+x)));
 assert(read('assets/young-pi.js').toString().includes('young-pi-watch-20261230.json?v='+sha('observations/young-pi-watch-20261230.json')));
});

test('Jieqi Shi remains findable by Chinese name and alternate romanization without duplicating catalog',()=>{
 const record=records.find(r=>r.advisorId==='nju-shi-jieqi');
 assert(record);assert.match(record.name,/史桀绮/);
 assert(record.aliases.toLowerCase().includes('shijieqi'));
 assert.equal(record.intakeStatus,'previous');
 assert.match(record.intakeEvidence,/2027入学硕博均已满/);
 assert.equal(record.remainingQuotaVerified,false);
});
