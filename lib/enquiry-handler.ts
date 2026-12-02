import {z} from 'zod';

const schema=z.object({
 name:z.string().trim().min(2).max(100).regex(/^[^\r\n]+$/),
 email:z.string().trim().email().max(254),
 phone:z.string().trim().max(40).regex(/^[^\r\n]*$/).default(''),
 organisation:z.string().trim().max(160).default(''),
 topic:z.enum(['general','programmes','universities','scholarships','life-abroad','consultation','partnerships','scholar-introduction','ambassador-introduction','ambassador-nomination','podcast','society']),
 context:z.object({type:z.string().trim().max(120),target:z.string().trim().max(500),detail:z.string().trim().max(1000),source:z.string().max(250)}).optional(),
 message:z.string().trim().min(10).max(5000),
 language:z.enum(['en','ar']),
 website:z.string().max(200).default(''),
 requestId:z.string().uuid(),
});
type Config={apiKey?:string;from?:string};
const reply=(status:number,code:string)=>Response.json({ok:status===200,code},{status,headers:{'Cache-Control':'no-store'}});

/** Instance-local abuse guard; production edge rate limiting should also protect this route. */
export function createEnquiryHandler(config:()=>Config,transport:typeof fetch=fetch,store?:(event:unknown)=>Promise<void>){
 const attempts=new Map<string,{count:number;until:number}>();
 return async(request:Request)=>{
  const origin=request.headers.get('origin');
  if(origin&&origin!==new URL(request.url).origin)return reply(403,'origin');
  if(!request.headers.get('content-type')?.includes('application/json'))return reply(415,'invalid');
  if(Number(request.headers.get('content-length'))>24000)return reply(413,'invalid');
  // Bound the actual stream too, rather than trusting Content-Length.
  let raw='';
  try{
   const reader=request.body?.getReader();if(!reader)return reply(400,'invalid');
   const chunks:Uint8Array[]=[];let size=0;
   while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>24000){await reader.cancel();return reply(413,'invalid')}chunks.push(value)}
   const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}raw=new TextDecoder().decode(bytes);
  }catch{return reply(400,'invalid')}
  let parsed;try{parsed=schema.safeParse(JSON.parse(raw))}catch{return reply(400,'invalid')}
  if(!parsed.success)return reply(400,'invalid');
  const data=parsed.data;if(data.website)return reply(400,'invalid');
  const {apiKey,from}=config();if(!apiKey||!from)return reply(503,'unavailable');
  const now=Date.now();for(const [key,value] of attempts)if(value.until<=now)attempts.delete(key);
  const key=data.email.toLowerCase();const limit=attempts.get(key);
  if(limit&&limit.count>=5)return reply(429,'rate_limited');
  if(attempts.size>10000)return reply(429,'rate_limited');
  attempts.set(key,{count:(limit?.count||0)+1,until:limit?.until||now+600000});
  const text=['New ARJAA website enquiry',`Name: ${data.name}`,`Email: ${data.email}`,`Phone: ${data.phone||'Not provided'}`,`Organisation: ${data.organisation||'Not provided'}`,`Topic: ${data.topic}`,`Language: ${data.language}`,data.context?`Enquiry type: ${data.context.type}\nRegarding: ${data.context.target}\nDetails: ${data.context.detail}\nSource page: ${data.context.source}`:'','',data.message].join('\n');
  // Include a content digest so edits after an uncertain attempt get a new key.
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
  const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
  const studioKey=`${data.requestId}-${hash}`;
  const delivery=async(status:'accepted'|'failed',emailId?:string)=>{try{await store?.({action:'delivery',key:studioKey,status,emailId})}catch{/* The enquiry remains safely stored; delivery stays pending for review. */}};
  try{
   const {website:_website,requestId:_requestId,...enquiry}=data;
   await store?.({action:'create',key:studioKey,data:enquiry});
   const regarding=data.context?.target.replace(/[\r\n]/g,' ').slice(0,100);
   const response=await transport('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json','Idempotency-Key':`enquiry-${data.requestId}-${hash}`},body:JSON.stringify({from,to:['arjaaom@gmail.com'],reply_to:data.email,subject:`ARJAA · ${data.topic}${regarding?' · '+regarding:''}`,text}),signal:AbortSignal.timeout(15000)});
   if(!response.ok){await delivery('failed');return reply(502,'send_failed')}
   const result=await response.json() as {id?:string};
   if(!result.id){await delivery('failed');return reply(502,'send_failed')}
   await delivery('accepted',result.id);
   return reply(200,'accepted');
  }catch{await delivery('failed');return reply(502,'send_failed')}
 };
}
