import {permanentRedirect} from 'next/navigation';
import {destinationsUrl} from '@/lib/guide-navigation';
export default async function GuidePage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 permanentRedirect(destinationsUrl(params));
}
