'use client';
import {useCallback,useMemo,useState,useSyncExternalStore,type SetStateAction} from 'react';

const serverSnapshot=()=>'[]';
/** Storage is optional: privacy settings must not prevent visitors from exploring. */
export function useBrowserList(key:string,allowed:string[]){
 const [session,setSession]=useState<string[]|null>(null);
 const getSnapshot=useCallback(()=>{try{return localStorage.getItem(key)||'[]'}catch{return '[]'}},[key]);
 const subscribe=useCallback((notify:()=>void)=>{const listener=(event:Event)=>{if(event instanceof StorageEvent&&event.key!==key&&event.key!==null)return;notify()};window.addEventListener('storage',listener);window.addEventListener(key+'-change',listener);return()=>{window.removeEventListener('storage',listener);window.removeEventListener(key+'-change',listener)}},[key]);
 const raw=useSyncExternalStore(subscribe,getSnapshot,serverSnapshot);
 const items=useMemo(()=>{try{const value=session??JSON.parse(raw);return Array.isArray(value)?[...new Set(value.filter((id:unknown):id is string=>typeof id==='string'&&allowed.includes(id)))]:[]}catch{return []}},[raw,session,allowed]);
 function setItems(action:SetStateAction<string[]>){const next=typeof action==='function'?action(items):action;try{localStorage.setItem(key,JSON.stringify(next));setSession(null);window.dispatchEvent(new Event(key+'-change'))}catch{setSession(next)}}
 return {items,setItems,persistent:session===null};
}
