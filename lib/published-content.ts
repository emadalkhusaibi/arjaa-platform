import 'server-only';
import {previewRequest,previewToken} from './studio-preview';
import {redirect} from 'next/navigation';
import {draftMode} from 'next/headers';
import initial from './studio-initial-content.json';
import {contentKeys,validateContent} from './studio-content-schema';
import type {StudioContent} from '@/components/arjaa/studio-content';
export async function publishedContent():Promise<StudioContent>{
 const result=structuredClone(initial) as StudioContent;
 // Cookies are read only in draft mode, so public pages stay pre-built and cacheable.
 const token=(await draftMode()).isEnabled?await previewToken():undefined;
 if(token){let data;try{const response=await previewRequest('snapshot',{token});if(response.ok)data=await response.json()}catch{}if(!data)redirect('/api/studio-preview/exit?expired=1');return data as StudioContent}
 const origin=process.env.STUDIO_API_URL;if(!origin)return result;
 try{
  const response=await fetch(origin+'/api/content',{next:{revalidate:30},signal:AbortSignal.timeout(5000)});
  if(!response.ok)return result;
  const data=await response.json() as Record<string,unknown>;
  if(!data||typeof data!=='object')return result;
  if(data.extensions&&typeof data.extensions==='object')result.extensions=data.extensions as StudioContent['extensions'];
  for(const key of contentKeys){const parsed=validateContent(key,data[key]);if(parsed.ok)Object.assign(result,{[key]:parsed.value})}
 }catch{/* Keep the established website content available during studio downtime. */}
 return result;
}
