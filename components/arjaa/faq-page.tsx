'use client';
import {CmsImage,CmsAnchor,CmsLink as Link} from './editable-media';

import {useStudioContent} from './studio-content';

import {useEffect,useRef,useState} from 'react';

import {ArrowRight,ArrowUpRight,Check,ChevronDown,Compass,GraduationCap,Link2,MessageCircle,Search,X} from 'lucide-react';
import {faqCategories,faqEntries,type FAQCategory} from '@/lib/faqs';
import {useLang} from './shell';
import {Consultation} from './consultation';
import {GlassSelect} from './glass-select';
import './faq.css';


const normalise=(value:string)=>value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');

export function FAQPage(){const {faqs:faqEntries,extensions}=useStudioContent();
 const {t,b,lang}=useLang();
 const [category,setCategory]=useState<FAQCategory|'all'>('all');
 const [query,setQuery]=useState('');
 const [expanded,setExpanded]=useState<string[]>([]);
 const [copied,setCopied]=useState('');
 const [copyError,setCopyError]=useState(false);
 const searchRef=useRef<HTMLInputElement>(null);
 const copyTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const words=normalise(query.trim()).split(/\s+/).filter(Boolean);
 const matched=faqEntries.filter(entry=>{const text=normalise(`${entry.question.en} ${entry.question.ar} ${entry.answer.en} ${entry.answer.ar} ${entry.category}`);return words.every(word=>text.includes(word))});
 const results=matched.filter(entry=>category==='all'||entry.category===category);
 const activeCategory=faqCategories.find(item=>item.id===category);
 const allExpanded=results.length>0&&results.every(item=>expanded.includes(item.id));
 const number=(value:number)=>value.toLocaleString(lang==='ar'?'ar-OM':'en-GB');

 useEffect(()=>{
  let frame=0;
  const revealHash=()=>{const id=window.location.hash.slice(1);if(!faqEntries.some(item=>item.id===id))return;setCategory('all');setQuery('');setExpanded(previous=>previous.includes(id)?previous:[...previous,id]);frame=requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start',behavior:'instant'}))};
  frame=requestAnimationFrame(revealHash);window.addEventListener('hashchange',revealHash);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',revealHash);if(copyTimer.current)clearTimeout(copyTimer.current)};
 },[]);
 function toggle(id:string){setExpanded(previous=>previous.includes(id)?previous.filter(value=>value!==id):[...previous,id])}
 function openPopular(id:string){setCategory('all');setQuery('');setExpanded(previous=>previous.includes(id)?previous:[...previous,id]);window.history.replaceState(null,'',`#${id}`);requestAnimationFrame(()=>{document.getElementById(`question-${id}`)?.focus({preventScroll:true});document.getElementById(id)?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})})}
 async function copyLink(id:string){try{await navigator.clipboard.writeText(`${window.location.origin}/faqs#${id}`);setCopied(id);setCopyError(false);if(copyTimer.current)clearTimeout(copyTimer.current);copyTimer.current=setTimeout(()=>setCopied(''),2500)}catch{setCopied(id);setCopyError(true)}}
 return <div className="faq-page">
  <span className="sr-only" role="status" aria-live="polite">{copied&&!copyError?t('Link to this answer copied.','تم نسخ رابط هذه الإجابة.'):''}</span>
  <section className="fq-hero fq-wrap"><div className="fq-breadcrumb"><Link href="/">{t('Home','الرئيسية')}</Link><span>/</span>{t('Frequently asked questions','الأسئلة الشائعة')}</div><div className="fq-hero-intro"><figure className="fq-brand-art" style={{'--faq-art':`url(${JSON.stringify(extensions?.media['/assets/brand/arjaa-qa-original.png']||'/assets/brand/arjaa-qa-original.png')})`} as React.CSSProperties}><CmsImage src="/assets/brand/arjaa-qa-original.png" alt={t('Q and A — ARJAA','أسئلة وأجوبة — أرجاء')} width={7680} height={5120} decoding="async"/></figure><div className="fq-hero-heading"><span className="fq-eyebrow">{t('A LITTLE CLARITY GOES A LONG WAY','الوضوح بداية الطريق')}</span><h1>{t('Good questions.','أسئلة مهمة.')}<br/><span>{t('Clear answers.','إجابات واضحة.')}</span></h1><p>{t('Your plans come with questions. Let’s make the next step feel a little simpler.','لكل خطوة أسئلتها. لنجعل خطوتك التالية أكثر وضوحاً.')}</p></div>
   <div className="fq-search-area"><label className="fq-search"><Search size={21} strokeWidth={1.7}/><span className="sr-only">{t('Search frequently asked questions','ابحث في الأسئلة الشائعة')}</span><input ref={searchRef} type="search" value={query} onChange={event=>{setQuery(event.target.value);setCategory('all')}} placeholder={t('Try “scholarships” or “first consultation”','جرّب «المنح» أو «الاستشارة الأولى»')} autoComplete="off" spellCheck={false}/>{query&&<button type="button" aria-label={t('Clear search','مسح البحث')} onClick={()=>{setQuery('');searchRef.current?.focus()}}><X size={18}/></button>}</label><span className="fq-search-hint">{t('Search in English or Arabic.','ابحث بالعربية أو الإنجليزية.')}</span></div>
   <div className="fq-popular"><span>{t('A good place to start','ابدأ من هنا')}</span>{[['first-consultation','Free consultation','الاستشارة المجانية'],['service-fees','Service fees','رسوم الخدمات'],['when-to-start','When to apply','متى أبدأ؟']].map(([id,en,ar])=><button key={id} onClick={()=>openPopular(id)}>{t(en,ar)}<ArrowUpRight size={13}/></button>)}</div>
   </div>
  </section>
  <section id="answers" className="fq-content fq-wrap" aria-label={t('Browse answers','تصفّح الإجابات')}>
   <aside className="fq-sidebar"><div className="fq-categories"><span className="fq-eyebrow">{t('FIND YOUR ANSWER','اعثر على إجابتك')}</span><GlassSelect className="fq-category-select" label={t('Question category','فئة الأسئلة')} caption={t('Browse by topic','تصفّح حسب الموضوع')} value={category} onValueChange={value=>setCategory(value as FAQCategory|'all')} icon={<MessageCircle size={18}/>} options={[{value:'all',label:`${t('All questions','جميع الأسئلة')} (${number(matched.length)})`},...faqCategories.map(item=>({value:item.id,label:`${b(item.title)} (${number(matched.filter(entry=>entry.category===item.id).length)})`}))]}/></div><div className="fq-sidebar-note"><GraduationCap size={25} strokeWidth={1.3}/><h3>{t('Every journey is personal.','لكل رحلة تفاصيلها.')}</h3><p>{t('A conversation can help you turn general answers into a plan for you.','يساعدك الحوار على تحويل الإجابات العامة إلى خطة تناسبك.')}</p><CmsAnchor href="#faq-contact">{t('Let’s talk','لنتحدث')}<ArrowRight size={15}/></CmsAnchor></div></aside>
   <div className="fq-results"><div className="fq-results-header"><div><h2>{query.trim()?t('Your search results','نتائج بحثك'):activeCategory?b(activeCategory.title):t('A little more certainty.','إجابات تمنحك الثقة.')}</h2><p>{query.trim()?t(`Answers matching “${query.trim()}”`, `إجابات تطابق «${query.trim()}»`):activeCategory?b(activeCategory.description):t('Explore the essentials, from your first conversation to life on campus.','استكشف الأساسيات، من حوارك الأول إلى الحياة الجامعية.')}</p></div><span className="fq-count" role="status" aria-live="polite">{lang==='ar'?`عدد الإجابات: ${number(results.length)}`:`${number(results.length)} ${results.length===1?'answer':'answers'}`}</span></div>
    {results.length>0?<><div className="fq-list-tools"><span>{t('Select a question to read more','اختر سؤالاً لقراءة الإجابة')}</span><button onClick={()=>setExpanded(previous=>allExpanded?previous.filter(id=>!results.some(item=>item.id===id)):[...new Set([...previous,...results.map(item=>item.id)])])}>{allExpanded?t('Collapse all','طيّ الكل'):t('Expand all','عرض الكل')}<ChevronDown size={14} className={allExpanded?'is-open':''}/></button></div><div className="fq-answer-list">{results.map(entry=>{const open=expanded.includes(entry.id);return <article id={entry.id} key={entry.id} className={`fq-answer ${open?'is-open':''}`}><h3><button id={`question-${entry.id}`} aria-expanded={open} aria-controls={`answer-${entry.id}`} onClick={()=>toggle(entry.id)}><span>{b(entry.question)}</span><span className="fq-plus" aria-hidden="true"><span/><span/></span></button></h3><div className="fq-answer-panel" id={`answer-${entry.id}`} hidden={!open}><p>{b(entry.answer)}</p><div className="fq-answer-bottom">{entry.link?<Link className="fq-answer-link" href={entry.link.href} {...(entry.link.href.startsWith('https:')?{target:'_blank',rel:'noreferrer'}:{})}>{b(entry.link.label)}<ArrowUpRight size={14}/>{entry.link.href.startsWith('https:')&&<span className="sr-only">{t('(opens a new tab)','(يفتح علامة تبويب جديدة)')}</span>}</Link>:<span className="fq-category-label">{b(faqCategories.find(item=>item.id===entry.category)!.title)}</span>}<button className="fq-copy" onClick={()=>copyLink(entry.id)} aria-label={t(`Copy link to: ${entry.question.en}`,`نسخ رابط: ${entry.question.ar}`)}>{copied===entry.id&&!copyError?<Check size={14}/>:<Link2 size={14}/>}<span>{copied===entry.id&&!copyError?t('Copied','تم النسخ'):t('Copy link','نسخ الرابط')}</span></button></div>{copied===entry.id&&copyError&&<p className="fq-copy-error" role="status">{t('Couldn’t copy automatically. You can open and copy this link:','تعذّر النسخ التلقائي. يمكنك فتح هذا الرابط ونسخه:')} <CmsAnchor href={`#${entry.id}`}>{t('Link to this answer','رابط هذه الإجابة')}</CmsAnchor></p>}</div></article>})}</div></>:<div className="fq-empty"><Search size={32} strokeWidth={1.2}/><h3>{t('Let’s try another question.','لنجرّب سؤالاً آخر.')}</h3><p>{t('Try a shorter phrase, a different word, or browse all questions. The team can help if you cannot find what you need.','جرّب عبارة أقصر أو كلمة مختلفة، أو تصفّح جميع الأسئلة. يمكن للفريق مساعدتك إذا لم تجد ما تحتاج إليه.')}</p><button onClick={()=>{setQuery('');setCategory('all');searchRef.current?.focus()}}>{t('Show all questions','عرض جميع الأسئلة')}<ArrowRight size={16}/></button></div>}
    <p className="fq-guidance-note">{t('Planning a specific application? Check current course requirements and deadlines with the university or scholarship provider.','تستعد للتقديم إلى برنامج محدد؟ تحقّق من المتطلبات والمواعيد الحالية لدى الجامعة أو الجهة المانحة.')}</p>
   </div>
  </section>
  <section id="faq-contact" className="fq-contact fq-wrap"><div className="fq-contact-copy"><span className="fq-eyebrow">{t('SOME QUESTIONS DESERVE A CONVERSATION','بعض الأسئلة تستحق حواراً')}</span><h2>{t('Still on your mind?\nWe’re here.','ما زال لديك سؤال؟\nنحن هنا.')}</h2><p>{t('Tell us what you are thinking about. Your first consultation is complimentary, and you do not need a finished plan to begin.','أخبرنا بما تفكر فيه. استشارتك الأولى مجانية، ولا تحتاج إلى خطة مكتملة لتبدأ.')}</p><Consultation/></div><div className="fq-contact-channels"><CmsAnchor href="https://wa.me/96872665405" target="_blank" rel="noreferrer"><MessageCircle size={21}/><span><strong>{t('Message us on WhatsApp','راسلنا عبر واتساب')}</strong><small>{t('Start with your question','ابدأ بسؤالك')}</small></span><ArrowUpRight size={18}/><span className="sr-only">{t('(opens a new tab)','(يفتح علامة تبويب جديدة)')}</span></CmsAnchor><CmsAnchor href="mailto:arjaaom@gmail.com"><span className="fq-at">@</span><span><strong>{t('Send us an email','راسلنا بالبريد الإلكتروني')}</strong><small dir="ltr">arjaaom@gmail.com</small></span><ArrowUpRight size={18}/></CmsAnchor><Link href="/destinations"><Compass size={22}/><span><strong>{t('Find your next destination','اكتشف وجهتك القادمة')}</strong><small>{t('Explore countries and universities','استكشف الدول والجامعات')}</small></span><ArrowUpRight size={18}/></Link></div></section>
 </div>
}
