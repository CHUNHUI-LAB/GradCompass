// Verified public notices only; one row per recruiting entity and entry year.
// A project date, a team roster and undated recruitment are not intake evidence.
const checked='2026-12-08';
const notice=(id,school,college,team,advisor,year,season,scope,direction,status,route,source,notes)=>({
 id,school,college,team,advisor,year,season,scope,direction,status,route,source,notes,checked
});
export const recruitment=[
 notice('tongji-mias','同济大学','电子与信息工程学院','MIAS Group','范睿',2028,'未注明','课题组','机器人视觉感知、深度估计、视觉定位与建图。','open','课题组开放申请；普通招考待核','https://mias.group/vacancies.html','明确开放 2028 级博士申请；未说明入学月份或个人余位。'),
 notice('nju-prlab','南京大学','智能科学与技术学院（苏州校区）','PRLab','司晨阳',2028,'秋季','课题组','具身操作与导航、世界模型、视频生成。','open','课题组招募；普通招考待核','https://chenyangsi.top/#join','明确 2028 秋招博士，不等于学校已开放网报。'),
 notice('nju-prlab','南京大学','智能科学与技术学院（苏州校区）','PRLab','司晨阳',2027,'秋季','课题组','具身操作与导航、世界模型、视频生成。','open','课题组招募；普通招考待核','https://chenyangsi.top/#join','同一公告明确 2027 秋招博士；余位未核。'),
 notice('hust-vibe','华中科技大学','主聘学院待核','VIBE Lab','胡涛',2028,'秋季','课题组','生成式 AI、世界模型、视觉与具身学习。','open','课题组招募；普通招考待核','https://taohu.me/lab/','当前实验室页面未列博士人数；偏具身备选，非 LiDAR 定位。'),
 notice('sysu-li','中山大学','计算机学院','HCP Lab（导师所在团队）','李继昌',2028,'秋季','导师个人','空间与具身智能、视觉理解、开放世界学习。','open','导师招募；普通招考待核','https://lijichang.tech/','只证明李继昌的个人招募，不代表 HCP 其他导师招收。'),
 notice('buaa-xie','北京航空航天大学','人工智能学院',null,'解佳豪',2028,'9 月','导师个人','基础模型、多模态理解与生成、具身智能。','open','导师招募；普通招考待核','https://shi.buaa.edu.cn/jiejiahao/zh_CN/kyxm/230167/list/index.htm','明确 2028 年 9 月招博士；不推断团队名称或剩余名额。'),
 notice('sdu-zhang','山东大学','控制科学与工程学院','空地协同感知与控制研究组（导师所在团队）','张聪',2028,'未注明','导师个人','空地机器人视觉感知与导航、具身智能；也做遥感解译。','open','导师招募；普通招考待核','https://zhangcong.site/#openings','个人主页写 2028 级博士尚有名额；未获院校确认。空中视觉备选，非地面 LiDAR 主线。'),
 notice('tongji-tops','同济大学','交通学院','TOPS 课题组','田野',2028,'秋季','导师个人','自动驾驶可靠性测试、交通行为与驾驶决策。','restricted','2027 推免；夏令营页面另列','https://tops.tongji.edu.cn/info/1031/1185.htm','组页写推免博士 2 名；学院页的夏令营表述不同，均未确认外校硕士普博。'),
 notice('sjtu-ma','上海交通大学','自动化与感知学院',null,'马进',2028,'9 月','导师个人','多模态融合与机器人抓取、智能感知。','unclear','导师招募；学位层次待核','https://sais.sjtu.edu.cn/faculty/majin.html','页面仅写 2028 年 9 月研究生开放申请，未拆分硕士和博士。'),
 notice('ecnu-sun','华东师范大学','心理与认知科学学院','个人信息学系统实验室','孙兆辉',2028,'未注明','课题组','具身人机交互、智能人因与机器人协作。','early','允许提前联系；名额待定','https://faculty.ecnu.edu.cn/_upload/static/67/34/26420/staticTpl26420/index.html','仅接受 2028 入学硕博申请者提前联系；不算已开放报名。')
];
export const statusLabel={
 open:'公开招募博士',restricted:'限定渠道',early:'仅接受提前联系',unclear:'学位层次待核'
};
export function filterRecruitment({year='',school='',status='open'}={}){
 return recruitment.filter(row=>(!year||String(row.year)===year)&&(!school||row.school===school)&&(!status||row.status===status));
}
const headers=['学校','学院','课题组（未核实不推断）','具名导师','入学年','季节／月份','公告主体','研究方向','招生状态','申请渠道','核查日期','来源','备注'];
// Quote commas, newlines and quotes; block spreadsheet formula interpretation.
function field(value){
 let s=String(value??'');
 if(/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/u.test(s))s="'"+s;
 return '"'+s.replaceAll('"','""')+'"';
}
export function recruitmentCsv(rows){
 return '\uFEFF'+[headers,...rows.map(r=>[r.school,r.college,r.team??'未核实',r.advisor,r.year,r.season,r.scope,r.direction,statusLabel[r.status],r.route,r.checked,r.source,r.notes])].map(row=>row.map(field).join(',')).join('\r\n')+'\r\n';
}
