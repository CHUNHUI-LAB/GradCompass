const dataUrl = new URL('../observations/young-pi-watch-20261230.json?v=e7a04fe76934', import.meta.url);
const labels = {
  intake: {fall:'明确 2028 秋博士招募',cohort:'2028 级／年线索，秋季或路线待核',joint:'2028 联合项目（非个人名额）',ambiguous:'跨年表述，28 秋待核',spring:'2028 春季（非秋季）',previous:'既往周期／非 28 线索',unknown:'暂无明确 2028 秋'},
  role: {doctoral_title:'公开博导头衔（年度资格另核）',doctor_recruitment:'博士招募／联合导师线索',masters:'硕导（博士资格待核）',faculty_or_research:'教师／科研人员（资格待核）',postdoc:'博士后／未来 PI 观察'},
  scope: {robotics:'机器人方向观察',cross:'交叉／转向关注'},
  catalog:{existing:'已有主目录记录',outside:'原目录未收录'},
  region:{mainland:'大陆 985',hongkong:'香港'}
};
const $ = id => document.getElementById(id);
const make = (tag, text, cls) => { const node=document.createElement(tag); if(text!==undefined)node.textContent=text; if(cls)node.className=cls; return node; };
const link=(text,url)=>{const a=make('a',text); const parsed=new URL(url,location.href); if(!['http:','https:'].includes(parsed.protocol))return a; a.href=parsed.href; if(parsed.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer';} return a;};
const fieldKeys={region:'region',school:'school',intake:'intakeStatus',role:'roleStatus',scope:'scope',catalog:'catalogStatus'};
let records=[],visible=[];
const searchable = s => s.normalize('NFKC').toLocaleLowerCase();
function options(id,entries){for(const [value,text] of entries){const option=make('option',text);option.value=value;$(id).append(option);}}
function metric(n,text){const el=make('div',undefined,'metric');el.append(make('strong',n),make('span',text));return el;}
function summary(data){
 const all=data.records;
 const box=$('overview');box.replaceChildren(metric(all.length,'本版公开观察'),metric(all.filter(x=>x.catalogStatus==='outside').length,'原主目录未收录'),metric(all.filter(x=>x.intakeStatus==='fall').length,'个人／团队明确 28 秋招博声明'),metric(all.filter(x=>x.roleStatus==='postdoc').length,'博士后观察'));
 const note=make('p',`本批：大陆 ${all.filter(x=>x.region==='mainland').length} · 香港 ${all.filter(x=>x.region==='hongkong').length}。累计搜索观察 ${data.searchObservations.total}（大陆 ${data.searchObservations.mainland}、香港 ${data.searchObservations.hongkong}），未全部结构化发布。`,'summary-note');
 box.append(note);
}
function pair(dl,title,value){dl.append(make('dt',title),make('dd',value||'待核'));}
function card(r){
 const node=make('article',undefined,'card');
 const h=make('h2',r.name);node.append(h,make('p',r.schoolLabel+' · '+r.role,'muted'));
 const tags=make('div',undefined,'tags');
 tags.append(make('span',labels.intake[r.intakeStatus],'tag '+r.intakeStatus),make('span',labels.role[r.roleStatus],'tag'),make('span',labels.scope[r.scope],'tag'),make('span',labels.catalog[r.catalogStatus],'tag'));node.append(tags);
 const dl=make('dl');pair(dl,'研究方向',r.direction);pair(dl,'代表作／证据',r.researchEvidence);pair(dl,'任职／时间',r.career);pair(dl,'招生线索',r.intakeEvidence);pair(dl,'团队',r.team);pair(dl,'首届博士边界',r.firstCohort);node.append(dl);
 const links=make('div',undefined,'links');links.append(link('身份／招生来源 ↗',r.source));if(r.researchSource)links.append(link('补充证据 ↗',r.researchSource));if(r.facultySource)links.append(link('学院主页 ↗',r.facultySource));if(r.paperSource)links.append(link('论文项目 ↗',r.paperSource));if(r.advisorId)links.append(link('原目录档案 →','./index.html#advisors/summary/advisor/'+encodeURIComponent(r.advisorId)));node.append(links);
 return node;
}
function render(){
 const query=searchable($('query').value.trim()).split(/\s+/).filter(Boolean);
 visible=records.filter(r=>Object.entries(fieldKeys).every(([id,key])=>!$(id).value||r[key]===$(id).value)&&query.every(q=>searchable(Object.values(r).join(' ')).includes(q)));
 $('count').textContent=`显示 ${visible.length} / ${records.length} 条观察`;const fragment=document.createDocumentFragment();for(const r of visible)fragment.append(card(r));
 if(!visible.length)fragment.append(make('p','没有符合筛选的记录，可调整条件。','notice'));$('results').replaceChildren(fragment);
 $('export').disabled=!visible.length;
}
function csvEscape(value){let text=String(value??'');if(/^[=+\-@\t\r]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';}
function exportCSV(){
 const keys=['姓名','学校','地区','身份','身份类别','入职时间','团队','研究方向','代表作／证据','招生状态','招生线索','首届博士边界','原目录状态','余位已核','来源','补充来源','整理批次'];
 const rows=visible.map(r=>[r.name,r.schoolLabel,labels.region[r.region],r.role,labels.role[r.roleStatus],r.career,r.team,r.direction,r.researchEvidence,labels.intake[r.intakeStatus],r.intakeEvidence,r.firstCohort,labels.catalog[r.catalogStatus],'未核',r.source,r.researchSource,r.evidenceAsOf]);
 const blob=new Blob(['\ufeff'+[keys,...rows].map(row=>row.map(csvEscape).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=make('a');a.href=url;a.download='gradcompass-young-pi-20261230.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
try{
 const res=await fetch(dataUrl);if(!res.ok)throw new Error('HTTP '+res.status);
 const data=await res.json();records=data.records;summary(data);
 options('school',[...new Map(records.map(r=>[r.school,r.schoolLabel])).entries()].sort((a,b)=>a[1].localeCompare(b[1],'zh-CN')));
 options('intake',Object.entries(labels.intake));options('role',Object.entries(labels.role));
 $('query').addEventListener('input',render);for(const id of Object.keys(fieldKeys))$(id).addEventListener('change',render);
 $('reset').addEventListener('click',()=>{$('query').value='';for(const id of Object.keys(fieldKeys))$(id).value='';render();});$('export').addEventListener('click',exportCSV);
 render();
}catch(error){$('count').textContent='资料加载失败，请刷新页面。';$('overview').textContent='暂时无法读取观察数据。';console.error(error);}
