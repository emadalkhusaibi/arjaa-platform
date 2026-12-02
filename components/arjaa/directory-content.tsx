'use client';
import {createContext,useContext,useMemo} from 'react';
import {useStudioContent} from './studio-content';
import {ministryCountries,normaliseGuide,type MinistryEntry} from '@/lib/ministry-guide';
import * as original from '@/lib/ministry-native';
import {institutionName} from '@/lib/institution-names';
const base={ministryCountries,countryById:original.countryById,institutionById:original.institutionById,nativeDetails:original.nativeDetails,atlasMedia:original.atlasMedia,countryRules:original.countryRules,institutionSearchIndex:original.institutionSearchIndex,institutionImage:original.institutionImage};
const Context=createContext(base);
export function DirectoryProvider({children}:{children:React.ReactNode}){
 const {extensions}=useStudioContent();
 const value=useMemo(()=>{
  if(!extensions)return base;
  const entries=original.institutions.filter(e=>!extensions.universities[e.id]?.hidden).map(e=>({...e,cms:extensions.universities[e.id]}));
  const details={...original.nativeDetails};for(const e of entries)if(e.cms)details[e.id]={...e.cms.details,website:e.cms.website};
  const countries=ministryCountries.map(c=>({...c,...(extensions.countries[c.slug]?{name:extensions.countries[c.slug].name,nameAr:extensions.countries[c.slug].nameAr}:{}),count:entries.filter(e=>e.country===c.slug).length}));
  const countryById=new Map(countries.map(c=>[c.slug,c]));
  const atlasMedia={countries:{...original.atlasMedia.countries},institutions:{...original.atlasMedia.institutions}};
  const countryRules={...original.countryRules};for(const [id,c] of Object.entries(extensions.countries)){atlasMedia.countries[id]=c.image;countryRules[id]=c.rules}
  for(const e of entries)if(e.cms){if(e.cms.photo.src)atlasMedia.institutions[e.id]=e.cms.photo;else delete atlasMedia.institutions[e.id]}
  return {ministryCountries:countries,countryById,institutionById:new Map<string,MinistryEntry>(entries.map(e=>[e.id,e])),nativeDetails:details,atlasMedia,countryRules,institutionSearchIndex:entries.map(entry=>({entry,text:normaliseGuide([entry.name,entry.cms?.aliases||entry.aliases,institutionName(entry,true),institutionName(entry,false),countryById.get(entry.country)?.name,countryById.get(entry.country)?.nameAr,JSON.stringify(details[entry.id])].join(' '))})),institutionImage:(entry:MinistryEntry)=>({image:atlasMedia.institutions[entry.id] as original.AtlasImage|undefined})};
 },[extensions]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useDirectory(){return useContext(Context)}
