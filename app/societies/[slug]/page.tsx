import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {SocietyPage} from '@/components/arjaa/society-page';
import {liveSocieties,societyBySlug,societyUrl} from '@/lib/societies';

export const dynamicParams=false;
export function generateStaticParams(){return liveSocieties.map(s=>({slug:s.slug}))}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const s=societyBySlug((await params).slug);
 if(!s)return {};
 // The society's own preview when its address is shared (WhatsApp, X, iMessage …),
 // replacing every ARJAA default inherited from the root layout.
 const title=`${s.name.en} | ${s.name.ar}`;
 const description=s.profile?`${s.profile.tagline.en} ${s.profile.tagline.ar}`:s.intro.en;
 const url=societyUrl(s);
 const images=s.share?[{url:new URL(s.share.src,url).href,width:s.share.width,height:s.share.height,alt:s.share.alt,type:'image/jpeg'}]:undefined;
 return {
  title:{absolute:title},
  description,
  alternates:{canonical:url},
  openGraph:{type:'website',title,description,url,siteName:s.shortName?`${s.shortName} · ARJAA`:'ARJAA',locale:'en_GB',alternateLocale:['ar_OM'],images},
  twitter:{card:'summary_large_image',title,description,images:images?.map(i=>i.url)},
  robots:s.draft?{index:false,follow:true}:undefined,
 };
}

export default async function Page({params}:{params:Promise<{slug:string}>}){
 const s=societyBySlug((await params).slug);
 if(!s)notFound();
 // Event status (Today / Upcoming / Past) uses the date in Liverpool, decided on the server.
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 return <SocietyPage society={s} today={today}/>;
}
