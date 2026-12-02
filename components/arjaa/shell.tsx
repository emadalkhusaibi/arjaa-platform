'use client';
import {CmsAnchor,CmsLink as Link} from './editable-media';

import {useStudioContent} from './studio-content';
import {translated} from '@/lib/cms-types';
import {usePathname,useSelectedLayoutSegments} from 'next/navigation';
import {createContext,useContext,useEffect,useLayoutEffect,useRef,useSyncExternalStore} from 'react';
import {ArrowUpRight,ChevronRight} from 'lucide-react';
import {SiteMenu} from './site-menu';
import {Brand} from './brand';
import {ThemeSwitch} from './appearance';

type Lang='en'|'ar';
let sessionLanguage:Lang|null=null;
const languageSnapshot=():Lang=>{if(sessionLanguage)return sessionLanguage;try{return localStorage.getItem('arjaa-language')==='ar'?'ar':'en'}catch{return 'en'}};
const languageServerSnapshot=():Lang=>'en';
const subscribeLanguage=(notify:()=>void)=>{const sync=(event:Event)=>{if(event instanceof StorageEvent){if(event.key!=='arjaa-language'&&event.key!==null)return;sessionLanguage=null}notify()};window.addEventListener('storage',sync);window.addEventListener('arjaa-language-change',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('arjaa-language-change',sync)}};
function storeLanguage(next:Lang){sessionLanguage=next;try{localStorage.setItem('arjaa-language',next)}catch{}window.dispatchEvent(new Event('arjaa-language-change'))}

const Language=createContext<{lang:Lang;setLang:(l:Lang)=>void}>({lang:'en',setLang:()=>{}});
export function useLang(){const v=useContext(Language),{extensions}=useStudioContent();return {...v,t:(en:string,ar:string)=>translated(en,ar,v.lang,extensions),b:(x:{en:string;ar:string})=>translated(x.en,x.ar,v.lang,extensions)};}
export function Shell({children}:{children:React.ReactNode}){
 const browserPathname=usePathname();
 // Society pages are served at a subdomain root through a rewrite in proxy.ts, so the
 // browser path ("/") differs from the route. The route segments are stable on server and client.
 const segments=useSelectedLayoutSegments();
 const isSociety=segments[0]==='societies';
 const pathname=isSociety?'/'+segments.join('/'):browserPathname;
 const storedLang=useSyncExternalStore(subscribeLanguage,languageSnapshot,languageServerSnapshot);
 // Each homepage URL has stable, server-rendered language content for visitors and crawlers.
 const isHome=pathname==='/'||pathname==='/ar';
 const lang:Lang=pathname==='/ar'?'ar':pathname==='/'?'en':storedLang;
 const setLang=storeLanguage;
 useEffect(()=>{if(isHome)storeLanguage(lang)},[isHome,lang]);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'},[lang]);
 const pendingRoute=useRef<string|null>(null);
 // Reset only deliberate route links; browser back/forward keeps scroll restoration.
 function rememberRoute(event:React.MouseEvent<HTMLDivElement>){
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target instanceof Element?event.target.closest('a[href]'):null;
  if(!link||link.hasAttribute('download')||link.getAttribute('target')==='_blank')return;
  const next=new URL(link.getAttribute('href')!,window.location.href);
  if(next.origin===window.location.origin&&next.pathname!==pathname)pendingRoute.current=next.pathname;
 }
 useLayoutEffect(()=>{
  if(pendingRoute.current!==pathname)return;
  pendingRoute.current=null;
  let id='';try{id=decodeURIComponent(window.location.hash.slice(1))}catch{}
  const target=id?document.getElementById(id):null;
  if(target)target.scrollIntoView({block:'start',behavior:'instant'});
  else window.scrollTo({top:0,left:0,behavior:'instant'});
 },[pathname]);
 useEffect(()=>{const clear=()=>{pendingRoute.current=null};window.addEventListener('popstate',clear);return()=>window.removeEventListener('popstate',clear)},[]);
 const {extensions}=useStudioContent();const t=(en:string,ar:string)=>translated(en,ar,lang,extensions);
 const changeLang=()=>setLang(lang==='en'?'ar':'en');
 const nav=[['/programmes','Programmes','البرامج'],['/destinations','Destinations','الوجهات'],['/scholars','Our scholars','طلابنا'],['/about','About ARJAA','عن أرجاء'],['/podcast','Podcast','البودكاست'],['/faqs','FAQs','الأسئلة الشائعة']];
 if(pathname.startsWith('/concepts')||isSociety)return <Language.Provider value={{lang,setLang}}><main id="main">{children}</main></Language.Provider>;
 return <Language.Provider value={{lang,setLang}}><div onClickCapture={rememberRoute} lang={lang} dir={lang==='ar'?'rtl':'ltr'} className={'arjaa-shell '+(isHome?'homepage-shell':pathname.startsWith('/destinations')?'destinations-shell':pathname.startsWith('/scholars')?'scholars-shell':pathname.startsWith('/programmes')?'about-shell programmes-shell':(pathname.startsWith('/about')||pathname==='/partnerships'||pathname==='/student-success-stories')?'about-shell':pathname.startsWith('/faqs')?'about-shell faq-shell':pathname.startsWith('/podcast')?'about-shell podcast-shell':pathname.startsWith('/consultation')?'about-shell booking-shell':'')}><CmsAnchor className="skip-link" href="#main">{t("Skip to content","انتقل إلى المحتوى")}</CmsAnchor><header className="global-header"><div className="nav-inner"><Link className="brand" href={lang==='ar'?'/ar':'/'} aria-label={t("ARJAA home","أرجاء — الصفحة الرئيسية")}><Brand/></Link><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([url,en,ar])=><Link key={url} className={pathname===url?'active':''} aria-current={pathname===url?'page':undefined} href={url}>{t(en,ar)}</Link>)}</nav><div className="nav-actions"><ThemeSwitch lang={lang}/><Link className="nav-consultation" href="/consultation">{t("Let’s talk","لنتحدث")}</Link>{isHome?<Link className="language" href={lang==='en'?'/ar':'/'} hrefLang={lang==='en'?'ar':'en'} onClick={changeLang} aria-label={lang==='en'?'Switch to Arabic':'Switch to English'}>EN <span>/</span> عربي</Link>:<button className="language" onClick={changeLang} aria-label={lang==='en'?'Switch to Arabic':'Switch to English'}>EN <span>/</span> عربي</button>}<SiteMenu lang={lang} pathname={pathname} nav={nav}/></div></div></header><div className="local-nav"><div className="nav-inner"><Link href={lang==='ar'?'/ar':'/'}>{t("Study abroad with Arjaa","الدراسة في الخارج مع أرجاء")}</Link><Link className="pill small" href="/consultation">{t("Book a consultation","احجز استشارة")}</Link></div></div><main id="main"><div key={pathname} className="route-content">{children}</div></main><Footer/></div></Language.Provider>
}
export function TextLink({href,children}:{href:string;children:React.ReactNode}){return <Link className="text-link" href={href}>{children}<ChevronRight size={17}/></Link>}
export function CTA(){const {t}=useLang();return <section className="cta-section container"><h2>{t("Let’s talk about\nyour future.",'لنتحدث عن مستقبلك.')}</h2><div><p>{t('Your first conversation is complimentary. Tell us where you want to go.','استشارتك الأولى مجانية. أخبرنا إلى أين تريد أن تصل.')}</p><Link className="pill" href="/consultation">{t('Book a free consultation','احجز استشارة مجانية')}</Link></div></section>}
function Footer(){const {t,lang}=useLang();return <footer className="footer"><div className="container"><div className="footer-top"><Link className="brand" href={lang==='ar'?'/ar':'/'} aria-label={t('ARJAA home','أرجاء — الصفحة الرئيسية')}><Brand full/></Link><p>{t('From first thought to first day on campus.','من أول فكرة إلى أول يوم في الجامعة.')}</p></div><div className="footer-grid"><div><h3>{t('Your journey','رحلتك')}</h3><Link href="/programmes">{t('Programmes & mentoring','البرامج والإرشاد')}</Link><Link href="/destinations">{t('Study destinations','وجهات الدراسة')}</Link><Link href="/scholars">{t('Our scholars','طلابنا')}</Link><Link href="/student-success-stories">{t('Student success stories','قصص نجاح الطلاب')}</Link></div><div><h3>{t('Discover Arjaa','اكتشف أرجاء')}</h3><Link href="/about">{t('About ARJAA','عن أرجاء')}</Link><Link href="/about#team">{t('Meet the team','تعرّف على الفريق')}</Link><Link href="/partnerships">{t('Partnerships','الشراكات')}</Link><Link href="/podcast">{t('Our podcast','البودكاست')}</Link><Link href="/faqs">{t('Frequently asked questions','الأسئلة الشائعة')}</Link></div><div><h3>{t('Get in touch','تواصل معنا')}</h3><Link href="/consultation">{t('Book a consultation','احجز استشارة')}</Link><Link href="/programmes#enquiries">{t('Send an enquiry','أرسل استفساراً')}</Link><CmsAnchor href="mailto:arjaaom@gmail.com">arjaaom@gmail.com</CmsAnchor><CmsAnchor href="tel:+96872665405" dir="ltr">+968 7266 5405</CmsAnchor><CmsAnchor href="tel:+447879050672" dir="ltr">+44 7879 050672</CmsAnchor></div><div><h3>{t('Stay connected','ابق على تواصل')}</h3><CmsAnchor href="https://instagram.com/arjaaom" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></CmsAnchor><CmsAnchor href="https://youtube.com/@arjaa" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={13}/></CmsAnchor><CmsAnchor href="https://linkedin.com/company/arjaaom" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></CmsAnchor><CmsAnchor href="https://wa.me/96872665405" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13}/></CmsAnchor></div></div><div className="footer-appearance"><span>{t('Make yourself at home.','اختر المظهر الذي يناسبك.')}</span><ThemeSwitch lang={lang}/></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Arjaa. Oman & United Kingdom.</span><span>{t('Guidance beyond borders.','إرشاد بلا حدود.')}</span></div></div></footer>}
