'use client';
import {CmsImage} from './editable-media';

import {memo,useEffect,useId,useRef,useState} from 'react';
import {motion} from 'motion/react';
import {Minus,Plus,RotateCcw,Hand,Globe2,Maximize2,Minimize2,LocateFixed,Layers,Play,Pause,ArrowRight,Type} from 'lucide-react';
import {useDirectory} from './directory-content';
import {globeCountries,globeViews,mountGlobe,tinyGlobeCountries,type GlobeController} from '@/lib/globe-controller';
import {useLang} from './shell';
import {CountrySelect} from './country-select';

const bands=['1–9','10–49','50–99','100+'];

export const WorldAtlas=memo(function WorldAtlas({selected,onSelect,onExplore,reducedMotion=false}:{selected:string;reducedMotion?:boolean;onSelect:(slug:string)=>void;onExplore:(slug:string)=>void}){
 const {countryById,atlasMedia}=useDirectory();const {t,lang}=useLang();const instructions=useId();
 const [view,setView]=useState('custom'),[layer,setLayer]=useState<'destinations'|'density'>('destinations');
 const [hover,setHover]=useState(0),[dragging,setDragging]=useState(false),[expanded,setExpanded]=useState(false),[names,setNames]=useState(true);
 const [scale,setScale]=useState(1),[spinning,setSpinning]=useState(false),[status,setStatus]=useState<'loading'|'ready'|'fallback'>('loading');
 const [reduced,setReduced]=useState(false);
 const canvas=useRef<HTMLCanvasElement>(null),viewport=useRef<HTMLDivElement>(null),marker=useRef<HTMLSpanElement>(null),readout=useRef<HTMLOutputElement>(null);
 const controller=useRef<GlobeController|null>(null),latest=useRef({selected,onSelect,layer,names});
 const hovered=globeCountries.find(c=>c.index===hover),destination=countryById.get(selected);
 const hoveredDestination=hovered?.slug?countryById.get(hovered.slug):undefined;

 useEffect(()=>{latest.current={selected,onSelect,layer,names};controller.current?.sync(selected,layer==='density',names);},[selected,onSelect,layer,names]);
 useEffect(()=>{
  if(!canvas.current||!viewport.current||!marker.current||!readout.current)return;
  const globe=mountGlobe({canvas:canvas.current,viewport:viewport.current,marker:marker.current,readout:readout.current,
   selected:latest.current.selected,density:latest.current.layer==='density',labels:latest.current.names,
   onSelect:slug=>latest.current.onSelect(slug),onHover:setHover,onDragging:setDragging,onStatus:setStatus,onZoom:setScale,onSpin:setSpinning,onCustom:()=>setView('custom')});
  controller.current=globe;
  const preference=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>setReduced(preference.matches);sync();preference.addEventListener('change',sync);
  return()=>{globe.dispose();controller.current=null;preference.removeEventListener('change',sync)};
 },[]);
 useEffect(()=>{if(!expanded)return;const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')setExpanded(false)};window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[expanded]);
 useEffect(()=>{controller.current?.setReducedMotion(reducedMotion)},[reducedMotion]);
 const ready=status==='ready';
 return <div className="study-world study-globe" data-expanded={expanded} data-layer={layer} data-status={status} data-reduced-motion={reduced||reducedMotion}>
  <div className="study-map-top"><span><Globe2 size={18}/>{t('The study globe','عالم الدراسة')}<small>54</small></span><div className="study-globe-top-actions"><button className="study-globe-names" aria-pressed={names} aria-label={t('Show country names','إظهار أسماء الدول')} title={t('Country names','أسماء الدول')} onClick={()=>setNames(!names)}><Type size={15}/><span>{t('Names','الأسماء')}</span></button><button className="study-map-expand" onClick={()=>setExpanded(!expanded)} aria-label={expanded?t('Reduce globe','تصغير مساحة الكرة الأرضية'):t('Expand globe','توسيع الكرة الأرضية')} aria-pressed={expanded}>{expanded?<Minimize2 size={16}/>:<Maximize2 size={16}/>}</button></div></div>
  <div className="study-map-regions" aria-label={t('Globe regions','مناطق العالم')}>{globeViews.map((v,index)=><button key={v.id} disabled={!ready} aria-pressed={view===v.id} onClick={()=>{controller.current?.preset(index);setView(v.id)}}>{view===v.id&&<motion.span className="study-globe-region-indicator" layoutId={`globe-region-${instructions}`} transition={reduced||reducedMotion?{duration:0}:{type:'spring',stiffness:340,damping:32}}/>}<span>{v.label[lang==='ar'?1:0]}</span></button>)}</div>
  <div ref={viewport} className="study-globe-viewport" data-dragging={dragging}>
   <div className="study-globe-aura" aria-hidden="true"/>
   <div className="study-globe-shadow" aria-hidden="true"/>
   <div className="study-globe-poster" aria-hidden="true"><CmsImage className="study-globe-poster-light" src="/assets/globe/poster-light.webp" alt="" width={900} height={900}/><CmsImage className="study-globe-poster-dark" src="/assets/globe/poster-green.webp" alt="" width={900} height={900}/></div>
   <canvas ref={canvas} className="study-globe-canvas" tabIndex={ready?0:-1} role="group" aria-label={t('Interactive three-dimensional study globe','كرة أرضية ثلاثية الأبعاد لوجهات الدراسة')} aria-describedby={instructions}/>
   <span ref={marker} className="study-globe-selection" aria-hidden="true"><i/><b/></span>
   {tinyGlobeCountries.map(country=><span key={country.slug} className="study-globe-small" data-globe-country={country.slug} aria-hidden="true"><i/></span>)}
   <div className="study-globe-labels" aria-hidden="true">{globeCountries.map(country=>{const entry=country.slug?countryById.get(country.slug):undefined;return <span className="study-globe-label" data-country-label={country.index} data-listed={!!country.slug} key={country.index}>{lang==='ar'?(entry?.nameAr||country.nameAr):(entry?.name||country.name)}</span>})}</div>
   <div className="study-globe-north" aria-hidden="true"><span>N</span><i/></div>
   <div className="study-globe-caption" aria-hidden="true"><span>ARJAA / WORLD</span><strong>{t('A world of possibility.','عالم من الفرص.')}</strong></div>
   {hovered&&!dragging&&!spinning&&<div className="study-map-tooltip" key={hover}>{hoveredDestination?<CmsImage src={atlasMedia.countries[hoveredDestination.slug]?.src} alt="" width={44} height={44}/>:<span className="study-globe-tooltip-icon"><Globe2 size={22}/></span>}<div><strong>{lang==='ar'?(hoveredDestination?.nameAr||hovered.nameAr):(hoveredDestination?.name||hovered.name)}</strong><span>{hoveredDestination?<>{hoveredDestination.count} {t('institutions · Click to preview','مؤسسة · اضغط للمعاينة')}</>:t('Not listed in this study guide','غير مدرجة في دليل الدراسة هذا')}</span></div></div>}
   <div className="study-map-zoom"><button aria-label={t('Zoom in','تكبير الكرة الأرضية')} disabled={!ready||scale>=2.4} onClick={()=>controller.current?.zoom(1.2)}><Plus size={18}/></button><output ref={readout} aria-label={t('Globe zoom','مستوى التكبير')}>100%</output><button aria-label={t('Zoom out','تصغير الكرة الأرضية')} disabled={!ready||scale<=.85} onClick={()=>controller.current?.zoom(1/1.2)}><Minus size={18}/></button><span/><button aria-label={t('Reset globe','إعادة ضبط الكرة الأرضية')} disabled={!ready} onClick={()=>{controller.current?.preset(0);setView('world')}}><RotateCcw size={16}/></button></div>
   <div className="study-globe-bottom-controls"><button className="study-globe-spin" onClick={()=>controller.current?.toggleSpin()} aria-pressed={spinning} disabled={!ready||reduced||reducedMotion} title={reduced||reducedMotion?t('Automatic rotation is off with reduced motion','الدوران التلقائي متوقف عند تقليل الحركة'):undefined}>{spinning?<Pause size={13}/>:<Play size={13}/>}<span>{spinning?t('Pause rotation','إيقاف الدوران'):t('Auto rotate','دوران تلقائي')}</span></button>{destination&&<button className="study-map-focus" disabled={!ready} onClick={()=>controller.current?.focus()}><LocateFixed size={15}/><span>{lang==='ar'?destination.nameAr:destination.name}</span></button>}</div>
   {status!=='ready'&&<div className="study-globe-status" role="status">{status==='loading'?t('Preparing your world…','جارٍ تجهيز العالم…'):t('3D is unavailable on this device. Choose a destination below.','العرض ثلاثي الأبعاد غير متاح على هذا الجهاز. اختر وجهتك أدناه.')}</div>}
  </div>
  <div className="study-globe-footer">
   <CountrySelect className="arjaa-country-picker" value={selected} onValueChange={onSelect} caption={t('Go anywhere','اختر وجهتك')} label={t('Preview any of the 54 study destinations','معاينة أي من وجهات الدراسة الـ54')}/>
   <p id={instructions} className="study-globe-help"><Hand size={17} strokeWidth={1.5}/><span><strong>{t('Two fingers to explore.','استكشف بإصبعين.')}</strong>{t('Swipe to rotate. Pinch to zoom.','اسحب للتدوير. باعد للتكبير وقرّب للتصغير.')}<small>{t('Scroll outside the globe to move the page.','مرّر خارج الكرة الأرضية لتحريك الصفحة.')}</small><span className="study-globe-keyboard">{t(' You can also drag to rotate and select a gold country. Arrow keys rotate. + / − zoom. Home resets. Ctrl + scroll also zooms.',' يمكنك أيضاً السحب للتدوير واختيار دولة ذهبية. الأسهم للتدوير، + و− للتكبير، وHome لإعادة الضبط. Ctrl مع التمرير للتكبير أيضاً.')}</span></span></p>
   {expanded&&<button className="study-primary study-globe-explore" onClick={()=>onExplore(selected)}>{t('Explore destination','استكشف الوجهة')}<ArrowRight size={15}/></button>}
  </div>
  <div className="study-map-bottom"><div className="study-map-layer" aria-label={t('Globe display','عرض الكرة الأرضية')}><Layers size={14}/><button aria-pressed={layer==='destinations'} onClick={()=>setLayer('destinations')}>{t('Destinations','الوجهات')}</button><button aria-pressed={layer==='density'} onClick={()=>setLayer('density')}>{t('University count','عدد المؤسسات')}</button></div><span className="study-globe-ministry">{t('54 study destinations','54 وجهة دراسية')}</span></div>
  <div className="study-map-legend" aria-label={t('Globe colour key','مفتاح ألوان الكرة الأرضية')}><span>{t('Ministry entries','المؤسسات المدرجة')}</span>{layer==='density'?bands.map((band,i)=><span key={band}><i className={`study-density-${i}`}/><b dir="ltr">{band}</b></span>):<><span><i className="study-legend-listed"/>{t('Study destinations','وجهات الدراسة')}</span><span><i className="study-legend-other"/>{t('Other countries','دول أخرى')}</span></>}<span><i className="study-legend-selected"/>{t('Selected','مختارة')}</span></div>
 </div>;
});
