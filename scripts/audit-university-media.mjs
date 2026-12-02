import {readFile,writeFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,sep} from 'node:path';
import sharp from 'sharp';
sharp.cache(false);
sharp.concurrency(1);
const root=fileURLToPath(new URL('../',import.meta.url));
const read=async path=>JSON.parse(await readFile(resolve(root,path),'utf8'));
const [entries,media,brands,summary]=await Promise.all(['lib/ministry-institutions.json','lib/atlas-media.json','lib/institution-branding.json','lib/ministry-summary.json'].map(read));
const countries=new Map(summary.documents.map(country=>[country.slug,country]));
const publicRoot=resolve(root,'public');
async function available(src,png=false){
 if(!src)return false;
 const path=resolve(publicRoot,src.replace(/^\//,''));
 if(!path.startsWith(publicRoot+sep))return false;
 try{const info=await stat(path);if(!info.isFile()||!info.size)return false;if(png){const bytes=await readFile(path);if(!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return false}await sharp(path,{failOn:'warning'}).stats();return true}catch{return false}
}
const rows=[];
for(const entry of entries){const photo=media.institutions[entry.id],brand=brands[entry.id];const [hasPhoto,hasLogo]=await Promise.all([available(photo?.src),available(brand?.logo,true)]);rows.push({id:entry.id,country:countries.get(entry.country).name,name:entry.name,photo:hasPhoto,logo:hasLogo,photoSource:photo?.source||'',logoSource:brand?.source||'',website:entry.website||'',profile:`/destinations?country=${entry.country}&institution=${entry.id}`})}
const totals={entries:rows.length,photos:rows.filter(r=>r.photo).length,logos:rows.filter(r=>r.logo).length,missingPhotos:rows.filter(r=>!r.photo).length,missingLogos:rows.filter(r=>!r.logo).length,both:rows.filter(r=>r.photo&&r.logo).length,neither:rows.filter(r=>!r.photo&&!r.logo).length,missingEither:rows.filter(r=>!r.photo||!r.logo).length,brokenReferencedPhotos:rows.filter(r=>media.institutions[r.id]&&!r.photo).length,brokenReferencedLogos:rows.filter(r=>brands[r.id]&&!r.logo).length};
const date=new Date().toISOString();
const csvCell=value=>'"'+String(value).replaceAll('"','""')+'"';
const csv=[['Entry ID','Country','Institution','Photo missing','Logo missing','Photograph source','Logo source','Institution website','Profile path'],...rows.filter(r=>!r.photo||!r.logo).map(r=>[r.id,r.country,r.name,!r.photo?'yes':'no',!r.logo?'yes':'no',r.photoSource,r.logoSource,r.website,r.profile])].map(row=>row.map(csvCell).join(',')).join('\r\n');
const countryRows=[...countries.values()].filter(c=>c.slug!=='distance-learning').sort((a,b)=>a.name.localeCompare(b.name)).map(c=>{const r=rows.filter(r=>r.country===c.name);return `| ${c.name} | ${r.length} | ${r.filter(x=>!x.logo).length} | ${r.filter(x=>!x.photo).length} |`}).join('\n');
const report=`# University media audit\n\nChecked ${date}. Counts cover all ${totals.entries.toLocaleString('en')} Ministry institution entries, including individual campuses and other listed institutions. They are entry counts, not unique parent-university counts.\n\n| Asset | Available | Missing | Coverage |\n|---|---:|---:|---:|\n| Original-colour PNG logo | ${totals.logos} | ${totals.missingLogos} | ${(100*totals.logos/totals.entries).toFixed(1)}% |\n| Institution photograph | ${totals.photos} | ${totals.missingPhotos} | ${(100*totals.photos/totals.entries).toFixed(1)}% |\n\n- Both present: **${totals.both}** entries.\n- Both absent: **${totals.neither}** entries.\n- Missing at least one asset: **${totals.missingEither}** entries. These gaps overlap; do not add the missing-logo and missing-photo counts.\n- Referenced but missing or invalid local files: **${totals.brokenReferencedPhotos} photos, ${totals.brokenReferencedLogos} logos**.\n- Country photography: ${Object.keys(media.countries).length} destinations.\n\nAll profiles remain available. Missing photos use clearly labelled institution identity panels; missing logos use labelled initials. This audit checks file availability, PNG signatures, and fully decodes every referenced logo and photograph; it does not repeat the historical visual review. See university-media-coverage.md for provenance and review methodology.\n\nThe spreadsheet university-media-missing.csv lists every remaining gap, with existing sources and the website profile path.\n\n## Missing assets by country\n\n| Country | Entries | Missing logos | Missing photos |\n|---|---:|---:|---:|\n${countryRows}\n`;
await Promise.all([writeFile(resolve(root,'docs/university-media-audit.md'),report),writeFile(resolve(root,'docs/university-media-missing.csv'),'\ufeff'+csv),writeFile(resolve(root,'docs/university-media-audit.json'),JSON.stringify({checkedAt:date,...totals},null,2)+'\n')]);
console.log(JSON.stringify(totals,null,2));
if(totals.brokenReferencedPhotos||totals.brokenReferencedLogos)process.exitCode=1;
