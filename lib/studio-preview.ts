import 'server-only';
import {cookies} from 'next/headers';
export const previewCookie=process.env.NODE_ENV==='production'?'__Host-arjaa-preview':'arjaa-preview';
export async function previewRequest(action:string,payload:unknown){
 if(!process.env.STUDIO_API_URL||!process.env.STUDIO_INGEST_SECRET)throw new Error('Preview is not connected.');
 return fetch(process.env.STUDIO_API_URL+'/api/preview/'+action,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env.STUDIO_INGEST_SECRET},body:JSON.stringify(payload),cache:'no-store',signal:AbortSignal.timeout(15000)});
}
export async function previewToken(){return (await cookies()).get(previewCookie)?.value}
