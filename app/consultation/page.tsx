import {metadataFor} from '@/lib/seo';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {ConsultationPage} from '@/components/arjaa/consultation-page';
export const metadata=metadataFor('/consultation');
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 const programme=typeof params.programme==='string'?params.programme:undefined;
 return <><PageBreadcrumbs path="/consultation" name="Book a consultation"/><ConsultationPage key={programme||'general'} initialProgramme={programme}/></>;
}
