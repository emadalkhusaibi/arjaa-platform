'use client';
import {useState,type ReactNode} from 'react';
import {X} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription,DialogClose,DialogTrigger} from '@/components/ui/dialog';
import {EnquiryForm,type EnquiryContext} from './enquiry-form';
import {useLang} from './shell';

export function EnquiryButton({context,children,className}:{context:EnquiryContext;children:ReactNode;className?:string}){
 const {t,lang}=useLang();const [open,setOpen]=useState(false);
 return <Dialog open={open} onOpenChange={setOpen}><DialogTrigger className={className}>{children}</DialogTrigger><DialogContent className="eq-dialog" showCloseButton={false} dir={lang==='ar'?'rtl':'ltr'}><div className="eq-dialog-head"><DialogTitle>{context.type[lang]}</DialogTitle><DialogClose aria-label={t('Close enquiry','إغلاق الاستفسار')}><X size={20}/></DialogClose></div><DialogDescription>{t('Send your request directly to ARJAA. We’ll reply by email.','أرسل طلبك مباشرة إلى أرجاء. سنرد عليك عبر البريد الإلكتروني.')}</DialogDescription>{open&&<EnquiryForm compact context={context}/>}</DialogContent></Dialog>;
}
