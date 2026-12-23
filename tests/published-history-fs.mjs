// Historical inputs come from one published commit, never from mutable live data.
// This reader is test-only. Production/current-source tests retain node:fs.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
export const publishedCommit='4653bbd56a237a618a58c6f599e32e071ddf7094';
export const publishedTree='140c6dc4d69cefadb4bb89836261bdc158bb19a2';
export const publishedArchiveSha256='a97bb5479abfc737a6059928e70d8401c3d16668e9eeff8e5483c7aaa6c571ef';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const root=fileURLToPath(new URL('../',import.meta.url));
export function decodePublishedArchive(compressed){
 assert.equal(sha(compressed),publishedArchiveSha256,'immutable published input archive');
 const snapshot=JSON.parse(gunzipSync(compressed));
 assert.equal(snapshot.schemaVersion,1);assert.equal(snapshot.commit,publishedCommit);assert.equal(snapshot.tree,publishedTree);
 for(const [name,row]of Object.entries(snapshot.files)){
  assert(!path.isAbsolute(name)&&!name.split('/').includes('..'),'safe historical path');
  const bytes=Buffer.from(row.base64,'base64');assert.equal(bytes.length,row.bytes,name+' historical length');assert.equal(sha(bytes),row.sha256,name+' historical SHA-256');
  assert.equal(crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`),bytes])).digest('hex'),row.gitBlob,name+' published Git blob');
 }
 return snapshot;
}
const archive=decodePublishedArchive(fs.readFileSync(new URL('./fixtures/history/published-inputs-4653bbd.json.gz',import.meta.url)));
// The dated release manifest also lists test programs. These previously fell
// through to mutable working files, so a current UI test edit invalidated old
// release evidence. This separate additive archive preserves only those old
// test bytes; the original published archive and all expected hashes stay exact.
export const publishedTestArchiveSha256='15764d5605492772346f5bb167059277bc93ed42846ac8e7674ef3c057548f51';
export function decodePublishedTestArchive(compressed){
 assert.equal(sha(compressed),publishedTestArchiveSha256,'immutable published test input archive');
 const snapshot=JSON.parse(gunzipSync(compressed));
 assert.equal(snapshot.schemaVersion,1);assert.equal(snapshot.sourceCommit,'273739928bd6c0e4a17005105f708d0030d7cdd8');assert.equal(snapshot.publishedManifestCommit,publishedCommit);
 const manifest=JSON.parse(Buffer.from(archive.files['release-manifest.json'].base64,'base64'));
 for(const [name,row] of Object.entries(snapshot.files)){
  assert(name.startsWith('tests/')&&!name.split('/').includes('..'),'test-only historical path');
  assert(!Object.hasOwn(archive.files,name),'original published input must not be shadowed');
  const expected=manifest.allowedFiles.find(file=>file.path===name);assert(expected,'test must belong to the published manifest');
  const bytes=Buffer.from(row.base64,'base64');assert.equal(bytes.length,row.bytes,name+' historical test length');assert.equal(sha(bytes),row.sha256,name+' historical test SHA-256');
  assert.equal(row.bytes,expected.bytes,name+' original manifest length');assert.equal(row.sha256,expected.sha256,name+' original manifest SHA-256');
 }
 return snapshot;
}
const testArchive=decodePublishedTestArchive(fs.readFileSync(new URL('./fixtures/history/published-test-inputs-2737399.json.gz',import.meta.url)));
export const publishedTestPaths=Object.freeze(Object.keys(testArchive.files));
export function publishedTestBytes(name){assert(Object.hasOwn(testArchive.files,name),'unarchived historical test: '+name);return Buffer.from(testArchive.files[name].base64,'base64');}
export const publishedIdentities=Object.freeze(structuredClone(archive.identities));
export const publishedPaths=Object.freeze(Object.keys(archive.files));
export function publishedBytes(name){assert(Object.hasOwn(archive.files,name),'unarchived historical input: '+name);return Buffer.from(archive.files[name].base64,'base64');}
export function publishedFileMetadata(name){assert(Object.hasOwn(archive.files,name));const {base64,...metadata}=archive.files[name];return {...metadata};}

// Further dated test programs retained when PKU's live cohort expands. This
// addition cannot replace either preexisting archive or any production input.
export const pkuHistoricalTestArchiveSha256='d2a36dfb5f48ac558ade70cc3db82de8efa927d488ae715a36ba89412cfb7b78';
export function decodePkuHistoricalTests(compressed){
 assert.equal(sha(compressed),pkuHistoricalTestArchiveSha256,'immutable PKU historical test inputs');
 const snapshot=JSON.parse(gunzipSync(compressed));
 assert.equal(snapshot.schemaVersion,1);assert.equal(snapshot.sourceCommit,publishedCommit);assert.equal(snapshot.publishedManifestCommit,publishedCommit);
 const manifest=JSON.parse(publishedBytes('release-manifest.json'));
 for(const [name,row]of Object.entries(snapshot.files)){
  assert(name.startsWith('tests/')&&!name.split('/').includes('..'));
  assert(!Object.hasOwn(archive.files,name)&&!Object.hasOwn(testArchive.files,name),'preexisting archives cannot be shadowed');
  const expected=manifest.allowedFiles.find(r=>r.path===name);assert(expected,'must exist in the published manifest');
  const bytes=Buffer.from(row.base64,'base64');assert.equal(bytes.length,expected.bytes);assert.equal(row.bytes,expected.bytes);assert.equal(sha(bytes),expected.sha256);assert.equal(row.sha256,expected.sha256);
 }
 return snapshot;
}
const pkuTestArchive=decodePkuHistoricalTests(fs.readFileSync(new URL('./fixtures/history/published-test-inputs-pku-20261019.json.gz',import.meta.url)));
export const pkuHistoricalTestPaths=Object.freeze(Object.keys(pkuTestArchive.files));
export function pkuHistoricalTestBytes(name){assert(Object.hasOwn(pkuTestArchive.files,name));return Buffer.from(pkuTestArchive.files[name].base64,'base64');}

// Additive Tongji dated-test bytes, fetched from the same original Git object.
// Only these two previously unarchived tests can be served; no production shadowing.
export const tongjiHistoricalTestArchiveSha256='b7d1f406fa0cd1f9784c133a17eb3008a82c3716314bf859503ec7c7805dfa9f';
export function decodeTongjiHistoricalTests(compressed){
 assert.equal(sha(compressed),tongjiHistoricalTestArchiveSha256,'immutable Tongji historical test inputs');
 const snapshot=JSON.parse(gunzipSync(compressed));
 assert.equal(snapshot.schemaVersion,1);assert.equal(snapshot.sourceCommit,publishedCommit);assert.equal(snapshot.publishedManifestCommit,publishedCommit);
 assert.deepEqual(Object.keys(snapshot.files),['tests/four-schools-review.test.mjs','tests/seven-schools-review.test.mjs']);
 const manifest=JSON.parse(publishedBytes('release-manifest.json'));
 for(const [name,row]of Object.entries(snapshot.files)){
  assert(!Object.hasOwn(archive.files,name)&&!Object.hasOwn(testArchive.files,name)&&!Object.hasOwn(pkuTestArchive.files,name),'preexisting archives cannot be shadowed');
  const expected=manifest.allowedFiles.find(r=>r.path===name);assert(expected);
  const bytes=Buffer.from(row.base64,'base64');assert.equal(bytes.length,expected.bytes);assert.equal(row.bytes,expected.bytes);assert.equal(sha(bytes),expected.sha256);assert.equal(row.sha256,expected.sha256);
 }
 return snapshot;
}
const tongjiTestArchive=decodeTongjiHistoricalTests(fs.readFileSync(new URL('./fixtures/history/published-test-inputs-tongji-20261019.json.gz',import.meta.url)));
export function tongjiHistoricalTestBytes(name){assert(Object.hasOwn(tongjiTestArchive.files,name));return Buffer.from(tongjiTestArchive.files[name].base64,'base64');}

// Independent original test bytes for this all-school cohort update. Current data is never served here.
export const allSchoolsHistoricalArchiveSha256='9b9d0d96e9b6d3c96d4a4c6f919d6f7de00588884f0f12bbc5781a7941ecf9cf';
export function decodeAllSchoolsHistoricalTests(compressed){
 assert.equal(sha(compressed),allSchoolsHistoricalArchiveSha256,'immutable all-school historical test inputs');
 const snapshot=JSON.parse(gunzipSync(compressed));assert.equal(snapshot.schemaVersion,1);assert.equal(snapshot.sourceCommit,publishedCommit);assert.equal(snapshot.publishedManifestCommit,publishedCommit);
 assert.deepEqual(Object.keys(snapshot.files),["tests/nju-expansion.test.mjs", "tests/sjtu-expansion.test.mjs", "tests/sustech-review.test.mjs", "tests/tsinghua-review.test.mjs", "tests/zju-expansion.test.mjs"]);
 const manifest=JSON.parse(publishedBytes('release-manifest.json'));
 for(const [name,row]of Object.entries(snapshot.files)){
  assert(!Object.hasOwn(archive.files,name)&&!Object.hasOwn(testArchive.files,name)&&!Object.hasOwn(pkuTestArchive.files,name)&&!Object.hasOwn(tongjiTestArchive.files,name),'preexisting history cannot be shadowed');
  const expected=manifest.allowedFiles.find(r=>r.path===name);assert(expected);const bytes=Buffer.from(row.base64,'base64');assert.equal(bytes.length,expected.bytes);assert.equal(row.bytes,expected.bytes);assert.equal(sha(bytes),expected.sha256);assert.equal(row.sha256,expected.sha256);
 }return snapshot;
}
const allSchoolsTestArchive=decodeAllSchoolsHistoricalTests(fs.readFileSync(new URL('./fixtures/history/published-test-inputs-all-schools-20261019.json.gz',import.meta.url)));
export const allSchoolsHistoricalTestPaths=Object.freeze(Object.keys(allSchoolsTestArchive.files));
export function allSchoolsHistoricalTestBytes(name){assert(Object.hasOwn(allSchoolsTestArchive.files,name));return Buffer.from(allSchoolsTestArchive.files[name].base64,'base64');}

// Preserve only the original summary navigation test when its live UI contract changes.
// Existing archives and production inputs remain authoritative and cannot be shadowed.
export const summaryNavigationArchiveSha256='77620440a1d11f1e9047e83bd4de38c00099557d46c3cd9eb658e7a13bf7fe6b';
export function decodeSummaryNavigationHistoricalTest(compressed){
 assert.equal(sha(compressed),summaryNavigationArchiveSha256,'immutable summary navigation historical test');
 const snapshot=JSON.parse(gunzipSync(compressed));
 assert.equal(snapshot.schemaVersion,1);assert.equal(snapshot.sourceCommit,publishedCommit);assert.equal(snapshot.publishedManifestCommit,publishedCommit);
 assert.deepEqual(Object.keys(snapshot.files),['tests/summary-navigation.test.mjs']);
 const manifest=JSON.parse(publishedBytes('release-manifest.json'));
 for(const [name,row]of Object.entries(snapshot.files)){
  for(const prior of [archive,testArchive,pkuTestArchive,tongjiTestArchive,allSchoolsTestArchive])assert(!Object.hasOwn(prior.files,name),'preexisting history cannot be shadowed');
  const expected=manifest.allowedFiles.find(r=>r.path===name);assert(expected);
  const bytes=Buffer.from(row.base64,'base64');assert.equal(bytes.length,expected.bytes);assert.equal(row.bytes,expected.bytes);assert.equal(sha(bytes),expected.sha256);assert.equal(row.sha256,expected.sha256);
  assert.equal(row.gitBlob,publishedIdentities[name].gitBlob);
  assert.equal(crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`),bytes])).digest('hex'),row.gitBlob);
 }
 return snapshot;
}
const summaryNavigationArchive=decodeSummaryNavigationHistoricalTest(fs.readFileSync(new URL('./fixtures/history/published-test-inputs-summary-navigation-20261028.json.gz',import.meta.url)));
export function summaryNavigationHistoricalTestBytes(name){assert(Object.hasOwn(summaryNavigationArchive.files,name),'unarchived summary navigation test: '+name);return Buffer.from(summaryNavigationArchive.files[name].base64,'base64');}

export function runPublishedCounts(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'gradcompass-published-counts-'));
 try{
  for(const name of publishedPaths.filter(p=>p.startsWith('assets/')||p.startsWith('data/')||p==='scripts/public-counts.mjs'||p==='package.json')){const target=path.join(dir,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,publishedBytes(name));}
  return JSON.parse(execFileSync(process.execPath,['scripts/public-counts.mjs'],{cwd:dir,encoding:'utf8'}));
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
// Preserve the exact published helper bytes separately from the optimized live test adapter.
const historicalFsPublished=fs.readFileSync(new URL('./fixtures/history/historical-source-fs-4653bbd.mjs',import.meta.url));
const historicalFsEntry=JSON.parse(publishedBytes('release-manifest.json')).allowedFiles.find(r=>r.path==='tests/historical-source-fs.mjs');
assert.equal(historicalFsPublished.length,historicalFsEntry.bytes);assert.equal(sha(historicalFsPublished),historicalFsEntry.sha256);
export default {...fs,readFileSync(file,options){
 const filename=file instanceof URL?fileURLToPath(file):typeof file==='string'?file:null;
 if(filename===null)return fs.readFileSync(file,options);
 const relative=path.relative(root,filename).split(path.sep).join('/');
 const encoding=typeof options==='string'?options:options?.encoding;
 if(relative==='tests/historical-source-fs.mjs')return encoding?historicalFsPublished.toString(encoding):Buffer.from(historicalFsPublished);
 if(Object.hasOwn(summaryNavigationArchive.files,relative)){const bytes=summaryNavigationHistoricalTestBytes(relative);return encoding?bytes.toString(encoding):bytes;}
 if(!Object.hasOwn(archive.files,relative)){
  if(!Object.hasOwn(testArchive.files,relative)){
   if(!Object.hasOwn(pkuTestArchive.files,relative)){
    if(!Object.hasOwn(tongjiTestArchive.files,relative)){if(!Object.hasOwn(allSchoolsTestArchive.files,relative))return fs.readFileSync(file,options);const bytes=allSchoolsHistoricalTestBytes(relative);return encoding?bytes.toString(encoding):bytes;}
    const bytes=tongjiHistoricalTestBytes(relative);return encoding?bytes.toString(encoding):bytes;
   }
   const bytes=pkuHistoricalTestBytes(relative);return encoding?bytes.toString(encoding):bytes;
  }
  const bytes=publishedTestBytes(relative);return encoding?bytes.toString(encoding):bytes;
 }
 const bytes=publishedBytes(relative);return encoding?bytes.toString(encoding):bytes;
}};
