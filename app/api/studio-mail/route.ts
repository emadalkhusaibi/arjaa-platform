import {createHash,timingSafeEqual} from 'node:crypto';
import {z} from 'zod';
export async function POST(request:Request){
 const secret=process.env.STUDIO_INGEST_SECRET;const supplied=request.headers.get('authorization')?.replace(/^Bearer /,'')||'';
 const hash=(v:string)=>createHash('sha256').update(v).digest();
 if(!secret||!supplied||!timingSafeEqual(hash(secret),hash(supplied)))return Response.json({ok:false},{status:401});
 const reader=request.body?.getReader();if(!reader)return Response.json({ok:false},{status:400});
 const chunks:Uint8Array[]=[];let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>2000){await reader.cancel();return Response.json({ok:false},{status:413})}chunks.push(value)}
 let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return Response.json({ok:false},{status:400})}
 const parsed=z.object({email:z.literal('emad.alkhusaibi17@gmail.com'),code:z.string().regex(/^\d{8}$/)}).strict().safeParse(body);
 if(!parsed.success)return Response.json({ok:false},{status:400});
 if(!process.env.RESEND_API_KEY||!process.env.ENQUIRY_FROM_EMAIL)return Response.json({ok:false},{status:503});
 try{const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.ENQUIRY_FROM_EMAIL,to:[parsed.data.email],subject:'Your ARJAA Studio sign-in code',text:`Your one-time ARJAA Studio sign-in code is: ${parsed.data.code}\n\nEnter this code at https://studio.arjaa.om within 10 minutes. Do not share it. If you did not request this, ignore this email.`}),signal:AbortSignal.timeout(15000)});return Response.json({ok:response.ok},{status:response.ok?200:502,headers:{'Cache-Control':'no-store'}})}catch{return Response.json({ok:false},{status:502})}
}
