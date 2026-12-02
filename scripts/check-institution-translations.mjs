import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const cache=new Map();
function load(file){
 if(cache.has(file))return cache.get(file);
 if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));
 const exports={};cache.set(file,exports);
 const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
 vm.runInNewContext(source,{exports,require:specifier=>{const target=path.resolve(path.dirname(file),specifier);return load(path.extname(target)?target:target+'.ts')}},{filename:file});
 return exports;
}
const records=load(path.join(root,'lib/ministry-institutions.json'));
const translations=load(path.join(root,'lib/institution-names-ar.json'));
const {institutionName,institutionOriginalName}=load(path.join(root,'lib/institution-names.ts'));
const {institutionSearchIndex}=load(path.join(root,'lib/ministry-native.ts'));
const {normaliseGuide}=load(path.join(root,'lib/ministry-guide.ts'));
assert.equal(records.length,2258);
assert.deepEqual(Object.keys(translations).sort(),records.map(e=>e.id).sort());
for(const entry of records){
 const ar=institutionName(entry,true),en=institutionName(entry,false);
 assert.ok(/[\u0621-\u064a]/.test(ar),`${entry.id}: missing Arabic name`);
 assert.equal(ar.trim(),ar,`${entry.id}: surrounding whitespace`);
 assert.equal(en,/[\u0600-\u06ff]/.test(entry.name)&&entry.aliases?entry.aliases:entry.name,`${entry.id}: English changed`);
 const indexed=institutionSearchIndex.find(row=>row.entry.id===entry.id).text;
 for(const query of [ar,en,entry.name]){
  assert.ok(normaliseGuide(query).split(' ').filter(Boolean).every(word=>indexed.includes(word)),`${entry.id}: name not searchable: ${query}`);
 }
 assert.notEqual(institutionOriginalName(entry,true),ar,`${entry.id}: repeated profile name`);
}
const get=id=>records.find(e=>e.id===id);
assert.notEqual(institutionName(get('usa-402'),true),institutionName(get('usa-408'),true),'UC campuses must stay distinct');
assert.notEqual(institutionName(get('belgium-2'),true),institutionName(get('belgium-9'),true),'Louvain and Leuven must stay distinct');
assert.notEqual(institutionName(get('usa-231'),true),institutionName(get('usa-446'),true),'Miami institutions must stay distinct');
assert.equal(normaliseGuide('إِدِنْبَرَة'),normaliseGuide('ادنبرة'),'Arabic diacritics and alef variants should match');
console.log(`PASS: ${records.length} Arabic names, unchanged English names, bilingual search coverage, original profile names and campus distinctions.`);
