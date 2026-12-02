import {NextResponse} from 'next/server';
import {draftMode} from 'next/headers';
import {previewCookie,previewRequest} from '@/lib/studio-preview';
export async function GET(request:Request){
 const url=new URL(request.url),ticket=url.searchParams.get('ticket');
 try{
  if(!ticket||!/^[a-f0-9]{64}$/.test(ticket))throw new Error('Invalid preview');
  const response=await previewRequest('exchange',{ticket});if(!response.ok)throw new Error('Expired preview');const data=await response.json() as {path:string;token:string};if(typeof data.path!=='string'||typeof data.token!=='string'||!/^[a-f0-9]{64}$/.test(data.token))throw new Error('Invalid preview');
  const target=new URL(data.path,url.origin);if(target.origin!==url.origin||!/^\/[\w/?#=&%.-]*$/.test(data.path))throw new Error('Invalid path');
  (await draftMode()).enable();
  const result=NextResponse.redirect(target,303);result.cookies.set(previewCookie,data.token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:1800});result.headers.set('Cache-Control','private, no-store');result.headers.set('Referrer-Policy','no-referrer');result.headers.set('X-Robots-Tag','noindex, nofollow');return result;
 }catch{return NextResponse.redirect(new URL('/preview-expired',url.origin),303)}
}
