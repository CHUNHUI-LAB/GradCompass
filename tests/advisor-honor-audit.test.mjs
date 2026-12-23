import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {honorAudit,honorRecords,renderHonorBadges,renderHonorSection} from '../assets/advisor-honors.js';
const catalog=JSON.parse(fs.readFileSync(new URL('../data/catalog.json',import.meta.url),'utf8'));
test('full audit exactly covers frozen catalog, with distinct review outcomes and public source links',()=>{
 const ids=catalog.advisors.map(a=>a.id);
 const merged=[...Object.keys(honorAudit),...Object.keys(honorRecords)];
 assert.equal(merged.length,1551);
 assert.equal(new Set(merged).size,merged.length);
 assert.deepEqual(merged.sort(),ids.sort());
 const counts={};
 for(const [id,a] of Object.entries(honorAudit)){
  counts[a.status]=(counts[a.status]||0)+1;
  assert.match(a.checkedDate,/^2026-12-2[34]$/);
  assert(a.summary.length>0,id);assert(a.sources.length>0,id);
  for(const url of a.sources)assert(['http:','https:'].includes(new URL(url).protocol),id);
  assert(!a.headline||a.status==='verified_titles',id);
 }
 assert.deepEqual(counts,{verified_titles:1346,reviewed_no_public_evidence:183,blocked_needs_retry:4});
});
test('resolved, unpublished, and twice-blocked reviews are visibly separate; original structured labels remain intact',()=>{
 assert.match(renderHonorSection('zju-cao-yanlong'),/浙江省科技创新领军人才/);
 assert.match(renderHonorSection('hkust-yajing-shen'),/青A/);
 assert.match(renderHonorSection('zju-gan-chunbiao'),/公开证据仍受限/);
 assert.match(renderHonorSection('zju-qian-hui'),/未核到明确公开/);
 assert.equal(renderHonorBadges('zju-gan-chunbiao'),'');
 assert.equal(renderHonorBadges('zju-qian-hui'),'');
 assert.match(renderHonorBadges('scut-cong-yang'),/国家杰青/);
 assert.match(renderHonorSection('tongji-fan-rui'),/国家优秀青年科学基金获得者/);
 assert.match(renderHonorSection('zju-cao-yanlong'),/核验来源/);
});
