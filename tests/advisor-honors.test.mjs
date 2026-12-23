import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {honorRecords,renderHonorBadges,renderHonorSection} from '../assets/advisor-honors.js';
import {renderAdvisorCard} from '../assets/advisor-cards.js';
const catalog=JSON.parse(fs.readFileSync(new URL('../data/catalog.json',import.meta.url),'utf8'));
const byId=new Map(catalog.advisors.map(a=>[a.id,a]));
test('honors join to existing advisor IDs with per-claim provenance and distinct categories',()=>{
 for(const [id,record] of Object.entries(honorRecords)){
  assert(byId.has(id),id);assert.match(record.checkedDate,/^\d{4}-\d{2}-\d{2}$/);assert.equal(new URL(record.source).protocol,'https:');
  const seen=new Set;for(const h of record.items){assert(!seen.has(h.label));seen.add(h.label);assert(h.label);assert(['national','regional','institution','society','international'].includes(h.category));assert.equal(h.checkedDate,record.checkedDate);assert.equal(new URL(h.url).protocol,'https:');assert(h.year===null||Number.isInteger(h.year));}
 }
 assert(honorRecords['sdu-wangchaoqun'].items.some(it=>it.label.includes('海外')));
 assert(honorRecords['nankai-zhang-xuebo'].items.some(it=>it.category==='regional'&&it.label.includes('天津市杰出青年')));
 assert(!honorRecords['sdu-bailu'].items.some(it=>it.category==='national'));
});
test('card and detail display verified labels, source links, and distinct unreviewed states',()=>{
 const id='tongji-fan-rui';const html=renderAdvisorCard({advisor:byId.get(id),opportunities:[]},{catalog,profiles:new Map,profileState:'ready'});
 assert.match(html,/国家级高层次青年人才/);assert.match(renderHonorSection(id),/国家优秀青年科学基金获得者/);assert.match(renderHonorSection(id),/核验来源/);assert.match(renderHonorSection(id),/rel="noopener noreferrer"/);
 assert.match(renderHonorSection('bnu-huang-shisheng'),/未核到明确公开/);assert.equal(renderHonorBadges('bnu-huang-shisheng'),'');assert.match(renderHonorSection('nonexistent'),/尚未专项核查/);
 assert.match(renderHonorSection('sysu-linliang'),/杰青/);assert.match(renderHonorSection('sysu-linliang'),/IEEE Fellow/);
});
