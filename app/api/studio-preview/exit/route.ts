import {NextResponse} from 'next/server';
import {draftMode} from 'next/headers';
import {previewCookie} from '@/lib/studio-preview';
export async function GET(request:Request){(await draftMode()).disable();const url=new URL(request.url);const response=NextResponse.redirect(new URL(url.searchParams.has('expired')?'/preview-expired':'/',url.origin),303);response.cookies.set(previewCookie,'',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:0});response.headers.set('Cache-Control','no-store');return response}
