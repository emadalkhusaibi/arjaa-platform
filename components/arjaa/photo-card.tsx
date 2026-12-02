'use client';
import {forwardRef,useEffect,useRef,type ComponentPropsWithoutRef} from 'react';
/** Restrained perspective and pointer sheen, inspired by Aceternity's 3D card pattern. */
export const PhotoCard=forwardRef<HTMLButtonElement,ComponentPropsWithoutRef<'button'>>(function PhotoCard({className='',children,onPointerMove,onPointerLeave,...props},ref){
 const frame=useRef<number|undefined>(undefined);
 useEffect(()=>()=>{if(frame.current)cancelAnimationFrame(frame.current)},[]);
 return <button {...props} ref={ref} className={`photo-card ${className}`} onPointerMove={e=>{onPointerMove?.(e);if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const node=e.currentTarget;const box=node.getBoundingClientRect();const x=(e.clientX-box.left)/box.width;const y=(e.clientY-box.top)/box.height;if(frame.current)cancelAnimationFrame(frame.current);frame.current=requestAnimationFrame(()=>{node.style.setProperty('--card-rx',`${(0.5-y)*5}deg`);node.style.setProperty('--card-ry',`${(x-0.5)*5}deg`);node.style.setProperty('--light-x',`${x*100}%`);node.style.setProperty('--light-y',`${y*100}%`)})}} onPointerLeave={e=>{onPointerLeave?.(e);if(frame.current)cancelAnimationFrame(frame.current);e.currentTarget.style.setProperty('--card-rx','0deg');e.currentTarget.style.setProperty('--card-ry','0deg')}}>{children}<span className="photo-card-light" aria-hidden="true"/><span className="photo-card-edge" aria-hidden="true"/></button>
});
