'use client';
import Image from 'next/image';
import {useRef,useState,type CSSProperties,type KeyboardEvent} from 'react';
import {Checklist,CopyButton,CountUp,EventCountdown,SkylineScene,useReveal,useScrollSpy} from './society-interactive';
import {ArrowUpRight,AtSign,BookOpen,CalendarDays,CircleCheck,ClipboardList,Clock,Compass,FileText,Globe,GraduationCap,HeartHandshake,House,Languages,Landmark,Mail,MapPin,MoonStar,Music2,Phone,Quote,Siren,Sparkles,Stethoscope,Tag,Ticket,TrainFront,Users} from 'lucide-react';
import {useLang} from './shell';
import {Brand} from './brand';
import {ThemeSwitch} from './appearance';
import {EnquiryForm} from './enquiry-form';
import {SocietyRibbon,type SkylineCity} from './society-skyline';
const skylineCities:SkylineCity[]=['liverpool','manchester','london','auckland','hamilton'];
import type {Society,SocietyLink} from '@/lib/societies';
import type {Bilingual,GuideItem,SocietyEvent,SocietyProfile} from '@/lib/society-profiles/types';
import './society.css';

const main='https://www.arjaa.om';
const linkGroups:{kinds:SocietyLink['kind'][];title:Bilingual;icon:typeof Globe}[]=[
 {kinds:['register','join'],title:{en:'Register & join',ar:'التسجيل والانضمام'},icon:ClipboardList},
 {kinds:['guide','website'],title:{en:'Guides & resources',ar:'أدلة وموارد'},icon:BookOpen},
 {kinds:['social'],title:{en:'Official channels',ar:'منصاتنا الرسمية'},icon:Globe},
];
const topicIcons:Record<string,typeof Globe>={arrive:Compass,move:TrainFront,health:Stethoscope,study:GraduationCap,home:House,faith:MoonStar,city:Landmark,save:Tag};
const contactIcons={email:Mail,phone:Phone,instagram:AtSign,tiktok:Music2};
const ext={target:'_blank',rel:'noopener noreferrer'} as const;

export function SocietyPage({society,today}:{society:Society;today:string}){
 const {t,b,lang,setLang}=useLang();
 const s=society,th=s.theme,p=s.profile;
 const style={'--soc-accent':th.accent,'--soc-deep':th.accentDeep,'--soc-paper':th.paper,'--soc-second':th.secondary,'--soc-on-dark':th.accentOnDark,'--soc-night':th.night} as CSSProperties;
 const instagram=s.links.find(l=>l.kind==='social'&&l.label.en==='Instagram');
 const root=useRef<HTMLDivElement>(null);useReveal(root);
 const nav:[string,Bilingual][]=p?([['about',{en:'About',ar:'من نحن'}],['events',{en:'Events',ar:'الفعاليات'}],p.guide&&['guide',{en:'Student guide',ar:'دليل الطالب'}],['story',{en:'Our story',ar:'مسيرتنا'}],['contact',{en:'Contact',ar:'تواصل'}]].filter(Boolean) as [string,Bilingual][]):[];
 const current=useScrollSpy(nav.map(([id])=>id));
 return <div ref={root} className={'society-page'+(p?' is-rich':'')+(s.hero==='paper'?' hero-paper':'')} style={style} data-society={s.slug}>
  <a className="soc-skip" href="#soc-main">{t('Skip to content','تخطَّ إلى المحتوى')}</a>
  <header className="soc-header">
   <div className="soc-header-inner">
    <a className="soc-brand" href={main} aria-label={t('ARJAA main website','موقع أرجاء الرئيسي')}><Brand/></a>
    <span className="soc-badge"><span className="soc-x" aria-hidden="true">×</span>{s.mark?<span className={'soc-badge-mark'+(s.mark.darkSrc?' has-dark':'')}><Image className="mark-light" src={s.mark.src} width={s.mark.width} height={s.mark.height} alt={t(`${s.shortName} logo`,`شعار ${s.shortName}`)} priority/>{s.mark.darkSrc&&<Image className="mark-dark" src={s.mark.darkSrc} width={s.mark.width} height={s.mark.height} alt="" aria-hidden="true" priority/>}</span>:s.logo?<span className="soc-badge-logo" style={{background:s.logo.background}}><Image src={s.logo.src} width={64} height={64} alt={t(`${s.shortName} logo`,`شعار ${s.shortName}`)}/></span>:<span>{s.shortName}</span>}</span>
    {nav.length>0&&<nav className="soc-nav" aria-label={t('Page sections','أقسام الصفحة')}>{nav.map(([id,l])=><a key={id} href={`#${id}`} aria-current={current===id?'location':undefined}>{b(l)}</a>)}</nav>}
    <div className="soc-actions">
     <button type="button" className="soc-lang" onClick={()=>setLang(lang==='en'?'ar':'en')} lang={lang==='en'?'ar':'en'} aria-label={lang==='en'?'التبديل إلى العربية':'Switch to English'}><Languages size={15} aria-hidden="true"/><span>{lang==='en'?'العربية':'English'}</span></button>
     <ThemeSwitch lang={lang}/>
    </div>
   </div>
  </header>

  <main id="soc-main">
   <section className="soc-hero" aria-labelledby="soc-title">
    <div className="soc-hero-glow" aria-hidden="true"/>
    <div className="soc-hero-inner">
     <div className="soc-hero-copy">
      <span className="soc-eyebrow on-brand">{t('Student society','جمعية طلابية')} · {b(s.city)}{s.founded&&<> · {t('Est.','تأسست')} {s.founded}</>}</span>
      <h1 id="soc-title">{b(s.name)}</h1>
      <p className="soc-lede">{p?b(p.tagline):b(s.intro)}</p>
      <div className="soc-cta">
       {p?<a className="soc-btn light" href="#join">{t('Join the society','انضم إلى الجمعية')}</a>:instagram&&<a className="soc-btn light" href={instagram.href} {...ext}>{t('Follow on Instagram','تابعونا على إنستغرام')}<ArrowUpRight size={16} aria-hidden="true"/></a>}
       {p?.guide?<a className="soc-btn ghost" href="#guide">{t('Read the student guide','اقرأ دليل الطالب')}</a>:<a className="soc-btn ghost" href="#contact">{t('Get in touch','تواصل معنا')}</a>}
      </div>
     </div>
     <div className="soc-hero-art">
      {s.logo?<span className={'soc-logo'+(s.logo.fit?' is-fit':'')} style={{background:s.logo.background,['--logo-fit' as string]:s.logo.fit}}><Image src={s.logo.src} width={s.logo.width} height={s.logo.height} alt={t(`${s.name.en} logo`,`شعار ${s.name.ar}`)} priority sizes="(max-width:760px) 200px, 340px"/></span>:<span className="soc-mono" aria-hidden="true">{s.shortName}</span>}
     </div>
    </div>
    {p&&<><SkylineScene city={skylineCities.includes(s.slug as SkylineCity)?s.slug as SkylineCity:'liverpool'}/><SocietyRibbon/></>}
   </section>

   {p&&<ul className="soc-facts" aria-label={t('At a glance','لمحة سريعة')}>{p.facts.map(f=><li key={f.value+f.label.en}><CountUp value={f.value}/><span>{b(f.label)}</span></li>)}</ul>}

   {s.draft&&<p className="soc-draft" role="note">{t('This page is a preview. The society’s details are still being confirmed.','هذه الصفحة معاينة، وما زالت تفاصيل الجمعية قيد التأكيد.')}</p>}

   {p?<RichSections society={s} profile={p} today={today}/>:<section className="soc-section soc-wrap" aria-labelledby="soc-what">
    <div className="soc-section-head"><span className="soc-eyebrow"><CalendarDays size={14} aria-hidden="true"/>{t('What we do','أنشطتنا')}</span><h2 id="soc-what">{t(`Community life in ${s.city.en}`,`حياة المجتمع في ${s.city.ar}`)}</h2></div>
    <div className="soc-grid">{s.highlights.map(h=><article className="soc-card" key={h.title.en}><Sparkles size={18} aria-hidden="true"/><h3>{b(h.title)}</h3><p>{b(h.text)}</p></article>)}</div>
   </section>}

   {s.links.length>0&&<section className="soc-section soc-wrap soc-links" id="links" aria-labelledby="soc-follow">
    <div className="soc-section-head"><span className="soc-eyebrow"><Globe size={14} aria-hidden="true"/>{t('Links','الروابط')}</span><h2 id="soc-follow">{t('Everything in one place','كل روابط الجمعية في مكان واحد')}</h2>{s.instagram&&<p>{t('The same links the society shares on Instagram','الروابط نفسها التي تنشرها الجمعية على إنستغرام')} · <span dir="ltr">@{s.instagram}</span></p>}</div>
    <div className="soc-link-groups">{linkGroups.map(g=>{const items=s.links.filter(l=>g.kinds.includes(l.kind));if(!items.length)return null;const Icon=g.icon;return <div className="soc-link-group" key={g.title.en}><h3><Icon size={17} aria-hidden="true"/>{b(g.title)}</h3><ul className={g.kinds[0]==='social'?'soc-chips':'soc-rows'}>{items.map(l=><li key={l.href}><a href={l.href} {...ext}><span>{b(l.label)}</span><ArrowUpRight size={16} aria-hidden="true"/></a></li>)}</ul></div>})}</div>
   </section>}

   <section className="soc-section soc-wrap soc-contact" id="contact" aria-labelledby="soc-contact-title">
    <div className="soc-contact-side">
     <span className="soc-eyebrow"><Mail size={14} aria-hidden="true"/>{t('Contact','تواصل')}</span>
     <h2 id="soc-contact-title">{t('Talk to the society','تواصل مع الجمعية')}</h2>
     <p>{p?t('Reach the society directly, or send a message through ARJAA and we’ll pass it on.','تواصل مع الجمعية مباشرة، أو أرسل رسالتك عبر أرجاء وسنوصلها إليهم.'):t('Send a message through ARJAA and we’ll pass it on to the society.','أرسل رسالتك عبر أرجاء وسنوصلها إلى الجمعية.')}</p>
     {p&&<ul className="soc-contacts">{p.contacts.map(c=>{const Icon=contactIcons[c.kind];return <li key={c.kind}><a href={c.href} {...(c.href.startsWith('http')?ext:{})}><Icon size={18} aria-hidden="true"/><span dir="ltr">{c.value}</span></a>{(c.kind==='email'||c.kind==='phone')&&<CopyButton value={c.value} label={c.kind==='email'?t('email','البريد'):t('phone number','رقم الهاتف')}/>}</li>})}</ul>}
    </div>
    <div className="soc-form"><EnquiryForm compact context={{topic:'society',type:{en:'Student society enquiry',ar:'استفسار عن جمعية طلابية'},target:s.name,detail:s.city,source:`society:${s.slug}`}}/></div>
   </section>

   <section className="soc-wrap soc-arjaa">
    <div><span className="soc-eyebrow">{t('With ARJAA','مع أرجاء')}</span><h2>{t(`Planning to study in ${s.city.en}?`,`تخطط للدراسة في ${s.city.ar}؟`)}</h2><p>{t('ARJAA guides Omani students from first thought to first day on campus, and connects them with communities like this one.','ترافق أرجاء الطلبة العُمانيين من أول فكرة إلى أول يوم في الجامعة، وتربطهم بمجتمعات طلابية مثل هذه الجمعية.')}</p></div>
    <a className="soc-btn primary" href={`${main}/consultation`}>{t('Book a free consultation','احجز استشارة مجانية')}<ArrowUpRight size={16} aria-hidden="true"/></a>
   </section>
  </main>

  <footer className="soc-footer soc-wrap"><a href={main} aria-label={t('ARJAA main website','موقع أرجاء الرئيسي')}><Brand/></a><span>{p?.guide?t('Society pages are hosted by ARJAA. Content comes from the society’s own guide and channels.','صفحات الجمعيات مستضافة لدى أرجاء، ومحتواها من دليل الجمعية وقنواتها الرسمية.'):t('Society pages are hosted by ARJAA. Content comes from the society’s own channels.','صفحات الجمعيات مستضافة لدى أرجاء، ومحتواها من قنوات الجمعية الرسمية.')}</span><a href={main}>{t('Visit arjaa.om','زيارة arjaa.om')}<ArrowUpRight size={14} aria-hidden="true"/></a></footer>
 </div>
}

function eventStatus(e:SocietyEvent,today:string){return e.date===today?'today':e.date>today?'upcoming':'past'}

function RichSections({society:s,profile:p,today}:{society:Society;profile:SocietyProfile;today:string}){
 const {t,b,lang}=useLang();
 const locale=lang==='ar'?'ar-OM-u-nu-latn':'en-GB';
 const events=[...p.events].sort((x,y)=>{const sx=eventStatus(x,today)==='past',sy=eventStatus(y,today)==='past';return sx!==sy?(sx?1:-1):sx?y.date.localeCompare(x.date):x.date.localeCompare(y.date)});
 const statusLabel={today:t('Today','اليوم'),upcoming:t('Upcoming','قادمة'),past:t('Past event','فعالية سابقة')};
 return <>
  <section data-reveal className="soc-section soc-wrap soc-about" id="about" aria-labelledby="soc-about-title">
   <div className="soc-about-copy">
    <span className="soc-eyebrow"><Users size={14} aria-hidden="true"/>{t('Who we are','من نحن')}</span>
    <h2 id="soc-about-title">{t(`A home for Omani students in ${s.city.en}`,`بيت الطلبة العُمانيين في ${s.city.ar}`)}</h2>
    {p.about.map(x=><p key={x.en}>{b(x)}</p>)}
    {p.vision&&<div className="soc-vision"><span className="soc-eyebrow"><Sparkles size={14} aria-hidden="true"/>{t('Our vision','رؤيتنا')}</span><p>{b(p.vision)}</p></div>}
   </div>
   <ol className="soc-pillars">{p.pillars.map((x,i)=><li key={x.title.en}><span className="soc-pillar-n" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3>{b(x.title)}</h3><p>{b(x.text)}</p></li>)}</ol>
  </section>

  <section data-reveal className="soc-section soc-wrap" id="events" aria-labelledby="soc-events-title">
   <div className="soc-section-head"><span className="soc-eyebrow"><CalendarDays size={14} aria-hidden="true"/>{t('Events','الفعاليات')}</span><h2 id="soc-events-title">{t('What’s on','الفعاليات')}</h2><p>{t('New events are announced on Instagram first. Registration links appear here as soon as the society shares them.','تُعلن الفعاليات الجديدة أولاً على إنستغرام، وتظهر روابط التسجيل هنا فور نشرها من الجمعية.')}</p></div>
   <div className="soc-events">{events.map(e=>{const st=eventStatus(e,today);const d=new Date(e.date+'T12:00:00Z');return <article key={e.id} className={`soc-event is-${st}`}>
    <div className="soc-event-date" aria-hidden="true"><span>{new Intl.DateTimeFormat(locale,{month:'short',timeZone:'UTC'}).format(d)}</span><strong>{new Intl.DateTimeFormat(locale,{day:'numeric',timeZone:'UTC'}).format(d)}</strong><span>{new Intl.DateTimeFormat(locale,{weekday:'short',timeZone:'UTC'}).format(d)}</span></div>
    <div className="soc-event-body">
     <div className="soc-event-tags"><span className={`soc-status is-${st}`}>{statusLabel[st]}</span>{st!=='past'&&<EventCountdown date={e.date} time={e.time}/>}</div>
     <h3>{b(e.title)}</h3>
     <p>{b(e.summary)}</p>
     <ul className="soc-event-meta">
      <li><CalendarDays size={15} aria-hidden="true"/><span>{new Intl.DateTimeFormat(locale,{dateStyle:'full',timeZone:'UTC'}).format(d)}</span></li>
      {e.time&&<li><Clock size={15} aria-hidden="true"/><span dir="ltr">{e.time}</span></li>}
      <li><MapPin size={15} aria-hidden="true"/><span>{b(e.venue)}</span></li>
      {e.price&&<li><Ticket size={15} aria-hidden="true"/><span>{b(e.price)}</span></li>}
     </ul>
     <div className="soc-event-foot">{e.href&&<a className={st==='past'?'soc-btn quiet':'soc-btn primary'} href={e.href} {...ext}>{st==='past'?t('View event page','صفحة الفعالية'):e.cta?b(e.cta):t('Details','التفاصيل')}<ArrowUpRight size={16} aria-hidden="true"/></a>}<small>{t('Source:','المصدر:')} {b(e.source)}</small></div>
    </div>
   </article>})}</div>
  </section>

  {p.guide&&<GuideSection guide={p.guide} slug={s.slug} city={s.city}/>}

  {p.quote&&<figure data-reveal className="soc-quote soc-wrap"><Quote size={28} aria-hidden="true"/><blockquote>{b(p.quote.text)}</blockquote><figcaption>{b(p.quote.by)}</figcaption></figure>}

  <section data-reveal className="soc-section soc-wrap" id="story" aria-labelledby="soc-story-title">
   <div className="soc-section-head"><span className="soc-eyebrow"><Sparkles size={14} aria-hidden="true"/>{t('Our story','مسيرتنا')}</span><h2 id="soc-story-title">{t(`${s.shortName} through the years`,'محطات من مسيرة الجمعية')}</h2></div>
   <ol className="soc-timeline">{p.timeline.map(x=><li key={x.title.en}><span className="soc-when">{b(x.when)}</span><div><h3>{b(x.title)}</h3><p>{b(x.text)}</p>{x.source&&<small>{t('Source:','المصدر:')} {x.source}</small>}</div></li>)}</ol>
  </section>

  {p.committee&&<section data-reveal className="soc-section soc-wrap" id="committee" aria-labelledby="soc-committee-title">
   <div className="soc-section-head"><span className="soc-eyebrow"><Users size={14} aria-hidden="true"/>{t('Committee','أعضاء الجمعية')}</span><h2 id="soc-committee-title">{b(p.committee.title)}</h2><p>{t('As published in the society’s own student guide.','كما وردت في دليل الطالب الصادر عن الجمعية.')}</p></div>
   <ul className="soc-committee">{p.committee.roles.map((r,i)=><li key={r.role.en} className={i===0?'is-lead':undefined}><span className="soc-role">{b(r.role)}</span>{r.names.map(n=><strong key={n.en}>{b(n)}</strong>)}</li>)}</ul>
  </section>}

  <section data-reveal className="soc-section soc-wrap soc-join" id="join" aria-labelledby="soc-join-title">
   <div className="soc-section-head"><span className="soc-eyebrow"><HeartHandshake size={14} aria-hidden="true"/>{t('Join','الانضمام')}</span><h2 id="soc-join-title">{t('Join in three steps','انضم في ثلاث خطوات')}</h2></div>
   <ol className="soc-steps">{p.join.steps.map((x,i)=><li key={x.title.en}><span className="soc-step-n" aria-hidden="true">{i+1}</span><h3>{b(x.title)}</h3><p>{b(x.text)}</p>{x.href&&<a className="soc-text-link" href={x.href} {...ext}>{x.cta?b(x.cta):t('Open','فتح')}<ArrowUpRight size={15} aria-hidden="true"/></a>}</li>)}</ol>
  </section>
 </>;
}

function GuideSection({guide:g,slug,city}:{guide:NonNullable<SocietyProfile['guide']>;slug:string;city:Bilingual}){
 const {t,b}=useLang();
 const [active,setActive]=useState(g.topics[0].id);
 const tabs=useRef<(HTMLButtonElement|null)[]>([]);
 const topic=g.topics.find(x=>x.id===active)??g.topics[0];
 function onKey(e:KeyboardEvent<HTMLDivElement>){
  const i=g.topics.findIndex(x=>x.id===active);const rtl=document.documentElement.dir==='rtl';
  let n=i;
  if(e.key==='ArrowRight')n=rtl?i-1:i+1;else if(e.key==='ArrowLeft')n=rtl?i+1:i-1;else if(e.key==='Home')n=0;else if(e.key==='End')n=g.topics.length-1;else return;
  e.preventDefault();n=(n+g.topics.length)%g.topics.length;setActive(g.topics[n].id);tabs.current[n]?.focus();
 }
 const meta=(m:GuideItem['meta'])=>m==null?null:typeof m==='string'?<span dir="ltr">{m}</span>:<span>{b(m)}</span>;
 return <section data-reveal className="soc-section soc-guide" id="guide" aria-labelledby="soc-guide-title">
  <div className="soc-wrap">
   <div className="soc-guide-head">
    <div className="soc-section-head"><span className="soc-eyebrow"><BookOpen size={14} aria-hidden="true"/>{t('Student guide','دليل الطالب')} {g.year}</span><h2 id="soc-guide-title">{t(`Your first weeks in ${city.en}`,`أسابيعك الأولى في ${city.ar}`)}</h2><p>{t(`The essentials from the society’s ${g.pages}-page guide, in one place.`,`أهم ما في دليل الجمعية المكوّن من ${g.pages} صفحة، في مكان واحد.`)}</p></div>
    <a className="soc-btn primary" href={g.href} {...ext}><FileText size={16} aria-hidden="true"/>{t('Open the full guide','افتح الدليل كاملاً')}</a>
   </div>
   <div className="soc-tabs" role="tablist" aria-label={t('Guide topics','مواضيع الدليل')} onKeyDown={onKey}>{g.topics.map((x,i)=>{const Icon=topicIcons[x.id]??Compass;const on=x.id===active;return <button key={x.id} ref={el=>{tabs.current[i]=el}} type="button" role="tab" id={`tab-${x.id}`} aria-selected={on} aria-controls={`panel-${x.id}`} tabIndex={on?0:-1} onClick={()=>setActive(x.id)}><Icon size={16} aria-hidden="true"/>{b(x.label)}</button>})}</div>
   <div className="soc-panel" role="tabpanel" id={`panel-${topic.id}`} aria-labelledby={`tab-${topic.id}`} tabIndex={0} key={topic.id}>
    <h3>{b(topic.heading)}</h3>
    {topic.intro&&<p className="soc-panel-intro">{b(topic.intro)}</p>}
    {topic.table&&<div className="soc-tables">{topic.table.map(tb=><figure className="soc-table" key={tb.caption.en}><figcaption id={`cap-${tb.caption.en.replace(/\W+/g,'-')}`}>{b(tb.caption)}</figcaption><div className="soc-table-box"><table aria-labelledby={`cap-${tb.caption.en.replace(/\W+/g,'-')}`}><thead><tr>{tb.head.map(h=><th key={h.en} scope="col">{b(h)}</th>)}</tr></thead><tbody>{tb.rows.map(r=><tr key={r.route.en}><th scope="row">{b(r.route)}</th>{r.cells.map(c=><td key={c.en}>{b(c)}</td>)}</tr>)}</tbody></table></div></figure>)}</div>}
    {topic.groups&&<div className="soc-groups">{topic.groups.map(gr=><div className={'soc-group'+(gr.chips?' is-chips':'')} key={gr.title.en}><h4>{b(gr.title)}</h4>{gr.chips?<ul className="soc-tags">{gr.items.map(it=><li key={it.title.en}>{b(it.title)}</li>)}</ul>:<ul className="soc-items">{gr.items.map(it=><li key={it.title.en}><div className="soc-item-top"><strong>{b(it.title)}</strong>{it.meta&&(it.href?<a href={it.href}>{meta(it.meta)}</a>:<em>{meta(it.meta)}</em>)}</div>{it.text&&<p>{b(it.text)}</p>}</li>)}</ul>}</div>)}</div>}
    {topic.note&&<p className="soc-note">{b(topic.note)}</p>}
   </div>
   <div className="soc-guide-foot">
    <div className="soc-emergency" aria-labelledby="soc-sos"><h3 id="soc-sos"><Siren size={18} aria-hidden="true"/>{t('Emergency numbers','أرقام الطوارئ')}</h3><ul>{g.emergency.map(e=><li key={e.number} className={e.number.replace(/\s/g,'').length>6?'is-long':undefined}><a href={`tel:${e.number.replace(/\s/g,'')}`}><strong dir="ltr">{e.number}</strong><span>{b(e.label)}</span></a></li>)}</ul></div>
    <div className="soc-checklist"><h3><CircleCheck size={18} aria-hidden="true"/>{b(g.checklist.title)}</h3><Checklist id={`${slug}-${g.year}`} items={g.checklist.items}/></div>
   </div>
  </div>
 </section>;
}
