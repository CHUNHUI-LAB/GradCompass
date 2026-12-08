import {recruitment,statusLabel,filterRecruitment,recruitmentCsv} from './team-recruitment.js?v=d683cf4f00eb';
import {people,groupsFor,organization} from './affiliation-records.js?v=a6c4fe49ed53';

const mode=document.querySelector('#group-mode');
const school=document.querySelector('#school');
const status=document.querySelector('#status');
const results=document.querySelector('#groups');

function element(tag,text,klass){
 const node=document.createElement(tag);
 if(text)node.textContent=text;
 if(klass)node.className=klass;
 return node;
}
function anchor(label,url){
 const node=element('a',label);
 node.href=url;
 return node;
}
function makeCard(person){
 const card=element('article',null,'card');
 card.append(element('div',person.role,'pill'));
 card.append(element('h3',person.name),element('p',person.focus,'focus'));
 const info=element('dl');
 const lines=[
  ['学校',organization[person.school].label],
  ['主聘学院',person.college?organization[person.college].label:'未确认'],
  ['明确团队',person.team?organization[person.team].label:'未确认'],
  ...(person.annualTeam?[['年度招生团队',organization[person.annualTeam].label]]:[]),
  ...person.other,
  ['入职',person.appointment],
  ['报考证据',person.admissions]
 ];
 for(const [label,value] of lines)info.append(element('dt',label),element('dd',value));
 card.append(info);
 const sources=element('ul',null,'sources');
 for(const [label,url] of person.sources){
  const li=element('li'); li.append(anchor(label,url));sources.append(li);
 }
 if(person.catalogId){
  const li=element('li');li.append(anchor('现有导师档案','./index.html#advisors/summary/advisor/'+encodeURIComponent(person.catalogId)));sources.append(li);
 }
 card.append(sources);
 return card;
}
for(const key of new Set(people.map(person=>person.school))){
 const option=element('option',organization[key].label);
 option.value=key;
 school.append(option);
}
function render(){
 const groups=groupsFor(mode.value,school.value);
 const sections=groups.map(({label,people:members,unknown})=>{
  const section=element('section',null,'bucket');
  const headline=element('div',null,'bucket-head');
  headline.append(element('h2',label),element('p',unknown?'不与其他未确认者建立同组关系':members.length+' 位已核验记录'));
  const list=element('div',null,'cards');
  for(const person of members)list.append(makeCard(person));
  section.append(headline,list);
  return section;
 });
 const total=groups.reduce((n,g)=>n+g.people.length,0);
 status.textContent=total?'显示 '+total+' 位 · '+(mode.value==='annualTeam'?'仅限有年度具名证据的记录':'仅限试点范围'):'没有符合条件的核验记录。';
 results.replaceChildren(...sections);
}
mode.addEventListener('change',render);
school.addEventListener('change',render);
render();

const recruitYear=document.querySelector('#recruit-year');
const recruitSchool=document.querySelector('#recruit-school');
const recruitStatus=document.querySelector('#recruit-status');
const recruitResults=document.querySelector('#recruit-results');
const recruitCount=document.querySelector('#recruit-count');
const recruitExport=document.querySelector('#recruit-export');
for(const name of [...new Set(recruitment.map(r=>r.school))].sort((a,b)=>a.localeCompare(b,'zh-CN'))){
 const option=element('option',name);
 option.value=name;
 recruitSchool.append(option);
}
const selection=()=>filterRecruitment({year:recruitYear.value,school:recruitSchool.value,status:recruitStatus.value});
function renderRecruitment(){
 const rows=selection();
 recruitExport.disabled=!rows.length;
 recruitCount.textContent=rows.length?'共 '+rows.length+' 条招生线索':'没有符合条件的线索，可调整筛选。';
 recruitResults.replaceChildren(...rows.map(row=>{
  const card=element('article',null,'card');
  card.append(element('div',statusLabel[row.status],'pill'),element('h3',row.school+' · '+row.advisor),element('p',row.direction,'focus'));
  const info=element('dl');
  const fields=[['学院',row.college],['团队',row.team??'未核实'],['入学',row.year+' · '+row.season],['公告主体',row.scope],['申请渠道',row.route],['核查日期',row.checked]];
  for(const [label,value] of fields)info.append(element('dt',label),element('dd',value));
  card.append(info,element('p',row.notes),anchor('查看招生来源',row.source));
  return card;
 }));
}
for(const control of [recruitYear,recruitSchool,recruitStatus])control.addEventListener('change',renderRecruitment);
recruitExport.addEventListener('click',()=>{
 const rows=selection();
 if(!rows.length)return;
 const url=URL.createObjectURL(new Blob([recruitmentCsv(rows)],{type:'text/csv;charset=utf-8'}));
 const download=anchor('下载招生线索',url);
 download.download='GradCompass-团队招生-'+(recruitYear.value||'全部年份')+'.csv';
 download.hidden=true;
 document.body.append(download);
 download.click();
 download.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
});
renderRecruitment();
