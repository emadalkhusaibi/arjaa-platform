'use client';
import {createContext,useContext} from 'react';
import type {z} from 'zod';
import {contentSchemas,type ContentKey} from '@/lib/studio-content-schema';
import initial from '@/lib/studio-initial-content.json';
export type StudioContent={[K in ContentKey]:z.infer<(typeof contentSchemas)[K]>}&{extensions?:import('@/lib/cms-types').CmsExtensions;preview?:{expiresAt:string}};
export const initialContent=initial as StudioContent;
const Context=createContext<StudioContent>(initialContent);
export function StudioContentProvider({value,children}:{value:StudioContent;children:React.ReactNode}){return <Context.Provider value={value}>{children}</Context.Provider>}
export function useStudioContent(){return useContext(Context)}
