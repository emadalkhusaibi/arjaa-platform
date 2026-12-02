'use client';
import {CmsImage,CmsAnchor} from './editable-media';

import {useState,type CSSProperties} from 'react';
import {ArrowUpRight,Download,Info} from 'lucide-react';
import rawBrands from '@/lib/institution-branding.json';
import {type MinistryEntry} from '@/lib/ministry-guide';
import {institutionName} from '@/lib/institution-names';
import {useLang} from './shell';

type Brand={logo:string;name:string;source?:string;artist?:string;license?:string;licenseUrl?:string;wide?:boolean;colors?:string[];surface?:'light'|'dark'};
const brands=rawBrands as Record<string,Brand>;
export function institutionBrandStyle(entry:MinistryEntry):CSSProperties{
 const colors=(entry.cms?.brand||brands[entry.id])?.colors;
 return colors?.length?{'--institution-color':colors[0],'--institution-secondary':colors[1]||colors[0]} as CSSProperties:{};
}
function initials(entry:MinistryEntry){const name=entry.aliases||entry.name;const words=name.replace(/[()\d]/g,'').split(/[\s,/–-]+/).filter(w=>w&&!/^(of|the|and|for|in|at|de|der|des|di|und|university|universität|college|جامعة|الجامعة)$/i.test(w));return (words.length?words:name.split(' ')).slice(0,3).map(w=>Array.from(w)[0]).join('').toLocaleUpperCase();}

export function InstitutionMark({entry,large=false}:{entry:MinistryEntry;large?:boolean}){
 const {t,lang}=useLang();const [failedSrc,setFailedSrc]=useState<string>();const brand=entry.cms?.brand||brands[entry.id];const failed=!!brand&&failedSrc===brand.logo;
 return <span style={institutionBrandStyle(entry)} className={`study-institution-mark ${large?'is-large':''} ${brand?.logo&&!failed?'has-logo':'is-monogram'} ${brand?.wide?'is-wide':''} ${brand&&!failed&&brand.surface==='dark'?'is-reversed':''}`}>
  {brand&&!failed?<CmsImage src={brand.logo} alt={`${institutionName(entry,lang==='ar')} ${t('logo','شعار')}`} width={96} height={96} loading="lazy" decoding="async" onError={()=>setFailedSrc(brand.logo)}/>:<span dir="auto" title={t('Name initials — official logo not yet available','اختصار الاسم — الشعار الرسمي غير متوفر حالياً')}>{initials(entry)}</span>}
 </span>
}

export function InstitutionIdentity({entry}:{entry:MinistryEntry}){
 const {t}=useLang();return <div className="study-identity-panel" data-identity={entry.id} style={institutionBrandStyle(entry)}>
  <span className="study-identity-reference" dir="ltr">{entry.country.toUpperCase()} / {String(entry.number).padStart(3,'0')}</span>
  <InstitutionMark entry={entry} large/>
  <span className="study-identity-caption">{t('Campus photograph not yet available','صورة الحرم الجامعي غير متوفرة حالياً')}</span>
 </div>
}

export function InstitutionBrandCredit({entry}:{entry:MinistryEntry}){
 const {t,lang}=useLang();const brand=entry.cms?.brand||brands[entry.id];
 return brand?.source?<details className="study-credit study-brand-credit"><summary><Info size={12}/>{t('Logo & source','الشعار والمصدر')}</summary><div><CmsAnchor href={brand.source} target="_blank" rel="noreferrer">{institutionName(entry,lang==='ar')}<ArrowUpRight size={11}/></CmsAnchor><span>{brand.artist}</span><CmsAnchor href={brand.licenseUrl||brand.source} target="_blank" rel="noreferrer">{brand.license}</CmsAnchor><CmsAnchor className="study-logo-download" href={brand.logo} download={`${entry.id}-logo.png`}><Download size={13}/>{t('Download logo · PNG','تحميل الشعار · PNG')}</CmsAnchor><span>{t('Original colours preserved. Resized for display. Trademarks belong to their respective institutions.','حُفظت الألوان الأصلية مع تعديل حجم العرض. تعود العلامات التجارية إلى المؤسسات المعنية.')}</span></div></details>:null;
}
