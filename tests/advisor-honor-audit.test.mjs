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

import {honorMatches,honorMatchText} from '../assets/advisor-honors.js';
import {browseHonorAdvisors,groupAdvisorResults} from '../assets/advisor-cards.js';
test('honor filter distinguishes explicit funding scope, uncertain text and audit state',()=>{
 const count=k=>catalog.advisors.filter(a=>honorMatches(a.id,k)).length;
 assert.equal(count('verified_titles'),1361);
 assert.equal(count('reviewed_no_public_evidence'),186);
 assert.equal(count('blocked_needs_retry'),4);
 assert.equal(count('unreviewed'),0);
 for(const id of ['sysu-linliang','scut-cong-yang','bit-shi-qing'])assert(honorMatches(id,'jieqing'),id);
 assert(!honorMatches('nankai-zhang-xuebo','jieqing'));
 assert(honorMatches('nankai-zhang-xuebo','jieqing_text'));
 assert(honorMatches('nankai-zhang-xuebo','regional'));
 assert(honorMatches('sdu-wangchaoqun','overseas'));
 assert(!honorMatches('sdu-wangchaoqun','youqing'));
 assert(honorMatches('tongji-tianye','youqing'));
 assert(honorMatches('bit-shi-qing','youqing'));
 for(const id of ['bit-li-shi-lei','cau-su-wenhao','seu-qi-lei'])assert(!honorMatches(id,'jieqing'),id);
 for(const id of ['hit-loveoccult','bnu-si-bailu','tongji-zhang-junqi','pku-yang-yaodong'])assert(!honorMatches(id,'youqing'),id);
 for(const id of ['hnu-yinhuan','sdu-renzhongjing','pku-chu-mengyu','hkust-yajing-shen'])assert(!honorMatches(id,'overseas'),id);
 assert(honorMatches('sdu-yuanxianfeng','institutional'));
 assert(honorMatches('sysu-linliang','fellowship'));
 assert(!honorMatches('bit-liu-xiaoming','fellowship'));
 assert.equal(honorMatchText('sysu-linliang','jieqing').length,1);
 assert.match(honorMatchText('sysu-linliang','jieqing')[0],/杰青/);
 assert(!honorMatches('zju-gan-chunbiao','verified_titles'));
});
test('honor filter intersects school and all previous filters and group count agrees with mobile draft',()=>{
 const target=catalog.advisors.find(a=>a.id==='sdu-wangchaoqun');
 const filters={institution:target.institution,honor:'overseas'};
 const rows=browseHonorAdvisors(catalog,filters);
 assert(rows.some(a=>a.id===target.id));
 assert(rows.every(a=>a.institution===filters.institution&&honorMatches(a.id,filters.honor)));
 assert.deepEqual(groupAdvisorResults(catalog,filters).map(g=>g.advisor.id),rows.map(a=>a.id));
 assert.equal(browseHonorAdvisors(catalog,{...filters,query:'nonmatching_random_query_xyz'}).length,0);
});
