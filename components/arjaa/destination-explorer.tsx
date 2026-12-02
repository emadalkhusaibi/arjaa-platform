'use client';
import {CmsImage,CmsAnchor,CmsLink as Link} from './editable-media';


import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import {ArrowDown,ArrowUpRight,Bookmark,ChevronRight,Columns2,Search,X,ArrowLeft,Check,Maximize2,BookOpen} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {destinations,institutions,countryNames,countryIntroductions,institutionNamesAr,type Institution} from '@/lib/destinations';
import {useLang} from './shell';
import {GlassSelect} from './glass-select';
import {InstitutionProfile} from './institution-profile';
import {subjectIds,subjectLabels,subjectText} from '@/lib/institution-details';
import './destinations.css';
import './institution-experience.css';
import './ministry-guide.css';

const validCountry=(value:string)=>destinations.some(d=>d.slug===value)?value:'uk';
const storageKey='arjaa-institutions-v1';
function readSaved(){try{return localStorage.getItem(storageKey)||'[]'}catch{return '[]'}}
function subscribeSaved(notify:()=>void){
 const listener=(event:Event)=>{if(event instanceof StorageEvent&&event.key!==storageKey&&event.key!==null)return;notify()};
 window.addEventListener('storage',listener);window.addEventListener('arjaa-institutions-change',listener);
 return()=>{window.removeEventListener('storage',listener);window.removeEventListener('arjaa-institutions-change',listener)};
}
const serverSaved=()=>'[]';
function parseSaved(value:string):string[]{try{const parsed=JSON.parse(value);return Array.isArray(parsed)?parsed.filter((id):id is string=>typeof id==='string'&&institutions.some(u=>u.id===id)):[]}catch{return []}}
const normalise=(value:string)=>value.toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');

export function DestinationExplorer({initialCountry='uk'}:{initialCountry?:string}){
 const {t,lang}=useLang();
 const [country,setCountry]=useState(validCountry(initialCountry));
 const [query,setQuery]=useState('');
 const [kind,setKind]=useState('all');
 const [subject,setSubject]=useState('all');
 const [selectedId,setSelectedId]=useState('');
 const [profileOpen,setProfileOpen]=useState(false);
 const [mapOpen,setMapOpen]=useState(false);
 const mapTrigger=useRef<HTMLButtonElement>(null);
 const profileTrigger=useRef<HTMLButtonElement|null>(null);
 const [sessionSaved,setSessionSaved]=useState<string[]|null>(null);
 const persistedSaved=useSyncExternalStore(subscribeSaved,readSaved,serverSaved);
 const saved=sessionSaved??parseSaved(persistedSaved);
 const [savedOnly,setSavedOnly]=useState(false);
 const [compared,setCompared]=useState<string[]>([]);
 const [comparisonOpen,setComparisonOpen]=useState(false);
 const [status,setStatus]=useState('');
 const root=useRef<HTMLDivElement>(null);
 const compareTrigger=useRef<HTMLButtonElement>(null);
 const d=destinations.find(item=>item.slug===country)!;
 const name=lang==='ar'?countryNames[country]:d.name;
 const selectedIndex=destinations.findIndex(item=>item.slug===country);
 const pool=savedOnly?institutions.filter(u=>saved.includes(u.id)):institutions.filter(u=>u.country===country);
 const term=normalise(query.trim());
 const results=pool.filter(u=>(kind==='all'||u.kind===kind)&&(subject==='all'||subjectIds(u).includes(subject))&&(!term||normalise([u.name,institutionNamesAr[u.id],u.location,u.countryName,countryNames[u.country],...subjectText(u,'en'),...subjectText(u,'ar')].join(' ')).includes(term)));
 const selected=results.find(u=>u.id===selectedId)||results[0];
 const availableSubjects=[...new Set(pool.flatMap(subjectIds))];
 const comparison=institutions.filter(u=>compared.includes(u.id));
 const introduction=countryIntroductions[country];

 useEffect(()=>{
  const sync=()=>setCountry(validCountry(new URLSearchParams(location.search).get('country')||'uk'));
  window.addEventListener('popstate',sync);
  return()=>window.removeEventListener('popstate',sync);
 },[]);
 useEffect(()=>{
  const elements=root.current?.querySelectorAll<HTMLElement>('.atlas-reveal');
  if(!elements||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08});
  elements.forEach(el=>{el.classList.add('will-reveal');observer.observe(el)});
  return()=>observer.disconnect();
 },[]);
 function chooseCountry(value:string){
  setCountry(validCountry(value));setQuery('');setKind('all');setSubject('all');setSelectedId('');setSavedOnly(false);
  const url=new URL(window.location.href);url.searchParams.set('country',value);
  window.history.replaceState(window.history.state,'',url);
 }
 function toggleSaved(u:Institution){
  if(savedOnly&&saved.includes(u.id))setProfileOpen(false);
  const next=saved.includes(u.id)?saved.filter(id=>id!==u.id):[...saved,u.id];
  try{localStorage.setItem(storageKey,JSON.stringify(next));setSessionSaved(null);setStatus(next.includes(u.id)?t(`${u.name} saved on this device.`,`تم حفظ ${u.name} على هذا الجهاز.`):t(`${u.name} removed from saved.`,`تم إلغاء حفظ ${u.name}.`))}catch{setSessionSaved(next);setStatus(t('Saved for this visit. Browser storage is unavailable.','تم الحفظ لهذه الزيارة. تخزين المتصفح غير متاح.'))}
  window.dispatchEvent(new Event('arjaa-institutions-change'));
 }
 function toggleComparison(u:Institution){
  if(compared.includes(u.id)){setCompared(ids=>ids.filter(id=>id!==u.id));setStatus(t(`${u.name} removed from comparison.`,`تمت إزالة ${u.name} من المقارنة.`))}
  else if(compared.length<3){setCompared(ids=>[...ids,u.id]);setStatus(t(`${u.name} added to comparison.`,`تمت إضافة ${u.name} للمقارنة.`))}
 }
 function resetFilters(){setQuery('');setKind('all');setSubject('all');setSavedOnly(false)}
 function openProfile(u:Institution,trigger:HTMLButtonElement){
  setSelectedId(u.id);profileTrigger.current=trigger;
  if(window.matchMedia('(max-width: 850px)').matches)setProfileOpen(true);
  else requestAnimationFrame(()=>{const panel=root.current?.querySelector<HTMLElement>('.desktop-institution-profile');if(panel&&panel.getBoundingClientRect().top<75)panel.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
 }
 function renderProfile(u:Institution){return <InstitutionProfile key={u.id} institution={u} saved={saved.includes(u.id)} compared={compared.includes(u.id)} compareFull={compared.length===3} onSave={()=>toggleSaved(u)} onCompare={()=>toggleComparison(u)}/>}
 const adviceUrl=`https://wa.me/96872665405?text=${encodeURIComponent(lang==='ar'?`مرحباً أرجاء، أود معرفة المزيد عن الدراسة في ${name}.`:`Hello Arjaa, I would like guidance about studying in ${d.name}.`)}`;

 return <div className="destinations-page" ref={root}>
  <section className="atlas-hero atlas-container" aria-labelledby="destinations-heading">
   <div className="atlas-hero-copy"><nav className="atlas-breadcrumb" aria-label={t('Breadcrumb','مسار الصفحة')}><Link href="/">{t('Arjaa','أرجاء')}</Link><ChevronRight size={12}/><span>{t('Study destinations','وجهات الدراسة')}</span></nav><p className="atlas-eyebrow">{t('Omani roots. Global possibilities.','جذور عُمانية. إمكانيات عالمية.')}</p><h1 id="destinations-heading">{t('Find your place.','اكتشف مكانك.')}<br/><span>{t('In the world.','في العالم.')}</span></h1><p className="atlas-hero-description">{t('Explore Arjaa’s featured destinations, then discover all 54 destinations in the Ministry student guide. Get to know your options and shape your next chapter.','اكتشف وجهات أرجاء المختارة، ثم استكشف الوجهات الـ٥٤ في دليل الوزارة للطالب. تعرّف على خياراتك وارسم فصلك القادم.')}</p><CmsAnchor className="atlas-primary" href="#institutions">{t('Explore institutions','اكتشف المؤسسات')}<ArrowDown size={17}/></CmsAnchor><div className="atlas-hero-footnote"><span>09 <span>{t('destinations','وجهات')}</span></span><i/><span>{institutions.length} <span>{t('institution profiles','نبذة تعليمية')}</span></span></div></div>
   <div className="atlas-hero-art"><div className="atlas-orbit" aria-hidden="true"/><span className="atlas-north" aria-hidden="true">N<br/>↑</span><CmsImage key={d.image} className="atlas-country-sculpture" src={d.image} srcSet={d.image.replace('.png','@640.png')+' 640w, '+d.image+' 1280w'} sizes='(max-width: 700px) 90vw, 45vw' alt={t(`Paper-relief artwork of ${d.name}`,`مجسم ورقي لخريطة ${name}`)} width={1254} height={1254} fetchPriority="high"/><div className="atlas-map-caption" key={country}><span>{String(selectedIndex+1).padStart(2,'0')} <i>/ 09</i></span><div><strong>{name}</strong><span>{t('The paper atlas · An illustrated perspective','الأطلس الورقي · رؤية فنية')}</span></div><button ref={mapTrigger} className="atlas-map-expand" onClick={()=>setMapOpen(true)} aria-label={t("View detailed map","عرض تفاصيل الخريطة")}><Maximize2 size={17} strokeWidth={1.4}/></button></div></div>
  </section>

  <div className="atlas-container"><aside className="ministry-entry-banner"><BookOpen size={25} strokeWidth={1.3}/><div><strong>{t("54 destinations. One official source.","٥٤ وجهة. مصدر رسمي واحد.")}</strong><p>{t("Explore all Ministry country guides, search institution entries and read the conditions for Omani students.","اكتشف جميع أدلة الدول لدى الوزارة، وابحث عن المؤسسات، واقرأ الشروط للطلاب العُمانيين.")}</p></div><Link href="/destinations">{t("Open the student guide","افتح دليل الطالب")}<ArrowUpRight size={16}/></Link></aside></div>
  <section id="choose-destination" className="atlas-destination-picker atlas-container" aria-label={t('Choose your study destination','اختر وجهتك الدراسية')}><div className="atlas-picker-heading"><p>{t('01 / Choose your destination','٠١ / اختر وجهتك')}</p><span>{t('Nine featured destinations.','تسع وجهات مختارة.')}</span></div><div className="atlas-country-rail">{destinations.map(item=><button key={item.slug} aria-pressed={country===item.slug} onClick={()=>chooseCountry(item.slug)}><span className="country-mini-art"><CmsImage src={item.image.replace('.png','@180.png')} alt="" width={110} height={90} loading="lazy"/>{country===item.slug&&<Check size={11}/>}</span><strong>{lang==='ar'?countryNames[item.slug]:item.name}</strong><small>{t(`${item.universities.length} ${item.universities.length===1?'profile':'profiles'}`,`الملفات: ${item.universities.length}`)}</small></button>)}</div></section>
  <nav className="atlas-flow-nav" aria-label={t('Explore this page','استكشف الصفحة')}><CmsAnchor href="#choose-destination"><span>01</span>{t('Destination','الوجهة')}</CmsAnchor><CmsAnchor href="#institutions"><span>02</span>{t('Institutions','المؤسسات')}</CmsAnchor><CmsAnchor href="#next-step"><span>03</span>{t('Your next step','خطوتك القادمة')}</CmsAnchor></nav>

  <section id="institutions" className="atlas-institutions atlas-container" aria-labelledby="institutions-heading">
   <div className="atlas-section-heading"><div><p className="atlas-eyebrow">{savedOnly?t('Your possibilities, collected','إمكانياتك في مكان واحد'):t('02 / Get to know your options','٠٢ / تعرّف على خياراتك')}</p><h2 id="institutions-heading">{savedOnly?t('Your saved places.','وجهاتك المحفوظة.'):name}<span className="atlas-count">{savedOnly?saved.length:d.universities.length}</span></h2></div><p>{savedOnly?t('Your favourites across all nine destinations. Saved on this device.','مفضلاتك من الوجهات التسع. محفوظة على هذا الجهاز.'):introduction[lang==='ar'?1:0]}</p></div>
   <div className="atlas-tools"><div className="atlas-search"><Search size={18}/><input aria-label={t('Search institutions','ابحث عن مؤسسة')} placeholder={t('Search schools & universities','ابحث عن المدارس والجامعات')} value={query} onChange={e=>setQuery(e.target.value)} autoComplete="off"/>{query&&<button aria-label={t('Clear search','مسح البحث')} onClick={()=>setQuery('')}><X size={15}/></button>}</div><div className="atlas-type-filter" role="group" aria-label={t('Institution type','نوع المؤسسة')}>{[['all','All','الكل'],['university','Universities','الجامعات'],['school','Schools','المدارس']].map(([value,en,ar])=><button key={value} aria-pressed={kind===value} onClick={()=>setKind(value)}>{t(en,ar)}</button>)}</div><button className="atlas-saved-filter" aria-pressed={savedOnly} onClick={()=>{setSavedOnly(v=>!v);setQuery('');setKind('all');setSubject('all')}}><Bookmark size={16}/>{t('Saved','المحفوظة')}<span>{saved.length}</span></button></div>
   <div className="atlas-results-meta"><p role="status" aria-live="polite">{results.length} {t(results.length===1?'profile':'profiles','ملف')}<span> · </span>{t('Select an institution to explore','اختر مؤسسة للاكتشاف')}</p><GlassSelect value={subject} onValueChange={setSubject} label={t('Filter by study area','تصفية حسب المجال')} icon={<BookOpen size={16}/>} options={[{value:'all',label:t('All study areas','كل المجالات')},...availableSubjects.map(id=>({value:id,label:subjectLabels[id][lang==='ar'?1:0]}))]}/></div>
   {selected?<div className="institution-workspace"><div className="institution-directory"><div className="directory-caption"><span>{savedOnly?t('Saved across all destinations','محفوظاتك من كل الوجهات'):name}</span><small>{String(results.length).padStart(2,'0')}</small></div><div className="institution-list" aria-label={t('Institution directory','دليل المؤسسات')}>{results.map((u,index)=><div className="institution-row" key={u.id} data-selected={selected.id===u.id}><button className="institution-select" onClick={e=>openProfile(u,e.currentTarget)} aria-label={t(`Explore ${u.name}`,`استكشف ${u.name}`)} aria-current={selected.id===u.id?'true':undefined}><span className="row-number">{String(index+1).padStart(2,'0')}</span><span className="row-identity"><strong dir="auto">{u.name}</strong><small>{subjectText(u,lang).slice(0,2).join(' · ')}</small><span dir="auto">{u.location}</span></span><ChevronRight className="row-chevron" size={17}/></button><button className="row-save" aria-pressed={saved.includes(u.id)} aria-label={t(saved.includes(u.id)?`Unsave ${u.name}`:`Save ${u.name}`,saved.includes(u.id)?`إلغاء حفظ ${u.name}`:`حفظ ${u.name}`)} onClick={()=>toggleSaved(u)}><Bookmark size={15} fill={saved.includes(u.id)?'currentColor':'none'}/></button></div>)}</div><div className="directory-bottom"><Columns2 size={15}/><span>{t('Open a profile to compare up to 3.','افتح ملفاً للمقارنة بين ٣ مؤسسات.')}</span></div></div><div className="desktop-institution-profile">{renderProfile(selected)}</div></div>:<div className="atlas-empty"><Search size={28} strokeWidth={1.2}/><h3>{savedOnly&&!saved.length?t('Your shortlist starts here.','قائمتك المختصرة تبدأ هنا.'):t('Let’s widen the search.','لنوسّع نطاق البحث.')}</h3><p>{savedOnly&&!saved.length?t('Save an institution, then return here to explore your favourites together.','احفظ مؤسسة، ثم عد إلى هنا لاستكشاف مفضلاتك معاً.'):t('Try another name or study area, or explore a different destination.','جرّب اسماً أو مجالاً آخر، أو اكتشف وجهة مختلفة.')}</p><button className="atlas-primary" onClick={resetFilters}>{t('Reset filters','إعادة ضبط التصفية')}</button></div>}
   <p className="atlas-source-note">{t('Profiles start with Arjaa’s guide. Study areas are a starting point, not a complete course list. Open each profile’s sources for guide figures and official resources.','تنطلق الملفات من دليل أرجاء. مجالات الدراسة نقطة بداية وليست قائمة كاملة بالبرامج. افتح مصادر كل ملف للاطلاع على أرقام الدليل والموارد الرسمية.')} <CmsAnchor href={`https://www.arjaaom.com/study-destinations/${country}`} target="_blank" rel="noreferrer">{t('View source guide','عرض الدليل الأصلي')}<ArrowUpRight size={12}/></CmsAnchor></p>
  </section>

  <section id="next-step" className="atlas-guidance atlas-container atlas-reveal"><div className="atlas-guidance-visual"><CmsImage src="/assets/programmes-editorial/mentoring.png" alt={t('A quiet library desk with books and warm natural light','مكتب دراسة هادئ في مكتبة بإضاءة طبيعية دافئة')} loading="lazy"/><span>{t('A little guidance. A wider world.','قليل من الإرشاد. عالم أوسع.')}</span></div><div className="atlas-guidance-copy"><p className="atlas-eyebrow">{t('03 / From possibilities to a plan','٠٣ / من الإمكانيات إلى الخطة')}</p><h2>{t('Your ambition.\nOur attention.','طموحك.\nاهتمامنا.')}</h2><p>{t('Bring your shortlist. We’ll help you ask the right questions about your course, entry route and next steps.','أحضر قائمتك المختصرة. نساعدك على طرح الأسئلة المناسبة حول التخصص ومسار القبول والخطوات القادمة.')}</p><ol><li><span>01</span><div><strong>{t('Start with your interests','ابدأ باهتماماتك')}</strong><small>{t('Tell us your intended subject, current qualification and preferred destination.','أخبرنا بتخصصك المقصود وشهادتك الحالية ووجهتك المفضلة.')}</small></div></li><li><span>02</span><div><strong>{t('Discuss your shortlist','ناقش قائمتك المختصرة')}</strong><small>{t('Compare the course structure, requirements and practical considerations.','قارن هيكل البرامج والمتطلبات والاعتبارات العملية.')}</small></div></li><li><span>03</span><div><strong>{t('Leave with clear next steps','انطلق بخطوات واضحة')}</strong><small>{t('Identify what to research, which documents to prepare and who to contact.','حدّد ما يحتاج إلى بحث والمستندات المطلوبة والجهة المناسبة للتواصل.')}</small></div></li></ol><CmsAnchor className="atlas-primary" href={adviceUrl} target="_blank" rel="noreferrer">{t('Talk to Arjaa','تحدث مع أرجاء')}<ArrowUpRight size={16}/></CmsAnchor><p className="guidance-channel">{t('Opens WhatsApp · You review the message before sending','يفتح واتساب · تراجع الرسالة قبل إرسالها')}</p></div></section>

  <Dialog open={profileOpen&&!!selected} onOpenChange={setProfileOpen}><DialogContent className="atlas-profile-modal" showCloseButton={false} onCloseAutoFocus={event=>{event.preventDefault();profileTrigger.current?.focus()}}><div className="profile-sheet-bar"><button onClick={()=>setProfileOpen(false)}><ArrowLeft size={17}/>{t('All institutions','كل المؤسسات')}</button><button onClick={()=>setProfileOpen(false)} aria-label={t('Close profile','إغلاق الملف')}><X size={18}/></button></div><DialogTitle className="sr-only">{selected?.name}</DialogTitle><DialogDescription className="sr-only">{t('Institution details, study options and your research checklist.','تفاصيل المؤسسة وخيارات الدراسة وقائمة البحث الخاصة بك.')}</DialogDescription>{selected&&renderProfile(selected)}</DialogContent></Dialog>

  <div className="sr-only" aria-live="polite">{status}</div>
  <Dialog open={mapOpen} onOpenChange={setMapOpen}><DialogContent className="atlas-map-modal" onCloseAutoFocus={event=>{event.preventDefault();mapTrigger.current?.focus()}}><DialogTitle>{name}</DialogTitle><DialogDescription>{t('The paper atlas. An illustrated perspective.','الأطلس الورقي. رؤية فنية.')}</DialogDescription><CmsImage src={d.image} width={1280} height={1280} alt={t(`Detailed paper-relief illustration of ${d.name}`,`رسم ورقي تفصيلي لخريطة ${name}`)}/></DialogContent></Dialog>
  {comparison.length>0&&<aside className="atlas-compare-dock" aria-label={t('Institution comparison','مقارنة المؤسسات')}><div className="compare-dock-count"><Columns2 size={19}/><span>{comparison.length} / 3</span></div><div className="compare-dock-names">{comparison.map(u=><button key={u.id} onClick={()=>toggleComparison(u)} aria-label={t(`Remove ${u.name} from comparison`,`إزالة ${u.name} من المقارنة`)}><span>{u.name}</span><X size={12}/></button>)}</div><button ref={compareTrigger} className="atlas-primary" onClick={()=>setComparisonOpen(true)}>{t('Compare','قارن')}<ArrowUpRight size={15}/></button><button className="compare-dock-clear" onClick={()=>{setCompared([]);setStatus(t('Comparison cleared.','تم مسح المقارنة.'))}} aria-label={t('Clear comparison','مسح المقارنة')}><X size={17}/></button></aside>}

  <Dialog open={comparisonOpen} onOpenChange={setComparisonOpen}><DialogContent className="atlas-compare-modal" onCloseAutoFocus={event=>{event.preventDefault();compareTrigger.current?.focus()}}><p className="atlas-eyebrow">{t('Make room for the right choice','مساحة للاختيار المناسب')}</p><DialogTitle>{t('See the possibilities.\nSide by side.','اكتشف الإمكانيات.\nجنباً إلى جنب.')}</DialogTitle><DialogDescription>{t('Compare the details in Arjaa’s guide, then explore each institution’s official website.','قارن تفاصيل دليل أرجاء، ثم اكتشف الموقع الرسمي لكل مؤسسة.')}</DialogDescription><div className="atlas-comparison-scroll"><table><thead><tr><th scope="col">{t('Your selection','خياراتك')}</th>{comparison.map(u=><th key={u.id} scope="col"><span>{lang==='ar'?countryNames[u.country]:u.countryName}</span><strong dir="auto">{u.name}</strong></th>)}</tr></thead><tbody><tr><th scope="row">{t('Type','النوع')}</th>{comparison.map(u=><td key={u.id}>{u.kind==='school'?t('School','مدرسة'):t('University','جامعة')}</td>)}</tr><tr><th scope="row">{t('Location','الموقع')}</th>{comparison.map(u=><td key={u.id} dir="auto">{u.location}</td>)}</tr><tr><th scope="row">{t('Areas to explore','مجالات الاستكشاف')}</th>{comparison.map(u=><td key={u.id}><p>{subjectText(u,lang).join(' · ')}</p></td>)}</tr><tr><th scope="row">{t('Explore','اكتشف')}</th>{comparison.map(u=><td key={u.id}><CmsAnchor href={u.url} target="_blank" rel="noreferrer">{t('Official website','الموقع الرسمي')}<ArrowUpRight size={14}/></CmsAnchor></td>)}</tr></tbody></table></div><CmsAnchor className="atlas-primary" href={`https://wa.me/96872665405?text=${encodeURIComponent(t('Hello Arjaa, I would like to discuss these institutions: ','مرحباً أرجاء، أود مناقشة هذه المؤسسات: ')+comparison.map(u=>u.name).join(', '))}`} target="_blank" rel="noreferrer">{t('Discuss my options with Arjaa','ناقش خياراتي مع أرجاء')}<ArrowUpRight size={16}/></CmsAnchor></DialogContent></Dialog>
 </div>;
}
