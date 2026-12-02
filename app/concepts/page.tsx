import type { Metadata } from 'next';
import ConceptStudio from '@/components/arjaa/concept-studio';
export const metadata:Metadata={title:'Design studio — live concepts',description:'Explore three interactive Arjaa design directions.',robots:{index:false,follow:false}};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 const value=Array.isArray(params.direction)?params.direction[0]:params.direction;
 return <ConceptStudio initialDirection={value==='editorial'||value==='atlas'?value:'liquid'}/>;
}
