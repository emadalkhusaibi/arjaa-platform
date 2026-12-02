'use client';
import {CmsImage,CmsAnchor,CmsLink as Link} from './editable-media';

import {useStudioContent} from './studio-content';

import {useEffect,useRef,useState,type ReactNode} from 'react';

import {ArrowRight,ArrowUpRight,Award,Bookmark,BriefcaseBusiness,Check,ChevronDown,Globe2,GraduationCap,HeartHandshake,MapPin,MessageCircle,Plus,Search,Users,X} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription,DialogClose} from '@/components/ui/dialog';
import {scholars,ambassadorOfTheMonth,type Scholar} from '@/lib/scholars';
import {useLang} from './shell';
import {useBrowserList} from './use-browser-list';
import {PhotoCard} from './photo-card';
import './scholars.css';
import {EnquiryForm} from './enquiry-form';

type Enquiry={kind:'student'|'company'|'nomination';person?:Scholar};
const ids=scholars.map(s=>s.id);
function Reveal({children,className=''}:{children:ReactNode;className?:string}){
 // Content is visible in server HTML too; entrance motion must never gate reading.
 return <div className={`sch-reveal ${className}`}>{children}</div>
}

function EnquiryDialog({request,onClose,onReturnFocus,saved}:{request:Enquiry|null;onClose:()=>void;onReturnFocus:()=>void;saved:Scholar[]}){
 const {t,lang}=useLang();
 const company=request?.kind==='company',nomination=request?.kind==='nomination';
 const person=request?.person;const ambassador=person?.id===ambassadorOfTheMonth.id;
 const type=company?{en:'Scholar collaboration',ar:'التعاون مع الطلاب'}:nomination?{en:'Ambassador of the Month nomination',ar:'ترشيح سفير الشهر'}:ambassador?{en:'Ambassador introduction',ar:'طلب التواصل مع سفير'}:{en:'Scholar introduction',ar:'طلب التواصل مع طالب'};
 const context={topic:company?'partnerships':nomination?'ambassador-nomination':ambassador?'ambassador-introduction':'scholar-introduction',type,target:person?.name||(company&&saved.length?{en:saved.map(s=>s.name.en).join(', '),ar:saved.map(s=>s.name.ar).join('، ')}:nomination?{en:'Ambassador of the Month',ar:'سفير الشهر'}:{en:'ARJAA scholar community',ar:'مجتمع طلاب أرجاء'}),detail:person?.institution,image:person?.image,source:'/scholars'};
 return <Dialog open={!!request} onOpenChange={open=>{if(!open)onClose()}}><DialogContent onCloseAutoFocus={event=>{event.preventDefault();onReturnFocus()}} className="sch-dialog sch-enquiry eq-dialog" dir={lang==='ar'?'rtl':'ltr'} showCloseButton={false}>
 <div className="sch-dialog-top"><span className="sch-eyebrow">{t('CONNECT THROUGH ARJAA','تواصل عبر أرجاء')}</span><DialogClose className="sch-icon" aria-label={t('Close','إغلاق')}><X size={19}/></DialogClose></div>
 <DialogTitle>{type[lang]}</DialogTitle><DialogDescription>{company?t('Describe your organisation and the opportunity you would like to discuss.','عرّف بجهتك والفرصة التي ترغب في مناقشتها.'):nomination?t('Include the nominee’s name and the contribution you would like us to recognise.','اذكر اسم المرشح والإسهام الذي تود تسليط الضوء عليه.'):t('ARJAA coordinates introductions, subject to availability. Your request goes to our team, not directly to the person.','تنسّق أرجاء التواصل وفقاً للتوافر. يُرسل طلبك إلى فريقنا وليس إلى الشخص مباشرة.')}</DialogDescription>
 <EnquiryForm compact context={context}/>
 </DialogContent></Dialog>;
}

export function ScholarsPage(){const {scholars,extensions}=useStudioContent();
 const {t,b,lang}=useLang();const [profile,setProfile]=useState<Scholar|null>(null),[request,setRequest]=useState<Enquiry|null>(null);
 const opener=useRef<HTMLElement|null>(null);
 const returnFocus=()=>{if(opener.current?.isConnected)opener.current.focus({preventScroll:true})};
 function openProfile(person:Scholar){opener.current=document.activeElement as HTMLElement;setProfile(person)}
 useEffect(()=>{
  const hash=window.location.hash;
  if(!['#scholar-month','#scholar-community','#scholar-connect'].includes(hash))return;
  let cancelled=false,frame=0;
  // Restore deep links after font loading and language hydration settle the layout.
  void document.fonts.ready.then(()=>{if(cancelled)return;frame=requestAnimationFrame(()=>{
   if(window.location.hash===hash)document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'instant',block:'start'});
  })});
  return()=>{cancelled=true;cancelAnimationFrame(frame)};
 },[]);
 const [query,setQuery]=useState(''),[region,setRegion]=useState('all'),[onlySaved,setOnlySaved]=useState(false),[audience,setAudience]=useState<'students'|'companies'>('students');
 const {items:saved,setItems:setSaved,persistent}=useBrowserList('arjaa-saved-scholars',ids);
 const featured=scholars.find(s=>s.id===(extensions?.settings.ambassadorId||ambassadorOfTheMonth.id))||scholars[0];
 const normalize=(v:string)=>v.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[أإآ]/g,'ا');
 const visible=scholars.filter(s=>(region==='all'||s.region===region)&&(!onlySaved||saved.includes(s.id))&&normalize([s.name.en,s.name.ar,s.country.en,s.country.ar,s.institution.en,s.institution.ar,s.focus.en,s.focus.ar,...s.topics.flatMap(topic=>[topic.en,topic.ar]),s.id==='fajer-al-balushi'?'Fajr Fajer':''].join(' ')).includes(normalize(query.trim())));
 function toggle(id:string){setSaved(old=>old.includes(id)?old.filter(item=>item!==id):[...old,id])}
 function enquire(kind:Enquiry['kind'],person?:Scholar){if(!profile)opener.current=document.activeElement as HTMLElement;setProfile(null);setRequest({kind,person})}
 const company=audience==='companies';
 return <div className="sch-page">
  <header className="sch-intro sch-wrap"><div className="sch-breadcrumb"><Link href="/">{t('ARJAA','أرجاء')}</Link><span>/</span>{t('Our scholars','طلابنا')}</div><Reveal><p className="sch-eyebrow">{t('OMANI ROOTS. EXTRAORDINARY POSSIBILITIES.','جذور عُمانية. إمكانيات استثنائية.')}</p><h1>{t('Meet the people.','تعرّف على طلابنا.')}<br/><span>{t('Imagine the possibilities.','واكتشف آفاقهم.')}</span></h1><p className="sch-lead">{t('Ambition travels. Experience gives back. Meet the scholars connecting Oman to the world—and the next generation to what comes next.','طموح يسافر، وخبرة تلهم. تعرّف على الطلاب الذين يصلون عُمان بالعالم، ويمهّدون الطريق للجيل القادم.')}</p><div className="sch-actions"><CmsAnchor className="sch-button" href="#scholar-community">{t('Meet our scholars','تعرّف على طلابنا')}<ArrowRight size={17}/></CmsAnchor><CmsAnchor className="sch-text-link" href="#scholar-connect" onClick={()=>setAudience('companies')}>{t('For companies','للشركات')}<ArrowUpRight size={17}/></CmsAnchor></div></Reveal></header>

  <nav className="sch-subnav" aria-label={t('Explore our scholars','استكشف صفحة طلابنا')}><CmsAnchor href="#scholar-month"><Award size={15}/>{t('The spotlight','سفير الشهر')}</CmsAnchor><CmsAnchor href="#scholar-community"><Users size={15}/>{t('Our people','طلابنا')}</CmsAnchor><CmsAnchor href="#scholar-connect"><HeartHandshake size={15}/>{t('Make a connection','ابدأ التواصل')}</CmsAnchor></nav>

  <section className="sch-wrap sch-month" id="scholar-month"><Reveal className="sch-feature">
   <div className="sch-feature-portrait"><CmsImage src={featured.image} alt={b(featured.name)} width={450} height={800} fetchPriority="high"/><div className="sch-portrait-gradient"/><div className="sch-edition"><Award size={19}/><span>{t('AMBASSADOR OF THE MONTH','سفيرة الشهر')}<small>{b(ambassadorOfTheMonth.edition)}</small></span></div><div className="sch-portrait-caption"><MapPin size={15}/>{b(featured.country)}</div></div>
   <div className="sch-feature-story"><div className="sch-feature-kicker"><span className="sch-eyebrow">{t('THE ARJAA SPOTLIGHT','في دائرة الضوء')}</span><span className="sch-edition-number">01 / {t('COMMUNITY','المجتمع')}</span></div><h2>{b(featured.name)}</h2><p className="sch-feature-role">{b(featured.institution)}</p><h3>{t('Making a new place\nfeel like belonging.','تجعل من الغربة\nمساحة للانتماء.')}</h3><p>{b(featured.description)}</p><div className="sch-honours">{[[Users,t('Leadership','القيادة'),t('Leading ARJAA’s Scottish chapter.','قيادة فرع أرجاء في اسكتلندا.')],[MessageCircle,t('Mentorship','الإرشاد'),t('Guidance for Omani students abroad.','توجيه الطلاب العُمانيين في الخارج.')],[HeartHandshake,t('Community','المجتمع'),t('Helping students feel connected.','تعزيز الترابط والانتماء بين الطلاب.')]].map(([Icon,title,detail],i)=>{const I=Icon as typeof Users;return <div key={i}><I size={19}/><span><strong>{title as string}</strong><small>{detail as string}</small></span></div>})}</div><button className="sch-button" onClick={()=>openProfile(featured)}>{t('Meet Fajer','تعرّف على فجر')}<Plus size={17}/></button></div>
  </Reveal><div className="sch-nominate"><span>{t('Know an ambassador making a difference?','هل تعرف سفيراً يترك أثراً؟')}</span><button onClick={()=>enquire('nomination')}>{t('Nominate an ambassador','رشّح سفيراً')}<ArrowUpRight size={15}/></button></div></section>

  <section className="sch-wrap sch-community" id="scholar-community"><Reveal><div className="sch-section-head"><div><p className="sch-eyebrow">{t('REAL PEOPLE. SHARED POSSIBILITIES.','تجارب حقيقية. آفاق مشتركة.')}</p><h2>{t('A world of experience.','عالم من التجارب.')}</h2></div><p>{t('Explore their journeys. Find a familiar ambition. Start a conversation through ARJAA.','اكتشف رحلاتهم، واعثر على طموح يشبه طموحك، وابدأ الحوار عبر أرجاء.')}</p></div>
   <div className="sch-controls"><label className="sch-search"><Search size={19}/><input aria-label={t('Search scholars','ابحث عن طالب')} placeholder={t('Name, university or interest…','الاسم أو الجامعة أو الاهتمام…')} value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button aria-label={t('Clear search','مسح البحث')} onClick={()=>setQuery('')}><X size={16}/></button>}</label><button className="sch-saved" aria-pressed={onlySaved} onClick={()=>setOnlySaved(!onlySaved)}><Bookmark size={17} fill={onlySaved?'currentColor':'none'}/>{t('Saved','المحفوظة')}<span>{saved.length.toLocaleString(lang==='ar'?'ar-OM':'en-GB')}</span></button></div>
   <div className="sch-filter-row"><div className="sch-filters" role="group" aria-label={t('Filter by destination','التصفية حسب الوجهة')}>{[['all','All destinations','كل الوجهات'],['uk','United Kingdom','المملكة المتحدة'],['usa','United States','الولايات المتحدة'],['nz','New Zealand','نيوزيلندا']].map(([id,en,ar])=><button key={id} aria-pressed={region===id} onClick={()=>setRegion(id)}>{t(en,ar)}</button>)}</div><span className="sch-result-count" role="status">{lang==='ar'?`عدد الملفات: ${visible.length.toLocaleString('ar-OM')}`:`${visible.length.toLocaleString('en-GB')} ${visible.length===1?'profile':'profiles'}`}</span></div>
   <div className="sch-grid">{visible.map(s=><article className="sch-card" key={s.id}><div className="sch-card-visual"><PhotoCard className="sch-card-photo" onClick={()=>openProfile(s)} aria-label={`${t('Meet','تعرّف على')} ${b(s.name)}`}><CmsImage src={s.image} alt={b(s.name)} width={450} height={600} loading="lazy"/><span className="sch-card-location"><MapPin size={12}/>{b(s.country)}</span><span className="sch-card-plus"><Plus size={20}/></span></PhotoCard><button className="sch-card-save sch-icon" aria-label={`${saved.includes(s.id)?t('Unsave','إلغاء حفظ'):t('Save','حفظ')} ${b(s.name)}`} aria-pressed={saved.includes(s.id)} onClick={()=>toggle(s.id)}><Bookmark size={17} fill={saved.includes(s.id)?'currentColor':'none'}/></button></div><div className="sch-card-info"><p>{b(s.focus)}</p><h3><button onClick={()=>openProfile(s)}>{b(s.name)}<ArrowUpRight size={18}/></button></h3><span>{b(s.institution)}</span></div></article>)}</div>
   {!visible.length&&<div className="sch-empty"><Search size={28}/><h3>{t('A different search could open a door.','جرّب بحثاً مختلفاً.')}</h3><p>{onlySaved?t('Save profiles with the bookmark button to find them here.','احفظ الملفات عبر زر الحفظ لتجدها هنا.'):t('Try another name or destination.','جرّب اسماً أو وجهة أخرى.')}</p><button className="sch-button sch-secondary" onClick={()=>{setQuery('');setRegion('all');setOnlySaved(false)}}>{t('Show all scholars','اعرض جميع الطلاب')}</button></div>}
   <p className="sch-fine">{persistent?t('Your saved profiles stay in this browser.','تبقى ملفاتك المحفوظة في هذا المتصفح.'):t('Saved profiles are available for this session only.','الملفات المحفوظة متاحة لهذه الجلسة فقط.')}</p>
  </Reveal></section>

  <section id="scholar-connect" className="sch-connect"><div className="sch-wrap"><Reveal><div className="sch-connect-heading"><p className="sch-eyebrow">{t('GOOD CONNECTIONS. GREATER POSSIBILITIES.','تواصل مثمر. فرص أوسع.')}</p><h2>{t('Great things start\nwith a conversation.','الخطوات الكبيرة\nتبدأ بحوار.')}</h2><div className="sch-audience" role="group" aria-label={t('Choose your perspective','اختر ما يناسبك')}><button aria-pressed={!company} onClick={()=>setAudience('students')}><GraduationCap size={17}/>{t('For students','للطلاب')}</button><button aria-pressed={company} onClick={()=>setAudience('companies')}><BriefcaseBusiness size={17}/>{t('For companies','للشركات')}</button></div></div>
   <div className="sch-opportunities" key={audience}>{(company?[
    {icon:BriefcaseBusiness,title:t('Bring talent closer.','اقترب من المواهب.'),body:t('Discuss internships, work experience or a real-world project with ARJAA’s student community.','ناقش فرص التدريب والخبرة العملية والمشاريع مع مجتمع طلاب أرجاء.')},
    {icon:MessageCircle,title:t('Share what you know.','شارك خبرتك.'),body:t('Propose a career conversation, industry workshop or mentoring session that helps students see what comes next.','اقترح حواراً مهنياً أو ورشة عمل أو جلسة إرشاد تساعد الطلاب على استكشاف مستقبلهم.')},
    {icon:HeartHandshake,title:t('Invest in possibility.','ادعم المواهب الواعدة.'),body:t('Explore support for student initiatives, learning experiences and community-led events.','استكشف دعم المبادرات الطلابية والتجارب التعليمية والفعاليات المجتمعية.')},
   ]:[
    {icon:Globe2,title:t('Ask someone who’s been there.','اسأل من عاش التجربة.'),body:t('From moving abroad to finding your community, start with questions that matter to you.','من الانتقال إلى الخارج إلى بناء صداقات جديدة، ابدأ بالأسئلة التي تهمك.')},
    {icon:GraduationCap,title:t('See your next chapter.','تصوّر خطوتك القادمة.'),body:t('Explore study experiences across destinations and learn from the paths other Omani students have taken.','اكتشف تجارب الدراسة في وجهات مختلفة، وتعلّم من مسارات الطلاب العُمانيين.')},
    {icon:HeartHandshake,title:t('Give your experience a purpose.','اجعل لتجربتك أثراً.'),body:t('Already abroad? Share your journey and help the next student feel a little more prepared.','تدرس في الخارج؟ شارك رحلتك وساعد الطالب القادم على الاستعداد بثقة أكبر.')},
   ]).map(({icon:I,title,body},i)=><div className="sch-opportunity" key={title}><span className="sch-step">0{i+1}</span><I size={27} strokeWidth={1.3}/><h3>{title}</h3><p>{body}</p></div>)}</div>
   <div className="sch-connect-bottom"><p>{company?t('One point of contact. A thoughtful introduction. ARJAA coordinates the conversation with interested scholars.','تواصل منسّق وفرص تعاون هادفة. تنسّق أرجاء الحوار مع الطلاب المهتمين.'):t('Tell us what you need. We’ll help you find the right starting point.','أخبرنا بما تحتاجه، وسنساعدك في إيجاد نقطة البداية المناسبة.')}</p><div className="sch-actions"><button className="sch-button" onClick={()=>enquire(company?'company':'student')}>{company?t('Start a collaboration','ابدأ تعاوناً'):t('Ask a scholar','اسأل طالباً')}<ArrowRight size={17}/></button>{!company&&<CmsAnchor className="sch-text-link" href="https://forms.gle/2qiQtn7koJQ4ou7M6" target="_blank" rel="noreferrer">{t('Become an ambassador','كن سفيراً')}<ArrowUpRight size={16}/></CmsAnchor>}</div></div>
  </Reveal></div></section>

  <section className="sch-wrap sch-faq"><div><p className="sch-eyebrow">{t('A LITTLE MORE CLARITY','إجابات تهمك')}</p><h2>{t('Before you say hello.','قبل أن تبدأ الحوار.')}</h2></div><div>{[
   [t('How do I connect with a scholar?','كيف أتواصل مع أحد الطلاب؟'),t('Open a profile and choose “Request an introduction”, then complete the enquiry form. The team coordinates introductions based on the topic and the scholar’s availability.','افتح ملف الطالب واختر «اطلب التواصل»، ثم املأ نموذج الاستفسار. ينسّق الفريق التواصل بحسب موضوع طلبك وتوافر الطالب.')],
   [t('Can a company offer an opportunity?','هل يمكن للشركات تقديم فرص؟'),t('Yes. Use the company section to describe your organisation, the opportunity, timing and any requirements. ARJAA can discuss the proposal with you; profiles do not imply that a scholar is seeking work.','نعم. استخدم قسم الشركات لشرح الجهة والفرصة والمواعيد والمتطلبات. تناقش أرجاء المقترح معك؛ ظهور الملف لا يعني أن الطالب يبحث عن عمل.')],
   [t('How can I nominate an Ambassador of the Month?','كيف أرشّح سفير الشهر؟'),t('Use “Nominate an ambassador” and share a specific contribution, project or example of support for others. ARJAA reviews nominations before publishing a feature.','اختر «رشّح سفيراً» وشارك إسهاماً محدداً أو مشروعاً أو مثالاً على مساندة الآخرين. تراجع أرجاء الترشيحات قبل اختيار سفير الشهر ونشر قصته.')],
  ].map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={17}/></summary><p>{a}</p></details>)}</div></section>

  <Dialog open={!!profile} onOpenChange={open=>{if(!open)setProfile(null)}}><DialogContent onCloseAutoFocus={event=>{event.preventDefault();if(!request)returnFocus()}} className="sch-dialog sch-profile" dir={lang==='ar'?'rtl':'ltr'} showCloseButton={false}>{profile&&<><div className="sch-dialog-top"><span className="sch-eyebrow">{t('MEET OUR SCHOLARS','تعرّف على طلابنا')}</span><DialogClose className="sch-icon" aria-label={t('Close profile','إغلاق الملف')}><X size={19}/></DialogClose></div><div className="sch-profile-header"><CmsImage src={profile.image} alt={b(profile.name)} width={130} height={160}/><div><p className="sch-eyebrow">{b(profile.country)}</p><DialogTitle>{b(profile.name)}</DialogTitle><DialogDescription>{b(profile.institution)}</DialogDescription></div></div><p className="sch-profile-bio">{b(profile.description)}</p><h3>{t('Explore their experience','اكتشف تجربتهم')}</h3><div className="sch-topics">{profile.topics.map(topic=><span key={topic.en}>{b(topic)}</span>)}</div><div className="sch-actions"><button className="sch-button" onClick={()=>enquire('student',profile)}>{t('Request an introduction','اطلب التواصل')}<ArrowUpRight size={16}/></button><button className="sch-icon" aria-pressed={saved.includes(profile.id)} aria-label={saved.includes(profile.id)?t('Unsave profile','إلغاء حفظ الملف'):t('Save profile','حفظ الملف')} onClick={()=>toggle(profile.id)}>{saved.includes(profile.id)?<Check size={18}/>:<Bookmark size={18}/>}</button></div><CmsAnchor className="sch-source" href={profile.source} target="_blank" rel="noreferrer">{t('Original ARJAA profile','الملف الأصلي على موقع أرجاء')}<ArrowUpRight size={12}/></CmsAnchor></>}</DialogContent></Dialog>
  {request&&<EnquiryDialog onReturnFocus={returnFocus} request={request} onClose={()=>setRequest(null)} saved={scholars.filter(s=>saved.includes(s.id))}/>}
 </div>
}
