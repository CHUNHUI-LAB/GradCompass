"""Freeze an exact public release allowlist; never recursively copy research folders."""
from pathlib import Path
import hashlib,json,re,subprocess
root=Path(__file__).resolve().parent.parent
# Read and validate before touching any application files. Reviewed metadata is
# authoritative; only computed counters and the explicit release allowlist change.
def reject_json_constant(value):
    raise ValueError('Invalid JSON constant: '+value)
try:
    manifest=json.loads((root/'release-manifest.json').read_text(),parse_constant=reject_json_constant)
    # Python otherwise accepts NaN/Infinity and can overflow numeric literals.
    json.dumps(manifest,allow_nan=False)
except (OSError,UnicodeError,ValueError) as error:
    raise SystemExit('Expected an existing GradCompass release manifest: '+str(error))
if not isinstance(manifest,dict) or manifest.get('project')!='GradCompass':
    raise SystemExit('Expected an existing GradCompass release manifest')
# Version only the changed dependency chain; unchanged modules retain their URLs.
def version(name):return hashlib.sha256((root/name).read_bytes()).hexdigest()[:12]
app=root/'assets/app.js'
dataset_owners=[app,root/'assets/editorial-views.js']
source_text={owner:owner.read_text() for owner in dataset_owners}
for name in ['catalog.json','material-summaries.json','project-summaries.json','advisor-profiles.json','sustech-advisor-review-20261004.json','tsinghua-advisor-review-20261004.json','pku-advisor-review-20261004.json','zju-advisor-review-20261005.json','fudan-advisor-review-20261005.json','sjtu-advisor-review-20261005.json','nju-advisor-review-20261005.json','ustc-advisor-review-20261005.json','tongji-advisor-review-20261005.json','seu-advisor-review-20261005.json','sjtu-robotics-advisor-review-20261005.json']:
    count=0
    for owner in dataset_owners:
        source_text[owner],replaced=re.subn(r"(?<=[/'])"+re.escape(name)+r"(?:\?v=[0-9a-f]+)?(?=')",name+'?v='+version('data/'+name),source_text[owner])
        count+=replaced
    if count!=1:raise SystemExit('Expected exactly one changed dataset URL: '+name)
source_text[app],count=re.subn(r"new URL\('\.\./data/application-experiences\.json(?:\?v=[0-9a-f]+)?'", "new URL('../data/application-experiences.json?v="+version('data/application-experiences.json')+"'",source_text[app])
if count!=1:raise SystemExit('Expected exactly one versioned experience dataset URL')
for owner,text in source_text.items():owner.write_text(text)
# Content-version the complete local dependency graph, including changed leaves.
# The dependency walk is acyclic; no stale unversioned core import may survive.
visited=set()
def freeze_module(name,active=()):
    if name in visited:return
    if name in active:raise SystemExit('Cyclic module imports: '+name)
    p=root/name
    text=p.read_text()
    def replace_import(match):
        prefix,target=match.group(1),match.group(2)
        child=(Path(name).parent/target).as_posix()
        freeze_module(child,(*active,name))
        return prefix+'./'+target+'?v='+version(child)+"'"
    text=re.sub(r"(from\s+')\./([^'?]+\.js)(?:\?v=[0-9a-f]+)?'",replace_import,text)
    p.write_text(text)
    visited.add(name)
freeze_module('assets/app.js')
freeze_module('assets/affiliations.js')
watch=root/'assets/young-pi.js'
watch_name='young-pi-watch-20261230.json'
watch_text,count=re.subn(r'(?<=/)' + re.escape(watch_name) + r"(?:\?v=[0-9a-f]+)?(?=')", watch_name+'?v='+version('observations/'+watch_name),watch.read_text())
if count!=1:raise SystemExit('Expected exactly one versioned young-PI dataset')
watch.write_text(watch_text)
watch_page=root/'young-pi.html'
watch_html=watch_page.read_text()
for attr,name in [('src','young-pi.js'),('href','young-pi.css')]:
    watch_html,count=re.subn(attr+r'="\./assets/'+re.escape(name)+r'(?:\?v=[0-9a-f]+)?"',attr+'="./assets/'+name+'?v='+version('assets/'+name)+'"',watch_html)
    if count!=1:raise SystemExit('Expected exactly one versioned young-PI entry: '+name)
watch_page.write_text(watch_html)

affiliations=root/'affiliations.html'
affiliations_html=affiliations.read_text()
for attr,name in [('src','affiliations.js'),('href','affiliations.css')]:
    affiliations_html,count=re.subn(attr+r'="./assets/'+re.escape(name)+r'(?:\?v=[0-9a-f]+)?"', attr+'="./assets/'+name+'?v='+version('assets/'+name)+'"', affiliations_html)
    if count!=1:raise SystemExit('Expected exactly one versioned affiliation entry: '+name)
affiliations.write_text(affiliations_html)
index=root/'index.html'
html=index.read_text()
for attr,name in [('src','app.js'),('href','style.css')]:
    html,count=re.subn(attr+r'="\./assets/'+re.escape(name)+r'(?:\?v=[0-9a-f]+)?"', attr+'="./assets/'+name+'?v='+version('assets/'+name)+'"', html)
    if count!=1:raise SystemExit('Expected exactly one versioned entry: '+name)
index.write_text(html)
files=['data/sjtu-robotics-advisor-review-20261005.json','data/zju-advisor-review-20261005.json','data/zju-robotics-advisor-review-20261005.json','data/fudan-advisor-review-20261005.json','data/sjtu-advisor-review-20261005.json','data/nju-advisor-review-20261005.json','data/nju-robotics-advisor-review-20261005.json','data/ustc-advisor-review-20261005.json','data/tongji-advisor-review-20261005.json','data/seu-advisor-review-20261005.json','tests/seven-schools-review.test.mjs','tests/zju-expansion.test.mjs','tests/nju-expansion.test.mjs','tests/sjtu-expansion.test.mjs','data/sustech-advisor-review-20261004.json','data/tsinghua-advisor-review-20261004.json','data/pku-advisor-review-20261004.json','tests/sustech-review.test.mjs','tests/tsinghua-review.test.mjs','tests/pku-review.test.mjs','REPO-MAP.md','data/maintenance-2026-10-04.json','tests/hku-ris-baseline.mjs','tests/hku-ris.test.mjs','tests/advisor-additions-baseline.mjs','tests/experience-batch-20261004-baseline.mjs','tests/experience-batch-20261004.test.mjs','assets/project-comparison.js','tests/project-comparison.test.mjs','tests/f2-design.test.mjs','tests/f2-comparison-navigation.test.mjs','tests/reader-association-copy.test.mjs','tests/experience-october.test.mjs','tests/maintenance-baseline.mjs','tests/cityu-current-cycle.test.mjs','data/maintenance-2026-10-03.json','assets/campus-art.webp','tests/editorial-design.test.mjs','tests/experience-workspace.test.mjs','tests/active-filters.test.mjs','tests/recruitment-update.test.mjs','tests/recruitment-baseline.mjs','tests/profiles-final5.test.mjs','tests/profiles-batch5.test.mjs','tests/experience-recent.test.mjs','tests/cycle-refresh.test.mjs','tests/project-final10.test.mjs','assets/page-overviews.js','tests/page-overviews.test.mjs','tests/page-overview-navigation.test.mjs','tests/page-overviews-browser.mjs','.nojekyll','index.html','assets/app.js','assets/core.js','assets/profiles.js','assets/style.css','assets/favicon.svg','data/catalog.json','data/advisor-profiles.json','data/catalog-test-manifest.json','data/ra-positions.json','data/update-status.json','README.md','QA.md','package.json','tests/core.test.mjs','tests/profiles.test.mjs','tests/ranks.test.mjs','tests/opportunities.test.mjs','tests/render.test.mjs','tests/browser-smoke.mjs','scripts/freeze.py','assets/experiences.js','data/application-experiences.json','data/application-experience-provenance.json','tests/experiences.test.mjs','tests/experiences-browser.mjs','tests/experience-navigation.test.mjs','assets/record-summaries.js','assets/material-supplement.js','data/material-summaries.json','tests/record-summaries.test.mjs','tests/summary-navigation.test.mjs','tests/material-supplement.test.mjs','tests/material-loading.test.mjs','tests/resource-versions.test.mjs','tests/experience-expansion.test.mjs','tests/experience-batch2.test.mjs','data/project-summaries.json','tests/project-summaries.test.mjs','tests/project-loading.test.mjs','tests/cityu-cycle-review.test.mjs','tests/project-summaries-browser.mjs','tests/project-expansion.test.mjs']
files.extend(['tests/full-profile-coverage.test.mjs','tests/nju-tongji-ustc-profiles.test.mjs','tests/pku-profiles.test.mjs','tests/pku-baseline.mjs','tests/pku-history.test.mjs','tests/fixtures/history/reviewed-pku-20261004.json','tests/seven-schools-baseline.mjs','tests/seven-schools-history.test.mjs','tests/fixtures/history/reviewed-seven-schools-20261005.json'])
files.extend(['audits/985-nankai-20261112.json','audits/985-nankai-20261112.md','tests/nankai-expansion-20261112.test.mjs','tests/fixtures/evidence/985-nankai-20261112.json'])
files.extend(['audits/985-tju-20261116.json','audits/985-tju-20261116.md','tests/tju-expansion-20261116.test.mjs','tests/fixtures/evidence/985-tju-20261116.json'])
files.append('tests/freeze-preservation.test.mjs')
files.append('tests/profile-link-label-20261117.test.mjs')
files.append('tests/intake-declaration-labels-20261117.test.mjs')
files.extend(['scripts/public-counts.mjs','tests/public-discovery.test.mjs','tests/optional-loading.test.mjs'])
files.extend(['tests/fixtures/history/reviewed-source-deltas.json', 'tests/historical-source-baseline.mjs', 'tests/historical-source-baseline.test.mjs', 'tests/historical-source-fs.mjs'])
files.extend(['tests/current-correction-baseline.mjs', 'tests/current-correction-baseline.test.mjs', 'tests/concurrent-reference-baseline.mjs', 'tests/concurrent-reference-baseline.test.mjs', 'tests/fixtures/history/reviewed-current-corrections.json', 'tests/fixtures/history/reviewed-concurrent-reference.json'])
files.extend(['tests/strict-history-transform.mjs', 'tests/latest-3f294-baseline.mjs', 'tests/latest-3f294-baseline.test.mjs', 'tests/fixtures/history/reviewed-concurrent-3f294.json', 'tests/fixtures/history/reviewed-current-3f294-corrections.json'])
files.extend(['tests/detail-ui-baseline.mjs', 'tests/detail-ui-baseline.test.mjs', 'tests/fixtures/history/reviewed-detail-ui-polish.json', 'tests/detail-reader-polish.test.mjs'])
files.extend(['tests/overseas-baseline.mjs','tests/overseas-additions.test.mjs','tests/fixtures/history/reviewed-overseas-20261004.json'])
files.extend(['tests/current-main-baseline.mjs','tests/current-main-history.test.mjs','tests/fixtures/history/reviewed-current-main-03b16.json'])
files.extend(['tests/robotics-expansion-baseline.mjs','tests/robotics-expansion-history.test.mjs','tests/fixtures/history/reviewed-robotics-expansion.json'])
files.extend(['tests/avatar-initials-baseline.mjs','tests/avatar-initials-history.test.mjs','tests/fixtures/history/reviewed-avatar-initials.json'])
files.extend(['tests/jhu-language-baseline.mjs','tests/jhu-language-history-fs.mjs','tests/jhu-language-current.test.mjs','tests/fixtures/history/reviewed-jhu-language-20261005.json'])
files.extend(['data/four-schools-exploration-20261006.json','tests/four-schools-review.test.mjs','tests/four-schools-expansion-baseline.mjs','tests/four-schools-expansion-history.test.mjs','tests/fixtures/history/reviewed-four-schools-expansion-20261006.json'])
files.extend(['tests/sjtu-expansion-baseline.mjs','tests/sjtu-expansion-history.test.mjs','tests/fixtures/history/reviewed-sjtu-expansion.json'])
files.extend(['data/maintenance-2026-10-06.json', 'tests/public-audit-20261006.test.mjs', 'tests/public-audit-20261006-baseline.mjs', 'tests/public-audit-20261006-history-fs.mjs', 'tests/fixtures/history/reviewed-public-audit-20261006.json', 'tests/public-audit-release-20261006-baseline.mjs', 'tests/public-audit-release-20261006.test.mjs', 'tests/fixtures/history/reviewed-public-audit-release-20261006.json', 'tests/fixtures/history/reviewed-pre-public-audit-release-079eaea.json', 'tests/fixtures/history/public-audit-20261006-app.js', 'tests/fixtures/history/public-audit-20261006-index.html'])
files.extend(['audits/advisor-completeness-20261009.json', 'audits/source-access-20261009.json', 'scripts/audit_advisors.py', 'tests/advisor-completeness-audit.test.mjs'])
files.extend(['tests/date-summary-20261006-baseline.mjs', 'tests/date-summary-20261006.test.mjs', 'tests/fixtures/history/reviewed-date-summary-20261006.json'])
files.extend(['tests/ra-deadline-provenance.test.mjs', 'tests/ra-deadline-20261007-baseline.mjs', 'tests/ra-deadline-20261007-history.test.mjs', 'tests/fixtures/history/reviewed-ra-deadline-20261007.json'])
files.extend(['tests/detail-return-focus.test.mjs', 'tests/detail-return-focus-baseline.mjs', 'tests/detail-return-focus-history.test.mjs', 'tests/fixtures/history/detail-return-focus-20261007.json'])
files.extend(["tests/cuhk-deadline-20261007-baseline.mjs","tests/cuhk-deadline-20261007.test.mjs","tests/fixtures/history/reviewed-cuhk-deadline-20261007.json"])
files.extend(['tests/profile-coverage-baseline.mjs','tests/profile-coverage-history-fs.mjs','tests/profile-coverage-history.test.mjs','tests/fixtures/history/reviewed-profile-coverage-20261008.json'])
files.extend(['tests/published-history-fs.mjs','tests/published-history-inputs.test.mjs','tests/reviewed-public-data.mjs','tests/evidence-reviews.mjs','tests/live-data-maintenance.test.mjs','tests/fixtures/history/published-inputs-4653bbd.json.gz','tests/fixtures/evidence/maintenance-20261008.json'])
files.extend(['audits/homepage-enrichment-20261010.json','tests/homepage-enrichment.test.mjs','tests/fixtures/evidence/homepages-20261010.json'])
files.extend(['assets/appointments.js','audits/appointment-review-20261010.json','audits/appointment-summary-20261010.md','tests/appointments.test.mjs','tests/appointment-ui.test.mjs','tests/fixtures/evidence/appointments-20261010.json'])
files.extend(['tests/fixtures/evidence/hku-ris-materials-20261011.json','tests/hku-ris-materials-20261011.test.mjs'])
files.extend(['assets/advisor-cards.js','assets/editorial-views.js','assets/reader.js','assets/result-dom.js','assets/opportunity-comparison.js','tests/advisor-cards.test.mjs','tests/editorial-views.test.mjs','tests/reader.test.mjs','tests/opportunity-comparison.test.mjs','REDESIGN.md','package-lock.json','tests/fixtures/history/published-test-inputs-2737399.json.gz','tests/published-test-inputs.test.mjs'])
files.extend(['audits/pku-expansion-20261019.json','audits/pku-expansion-summary-20261019.md','tests/fixtures/evidence/pku-expansion-20261019.json','tests/pku-expansion-20261019.test.mjs'])
files.append('tests/fixtures/history/published-test-inputs-pku-20261019.json.gz')
files.extend(['audits/tongji-rescreen-20261019.json','audits/tongji-rescreen-summary-20261019.md','tests/fixtures/evidence/tongji-rescreen-20261019.json','tests/tongji-rescreen-20261019.test.mjs'])
files.append('tests/fixtures/history/published-test-inputs-tongji-20261019.json.gz')
files.extend(['tests/fixtures/history/published-test-inputs-summary-navigation-20261028.json.gz','tests/summary-navigation-history.test.mjs'])
files.extend(['audits/all-schools-rescreen-20261019.json','audits/all-schools-rescreen-summary-20261019.md','tests/fixtures/evidence/all-schools-rescreen-20261019.json','tests/all-schools-rescreen-20261019.test.mjs','tests/fixtures/history/published-test-inputs-all-schools-20261019.json.gz'])
files.extend(['audits/appointment-source-followup-20261019.json','tests/fixtures/evidence/appointment-source-followup-20261019.json'])
files.extend(['audits/existing-doctoral-links-summary-20261019.md','audits/existing-doctoral-links-20261019.json','tests/fixtures/evidence/existing-doctoral-links-20261019.json','tests/existing-doctoral-links-20261019.test.mjs'])
files.extend(['audits/rescreen-summary-20261026.md','audits/rescreen-20261026.json','tests/fixtures/evidence/rescreen-20261026.json','tests/rescreen-20261026.test.mjs'])
files.extend(['audits/robotics-scope-correction-summary-20261026.md','audits/robotics-scope-correction-20261026.json','tests/fixtures/evidence/robotics-scope-correction-20261026.json','tests/robotics-scope-correction-20261026.test.mjs'])
files.extend(['audits/phd-application-dates-2027-summary-20261026.md','audits/phd-application-dates-2027-20261026.json','tests/fixtures/evidence/phd-application-dates-2027-20261026.json','tests/phd-application-dates-2027-20261026.test.mjs'])
files.extend(['audits/advisor-followup-20261103.json','audits/advisor-followup-summary-20261103.md','tests/fixtures/evidence/advisor-followup-20261103.json','tests/advisor-followup-20261103.test.mjs'])
files.extend(['audits/985-ruc-20261103.json', 'audits/985-ruc-summary-20261103.md', 'tests/fixtures/evidence/985-ruc-20261103.json'])
files.append('tests/sequential-evidence.test.mjs')
files.extend(['audits/ruc-census-followup-20261103.json', 'audits/ruc-census-followup-20261103.md', 'tests/fixtures/evidence/ruc-census-followup-20261103.json', 'tests/ruc-census-followup.test.mjs'])
files.extend(['audits/ruc-wang-feifei-20261105.json', 'audits/ruc-wang-feifei-20261105.md', 'tests/fixtures/evidence/ruc-wang-feifei-20261105.json', 'tests/ruc-wang-feifei.test.mjs'])
files.extend(['audits/ruc-shen-dong-20261105.json', 'audits/ruc-shen-dong-20261105.md', 'tests/fixtures/evidence/ruc-shen-dong-20261105.json', 'tests/ruc-shen-dong.test.mjs'])
files.extend(['audits/ruc-observations-20261105.json', 'audits/ruc-observations-20261105.md', 'tests/ruc-observations.test.mjs'])
files.extend(['audits/985-buaa-20261105.json', 'audits/985-buaa-20261105.md', 'tests/fixtures/evidence/985-buaa-20261105.json', 'tests/buaa-expansion-20261105.test.mjs'])
files.extend(['assets/recruitment-priorities.js','assets/advisor-priorities.js','tests/advisor-priorities.test.mjs','tests/advisor-priorities-browser.mjs'])
files.extend(['audits/985-bit-20261105.json','audits/985-bit-20261105.md','tests/fixtures/evidence/985-bit-20261105.json','tests/bit-expansion-20261105.test.mjs'])
files.extend(['audits/recruitment-2028-20261107.json','audits/recruitment-2028-20261107.md','tests/recruitment-summary-20261107.test.mjs'])
files.extend(['audits/985-cau-20261108.json','audits/985-cau-20261108.md','tests/fixtures/evidence/985-cau-20261108.json','tests/cau-expansion-20261108.test.mjs'])
files.extend(['audits/985-bnu-20261111.json','audits/985-bnu-20261111.md','tests/fixtures/evidence/985-bnu-20261111.json','tests/bnu-expansion-20261111.test.mjs','tests/personal-msc-discovery.test.mjs'])
files.extend(['tests/fixtures/evidence/bnu-card-themes-correction-20261111.json','tests/bnu-card-themes-correction-20261111.test.mjs'])
files.extend(['tests/fixtures/evidence/muc-card-theme-correction-20261112.json'])
files.extend(['audits/985-muc-20261112.json','audits/985-muc-20261112.md','tests/fixtures/evidence/985-muc-20261112.json','tests/muc-expansion-20261112.test.mjs'])
files.extend(['audits/recruitment-2028-refresh-20261116.json','audits/recruitment-2028-refresh-20261116.md','tests/recruitment-refresh-20261116.test.mjs'])
files.extend(['audits/985-dlut-20261116.json','audits/985-dlut-20261116.md','tests/fixtures/evidence/985-dlut-20261116.json','tests/dlut-expansion-20261116.test.mjs'])
files.extend(['audits/985-neu-20261116.json','audits/985-neu-20261116.md','tests/fixtures/evidence/985-neu-20261116.json','tests/neu-expansion-20261116.test.mjs'])
files.extend(['audits/985-jlu-20261116.json','audits/985-jlu-20261116.md','tests/fixtures/evidence/985-jlu-20261116.json','tests/jlu-expansion-20261116.test.mjs'])
files.extend(['audits/985-hit-20261117.json','audits/985-hit-20261117.md','tests/fixtures/evidence/985-hit-20261117.json','tests/hit-expansion-20261117.test.mjs'])
files.extend(['audits/tongji-tianye-20261117.json','audits/tongji-tianye-20261117.md','tests/fixtures/evidence/tongji-tianye-20261117.json','tests/tongji-tianye-20261117.test.mjs'])
files.extend(['audits/985-ecnu-20261117.json','audits/985-ecnu-20261117.md','tests/fixtures/evidence/985-ecnu-20261117.json','tests/ecnu-expansion-20261117.test.mjs'])
files.extend(['audits/985-xmu-20261117.json','audits/985-xmu-20261117.md','tests/fixtures/evidence/985-xmu-20261117.json','tests/xmu-expansion-20261117.test.mjs'])
files.extend(['audits/ecnu-direction-labels-20261117.md','tests/fixtures/evidence/ecnu-direction-labels-20261117.json','tests/ecnu-direction-labels-20261117.test.mjs'])
files.extend(['audits/985-sdu-20261117.json', 'audits/985-sdu-20261117.md', 'tests/fixtures/evidence/985-sdu-20261117.json', 'tests/sdu-expansion-20261117.test.mjs'])
files.extend(['audits/985-ouc-20261117.json', 'audits/985-ouc-20261117.md', 'tests/fixtures/evidence/985-ouc-20261117.json', 'tests/ouc-expansion-20261117.test.mjs'])
files.extend(['tests/tenured-professor-rank-20261117.test.mjs'])
files.extend(['audits/ouc-caojingchao-20261117.json', 'audits/ouc-caojingchao-20261117.md', 'tests/fixtures/evidence/ouc-caojingchao-20261117.json', 'tests/ouc-caojingchao-20261117.test.mjs'])
files.extend(['audits/985-whu-20261117.json', 'audits/985-whu-20261117.md', 'tests/fixtures/evidence/985-whu-20261117.json', 'tests/whu-expansion-20261117.test.mjs'])
files.extend(['audits/985-hust-20261117.json', 'audits/985-hust-20261117.md', 'tests/fixtures/evidence/985-hust-20261117.json', 'tests/hust-expansion-20261117.test.mjs'])
files.extend(['audits/985-hnu-20261117.json', 'audits/985-hnu-20261117.md', 'tests/fixtures/evidence/985-hnu-20261117.json', 'tests/hnu-expansion-20261117.test.mjs'])
files.extend(['audits/hnu-supplement-20261117.json', 'audits/hnu-supplement-20261117.md', 'tests/fixtures/evidence/hnu-supplement-20261117.json', 'tests/hnu-supplement-20261117.test.mjs'])
files.extend(['audits/985-csu-20261117.json', 'audits/985-csu-20261117.md', 'tests/fixtures/evidence/985-csu-20261117.json', 'tests/csu-expansion-20261117.test.mjs'])
files.extend(['audits/985-nudt-20261117.json', 'audits/985-nudt-20261117.md', 'tests/fixtures/evidence/985-nudt-20261117.json', 'tests/nudt-expansion-20261117.test.mjs'])
files.extend(['audits/985-sysu-20261118.json', 'audits/985-sysu-20261118.md', 'tests/fixtures/evidence/985-sysu-20261118.json', 'tests/sysu-expansion-20261118.test.mjs'])
files.extend(['audits/985-scut-20261118.json', 'audits/985-scut-20261118.md', 'tests/fixtures/evidence/985-scut-20261118.json', 'tests/scut-expansion-20261118.test.mjs'])
files.extend(['audits/985-scu-20261118.json', 'audits/985-scu-20261118.md', 'tests/fixtures/evidence/985-scu-20261118.json', 'tests/scu-expansion-20261118.test.mjs'])
files.extend(['audits/985-uestc-20261119.json', 'audits/985-uestc-20261119.md', 'tests/fixtures/evidence/985-uestc-20261119.json', 'tests/uestc-expansion-20261119.test.mjs'])
files.extend(['tests/fixtures/evidence/uestc-appointment-status-20261119.json', 'tests/uestc-appointment-status-20261119.test.mjs'])
files.extend(['audits/985-cqu-20261119.json', 'audits/985-cqu-20261119.md', 'tests/fixtures/evidence/985-cqu-20261119.json', 'tests/cqu-expansion-20261119.test.mjs'])
files.extend(['audits/985-xjtu-20261119.json', 'audits/985-xjtu-20261119.md', 'tests/fixtures/evidence/985-xjtu-20261119.json', 'tests/xjtu-expansion-20261119.test.mjs'])
files.extend(['audits/985-nwpu-20261119.json', 'audits/985-nwpu-20261119.md', 'tests/fixtures/evidence/985-nwpu-20261119.json', 'tests/nwpu-expansion-20261119.test.mjs'])
files.extend(['audits/985-lzu-20261119.json', 'audits/985-lzu-20261119.md', 'tests/fixtures/evidence/985-lzu-20261119.json', 'tests/lzu-expansion-20261119.test.mjs'])
files.extend(['audits/985-nwsuaf-20261119.json', 'audits/985-nwsuaf-20261119.md', 'tests/fixtures/evidence/985-nwsuaf-20261119.json', 'tests/nwsuaf-expansion-20261119.test.mjs'])
files.extend(['affiliations.html','assets/affiliations.js','assets/affiliations.css','assets/affiliation-records.js','audits/advisor-affiliations-20261123.md','tests/affiliations.test.mjs','assets/team-recruitment.js','tests/team-recruitment.test.mjs'])
files.extend(['audits/sdu-robotics-supplement-20261127.md', 'tests/fixtures/evidence/sdu-robotics-supplement-20261127.json', 'tests/sdu-robotics-supplement-20261127.test.mjs'])
files.extend(['audits/sdu-yuanxianfeng-20261127.md', 'tests/fixtures/evidence/sdu-yuanxianfeng-20261127.json', 'tests/sdu-yuanxianfeng-20261127.test.mjs'])
files.extend(['assets/advisor-honors.js','tests/advisor-honors.test.mjs','audits/advisor-honors-20261223.md','assets/advisor-honor-audit.js','tests/advisor-honor-audit.test.mjs','audits/advisor-honors-20261224.md'])
files.extend('assets/advisor-honor-audit-%02d.js'%i for i in range(1,21))
files.append('tests/fixtures/history/historical-source-fs-4653bbd.mjs')
files.extend(['young-pi.html','assets/young-pi.js','assets/young-pi.css','observations/young-pi-watch-20261230.json','tests/young-pi-watch.test.mjs'])
profile_sources=set()
def collect_sources(value):
    if isinstance(value,list):
        for item in value:collect_sources(item)
    elif isinstance(value,dict):
        for key,item in value.items():
            if key=='sources':
                profile_sources.update(s['url'] for s in item)
            else:collect_sources(item)
collect_sources(json.loads((root/'data/advisor-profiles.json').read_text())['profiles'][30:])
manifest['newProfileCitedSourceCount']=len(profile_sources)
manifest.update(json.loads(subprocess.check_output(['node','scripts/public-counts.mjs'],cwd=root,text=True)))
# The reviewed revision is caller-owned metadata, not a derived content counter.
manifest['allowedFiles']=[]
for name in sorted(set(files)):
    p=root/name
    if not p.is_file():raise SystemExit('Missing allowlisted file: '+name)
    content=p.read_bytes()
    manifest['allowedFiles'].append({'path':name,'bytes':len(content),'sha256':hashlib.sha256(content).hexdigest()})
(root/'release-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'fileCount':len(files),'manifestSha256':hashlib.sha256((root/'release-manifest.json').read_bytes()).hexdigest()}))
