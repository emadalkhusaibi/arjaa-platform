'use client';
import {useId, type CSSProperties, type ReactNode} from 'react';
// Adapted from educalvolpz / Animated Tabs, 21st.dev demo 24930.
// Equal-width CSS indicator replaces Motion; adds panel association and RTL navigation.
export function ProfileTabs({value,onChange,options,label,children}:{value:string;onChange:(value:string)=>void;options:{id:string;label:string}[];label:string;children:ReactNode}){
 const id=useId();
 return <><div className="profile-tabs" role="tablist" aria-label={label} style={{'--tab-index':options.findIndex(o=>o.id===value),'--tab-count':options.length} as CSSProperties}>
  <span className="profile-tab-indicator" aria-hidden="true"/>
  {options.map((tab,index)=><button key={tab.id} id={`${id}-${tab.id}`} type="button" role="tab" aria-selected={value===tab.id} aria-controls={`${id}-panel`} tabIndex={value===tab.id?0:-1} onClick={()=>onChange(tab.id)} onKeyDown={event=>{
   const rtl=document.documentElement.dir==='rtl';let next=index;
   if(event.key==='Home')next=0;else if(event.key==='End')next=options.length-1;else if(event.key==='ArrowRight')next=(index+(rtl?-1:1)+options.length)%options.length;else if(event.key==='ArrowLeft')next=(index+(rtl?1:-1)+options.length)%options.length;else return;
   event.preventDefault();onChange(options[next].id);document.getElementById(`${id}-${options[next].id}`)?.focus();
  }}>{tab.label}</button>)}
 </div><div className="profile-tab-panel" key={value} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${value}`} tabIndex={0}>{children}</div></>;
}
