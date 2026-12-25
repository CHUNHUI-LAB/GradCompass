// Public evidence only. Independent of rank, admission, funding and vacancies.
import {honorAudit} from './advisor-honor-audit.js?v=62aafb72480e';
import {escapeHTML,safeUrl} from './core.js?v=42caab1d2fdc';
const categories={national:'国家级人才／基金',regional:'省市级人才／基金',institution:'校级人才计划',society:'学会荣誉／会士',international:'国际人才／荣誉'};
const date='2026-12-23';
const item=(category,label,url,year=null,note='')=>({category,label,url,year,note,checkedDate:date});
const reviewed=(source,items)=>({checkedDate:date,source,items});
export const honorRecords={
 'tongji-fan-rui':reviewed('https://see.tongji.edu.cn/dxxyn20260922/info/1076/1714.htm',[
  item('national','国家级高层次青年人才','https://see.tongji.edu.cn/dxxyn20260922/info/1076/1714.htm',null,'学校未明确具体计划。'),
  item('national','国家优秀青年科学基金获得者','https://sh93.gov.cn/detailpage/zsjc-8095a493-a233-4d86-8a79-2618a7fbc34f.html',null,'九三学社上海市委公开报道；未注明海外类别。'),
  item('regional','上海市特聘专家','https://see.tongji.edu.cn/dxxyn20260922/info/1076/1714.htm'),
  item('regional','上海科技青年35人引领计划','https://srias.tongji.edu.cn/53/16/c17865a283414/page.htm')]),
 'tongji-tianye':reviewed('https://tops.tongji.edu.cn/info/1031/1185.htm',[
  item('national','国家自然科学基金优秀青年科学基金','https://tops.tongji.edu.cn/info/1031/1185.htm',null,'官网列项目52422215，执行期2025—2027；不推定获批年份。'),
  item('institution','青百A岗','https://umi.tongji.edu.cn/info/1061/1709.htm'),
  item('regional','上海科委扬帆人才计划','https://umi.tongji.edu.cn/info/1061/1709.htm')]),
 'sdu-wangchaoqun':reviewed('https://sucro.sdu.edu.cn/info/1015/1498.htm',[
  item('national','国家自然科学基金优秀青年科学基金项目（海外）','https://sucro.sdu.edu.cn/info/1015/1498.htm'),
  item('regional','泰山学者青年专家','https://control.sdu.edu.cn/info/1083/6569.htm'),
  item('institution','山东大学杰出中青年学者','https://control.sdu.edu.cn/info/1083/6569.htm')]),
 'sdu-bailu':reviewed('https://faculty.sdu.edu.cn/lubai/zh_CN/index.htm',[
  item('regional','泰山学者青年专家','https://faculty.sdu.edu.cn/lubai/zh_CN/index.htm'),
  item('regional','山东省优秀青年科学基金','https://faculty.sdu.edu.cn/lubai/zh_CN/index.htm'),
  item('society','中国科协青年人才托举工程（青托）','https://faculty.sdu.edu.cn/lubai/zh_CN/index.htm')]),
 'sdu-zhangcong':reviewed('https://faculty.sdu.edu.cn/ZhangCong/zh_CN/index.htm',[
  item('national','国家高层次青年人才计划','https://faculty.sdu.edu.cn/ZhangCong/zh_CN/index.htm',null,'具体计划未公开。'),
  item('institution','山东大学杰出中青年学者（第一层次）','https://faculty.sdu.edu.cn/ZhangCong/zh_CN/index.htm')]),
 'sdu-yuanxianfeng':reviewed('https://faculty.sdu.edu.cn/yuanxianfeng/zh_CN/zhym/840954/list/index.htm',[
  item('institution','山东大学青年学者未来计划','https://faculty.sdu.edu.cn/yuanxianfeng/zh_CN/index/840953/list/index.htm',null,'学校主页明确入选校级资助项目。')]),
 'nankai-zhang-xuebo':reviewed('https://rh.nankai.edu.cn/ryjx.htm',[
  item('national','国家“四青”人才','https://rh.nankai.edu.cn/ryjx.htm',2019,'官网未明确具体人才项目。'),
  item('regional','天津市杰出青年科学基金','https://aais.nankai.edu.cn/2026/0527/c38409a596329/page.htm'),
  item('institution','南开大学百名青年学科带头人','https://aais.nankai.edu.cn/2026/0527/c38409a596329/page.htm')]),
 'ustc-liao-qianfang':reviewed('https://faculty.ustc.edu.cn/liaoqianfang/en/index.htm',[
  item('national','国家创新人才青年项目','https://faculty.ustc.edu.cn/liaoqianfang/en/index.htm',null,'按官网原称呼记录，不推断优青或海外优青。')]),
 'ecnu-weixian':reviewed('https://faculty.ecnu.edu.cn/_s43/wx2_21584/main.psp',[
  item('regional','上海市领军人才','https://faculty.ecnu.edu.cn/_s43/wx2_21584/main.psp',null,'官网还提到其他省部级计划但未逐项公开。')]),
 'hnu-zhouyi':reviewed('https://robotics.hnu.edu.cn/info/1176/2962.htm',[
  item('national','国家高水平青年人才计划','https://robotics.hnu.edu.cn/info/1176/2962.htm',null,'具体项目未明示。')]),
 'zju-yong-liu':reviewed('https://april.zju.edu.cn/event/april%E5%AE%9E%E9%AA%8C%E5%AE%A4%E5%88%98%E5%8B%87%E6%95%99%E6%8E%88%E5%85%A5%E9%80%89%E5%85%A8%E7%90%832%25%E9%A1%B6%E5%B0%96%E7%A7%91%E5%AD%A6%E5%AE%B6%E6%A6%9C%E5%8D%95/',[
  item('national','万人计划青年拔尖人才','https://april.zju.edu.cn/event/april%E5%AE%9E%E9%AA%8C%E5%AE%A4%E5%88%98%E5%8B%87%E6%95%99%E6%8E%88%E5%85%A5%E9%80%89%E5%85%A8%E7%90%832%25%E9%A1%B6%E5%B0%96%E7%A7%91%E5%AD%A6%E5%AE%B6%E6%A6%9C%E5%8D%95/',2019),
  item('regional','浙江省杰出青年科学基金','https://april.zju.edu.cn/event/april%E5%AE%9E%E9%AA%8C%E5%AE%A4%E5%88%98%E5%8B%87%E6%95%99%E6%8E%88%E5%85%A5%E9%80%89%E5%85%A8%E7%90%832%25%E9%A1%B6%E5%B0%96%E7%A7%91%E5%AD%A6%E5%AE%B6%E6%A6%9C%E5%8D%95/'),
  item('regional','杭州市钱江特聘专家','https://april.zju.edu.cn/event/april%E5%AE%9E%E9%AA%8C%E5%AE%A4%E5%88%98%E5%8B%87%E6%95%99%E6%8E%88%E5%85%A5%E9%80%89%E5%85%A8%E7%90%832%25%E9%A1%B6%E5%B0%96%E7%A7%91%E5%AD%A6%E5%AE%B6%E6%A6%9C%E5%8D%95/',2022)]),
 'sysu-chenghui':reviewed('https://cse.sysu.edu.cn/teacher/ChengHui',[
  item('institution','中山大学百人计划人才引进','https://cse.sysu.edu.cn/teacher/ChengHui')]),
 'sysu-liguanbin':reviewed('https://cse.sysu.edu.cn/teacher/LiGuanbin',[
  item('national','国家优秀青年科学基金','https://cse.sysu.edu.cn/teacher/LiGuanbin'),
  item('regional','广东省杰出青年科学基金','https://cse.sysu.edu.cn/teacher/LiGuanbin')]),
 'sysu-linliang':reviewed('https://cse.sysu.edu.cn/node/2511',[
  item('national','国家自然科学基金青年科学基金项目（A类／杰青）','https://cse.sysu.edu.cn/node/2511'),
  item('national','万人计划青年拔尖人才','https://cse.sysu.edu.cn/node/2511'),
  item('society','IEEE Fellow','https://cse.sysu.edu.cn/node/2511'),
  item('society','IAPR Fellow','https://cse.sysu.edu.cn/node/2511'),
  item('society','IET Fellow','https://cse.sysu.edu.cn/node/2511')]),
 'sysu-zhengweishi':reviewed('https://cse.sysu.edu.cn/teacher/ZhengWeishi',[
  item('national','长江学者奖励计划特聘教授','https://cse.sysu.edu.cn/teacher/ZhengWeishi',2022),
  item('national','国家优秀青年科学基金','https://cse.sysu.edu.cn/teacher/ZhengWeishi',2015),
  item('regional','广东省科技创新领军人才','https://cse.sysu.edu.cn/teacher/ZhengWeishi',2017),
  item('society','IAPR Fellow','https://cse.sysu.edu.cn/teacher/ZhengWeishi'),
  item('international','英国皇家学会牛顿高级学者','https://cse.sysu.edu.cn/teacher/ZhengWeishi',2016)]),
 'sysu-lijichang':reviewed('https://lijichang.tech/',[]),
 'bnu-huang-shisheng':reviewed('https://ai.bnu.edu.cn/xygk/szdw/fgj/b7a9a28e8e254f2ca29c6926eeb31e60.htm',[]),
 'neu-fangzheng':reviewed('https://faculty.neu.edu.cn/fangzheng/',[])
};
const esc=escapeHTML;
export {honorAudit};
function source(url,label){const safe=safeUrl(url);return safe?`<a class="source-link" href="${esc(safe)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`:'';}
export function renderHonorBadges(id){const items=honorRecords[id]?.items;if(!items?.length){const a=honorAudit[id];if(a?.status!=='verified_titles')return '';return `<div class="tags advisor-honors" aria-label="人才与荣誉"><span class="tag">${esc(a.headline||'已核到公开人才／学术荣誉')}</span><span class="tag">详情与来源</span></div>`;}return `<div class="tags advisor-honors" aria-label="人才称号">${items.slice(0,2).map(h=>`<span class="tag">${esc(h.label)}</span>`).join('')}${items.length>2?`<span class="tag">另${items.length-2}项 · 详情见来源</span>`:''}</div>`;}
export function renderHonorSection(id){const r=honorRecords[id];if(!r&&honorAudit[id]){const a=honorAudit[id];const status=a.status==='blocked_needs_retry'?'已两次尝试核查，公开证据仍受限':a.status==='reviewed_no_public_evidence'?'本轮未核到明确公开的个人现任人才称号／荣誉；不代表未获得。':'已核到公开人才称号／学术荣誉';return `<section class="detail-section advisor-honor-review"><h3>人才称号与学术荣誉</h3><p><strong>${esc(status)}</strong></p><p>${esc(a.summary)}</p><div class="link-list">${a.sources.map((url,i)=>source(url,'核验来源 '+(i+1))).join('')}</div><p class="small-note">核验于 ${esc(a.checkedDate)}。本节保留公开证据的完整语境；人才计划、科研／教学奖励、历史学生荣誉、提名和普通会员须区分。不推断具体人才项目、资助期限或招生资格。</p></section>`;}if(!r)return '<section class="detail-section advisor-honor-review"><h3>人才称号与学术荣誉</h3><p class="small-note">尚未专项核查。不表示导师没有人才称号。</p></section>';return `<section class="detail-section advisor-honor-review"><h3>人才称号与学术荣誉</h3>${r.items.length?`<ul>${r.items.map(h=>`<li><strong>${esc(h.label)}</strong> · ${esc(categories[h.category])}${h.year?` · ${esc(String(h.year))}年`:''}${h.note?`<p class="small-note">${esc(h.note)}</p>`:''}<div class="link-list">${source(h.url,'核验来源')}</div></li>`).join('')}</ul>`:`<p>本轮未核到明确公开的人才称号；不代表未获得。</p><div class="link-list">${source(r.source,'已核查主页')}</div>`}<p class="small-note">核验于 ${esc(r.checkedDate)}。称号和职称分开记录；省级基金、国家基金、校内计划、学会会士不等同。既往荣誉不代表仍在资助期，不证明导师个人名额、可用经费或指导质量。</p></section>`;}

// The audit's newer records are evidence summaries, not structured taxonomies.
// Preserve explicit scope; keyword alternatives are discovery, never a qualification ruling.
const nationalJie=/国家(?:自然科学基金(?:委)?)?\s*(?:杰青|杰出青年科学基金|青年科学基金(?:项目)?[（(\s]*A类|青年A类|青A)|(?:NSFC|国自然)\s*(?:杰青|杰出青年科学基金|青A|青年科学基金(?:项目)?[（(\s]*A类)/i;
const nationalYou=/国家(?:自然科学基金(?:委)?)?\s*(?:优青|优秀青年科学基金|青年科学基金(?:项目)?[（(\s]*B类|青年B类|青B|青年A类及B类)|(?:NSFC|国自然)\s*(?:优青|优秀青年科学基金|青B|青年科学基金(?:项目)?[（(\s]*B类)|NSFC\s+Excellent Young Scientists? Fund/i;
const overseas=/海外优青|(?:国家自然科学基金(?:委)?|国家|国自然|NSFC)\s*(?:优秀青年科学基金(?:项目)?|优青)[（(\s]*海外|NSFC\s+Excellent Young Scientists? Fund\s*\(Overseas\)/i;
const deny=/非本人|不计本人|不当国家|不等国家|不等同国家|非NSFC|非国家|非海外|未明确海外|未指名海外|未明是否海外|非自行推断海外|不推NSFC|不径写|not\s+海外|待重查|不归本人|不属于本人|不能.*推断|不推断.*(?:杰青|优青|青[AB]|Fellow)|不能.*(?:杰青|优青|青[AB]|Fellow)|不作.*(?:杰青|优青|青[AB]|Fellow)|不等于.*(?:杰青|优青|青[AB]|Fellow)|不是.*(?:杰青|优青|青[AB]|Fellow)|(?:非|无|未获|未列|未查到|未见|待核)\s*(?:国家(?:级)?|海外)?(?:杰青|优青|青[AB]|Fellow)|参与.*(?:杰青|优青)|导师.{0,25}(?:杰青|优青|Fellow)|合作方/iu;
function honorClauses(s){
 const parts=[];let depth=0,start=0;const text=s||'';
 for(let i=0;i<text.length;i++){const c=text[i];if('（('.includes(c))depth++;else if('）)'.includes(c))depth=Math.max(0,depth-1);else if(depth===0&&/[；;、。\n]/.test(c)){parts.push(text.slice(start,i));start=i+1;}}
 parts.push(text.slice(start));return parts.map(x=>x.trim()).filter(x=>x&&!deny.test(x));
}
function honorInfo(id){
 const structured=honorRecords[id];
 if(structured)return {status:structured.items.length?'verified_titles':'reviewed_no_public_evidence',items:structured.items,clauses:structured.items.map(x=>x.label)};
 const audit=honorAudit[id];
 return {status:audit?.status||'unreviewed',items:[],clauses:audit?.status==='verified_titles'?honorClauses(audit.summary):[]};
}
// Presets intentionally require an explicit national/overseas phrase for
// national awards. Broader keywords are labelled separately.
const titlePresets={
 academicians:t=>/中国科学院院士|中国工程院院士|两院院士/.test(t)&&!/候选|有效候选|提名|导师|团队|不当|不算|不归|不是/.test(t),
 national_leader:t=>/国家(?:级)?(?:高层次|科技创新)?领军人才|国家万人计划|万人计划科技创新领军|长江(?:学者)?特聘/.test(t),
 youth_support:t=>/中国科协.{0,10}青年人才托举|中国科协.{0,10}青托|CAST.{0,5}青托/.test(t),
 jieqing:t=>nationalJie.test(t),
 youqing:t=>nationalYou.test(t)&&!overseas.test(t)&&!/港澳|香港|澳门|Hong Kong|Macao|Macau/i.test(t),
 overseas:t=>overseas.test(t)&&!/省.{0,8}海外优青|市.{0,8}海外优青|省级|市级|非海外|不.*海外优青/.test(t),
 changjiang:t=>/长江学者|长江特聘|青年长江/.test(t),
 national_youth:t=>/国家(?:级)?(?:海外)?(?:高层次|高水平|优秀|创新)?(?:青年人才|青年项目)|国家[“"]?四青|青年千人|万人计划青年拔尖|国家青年拔尖/.test(t),
 regional:t=>/泰山学者|珠江人才|天府学者|钱江学者|扬帆计划|省级人才|省级青年人才|市级人才|北京市科技新星|省优秀青年科学基金|省杰出青年科学基金|省杰青|省优青|市杰青|市优青|省级杰青|省级优青|[省市](?:自然科学基金)?(?:杰出青年|优秀青年|杰青|优青)|省.{0,8}人才计划|市.{0,8}人才计划/.test(t),
 institutional:t=>/(?:人才|学者|青年|教授).{0,15}[（(]校级|校级.{0,10}(?:人才|学者)|校(?:青年|拔尖|高层次|百人)人才|博雅青年学者|水木学者|校百人计划|大学百人计划|青百A岗|青年学者未来计划/.test(t),
 fellowship:t=>/\b(?:IEEE|ACM|IAPR|IET|AAAI|AAAS|ASME|CAA|BCS|AAIA|Optica|SPIE)\s+Fellow\b|学会会士/i.test(t),
 jieqing_text:t=>/杰青|杰出青年科学基金|青年科学基金(?:项目)?[（(\s]*A类|青A/.test(t),
 youqing_text:t=>/优青|优秀青年科学基金|青年科学基金(?:项目)?[（(\s]*B类|青B|Excellent Young Scientists? Fund/i.test(t)
};
export function honorMatchText(id,key){
 const {status,clauses}=honorInfo(id);
 if(status!=='verified_titles'||!Object.hasOwn(titlePresets,key))return [];
 const exclusions={
   jieqing:new Set(['cau-su-wenhao','seu-qi-lei','hit-zhuyanhe']),
   youqing:new Set(['bnu-si-bailu','hit-loveoccult','neu-liangzhongchao','pku-yang-yaodong','tju-shan-xianlei','tongji-zhang-junqi','sdu-hanwencheng']),
   overseas:new Set(['csu-huangliming','dlut-zhangzhuoran','hkust-yajing-shen','hnu-yinhuan','hust-zhaoxingwei','jlu-wangzhe','pku-chu-mengyu','sdu-renzhongjing','sjtu-he-jianping','sjtu-lu-cewu','sjtu-zou-yingtian'])
 };
 if(exclusions[key]?.has(id))return [];
 if(key==='regional'&&honorRecords[id])return honorRecords[id].items.filter(x=>x.category==='regional').map(x=>x.label);
 if(key==='institutional'&&honorRecords[id])return honorRecords[id].items.filter(x=>x.category==='institution').map(x=>x.label);
 if(key==='fellowship'&&honorRecords[id])return honorRecords[id].items.filter(x=>x.category==='society'&&titlePresets[key](x.label)).map(x=>x.label);
 return clauses.filter(titlePresets[key]);
}
export function honorMatches(id,key){
 if(!key)return true;
 const {status}=honorInfo(id);
 if(['verified_titles','reviewed_no_public_evidence','blocked_needs_retry','unreviewed'].includes(key))return status===key;
 return honorMatchText(id,key).length>0;
}
export function renderHonorFilterEvidence(id,key){
 const clauses=honorMatchText(id,key);
 return clauses.length?`<p class="small-note honor-filter-evidence">称号匹配：${clauses.map(esc).join('；')}</p>`:'';
}
