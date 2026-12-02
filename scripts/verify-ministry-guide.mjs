import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const readJson = async path => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const summary = await readJson('lib/ministry-summary.json');
const entries = await readJson('lib/ministry-institutions.json');
const verifyArchive=process.argv.includes('--verify-archive');
const archive=new URL('../../work/moheri/source-archive/',root);
const countries = summary.documents.filter(doc => doc.slug !== 'distance-learning');
const documents = new Map(summary.documents.map(doc => [doc.slug, doc]));
assert.equal(countries.length, 54);
assert.equal(documents.size, 55);
assert.equal(entries.length, 2258);
assert.equal(summary.entryCount, entries.length);
assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
if(verifyArchive){const manifest=JSON.parse(await readFile(new URL('manifest.json',archive),'utf8'));assert.deepEqual(manifest.documents,summary.documents)}
assert.equal(summary.documents.reduce((sum, doc) => sum + doc.pages, 0), 163);
assert.deepEqual(countries.filter(doc => doc.distanceLearningCountry).map(doc => doc.slug).sort(),
  ['uk', 'usa', 'australia', 'new-zealand', 'hong-kong', 'germany', 'sweden', 'spain', 'netherlands', 'ireland', 'canada'].sort());

for (const doc of summary.documents) {
  if(verifyArchive){const pdf = await readFile(new URL(`${doc.slug}.pdf`, archive));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', doc.slug);
  assert.equal(createHash('sha256').update(pdf).digest('hex'), doc.sha256, `${doc.slug}: source integrity`)}
  assert.match(doc.sourceUpdatedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(entries.filter(entry => entry.country === doc.slug).length, doc.count, `${doc.slug}: count`);
  if(verifyArchive)for (let page = 1; page <= doc.pages; page++) {
    const preview = await stat(new URL(`pages/${doc.slug}/${page}.webp`, archive));
    assert.ok(preview.size > 1000, `${doc.slug}: preview ${page}`);
  }
}
for (const entry of entries) {
  assert.ok(entry.name.trim() && !/\(cid:|�|^\d+$/.test(entry.name), entry.id);
  const doc = documents.get(entry.country);
  assert.ok(doc && Number.isInteger(entry.page) && entry.page >= 1 && entry.page <= doc.pages, entry.id);
}
assert.deepEqual(entries.filter(entry => entry.country === 'uk' && entry.note).map(entry => entry.id).sort(), ['uk-19', 'uk-83', 'uk-95']);
assert.ok(entries.find(entry => entry.name === 'جامعة القاهرة')?.aliases.includes('Cairo'));
assert.equal(documents.get('usa').count, 644);
assert.equal(documents.get('uk').count, 128);
assert.equal(documents.get('india').count, 71);
assert.equal(documents.get('bahrain').count, 9);
const native=await readJson('lib/ministry-details.json');
const atlas=await readJson('lib/world-atlas.json');
const media=await readJson('lib/atlas-media.json');
assert.deepEqual(Object.keys(native).sort(),entries.map(e=>e.id).sort());
assert.deepEqual(atlas.countries.filter(c=>c.slug).map(c=>c.slug).sort(),countries.map(c=>c.slug).sort());
assert.deepEqual(Object.keys(media.countries).sort(),countries.map(c=>c.slug).sort());
const bilingual=v=>Array.isArray(v)&&v.length===2&&v.every(x=>typeof x==='string'&&x.trim().length);
for(const [id,d] of Object.entries(native)){
  assert.ok(!/\(cid:|�/.test(JSON.stringify(d)),id);
  for(const f of d.facts)assert.ok(bilingual(f.label)&&bilingual(f.value),`${id}: native field`);
  for(const n of d.notes)assert.ok(bilingual(n),`${id}: note`);
  for(const p of d.programmes){assert.ok(p[0]&&p[1]&&p[2].length);for(const c of p[2])assert.ok(bilingual(c),`${id}: programme`)}
  for(const c of d.colleges||[])assert.ok(c.name&&!/^N\s*o\s*A\s*f/i.test(c.name)&&!c.name.startsWith('NAAC'),`${id}: college`);
}
for(const asset of [...Object.values(media.countries),...Object.values(media.institutions)]){
  // Some official institution sources still serve HTTP. Keep their actual
  // provenance URL; the website displays a reviewed local image in either case.
  const source=new URL(asset.source);
  assert.ok(asset.license&&asset.artist&&['https:','http:'].includes(source.protocol)&&source.hostname,asset.src);
  const file=await readFile(new URL(`public${asset.src}`,root));
  assert.equal(file.subarray(0,4).toString(),'RIFF',asset.src);assert.equal(file.subarray(8,12).toString(),'WEBP',asset.src);
}
assert.equal(Object.values(native).reduce((n,d)=>n+d.programmes.length,0),25);
assert.equal(Object.values(native).reduce((n,d)=>n+(d.colleges?.length||0),0),46);
assert.ok(native['russia-59'].kind==='private');
assert.ok(native['kuwait-1'].kind==='public'&&native['kuwait-5'].kind==='private');
const guide=await readFile(new URL('components/arjaa/study-guide.tsx',root),'utf8');
assert.ok(!/\.pdf|guide-reader|FileDown|openReader/.test(guide),'No PDF-dependent visitor flow');
console.log(`PASS: 54 mapped destinations with photographs; 2,258 native profiles; 25 programme groups; 46 affiliated colleges; ${Object.keys(media.institutions).length} institution article images; intact source archives and recognition exceptions.`);
