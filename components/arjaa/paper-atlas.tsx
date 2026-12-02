'use client';
import {CmsAnchor} from './editable-media';


import {useEffect,useId,useRef,useState} from 'react';
import {Focus,Layers2,Minus,Plus,RotateCcw} from 'lucide-react';
import {ministryCountries} from '@/lib/ministry-guide';
import {createPaperAtlas,type PaperAtlasController} from '@/lib/paper-atlas-renderer';
import {useLang} from './shell';

export function PaperAtlas({selected,onSelect}:{selected:string;onSelect:(slug:string)=>void}){
  const {lang,t}=useLang();
  const canvas=useRef<HTMLCanvasElement>(null);
  const controller=useRef<PaperAtlasController|null>(null);
  const selection=useRef(selected);const select=useRef(onSelect);
  const [zoom,setZoom]=useState(1),[hovered,setHovered]=useState(''),[failed,setFailed]=useState(false);
  const [allHighlighted,setAllHighlighted]=useState(false);
  const materialMode=useRef(false);
  const help=useId();
  useEffect(()=>{selection.current=selected;select.current=onSelect;controller.current?.select(selected);},[selected,onSelect]);
  useEffect(()=>{
    if(!canvas.current)return;
    try {
      controller.current=createPaperAtlas(canvas.current,{selected:selection.current,arabic:lang==='ar',names:Object.fromEntries(ministryCountries.map(c=>[c.slug,lang==='ar'?c.nameAr:c.name])),onSelect:slug=>select.current(slug),onZoom:setZoom,onHover:setHovered});
      controller.current.highlightAll(materialMode.current);
      queueMicrotask(()=>{setZoom(1);setHovered('');setFailed(false);});
    } catch {queueMicrotask(()=>setFailed(true));}
    return()=>{controller.current?.destroy();controller.current=null;};
  },[lang]);
  const current=ministryCountries.find(c=>c.slug===(hovered||selected));
  return <div className="paper-atlas-map">
    <div className="paper-map-caption"><span>{t('THE STUDY ATLAS','أطلس الدراسة')}</span><span>{t('54 destinations. One world of possibility.','٥٤ وجهة. عالم من الإمكانيات.')}</span></div>
    <div className="paper-map-surface" data-zoomed={zoom>1.01}>
      <div className="paper-map-art"><canvas ref={canvas} tabIndex={0} role="group" aria-roledescription={t('Interactive map','خريطة تفاعلية')} aria-label={t('World map of study destinations','خريطة وجهات الدراسة حول العالم')} aria-describedby={help}/></div>
      {failed&&<p className="paper-map-fallback">{t('Use the destination search above to explore all 54 countries.','استخدم البحث أعلاه لاستكشاف الوجهات الأربع والخمسين.')}</p>}
      <div className="paper-map-tools" aria-label={t('Map controls','أدوات الخريطة')}>
        <button onClick={()=>controller.current?.zoom(1)} disabled={zoom>=6.99} aria-label={t('Zoom in','تكبير')} title={t('Zoom in','تكبير')}><Plus size={17}/></button>
        <output aria-label={t('Map zoom','تكبير الخريطة')}>{Math.round(zoom*100)}%</output>
        <button onClick={()=>controller.current?.zoom(-1)} disabled={zoom<=1.01} aria-label={t('Zoom out','تصغير')} title={t('Zoom out','تصغير')}><Minus size={17}/></button>
        <span/>
        <button onClick={()=>controller.current?.focus()} aria-label={t('Focus selected country','التركيز على الدولة المختارة')} title={t('Focus selected country','التركيز على الدولة المختارة')}><Focus size={17}/></button>
        <button onClick={()=>controller.current?.reset()} aria-label={t('Reset world map','إعادة ضبط خريطة العالم')} title={t('Reset world map','إعادة ضبط خريطة العالم')}><RotateCcw size={16}/></button>
      </div>
    </div>
    <div className="paper-map-footer"><button className="paper-highlight-toggle" aria-pressed={allHighlighted} onClick={()=>{const value=!allHighlighted;materialMode.current=value;setAllHighlighted(value);controller.current?.highlightAll(value);}}><Layers2 size={13}/>{t('Highlight all 54 destinations','إبراز الوجهات الـ٥٤')}</button><p id={help}>{t('Select a destination. Zoom in to explore.','اختر وجهة. كبّر لاستكشاف التفاصيل.')}<span>{t('Gold outlines mark study destinations. Gold paper highlights featured and selected countries. Drag to pan when zoomed. + / − zoom. Arrow keys pan. Enter focuses. Home resets.','تحدد الحدود الذهبية وجهات الدراسة، ويبرز الورق الذهبي الوجهات المميزة والمختارة. اسحب للتنقل بعد التكبير. + / − للتكبير والتصغير. الأسهم للتنقل. Enter للتركيز وHome لإعادة الضبط.')}</span></p><CmsAnchor href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noreferrer">Natural Earth ↗</CmsAnchor></div>
    <span className="sr-only" role="status">{current?`${lang==='ar'?current.nameAr:current.name} · ${current.count} ${t('institutions','مؤسسة')}`:''}</span>
  </div>;
}
