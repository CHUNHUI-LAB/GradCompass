import assert from 'node:assert/strict';
import test from 'node:test';
import {recruitment,filterRecruitment,recruitmentCsv} from '../assets/team-recruitment.js';

test('2028 doctor recruitment does not include early contact, restricted or unknown degree',()=>{
 const rows=filterRecruitment({year:'2028'});
 assert.ok(rows.length>=5);
 assert.ok(rows.every(r=>r.status==='open'&&r.year===2028));
 assert.ok(!rows.some(r=>['tongji-tops','sjtu-ma','ecnu-sun'].includes(r.id)));
 assert.equal(filterRecruitment({year:'2028',school:'同济大学',status:''}).length,2);
 assert.equal(filterRecruitment({year:'2027',school:'同济大学',status:''}).length,0);
 assert.equal(rows.find(r=>r.id==='tongji-mias').season,'未注明');
});
test('each public evidence row is unique and has a research focus and official or owner URL',()=>{
 assert.equal(new Set(recruitment.map(r=>r.id+':'+r.year)).size,recruitment.length);
 assert.ok(recruitment.every(r=>r.direction&&r.scope&&r.checked&&new URL(r.source).protocol==='https:'));
});
test('CSV exports only filtered rows, uses BOM and escapes spreadsheet cells',()=>{
 const rows=filterRecruitment({year:'2028',school:'南京大学'});
 const csv=recruitmentCsv(rows.map(r=>({...r,notes:'=1+2,"逗号"'})));
 assert.equal(csv.charCodeAt(0),0xfeff);
 assert.equal(csv.split('\r\n').length,3);
 assert.ok(csv.includes('PRLab')&&!csv.includes('同济大学'));
 assert.ok(csv.includes('"\'=1+2,""逗号"""'));
});
