'use client';
import {useEffect,useRef,useState} from 'react';
type Option={value:string;label:string};
/** Intrinsic-width segmented control with a single animated glass selection. */
export function SegmentedControl({options,value,onChange,label}:{options:Option[];value:string;onChange:(value:string)=>void;label:string}){
 const root=useRef<HTMLDivElement>(null);const[thumb,setThumb]=useState({x:0,y:0,width:0,height:0});
 useEffect(()=>{const node=root.current;if(!node)return;const update=()=>{const selected=node.querySelector<HTMLElement>('[aria-checked="true"]');if(selected)setThumb({x:selected.offsetLeft,y:selected.offsetTop,width:selected.offsetWidth,height:selected.offsetHeight})};update();const resize=new ResizeObserver(update);resize.observe(node);return()=>resize.disconnect()},[value,options.map(o=>o.label).join('|')]);
 function move(index:number,key:string){const rtl=root.current?.closest('[dir=rtl]')||document.documentElement.dir==='rtl';let next=index;if(key==='Home')next=0;else if(key==='End')next=options.length-1;else if(key==='ArrowRight')next=(index+(rtl?options.length-1:1))%options.length;else if(key==='ArrowLeft')next=(index+(rtl?1:options.length-1))%options.length;else return false;onChange(options[next].value);root.current?.querySelectorAll<HTMLButtonElement>('button')[next]?.focus();return true}
 return <div ref={root} className="apple-segmented" role="radiogroup" aria-label={label}><span aria-hidden="true" className="segment-glass" style={{width:thumb.width,height:thumb.height,transform:`translate(${thumb.x}px,${thumb.y}px)`,opacity:thumb.width?1:0}}/>{options.map((option,i)=><button key={option.value} role="radio" aria-checked={value===option.value} tabIndex={value===option.value?0:-1} onClick={()=>onChange(option.value)} onKeyDown={e=>{if(move(i,e.key))e.preventDefault()}}>{option.label}</button>)}</div>
}
