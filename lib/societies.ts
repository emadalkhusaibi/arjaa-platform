// Omani student societies that get their own ARJAA subdomain page, e.g.
// liverpool.arjaa.om. To add a society: add an entry here, then add the
// subdomain(s) in Vercel (see SOCIETIES.md). Every subdomain in `hosts`
// routes to /societies/<slug> through proxy.ts.

import {liverpoolProfile} from './society-profiles/liverpool';
import {manchesterProfile} from './society-profiles/manchester';
import {londonProfile} from './society-profiles/london';
import {aucklandProfile} from './society-profiles/auckland';
import {hamiltonProfile} from './society-profiles/hamilton';
import type {SocietyProfile} from './society-profiles/types';
export type {Bilingual} from './society-profiles/types';
import type {Bilingual} from './society-profiles/types';
export type SocietyTheme={
 /** Main brand colour taken from the society's Instagram identity. */
 accent:string;
 /** Deeper shade for text on light surfaces. */
 accentDeep:string;
 /** Paper / background tint used on light surfaces. */
 paper:string;
 /** Secondary tone (gold, sand, sage …). */
 secondary:string;
 /** Accent used on the dark (deep green) site theme. */
 accentOnDark:string;
 /** Dark surface colour for the deep theme. */
 night:string;
};
export type SocietyLinkKind='register'|'join'|'guide'|'website'|'social';
export type SocietyLink={kind:SocietyLinkKind;label:Bilingual;href:string};
const social=(label:string,href:string):SocietyLink=>({kind:'social',label:{en:label,ar:label},href});

export type Society={
 slug:string;
 /** Subdomain labels that route here. The first is the canonical address; the others redirect to it. */
 hosts:string[];
 /** Live in production. Unpublished societies return 404 unless SOCIETIES_PREVIEW=1 is set. */
 published?:boolean;
 name:Bilingual;
 shortName:string;
 city:Bilingual;
 founded?:string;
 intro:Bilingual;
 highlights:{title:Bilingual;text:Bilingual}[];
 /** Every link the society shares in its Instagram bio and link pages, so the page does not depend on Linktree. */
 links:SocietyLink[];
 instagram?:string;
 /** Official logo, saved in public/assets/societies. `background` fills the round frame behind it. */
 logo?:{src:string;width:number;height:number;background:string;/** Size of the logo inside its circle (e.g. '74%') so tall logos fit whole. */fit?:string};
 /** Transparent cut-out of the logo (white background removed, colours unchanged), used in the header. */
 mark?:{src:string;width:number;height:number;darkSrc?:string};
 /** Link-preview image (1200×630) shown when the address is shared on WhatsApp, X, iMessage … */
 share?:{src:string;width:number;height:number;alt:string};
 theme:SocietyTheme;
 /** 'paper' = light cream hero with dark ink (the society's own print style) instead of the coloured gradient. */
 hero?:'paper';
 /** Rich, sourced content (events, guide, story …). Sections render only when present. */
 profile?:SocietyProfile;
 /** True while the details still need confirming with the society. */
 draft?:boolean;
};

export const societies:Society[]=[
 {
  slug:'liverpool',
  hosts:['liverpool','loss','ossliverpool'],
  published:true,
  name:{en:'Liverpool Omani Students Society',ar:'جمعية الطلبة العُمانيين في مدينة ليفربول'},
  shortName:'LOSS',
  city:{en:'Liverpool',ar:'ليفربول'},
  founded:'2014',
  intro:{
   en:'The official society for Omani students in Liverpool since 2014: a home away from home that brings students together for national, cultural and social occasions across the city.',
   ar:'الجمعية الرسمية للطلبة العُمانيين في مدينة ليفربول منذ عام 2014، وبيت ثانٍ يجمع الطلبة في المناسبات الوطنية والثقافية والاجتماعية في أنحاء المدينة.',
  },
  highlights:[
   {title:{en:'Oman National Day',ar:'اليوم الوطني'},text:{en:'The society’s central celebration of Oman’s National Day each November.',ar:'الحفل المركزي للجمعية احتفاءً باليوم الوطني العُماني في نوفمبر من كل عام.'}},
   {title:{en:'Eid gatherings',ar:'لقاءات العيد'},text:{en:'Eid al-Fitr get-togethers for students far from family.',ar:'لقاءات عيد الفطر للطلبة البعيدين عن أهاليهم.'}},
   {title:{en:'Student activities',ar:'فعاليات طلابية'},text:{en:'Social events such as city treasure hunts, open to Omani students in Liverpool.',ar:'فعاليات اجتماعية مثل مسابقات البحث عن الكنز في المدينة، مفتوحة للطلبة العُمانيين في ليفربول.'}},
  ],
  // From the @liverpool_oss Instagram bio and linktr.ee/Liverpool_oss (checked 28 Nov 2026).
  links:[
   {kind:'register',label:{en:'Register for the Oman National Day celebration in Liverpool',ar:'التسجيل في حفل العيد الوطني في مدينة ليفربول'},href:'https://tickets.wasl-solutions.site/oman-national-day-2026'},
   {kind:'register',label:{en:'Register for the “Hasaltu Al Darb?” treasure hunt',ar:'التسجيل في فعالية «حصلتوا الدرب؟»'},href:'https://docs.google.com/forms/d/e/1FAIpQLSdSxoONvNhGNktwaH7FvW0__2mP4O5deBj5nDaVJ3w3A4i_rA/viewform'},
   {kind:'join',label:{en:'Request to join the society’s WhatsApp groups',ar:'طلب الانضمام إلى مجموعات الواتساب الخاصة بالطلبة العُمانيين في ليفربول'},href:'https://docs.google.com/forms/d/1D05owv9gpPdU5OJqJ7OFQ1SRhBDh49Y-RvHuymA6tKY/viewform'},
   {kind:'join',label:{en:'Omani students in Liverpool: student data form',ar:'حصر بيانات الطلبة العُمانيين الدارسين في ليفربول'},href:'https://docs.google.com/forms/d/e/1FAIpQLSftKkXu4H1egUQySISNJSbZq9Nyg8ex_L1eeJFrxu-pc5k98w/viewform'},
   {kind:'guide',label:{en:'Student guide for the 2026/2027 academic year',ar:'دليل الطالب للعام الأكاديمي 2026/2027'},href:'https://drive.google.com/file/d/1angaxu2Zrmi9h3Nj3VQU_JakBkGZnPFX/view'},
   social('Instagram','https://www.instagram.com/liverpool_oss/'),
   social('X','https://x.com/liverpool_oss'),
   social('TikTok','https://www.tiktok.com/@liverpooloss'),
   social('Snapchat','https://t.snapchat.com/KWbXCE5O'),
   social('LinkedIn','https://www.linkedin.com/company/lliverpool-omani-student-society'),
  ],
  instagram:'liverpool_oss',
  logo:{src:'/assets/societies/liverpool-logo.jpg',width:400,height:400,background:'#ffffff'},
  // White background removed from liverpool-logo.jpg (colours unchanged) for the header.
  mark:{src:'/assets/societies/liverpool-mark.png',width:176,height:348},
  share:{src:'/assets/societies/liverpool-share.jpg',width:1200,height:630,alt:'Liverpool Omani Students Society (LOSS), liverpool.arjaa.om'},
  profile:liverpoolProfile,
  // Maroon liver-bird mark on warm parchment, as used across @liverpool_oss.
  theme:{accent:'#8c1d2f',accentDeep:'#5e1020',paper:'#f7ede1',secondary:'#e3bb84',accentOnDark:'#f0b3a6',night:'#24090f'},
 },
 {
  slug:'manchester',
  hosts:['manchester','ossm','ossmanchester'],
  published:true,
  founded:'2001',
  name:{en:'Omani Students Society in Manchester',ar:'جمعية الطلبة العُمانيين في مدينة مانشستر'},
  shortName:'OSSM',
  city:{en:'Manchester',ar:'مانشستر'},
  intro:{
   en:'The society for Omani students in Manchester, welcoming new arrivals and keeping the community connected through cultural evenings, sport and trips.',
   ar:'جمعية الطلبة العُمانيين في مانشستر، تستقبل الطلبة الجدد وتحافظ على ترابط المجتمع من خلال الأمسيات الثقافية والرياضة والرحلات.',
  },
  highlights:[
   {title:{en:'Welcome meeting',ar:'اللقاء الترحيبي'},text:{en:'An introduction to the community for students arriving in Manchester.',ar:'تعريف بالمجتمع للطلبة القادمين إلى مانشستر.'}},
   {title:{en:'Ramadan & Eid',ar:'رمضان والعيد'},text:{en:'Ramadan evenings, the Manchester Ghabga and Eid celebrations.',ar:'أمسيات رمضانية وغبقة مانشستر واحتفالات العيد.'}},
   {title:{en:'Live Oman',ar:'LIVE OMAN'},text:{en:'Sharing Omani culture with the city, including events celebrating Omani women.',ar:'التعريف بالثقافة العُمانية في المدينة، ومنها فعاليات تحتفي بالمرأة العُمانية.'}},
   {title:{en:'Sport & outdoors',ar:'الرياضة والرحلات'},text:{en:'Hiking trips, FIFA tournaments and Clásico screenings.',ar:'رحلات المشي وبطولات FIFA ومتابعة الكلاسيكو.'}},
  ],
  // From the @ossm_uk Instagram bio and the society's own website (checked 28 Nov 2026).
  links:[
   {kind:'website',label:{en:'OSSM website',ar:'الموقع الإلكتروني للجمعية'},href:'https://sites.google.com/view/ossm-uk'},
   {kind:'guide',label:{en:'Omani student guide to Manchester',ar:'دليل الطالب العُماني في مانشستر'},href:'https://drive.google.com/file/d/1naVJSm_B4BEiuLhMvCrcHVJ7Kr1WdoWP/view'},
   social('Instagram','https://www.instagram.com/ossm_uk/'),
   social('TikTok','https://www.tiktok.com/@ossm_uk'),
   social('X','https://x.com/ossm_uk'),
   social('YouTube','https://www.youtube.com/channel/UCI-5cEu-KKv1ju9pT5yrQmg'),
  ],
  instagram:'ossm_uk',
  // Gold bee-and-tower mark from the society's website, on the purple it uses there.
  logo:{src:'/assets/societies/manchester-logo.png',width:1177,height:1177,background:'#3a2150'},
  // Header: the purple bee printed throughout the 2026/27 guide; the gold original on dark surfaces.
  mark:{src:'/assets/societies/manchester-mark-purple.png',width:305,height:360,darkSrc:'/assets/societies/manchester-mark-gold.png'},
  share:{src:'/assets/societies/manchester-share.jpg',width:1200,height:630,alt:'Omani Students Society in Manchester (OSSM), manchester.arjaa.om'},
  profile:manchesterProfile,
  // Purple, gold and cream from the society's 2026/27 student guide.
  theme:{accent:'#5f3a82',accentDeep:'#3a2150',paper:'#f8f2ea',secondary:'#c9a25e',accentOnDark:'#d6c0ef',night:'#1b1225'},
 },
 {
  slug:'london',
  hosts:['london','osal','ossl','osallondon'],
  published:true,
  name:{en:'Omani Student Association in London',ar:'جمعية الطلبة العُمانيين في لندن'},
  shortName:'OSAL',
  city:{en:'London',ar:'لندن'},
  intro:{
   en:'The association for Omani students in London, and the publisher of “London, sorted.”, a short guide for students coming from Oman.',
   ar:'جمعية الطلبة العُمانيين في لندن، ومُصدِرة دليل «London, sorted.» للطلبة القادمين من عُمان.',
  },
  highlights:[],
  // From the @osal_london Instagram bio (checked 29 Nov 2026).
  links:[
   {kind:'guide',label:{en:'“London, sorted.”: London guide for Omani students',ar:'دليل لندن للطلبة العُمانيين «London, sorted.»'},href:'https://drive.google.com/file/d/13fDGHL1Aa6gWsUbUnr18sSu3WTcnzwA_/view'},
   {kind:'register',label:{en:'Register for the padel tournament',ar:'تسجيل بطولة البادل'},href:'https://docs.google.com/forms/d/e/1FAIpQLSeqgXypUji5hTOmgv2ijIK-6jlmRoENKNn5z0TAWhDQ5J6j2Q/viewform'},
   social('Instagram','https://www.instagram.com/osal_london/'),
  ],
  instagram:'osal_london',
  // Big Ben beside Omani arches and a flag, from the cover of “London, sorted.” (cream background removed).
  logo:{src:'/assets/societies/london-logo.png',width:609,height:900,background:'#f4f0e5',fit:'74%'},
  mark:{src:'/assets/societies/london-mark.png',width:261,height:360,darkSrc:'/assets/societies/london-mark-cream.png'},
  share:{src:'/assets/societies/london-share.jpg',width:1200,height:630,alt:'Omani Student Association in London (OSAL), london.arjaa.om'},
  profile:londonProfile,
  hero:'paper',
  // Crimson, deep wine and cream sampled from the guide.
  theme:{accent:'#8a2833',accentDeep:'#5e1622',paper:'#f4f0e5',secondary:'#c9a27a',accentOnDark:'#f0a9ae',night:'#1f0d11'},
 },
 {
  slug:'auckland',
  hosts:['auckland','osaa','osaauckland'],
  published:true,
  name:{en:'Omani Students Association in Auckland',ar:'جمعية الطلبة العُمانيين بأوكلاند'},
  shortName:'OSAA',
  city:{en:'Auckland',ar:'أوكلاند'},
  intro:{
   en:'The association for Omani students in Auckland, New Zealand, at the University of Auckland and AUT.',
   ar:'جمعية الطلبة العُمانيين في أوكلاند بنيوزيلندا، في جامعة أوكلاند وجامعة أوكلاند للتكنولوجيا.',
  },
  highlights:[],
  // The @osaauckland bio has no link page (checked 29 Nov 2026), so Instagram is the only channel.
  links:[
   social('Instagram','https://www.instagram.com/osaauckland/'),
  ],
  instagram:'osaauckland',
  // Navy shield with the Omani flag, a kiwi, the Sky Tower and the Harbour Bridge, cut from the
  // association's 2026 farewell poster (cream background removed).
  logo:{src:'/assets/societies/auckland-logo.png',width:346,height:394,background:'#ffffff',fit:'72%'},
  mark:{src:'/assets/societies/auckland-mark.png',width:316,height:360,darkSrc:'/assets/societies/auckland-mark-outline.png'},
  share:{src:'/assets/societies/auckland-share.jpg',width:1200,height:630,alt:'Omani Students Association in Auckland (OSAA), auckland.arjaa.om'},
  profile:aucklandProfile,
  // Navy from the logo, with the cream of the association's posters.
  theme:{accent:'#114574',accentDeep:'#0b2f52',paper:'#f4ecdd',secondary:'#8fb3db',accentOnDark:'#a9c8ee',night:'#0a1626'},
 },
 {
  slug:'hamilton',
  hosts:['hamilton','osahamilton','osah'],
  published:true,
  name:{en:'Omani Students Association in Hamilton',ar:'جمعية الطلبة العُمانيين في هاملتون'},
  shortName:'OSA Hamilton',
  city:{en:'Hamilton',ar:'هاملتون'},
  intro:{
   en:'The association for Omani students in Hamilton, in New Zealand’s Waikato region.',
   ar:'جمعية الطلبة العُمانيين في هاملتون بمنطقة وايكاتو في نيوزيلندا.',
  },
  highlights:[],
  // The @osa_hamilton bio links only a registration form for a past event (23 Mar 2025), so it is not listed (checked 29 Nov 2026).
  links:[
   social('Instagram','https://www.instagram.com/osa_hamilton/'),
  ],
  instagram:'osa_hamilton',
  // Shield in Oman's green, red and white with a black-and-white bird, cut from the 2026 farewell poster (cream background removed).
  logo:{src:'/assets/societies/hamilton-logo.png',width:342,height:360,background:'#ffffff',fit:'70%'},
  mark:{src:'/assets/societies/hamilton-mark.png',width:342,height:360,darkSrc:'/assets/societies/hamilton-mark-outline.png'},
  share:{src:'/assets/societies/hamilton-share.jpg',width:1200,height:630,alt:'Omani Students Association in Hamilton (OSA Hamilton), hamilton.arjaa.om'},
  profile:hamiltonProfile,
  // The two greens of the logo (its red runs through the ribbon in Oman's colours).
  theme:{accent:'#0b7a44',accentDeep:'#064a2a',paper:'#f3f1ea',secondary:'#2fb87a',accentOnDark:'#86dcae',night:'#0b1a12'},
 },
];

export const rootDomain='arjaa.om';
const preview=process.env.SOCIETIES_PREVIEW==='1';
/** Societies visible on this deployment: published ones, or all of them when previewing. */
export const liveSocieties=societies.filter(s=>s.published||preview);
export const societyBySlug=(slug:string)=>liveSocieties.find(s=>s.slug===slug);
export const societyByHostLabel=(label:string)=>liveSocieties.find(s=>s.hosts.includes(label.toLowerCase()));
export const societyUrl=(s:Society)=>`https://${s.hosts[0]}.${rootDomain}`;
