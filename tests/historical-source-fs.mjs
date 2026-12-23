import {sjtuExpansionBytes} from './sjtu-expansion-baseline.mjs';
import {roboticsExpansionBytes} from './robotics-expansion-baseline.mjs';
import {currentMainBytes} from './current-main-baseline.mjs';
import {sevenBytes} from './seven-schools-baseline.mjs';
import {pkuBytes} from './pku-baseline.mjs';
import {overseasBytes} from './overseas-baseline.mjs';
import fs from './jhu-language-history-fs.mjs';
import path from 'node:path';
import nativeFs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {historicalSourceBytes} from './historical-source-baseline.mjs';
import {fullProfileCoverageBytes} from './full-profile-coverage-baseline.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
// Repeated App boot tests request the same large historical JSON fixtures.
// Cache only the exact source bytes (including path), not a mutable file path.
// Changed/temporary fixtures therefore continue to exercise every adapter.
const historicalCache=new Map();
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
// Explicit test-only read view for the 5e7cd36-era assertion files. Original
// expected values stay unchanged; production readers never import this helper.
// Current scope, actual source bytes and delta mutation tests use node:fs.
export default {
 ...fs,
 readFileSync(file,options){
  const encoding=typeof options==='string'?options:options?.encoding;
  const filename=file instanceof URL?fileURLToPath(file):typeof file==='string'?file:null;
  if(filename===null)return fs.readFileSync(file,options);
  const relative=path.relative(root,filename).split(path.sep).join('/');
  const key=relative.startsWith('data/')?relative+':'+hash(nativeFs.readFileSync(file)):null;
  if(key&&historicalCache.has(key)){const cached=historicalCache.get(key);return encoding?cached.toString(encoding):Buffer.from(cached);}
  const raw=fullProfileCoverageBytes(relative,fs.readFileSync(file));
  const bytes=relative.startsWith('data/')?historicalSourceBytes(relative,overseasBytes(relative,pkuBytes(relative,sevenBytes(relative,currentMainBytes(relative,roboticsExpansionBytes(relative,sjtuExpansionBytes(relative,raw))))))):raw;
  if(key){if(historicalCache.size>=8)historicalCache.delete(historicalCache.keys().next().value);historicalCache.set(key,Buffer.from(bytes));}
  return encoding?bytes.toString(encoding):bytes;
 },
};
