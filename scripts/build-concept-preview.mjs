import fs from 'node:fs/promises';
import sharp from 'sharp';
const read = async name => JSON.parse(await fs.readFile(`lib/${name}.json`, 'utf8'));
const [summary, institutions, media, brands] = await Promise.all(['ministry-summary', 'ministry-institutions', 'atlas-media', 'institution-branding'].map(read));
const selections = {
  uk: ['Oxford', 'Cambridge', 'Imperial'],
  germany: ['Technical University of Munich', 'Heidelberg', 'Humboldt'],
  switzerland: ['Technology Zurich', 'Lausanne', 'Geneva'],
  japan: ['Tokyo', 'Kyoto', 'Osaka'],
  australia: ['Melbourne', 'Australian National', 'Sydney'],
  canada: ['Toronto', 'McGill', 'British Columbia'],
};
const size = async image => { const m = await sharp(`public${image.src}`).metadata(); return {...image, width:m.width, height:m.height}; };
const countries = await Promise.all(Object.entries(selections).map(async ([slug, names]) => {
  const doc = summary.documents.find(d => d.slug === slug);
  const eligible = institutions.filter(e => e.country === slug && media.institutions[e.id] && brands[e.id]);
  const chosen = [...new Map([...names.map(n => eligible.find(e => e.name.toLowerCase().includes(n.toLowerCase()))).filter(Boolean), ...eligible].map(e => [e.id, e])).values()].slice(0,3);
  return {slug, name:doc.name, nameAr:doc.nameAr, count:doc.count, region:doc.region, photo:await size(media.countries[slug]), universities:await Promise.all(chosen.map(async e => ({id:e.id,name:e.name,photo:await size(media.institutions[e.id]),brand:brands[e.id]})))};
}));
await fs.writeFile('lib/concept-preview-data.json', JSON.stringify({snapshot:'2026-09-28',total:summary.entryCount,countryCount:summary.documents.filter(d=>d.slug!=='distance-learning').length,countries}, null, 2));
console.log(`Prepared ${countries.length} destinations and ${countries.flatMap(c=>c.universities).length} real university profiles.`);
