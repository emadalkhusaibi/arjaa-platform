export type Bilingual={en:string;ar:string};

export type SocietyEvent={
 id:string;
 title:Bilingual;
 /** ISO date (Europe/London), used to show Today / Upcoming / Past. */
 date:string;
 time?:string;
 venue:Bilingual;
 price?:Bilingual;
 summary:Bilingual;
 href?:string;
 cta?:Bilingual;
 /** Where the details come from (shown as small print). */
 source:Bilingual;
};

export type GuideItem={title:Bilingual;text?:Bilingual;meta?:string|Bilingual;href?:string};
export type GuideTopic={
 id:string;
 label:Bilingual;
 heading:Bilingual;
 intro?:Bilingual;
 table?:{caption:Bilingual;head:Bilingual[];rows:{route:Bilingual;cells:Bilingual[]}[]}[];
 groups?:{title:Bilingual;items:GuideItem[];chips?:boolean}[];
 note?:Bilingual;
};

export type SocietyProfile={
 tagline:Bilingual;
 /** Short verified facts shown under the hero. */
 facts:{value:string;label:Bilingual}[];
 about:Bilingual[];
 pillars:{title:Bilingual;text:Bilingual}[];
 vision?:Bilingual;
 /** Committee as published by the society itself (names in both scripts). */
 committee?:{title:Bilingual;roles:{role:Bilingual;names:Bilingual[]}[]};
 quote?:{text:Bilingual;by:Bilingual};
 join:{steps:{title:Bilingual;text:Bilingual;href?:string;cta?:Bilingual}[]};
 events:SocietyEvent[];
 guide?:{title:Bilingual;href:string;pages:number;year:string;topics:GuideTopic[];emergency:{number:string;label:Bilingual}[];checklist:{title:Bilingual;items:Bilingual[]}};
 timeline:{when:Bilingual;title:Bilingual;text:Bilingual;source?:string}[];
 contacts:{kind:'email'|'phone'|'instagram'|'tiktok';value:string;href:string}[];
};
