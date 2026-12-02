import {z} from 'zod';

const text=z.string().trim().min(1).max(8000);
const pair=z.object({en:text,ar:text}).strict();
const id=z.string().regex(/^[a-z0-9-]{1,100}$/);
const href=z.string().max(2000).refine(v=>/^\/(?!\/)/.test(v)||/^https:\/\//.test(v),'Use a site path or an HTTPS address');
const image=href;
const linkHref=z.string().max(2000).refine(v=>!/[\r\n]/.test(v)&&(/^\/(?!\/)/.test(v)||/^(https:\/\/|mailto:|tel:|#)/.test(v)),'Use a site path, HTTPS, email or telephone link');
const bilingualArray=z.tuple([text,text]);
export const contentSchemas={
 home:z.object({eyebrow:pair,headline:pair,headlineAccent:pair,description:pair,descriptionAccent:pair}).strict(),
 programmes:z.array(z.object({slug:id,title:pair,audience:pair,description:pair,benefits:z.array(pair).length(4),image}).strict()).length(3).refine(v=>v.map(p=>p.slug).join(',')==='high-school-scholarship-mentoring,takatuf-scholars-programme,life-abroad-scholarship-guidance','Keep the three programme identifiers and their order'),
 faqs:z.array(z.object({id,category:z.enum(['starting','applications','funding','destinations','life']),question:pair,answer:pair,link:z.object({href:linkHref,label:pair}).strict().optional()}).strict()).min(1).max(100),
 scholars:z.array(z.object({id,name:pair,image,region:z.enum(['uk','usa','nz']),country:pair,focus:pair,institution:pair,description:pair,topics:z.array(pair).min(1).max(8),source:href}).strict()).min(1).max(100),
 team:z.array(z.object({id,name:bilingualArray,role:bilingualArray,place:bilingualArray,image,bio:bilingualArray}).strict()).min(1).max(50),
};
export type ContentKey=keyof typeof contentSchemas;
export const contentKeys=Object.keys(contentSchemas) as ContentKey[];
export const contentLabels:Record<ContentKey,{title:string;description:string;path:string}>={
 home:{title:'Homepage',description:'The opening words that welcome every visitor.',path:'/'},
 programmes:{title:'Programmes',description:'Mentoring pathways, benefits and photography.',path:'/programmes'},
 faqs:{title:'Questions & answers',description:'Helpful answers in English and Arabic.',path:'/faqs'},
 scholars:{title:'Our scholars',description:'Profiles, stories and areas of expertise.',path:'/scholars'},
 team:{title:'The ARJAA team',description:'The people and stories behind ARJAA.',path:'/about#team'},
};
export function validateContent(key:ContentKey,value:unknown){
 const parsed=contentSchemas[key].safeParse(value);
 if(!parsed.success)return {ok:false as const,error:parsed.error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).slice(0,5).join('; ')};
 if(Array.isArray(parsed.data)){
  const ids=parsed.data.map(v=>'id' in v?v.id:'slug' in v?v.slug:'');
  if(new Set(ids).size!==ids.length)return {ok:false as const,error:'Every entry needs a unique identifier.'};
 }
 return {ok:true as const,value:parsed.data};
}
