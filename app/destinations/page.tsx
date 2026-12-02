import type {Metadata} from 'next';
import {MinistryGuide} from '@/components/arjaa/ministry-guide';
import {metadataFor,pageMetadata} from '@/lib/seo';
import {ministryCountries} from '@/lib/ministry-guide';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';

export async function generateMetadata({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}):Promise<Metadata>{
 const params=await searchParams;
 const slug=Array.isArray(params.country)?params.country[0]:params.country;
 const country=ministryCountries.find(item=>item.slug===slug);
 const metadata=country?pageMetadata(`/destinations?country=${country.slug}`,`Study in ${country.name} — Universities & Guidance`, `Explore ${country.count} institution entries for ${country.name} in Oman’s Ministry directory. Review study conditions and plan your application with ARJAA.`):metadataFor('/destinations');
 // Personal and internal search states are not standalone search landing pages.
 if(params.q||params.view||params.kind||params.institution||params.page)metadata.robots={index:false,follow:true};
 return metadata;
}
export default async function DestinationsPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=Object.fromEntries(Object.entries(await searchParams).map(([key,value])=>[key,Array.isArray(value)?value[0]:value]));
 return <><PageBreadcrumbs path="/destinations" name="Study destinations"/><MinistryGuide key={`${params.country||''}-${params.view||''}-${params.q||''}-${params.institution||''}-${params.kind||''}-${params.page||''}`} initialCountry={params.country} initialView={params.view} initialQuery={params.q} initialInstitution={params.institution} initialKind={params.kind} initialPage={params.page}/></>;
}
