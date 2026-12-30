# GradCompass 仓库地图与 2028 Fall 证据规则

本文记录当前代码、数据、测试和发布清单之间的边界，作为后续继续开发的入口。当前工作基于已发布内容树 `fb8fd05`，并在其上追加七校博士项目参考；此前来源更正层基线为 `3f294a8cc601e77183deb594de0836ec76cc8a9c`。旧批次记录按其原历史范围保留，当前权威计数由 `node scripts/public-counts.mjs` 生成。

## 数据与运行链路

当前主目录为493位导师及简介、93条路线（2026-10-26机器人范围纠正后），博士筛选可发现490位；个人博士招募、历史拟招生参考、正式项目关联及余位核验分别保存。下列带日期章节保留各自历史范围。


| 层 | 位置 | 作用与边界 |
| --- | --- | --- |
| 主事实数据 | `data/catalog.json` | 导师、学位路线、截止日期、原始材料、招生声明和 watch sources。资格与招生字段以这里为准。 |
| 导师专业简介 | `data/advisor-profiles.json` | 仅按 `advisorId` 补充职业概况、实验室、资源、代表成果和未知项；不能覆盖 `catalog` 的资格、招生或名额字段。 |
| 清华核查记录 | `data/tsinghua-advisor-review-20261004.json` | 保存清华不同年份/渠道的真实来源、五项来源纠错、博士参考与7位导师的核查；不把项目参考升级为 2028 Fall 名额。 |
| 南科大核查记录 | `data/sustech-advisor-review-20261004.json` | 保存南科大机械系自主培养博士项目、自动化学院 2027 博士通知、导师关联和 2028 Fall 边界；博士路线只在详情中作为参考。 |
| 七校博士核查记录（含四校导师扩展） | `data/zju-advisor-review-20261005.json`、`data/zju-robotics-advisor-review-20261005.json`、`data/fudan-advisor-review-20261005.json`、`data/sjtu-advisor-review-20261005.json`、`data/sjtu-robotics-advisor-review-20261005.json`、`data/nju-advisor-review-20261005.json`、`data/nju-robotics-advisor-review-20261005.json`、`data/ustc-advisor-review-20261005.json`、`data/tongji-advisor-review-20261005.json`、`data/seu-advisor-review-20261005.json` | 保存浙江大学、复旦大学、上海交通大学、南京大学、中国科学技术大学、同济大学、东南大学的官方博士项目或导师目录依据；均为 `reference`，不制造个人 2028 Fall 名额。 |
| 项目简介 | `data/project-summaries.json` | 补充培养、研究、入学条件和批次说明；不能从项目简介推导导师名额。 |
| 材料摘要 | `data/material-summaries.json` | 官方材料要求的有界摘要；与原目录材料合并展示。 |
| 申请经验 | `data/application-experiences.json` 与 `data/application-experience-provenance.json` | 公开自述及其阅读范围；不参与当前招生资格判断。 |
| RA 数据 | `data/ra-positions.json` | 独立的受雇岗位；不转换为学位录取或导师招生名额。 |
| 规范化与筛选 | `assets/core.js` | 计算已核实路线、机会、排名、筛选和详情使用的数据边界。 |
| 页面与加载 | `assets/app.js`、`assets/profiles.js`、`assets/record-summaries.js`、`assets/page-overviews.js` | 负责异步加载、渲染、详情阅读、摘要和导航；简介与主目录分开加载。 |
| 内容版本与发布 | `scripts/freeze.py`、`release-manifest.json` | 先更新数据、模块和入口的内容 hash，再生成严格 allowlist。 |
| 回归验证 | `tests/*.test.mjs` | `npm test` 运行 Node/DOM-contract 测试；浏览器脚本需用 `TEST_URL` 单独运行。 |

早期历史快照的数据量为 43 条导师目录记录、41 位可见导师、41 份简介、57 条学位机会与 2 条独立 RA、26 条申请经验、27 个项目和 14 组材料。

## 后续开发顺序

1. 先在 `catalog.json` 找到导师、路线和已有来源，不直接改页面文案。
2. 如需补充职业与研究内容，再在 `advisor-profiles.json` 加入同一 `advisorId` 的证据和未知项。
3. 需要新字段时先更新规范化、渲染和负向测试，再写数据，避免数据能加载但页面误读。
4. 运行 `npm test` 和 `git diff --check`，最后执行 `python scripts/freeze.py`，检查内容版本、allowlist 和 `release-manifest.json`。

## 2028 Fall 招生证据规则

项目中的 **2028 Fall** 专指 2028 年秋季入学，即通常写作 **2028/29 intake**。后续检索优先寻找 2028 Fall，但 `2027/28`、`Fall 2027` 等上一周期导师招生可以作为参考，必须保留其原始年份、来源和时效，不能升级或改写成 2028 Fall。奖学金入口日期、项目统一截止日期或“迟交转入 2028 Fall”仍不能自动升级为某位导师的 2028 Fall 招生。

后续如官方导师页、实验室 Openings 页或招生处明确写出 2028 Fall，应在 `catalog.advisors[].openingDetails[]` 的对应学位行记录：

- `cycle: "2028 Fall"`
- `cycle2028FallVerified: true`
- 明确的 `status`、原文摘要、`noticeDate` 和一手 `sources`
- `confirmedVacancy` 与 `remainingHeadcountVerified` 分开记录；没有明确名额时保持 `false`

只有同时出现明确学位类型和 2028 Fall/2028 intake 语句的原始招生证据，才可以把 `cycle2028FallVerified` 设为 `true`。导师常年欢迎申请、实验室成员页、项目统一招生日期和奖学金日程都只能作为背景或项目证据。

`fall2028OpeningVerified` 如需保留，只能是由分学位行派生的兼容字段，不能独立制造结论。`advisor-profiles.json` 的 `recruitment` 继续承担可读叙述；若叙述涉及 2028 Fall，应同时提供结构化周期字段和相同来源，避免把 2027/28 与 2028 Fall 混写。

本次整理审计未发现任何导师的一手 2028 Fall 明确招生记录。现有 Chen Sun 的“2027/28 Fall 1–2 名”属于 2027 Fall 学年，可作为招生方式和时效的参考；HKUST(GZ) Red Bird 的“迟交转入 2028 Fall”属于项目批次规则，不能作为导师招生证据。

## 2026-10-04 西湖大学导师核查

本轮以西湖大学工学院人工智能/电子科学方向为范围，优先补录机器人、具身智能、微型机器人和智能体导师。新增梁泽西、王伟、张驰、金耀初、范迪夏、赵世钰六条目录和简介；每条均关联官方教师页或实验室主页、代表成果和招募原文。赵世钰的 WINDY Lab 明确持续接受 PhD 申请、申请考核且录取博士全程资助；其余导师的官方页面明确持续招收 PhD/RA/博后或研究生。

截至 2026-10-04，西湖官方页面未出现任何上述导师的 Fall 2028／2028-29 明确招生语句。新增记录统一保留 `cycle2028FallVerified: false`、`fall2028OpeningVerified: false`，把常年招募与 2027 校级招生通知作为参考，不能写成 2028 名额。未来若出现明确 2028 Fall 原文，应只更新对应学位行并保留名额、资助和申请轮次的独立未知项。

## 2026-10-04 公开项目维护补记

以上结构与 2028 Fall 导师证据规则保持不变。后续有界维护新增收录一条 HKU RIS 2027/28 授课型 MSc 项目参考、项目简介、材料摘要与两条日期；现为 28 个项目及 15 组材料，其余 41 位可见导师、59 条机会、26 篇经验保持。该记录不创建导师关联，不含 `cycle2028FallVerified`，不把 2027/28 改写为 2028 Fall。

## 当前证据与展示边界

- `browseAdvisors`/`browseRoutes`用于公开全集，旧`filterAdvisors`/`filterRoutes`仅保留早期本科便利筛选的历史回归语义，不决定当前公开可见性
- `hasVerifiedAssociation`只接受精确routeId、verified状态、非pending验证及个人关联来源；`buildOpportunities`不把项目资格或reference转换成导师个人招生
- 2026-10-06批次目录含334位导师与65个项目；本批在既有内容上追加七校博士项目参考和浙江大学控制、计算机、人工智能、机械、航空航天等方向导师。研究资料、前置学历和招生方式分别展示，未知不删除；新记录不改变57条已核实学位关联与2个独立RA岗位的统计。
- `sourceCycle`、`admissionMode`、`currentCycleVerificationStatus`与个人`individualRecruitmentVerified`相互独立；周期标签须读原HTML标题，不能只依赖可能漏标题的正文抽取
- 搜索索引由 `assets/core.js` 统一生成；导师、项目、日期和材料共用归一化匹配，学校简称、学位中英文别名和批次/条件文字只用于检索，不改变资格或机会统计
- 四份补充资料独立加载；全依赖链content hash经freeze后写入，实际验证结果不硬编码进manifest
- 历史tests采用固定commit及原始字节哈希，新增与纠错逐次精确逆变换；未知变化、排序和新增字段必须触发失败



## 2026-10-05 浙江大学扩展核查

`data/zju-robotics-advisor-review-20261005.json`保存浙江大学控制、计算机、人工智能、机械、航空航天、信息与电子、先进技术研究院及相关交叉方向的新增导师核查。`data/catalog.json`中的 `zju-robotics-phd-directory-reference-2026` 为博士导师和研究方向参考路线，所有新增导师的个人关联保持 `reference`/`pending`，不进入已核实机会或剩余名额统计。

本批使用官方个人主页、浙江大学控制学院博士导师名单和工程师学院公开导师表。工程师学院 2027 具身智能项目是专业学位硕士项目，只能支持研究方向参考；蔡钢伟个人主页的 2027 级直博/普博说明单独保留原年份，不能改写为 2028 Fall。

## JHU / BU 项目候选边界

本批新增2项目、2简介、2材料组与6条分入学季日历；现在30份项目简介、17组材料，导师和26篇经验不变。2027项目条件不转换为个人招生关联或2028 Fall。新历史追加层为`tests/overseas-baseline.mjs`及独立固定hash fixture，仅完整已知快照可以回退；旧历史fixture不改。国内与CMU等未完成核验的研究候选在交付目录独立保存，不进入发布allowlist。


## 2026-10-04 北京大学核查补记

`data/pku-advisor-review-20261004.json`保存北京大学智能学院 2027 智能机器人博士方向的招生指南、教师名录、5 位导师来源和 2028 Fall 边界；`data/catalog.json`中的路线状态为 `reference`，不会进入已核实导师—项目关联或默认机会统计。`assets/core.js`提供 `PKU` 学校筛选，博士筛选通过显式参考卡展示。

## 2026-10-05 南京大学导师全面扩展

南京大学目录从 3 位扩展到 28 位，新增 25 位导师，覆盖机器人与自动化学院、智能科学与技术学院、计算机学院和人工智能学院。新增核查文件为 `data/nju-robotics-advisor-review-20261005.json`，并新增四条博士方向参考路线；均不制造个人 2028 Fall 名额。


## 2026-10-05 上海交通大学导师扩展

新增 `data/sjtu-robotics-advisor-review-20261005.json`，逐页核查自动化与感知学院、人工智能学院和溥渊未来技术学院官网，新增 59 位上海交通大学导师。自动化与感知学院和人工智能学院的博士路线均保留为项目级 `reference`；溥渊未来技术学院导师未自动绑定博士项目。除马进主页明确 2028 级研究生招生开放外，其余个人 2027/2028 Fall 名额继续单独核验；马进的 28 级原文未拆分硕士/博士。

## 2026-10-06 四校分院系探索

`data/four-schools-exploration-20261006.json`保存四校覆盖范围、逐人博士依据/招募说明、来源快照哈希、未收录候选和缺口。原四份导师核查文件同步到38/32/28/47位；复旦新增计算与智能、类脑、机器人校级参考，同济新增机械博士目录参考。127位新增导师追加在目录后；个人公开招募不自动升级为已核实项目关联或2028博士余位。

## 2026-10-09 导师完整性审计

- `scripts/audit_advisors.py`：只读生成字段、来源、博士关联、招生行与简介深度审计；`--probe` 只测 URL 访问，不把 HTTP 成功当作事实核验。
- `audits/advisor-completeness-20261009.json`：334 位导师逐人审计结果，明确区分目录摘要、博士路线缺口、历史关联和 2028 Fall 证据。
- `audits/source-access-20261009.json`：729 个去重 URL 的访问状态；403、超时、软 404 和重定向仍需人工读取，不能直接改写导师事实。

## 2026-10-10 主页补充与展示

- `assets/profiles.js` 展示档案原有链接、新补主页及个人主页招生补充；`assets/app.js` 在招生区域挂接补充说明。
- `data/advisor-profiles.json` 的 `homepageReview` 单列核读日期、说明、链接及来源，不覆盖目录中的招生判断。
- `audits/homepage-enrichment-20261010.json` 记录 53 位导师、54 个新增主页入口与身份证据，区分共享团队和动态正文限制。
- `tests/fixtures/evidence/homepages-20261010.json` 逐字段记录本次数据增加，保留历史证据记录；`tests/homepage-enrichment.test.mjs` 验证旧字段保留、来源、显示和招生边界。

## 入职时间证据与筛选（2026-10-10）

`data/advisor-profiles.json` 的每个已有档案追加 `appointmentReview`，通过原 `advisorId` 关联，仍不得覆盖 `catalog` 的资格、学位、招生或余位字段。日期状态为 `verified` 或 `pending`；明确记录事件类型、任职已开始的判断、年份/月/日/区间精度、日期上下界、职业经历线索、核查窗口及来源。只有本校首次非学生、非博士后、非访问教研聘任可参与筛选。

`assets/appointments.js` 当前在截至 2026-10-19 的五年窗口内判定近期、较早、跨边界或未知。来源缺失、无效日期、未来聘任或错误事件类型均不能生成近期标签。初任教研、此前高校任职及行业经历仅用于履历分类，不能推断年龄。`assets/core.js` 将任职条件与同一导师的学校、职级、方向及申请类型组合；`assets/app.js` 和 `assets/profiles.js` 分别展示卡片标签与详情来源，补充数据未加载时禁用任职控件。

`audits/appointment-summary-20261010.md` 是逐人可阅读汇总，`audits/appointment-review-20261010.json` 记录所有 334 位导师的判断、尝试网址、访问状态与内容读取哈希。正式字段追加通过独立证据收据 `tests/fixtures/evidence/appointments-20261010.json` 及其固定 SHA-256 审核；旧收据和历史输入不修改。`tests/appointments.test.mjs` 验证日期边界、晋升/博士后排除、原招生边界与来源，`tests/appointment-ui.test.mjs` 验证异步数据、组合筛选、筛选条件移除和页面间状态。历史筛选测试保持原字节，新界面测试单列。

## 2026-10-11 HKU RIS 材料复核候选

`tests/fixtures/evidence/hku-ris-materials-20261011.json` 逐字段记录 RIS 材料及日期说明的已核变化。项目门户的 2027 年 9 月入学标签与 R394 文件链接共同界定范围；未标年份的 PDF 不独立认定周期。旧来源及记录核验日期不覆盖，新来源单列本轮日期。无需新增前端字段、材料状态或资格判断；推荐信“不要求”在有来源的范围说明中表达，不改写为“选交”。回归另见 `tests/hku-ris-materials-20261011.test.mjs`，历史快照与既有测试保持原字节。


## 2026-10-19 北大扩展

`data/catalog.json`末尾追加38位北大导师和6条博士参考路线，`data/advisor-profiles.json`末尾追加对应简介与独立任职复核。此前334位目录导师和简介对象原样保留，目录现为372位、71条路线；已核实学位关联57条及独立RA岗位2个不变。

`audits/pku-expansion-20261019.json`记录来源、访问限制、博士依据、年份和未纳入名单；`audits/pku-expansion-summary-20261019.md`提供可读汇总。`tests/fixtures/evidence/pku-expansion-20261019.json`及固定哈希在独立证据回放中审查所有82项追加，不替换历史收据。`tests/pku-expansion-20261019.test.mjs`检查博士筛选43位、闭合与开放招募、任职边界、主页限制和安全渲染。旧批次测试限定旧队列，当前全量测试检查372位。

任职窗口人工更新为2021-10-19至2026-10-19；旧334份证据日期和分类保留，详情显示各自证据核查日。新增简介未核验具体论文时显示明确待补提示，不用研究主题冒充具体成果。


## 2026-10-19 同济跨院补漏

在北大扩展之后，目录与简介末尾各追加52条同济记录，另追加4条院系博士方向参考。当前为424位导师、424份简介与75条路线；原372位导师、简介和71条路线完整保留，57条已核实学位关联及2个RA岗位不变。北大日期批次测试只取其334–371队列；当前全量与证据回放继续检查真实文件。

`audits/tongji-rescreen-20261019.json`记录四院系目录、控制系90人公开只读数据与计算机5页名录的覆盖边界、候选排除、逐人博士依据和访问限制，`audits/tongji-rescreen-summary-20261019.md`提供名单。`tests/fixtures/evidence/tongji-rescreen-20261019.json`固定108项追加操作，按独立收据回放验证；此前收据及历史存档不重写。Fan的`intake2028OpeningVerified`及`cycle2028IntakeVerified`仅代表2028级博士报名信号，精确季节未标，因此`fall2028OpeningVerified`与`cycle2028FallVerified`仍为false；招生文字直接呈现原范围。博士资格、项目关联、公开招募与余位分开。


## 2026-10-19 已有学校逐校复核

`audits/all-schools-rescreen-20261019.json`保留22个学校／校区范围、原424位结构与入口检查、1527条公开响应状态、68位逐人博士依据、106条事实来源和未闭合候选；可读汇总为`audits/all-schools-rescreen-summary-20261019.md`。HTTP响应哈希与检索正文摘录哈希分开，验证码和动态壳不能当正文已读。

当前492位导师及简介、92条路线；追加68份记录与17条待核博士方向参考，3份旧简介有限补链／访问说明，原导师对象与75条路线保留。新收据`tests/fixtures/evidence/all-schools-rescreen-20261019.json`固定156项操作，默认全量证据回放仍对真实文件逐一核对。历史批次测试通过已登记收据检查其日期截点，当前全量与负向篡改检查独立进行。新增历史测试压缩存档只保留原Git对象的5份测试字节，不改写任何旧收据或存档。

`audits/appointment-source-followup-20261019.json`补充陶奕甫、杜汇丰首次本校任职的本人明确日期出处；独立追加的同名证据收据只替换两份appointmentReview，不改写先前发布的all-schools收据与报告。

`audits/existing-doctoral-links-20261019.json`记录22条旧博士筛选缺口、17份具体博士参考、5份待核、6项首次任职及MRL联合项目例外。现为492位导师、93条路线、487位博士参考可发现导师；历史批次检查读取其登记收据截止点，当前生产数据仍由完整独立证据回放检查。

## 2026-10-26 博士招生补筛

`audits/rescreen-20261026.json`区分202个URL访问结果、13个变更事实来源、动态MIAS博士栏浏览器核读、6位新增与2条旧博士缺口。`tests/fixtures/evidence/rescreen-20261026.json`是第10份独立收据；原9份及历史字节存档不变。10月19日批次检查固定其已登记截止点，当前生产文件继续完整回放并执行负向篡改检查。

`assets/appointments.js`的近五年窗口推进为2021-10-26—2026-10-26，具体任职证据保持逐人的原核查日期。新增个人Fall2028邀请仅2位，其他明确2028年与马进未拆学位的2028年9月信号均按各自范围保留；原57条已核实学位关联和2个RA岗位不变。


## 2026-10-26 机器人范围纠正

`audits/robotics-scope-correction-20261026.json`保存上一批5位移出者的完整原目录与简介，区分两位交叉候选及三位机器人主线证据不足者，夏泽洋保留。候选不参与主目录、博士筛选、入职时间或已核实机会计数。主目录只保留本人明确机器人主线的本轮新增，不能因2028招募、通用AI或学院名称直接纳入。此限定只对上一批6位完成，不追溯宣称原492位已全量复核。

第11份收据`tests/fixtures/evidence/robotics-scope-correction-20261026.json`含11项精确移出操作；原10份及历史档案保持不变。初筛测试固定第10份截止点，当前实际文件仍按全部11份回放核对；逆变换须恢复精确旧对象，不能丢弃新差异。


## 2026-10-26 2027博士申请日程

`audits/phd-application-dates-2027-20261026.json`记录20校渠道覆盖、32条来源、实际浏览器正文哈希和未核/受阻范围；可读汇总为`audits/phd-application-dates-2027-summary-20261026.md`。主事实继续使用`catalog.deadlines`，新增44条后为75条，2027博士组合筛选58条（包括已截止和待核）。不新增导师、学位路线或个人招募标记。

日期可含`startDate`、`startTime`、`applicantScope`、`applicationDateKind`、`dateVerification`，空截止仍为空。`metadata.deadlineAsOf`只决定日历分组基准，不覆盖全目录核验日期或任职窗口。关键词匹配日期记录，不能因关联的历史方向项目未写2027而把新2027日期过滤掉。

港中深AI的当前截止更正同步到两个学位项目、项目简介、材料日期和日历；旧观察、源对象、资格与原核验日期保留。第12份`tests/fixtures/evidence/phd-application-dates-2027-20261026.json`逐项记录53个精确变更，历史测试按各自登记截止点回放，生产数据仍由全部12份收据核对。

## 青年 PI 观察独立发布层（2026-12-30）
- `young-pi.html`、`assets/young-pi.js`、`assets/young-pi.css`：筛选/导出入口。
- `observations/young-pi-watch-20261230.json`：公开专业信息与来源，独立观察数据；`advisorId` 仅按精确身份关联既有目录。不得将观察记录直接写作已验证招生。
