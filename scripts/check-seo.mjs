import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {parse}=require('next/dist/compiled/node-html-parser');
const origin=process.argv[2]||'http://localhost:5174';
const canonicalOrigin='https://www.arjaa.om';
const main=['/student-success-stories','/partnerships','/','/programmes','/destinations','/scholars','/about','/podcast','/faqs','/consultation'];
const pages=[...main,'/ar','/destinations?country=germany','/destinations?country=kenya'];
const titles=new Set();
for(const path of pages){
 const response=await fetch(origin+path,{headers:{'User-Agent':'Googlebot'},signal:AbortSignal.timeout(60000)});
 assert.equal(response.status,200,path);
 assert.ok(!response.headers.get('x-robots-tag')?.includes('noindex'),path);
 const doc=parse(await response.text());
 const title=doc.querySelector('title')?.text;
 assert.ok(title?.includes('ARJAA'),path+' title');
 assert.ok(!titles.has(title),path+' unique title');titles.add(title);
 assert.equal(new URL(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).href,new URL(canonicalOrigin+path).href,path+' canonical');
 assert.ok(doc.querySelector('meta[name="description"]')?.getAttribute('content')?.length>50,path+' description');
 assert.ok(!doc.querySelector('meta[name="robots"]')?.getAttribute('content')?.includes('noindex'),path+' robots');
 assert.equal(new URL(doc.querySelector('meta[property="og:url"]')?.getAttribute('content')).href,new URL(canonicalOrigin+path).href);
 assert.ok(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')?.startsWith(canonicalOrigin));
 assert.equal(doc.querySelectorAll('h1').length,1,path+' single H1');
 const schemas=doc.querySelectorAll('script[type="application/ld+json"]').flatMap(node=>JSON.parse(node.text));
 assert.ok(schemas.some(item=>item['@type']==='Organization'&&item.email==='arjaaom@gmail.com'));
 assert.ok(schemas.some(item=>item['@type']==='WebSite'));
 if(path!=='/'&&path!=='/ar')assert.ok(schemas.some(item=>item['@type']==='BreadcrumbList'),path+' breadcrumb');
 if(path==='/'||path==='/ar'){
  assert.equal(doc.querySelector('link[hreflang="ar"]')?.getAttribute('href'),canonicalOrigin+'/ar');
  assert.equal(new URL(doc.querySelector('link[hreflang="en"]')?.getAttribute('href')).href,canonicalOrigin+'/');
  assert.equal(doc.querySelector('.arjaa-shell')?.getAttribute('lang'),path==='/ar'?'ar':'en');
  assert.equal(doc.querySelector('.arjaa-shell')?.getAttribute('dir'),path==='/ar'?'rtl':'ltr');
  assert.ok(doc.querySelector(`a.language[href="${path==='/ar'?'/':'/ar'}"]`),'crawlable language switch');
  assert.match(doc.querySelector('h1').text,path==='/ar'?/مستقبلك/:/Your future/);
  if(path==='/ar')assert.match(doc.querySelector('title').text,/أرجاء/);
 }
 if(path==='/destinations')assert.equal(doc.querySelectorAll('.study-country-index a').length,54,'crawlable country links');
 if(path.includes('country='))assert.match(doc.querySelector('h1').text,/Study in/);
 console.log('PASS',path);
}
const sitemap=await fetch(origin+'/sitemap.xml');assert.equal(sitemap.status,200);
const xml=await sitemap.text();
const locations=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]);
assert.equal(locations.length,65);assert.equal(new Set(locations).size,65);
assert.ok(locations.includes(canonicalOrigin+'/ar'));
assert.ok(xml.includes('hreflang="ar"'));
assert.ok(locations.every(url=>url.startsWith(canonicalOrigin+'/')&&!url.includes('concepts')&&!url.includes('/guide')));
for(const path of main)assert.ok(locations.includes(canonicalOrigin+path));
const robots=await fetch(origin+'/robots.txt');assert.equal(robots.status,200);
const rules=await robots.text();assert.ok(rules.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
assert.ok(!/^Disallow:\s*\/$/m.test(rules));
for(const path of ['/concepts','/concepts/previous','/destinations?view=saved','/destinations?q=test']){
 const doc=parse(await (await fetch(origin+path,{headers:{'User-Agent':'Googlebot'}})).text());
 assert.ok(doc.querySelector('meta[name="robots"]')?.getAttribute('content')?.includes('noindex'),path+' excluded');
}
for(const [alias,target] of Object.entries({'/book-a-consultation':'/consultation','/frequently-asked-questions':'/faqs','/our-podcast':'/podcast','/our-courses-mentoring':'/programmes','/destinations/guide?country=germany':'/destinations?country=germany'})){
 const response=await fetch(origin+alias,{redirect:'manual'});
 assert.equal(response.status,308,alias+' permanent redirect');
 assert.equal(new URL(response.headers.get('location'),origin).pathname,new URL(target,origin).pathname);
 assert.equal(new URL(response.headers.get('location'),origin).search,new URL(target,origin).search);
}
const missing=await fetch(origin+'/this-page-does-not-exist-seo-check');assert.equal(missing.status,404);
console.log('PASS sitemap (65 URLs), bilingual homepage HTML, robots, noindex states, permanent redirects and real 404');
