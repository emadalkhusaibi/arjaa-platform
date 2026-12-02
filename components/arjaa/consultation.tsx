'use client';

import {useRef,useState,type FormEvent} from 'react';
import {ArrowLeft,ArrowRight,Check,Copy,MessageCircle,Sparkles,X} from 'lucide-react';
import {Dialog,DialogClose,DialogContent,DialogDescription,DialogTitle,DialogTrigger} from '@/components/ui/dialog';
import {consultationMessage} from '@/lib/consultation';
import {GlassSelect} from './glass-select';
import {useLang} from './shell';
import './consultation.css';
import {EnquiryForm} from './enquiry-form';

export function Consultation(){
 const {t,lang}=useLang();
 const [open,setOpen]=useState(false),[review,setReview]=useState(false),[messageError,setMessageError]=useState(false);
 const [name,setName]=useState(''),[stage,setStage]=useState('exploring'),[destination,setDestination]=useState(''),[subject,setSubject]=useState(''),[message,setMessage]=useState(''),[status,setStatus]=useState('');
 const heading=useRef<HTMLHeadingElement>(null);
 const stages=[{value:'exploring',label:t('Exploring my options','أستكشف خياراتي')},{value:'school',label:t('At school','طالب في المدرسة')},{value:'undergraduate',label:t('Preparing for undergraduate study','أستعد لدراسة البكالوريوس')},{value:'postgraduate',label:t('Preparing for postgraduate study','أستعد للدراسات العليا')},{value:'offer',label:t('I have an offer or scholarship','لدي قبول أو منحة دراسية')}];
 const draft=consultationMessage({name,stage:stages.find(s=>s.value===stage)!.label,destination,subject,message},lang==='ar');
 function changeStep(next:boolean){setReview(next);setStatus('');requestAnimationFrame(()=>heading.current?.focus())}
 function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();if(message.trim().length<5){setMessageError(true);document.getElementById('consultation-message')?.focus();return}changeStep(true)}
 async function copy(){try{await navigator.clipboard.writeText(draft);setStatus(t('Message copied. Paste it into your preferred app.','تم نسخ الرسالة. ألصقها في التطبيق الذي تفضّله.'))}catch{setStatus(t('Copy is unavailable. Select the message below to copy it manually.','النسخ غير متاح. حدّد الرسالة أدناه لنسخها يدوياً.'))}}
 return <Dialog open={open} onOpenChange={value=>{setOpen(value);setStatus('');if(value&&!destination&&!message){const params=new URLSearchParams(window.location.search);if(params.get('source')==='studio'){setDestination((params.get('country')||'').slice(0,120));setMessage((params.get('interest')||'').slice(0,500))}}}}>
  <DialogTrigger className="pill"><MessageCircle size={18}/>{t('Plan my consultation','اطلب استشارة')}<ArrowRight size={16}/></DialogTrigger>
  <DialogContent className="consultation-dialog" showCloseButton={false} dir={lang==='ar'?'rtl':'ltr'}>
   <div className="consultation-top"><span><Sparkles size={16}/>{t('A LITTLE GUIDANCE. A CLEARER FUTURE.','إرشاد بسيط. مستقبل أوضح.')}</span><DialogClose className="consultation-close" aria-label={t('Close consultation','إغلاق الاستشارة')}><X size={20}/></DialogClose></div>
   <div className="consultation-progress" aria-label={t(`Step ${review?2:1} of 2`,`الخطوة ${review?'٢':'١'} من ٢`)}><span data-active="true">{t('01 / Your plans','٠١ / خططك')}</span><i/><span data-active={review}>{t('02 / Your message','٠٢ / رسالتك')}</span></div>
   <DialogTitle ref={heading} tabIndex={-1}>{review?t('A good conversation\nstarts here.','محادثة مثمرة\nتبدأ هنا.'):t('Your next chapter.\nLet’s make a plan.','فصلك القادم.\nلنرسم له خطة.')}</DialogTitle>
   <DialogDescription>{review?t('Review your request and send it directly to ARJAA.','راجع طلبك وأرسله مباشرة إلى أرجاء.'):t('Tell us a little about your plans. Your first conversation is complimentary.','أخبرنا قليلاً عن خططك. استشارتك الأولى مجانية.')}</DialogDescription>
   {review?<div className="consultation-review">
    <EnquiryForm compact initialName={name} initialMessage={draft} context={{topic:'consultation',type:{en:'Consultation request',ar:'طلب استشارة'},target:{en:destination||'Study abroad guidance',ar:destination||'الإرشاد للدراسة في الخارج'},detail:{en:subject,ar:subject},source:'/consultation'}}/>
    <div className="consultation-review-tools"><button onClick={()=>changeStep(false)}><ArrowLeft size={15}/>{t('Edit details','تعديل التفاصيل')}</button><button onClick={copy}><Copy size={15}/>{t('Copy message','نسخ الرسالة')}</button></div>
    <p className="consultation-status" role="status">{status&&<><Check size={14}/>{status}</>}</p>
   </div>:<form className="consultation-form" onSubmit={submit}>
    <div className="consultation-field-pair"><label htmlFor="consultation-name">{t('Your name','اسمك')}<small aria-hidden="true">{t('Optional','اختياري')}</small><input id="consultation-name" autoComplete="given-name" value={name} onChange={e=>setName(e.target.value)} maxLength={80} placeholder={t('What should we call you?','الاسم الكامل')}/></label><div className="consultation-stage"><span>{t('Where you are now','مرحلتك الحالية')}</span><GlassSelect label={t('Study stage','المرحلة الدراسية')} value={stage} onValueChange={setStage} options={stages}/></div></div>
    <div className="consultation-field-pair"><label htmlFor="consultation-destination">{t('Destination','الوجهة')}<small aria-hidden="true">{t('Optional','اختياري')}</small><input id="consultation-destination" value={destination} onChange={e=>setDestination(e.target.value)} maxLength={120} placeholder={t('A country, or still exploring','دولة محددة، أو لم أقرر بعد')}/></label><label htmlFor="consultation-subject">{t('Subject','التخصص')}<small aria-hidden="true">{t('Optional','اختياري')}</small><input id="consultation-subject" value={subject} onChange={e=>setSubject(e.target.value)} maxLength={120} placeholder={t('What would you like to study?','ماذا تود أن تدرس؟')}/></label></div>
    <label htmlFor="consultation-message">{t('How can we help?','كيف يمكننا مساعدتك؟')}<small aria-hidden="true">{t('Required','مطلوب')}</small><textarea id="consultation-message" aria-invalid={messageError} aria-describedby={messageError?'consultation-message-error':undefined} required minLength={5} maxLength={1500} rows={3} value={message} onChange={e=>{setMessage(e.target.value);setMessageError(false)}} placeholder={t('Tell us about your goals, questions or the support you need.','أخبرنا عن أهدافك أو أسئلتك أو الدعم الذي تحتاجه.')}/></label>
    {messageError&&<p id="consultation-message-error" className="consultation-field-error" role="alert">{t('Please tell us a little more so we can help.','أخبرنا بالمزيد قليلاً لنتمكن من مساعدتك.')}</p>}
    <div className="consultation-form-footer"><p>{t('Your draft stays on this page until you send your enquiry.','تبقى مسودتك في هذه الصفحة حتى ترسل استفسارك.')}</p><button className="consultation-primary" type="submit">{t('Review my message','مراجعة رسالتي')}<ArrowRight size={16}/></button></div>
   </form>}
  </DialogContent>
 </Dialog>;
}
