import countries from './globe-countries.json';
import {createGlobeRenderer,type GlobeRenderer} from './globe-renderer';
import {constrainGlobe,interpolateGlobe,projectGlobe,wrapLongitude,type GlobeCamera,type GlobePoint} from './globe-math';
import {layoutGlobeLabels,type GlobeLabel} from './globe-labels';

export const globeViews=[
 {id:'world',label:['World','العالم'],longitude:15,latitude:22,zoom:1},
 {id:'europe',label:['Europe','أوروبا'],longitude:15,latitude:48,zoom:1.15},
 {id:'asia',label:['Asia & Pacific','آسيا والمحيط الهادئ'],longitude:109,latitude:18,zoom:1.08},
 {id:'middle',label:['Middle East & Africa','الشرق الأوسط وأفريقيا'],longitude:35,latitude:15,zoom:1.08},
 {id:'americas',label:['Americas','الأمريكتان'],longitude:-91,latitude:25,zoom:1.08},
];
export const globeDestinations=countries.filter((c):c is typeof c & {slug:string;count:number}=>!!c.slug);
export const globeCountries=countries;
const worldByIndex=new Map(countries.map(c=>[c.index,c]));
const bySlug=new Map(globeDestinations.map(c=>[c.slug,c]));
const byIndex=new Map(globeDestinations.map(c=>[c.index,c]));
export const tinyGlobeCountries=globeDestinations.filter(c=>['kuwait','bahrain','qatar','singapore','hong-kong','malta','brunei'].includes(c.slug));
type Pointer=GlobePoint;
type Options={
 canvas:HTMLCanvasElement;viewport:HTMLElement;marker:HTMLElement;readout:HTMLOutputElement;
 selected:string;density:boolean;labels?:boolean;
 onSelect:(slug:string)=>void;onHover:(index:number)=>void;onDragging:(value:boolean)=>void;
 onStatus:(status:'loading'|'ready'|'fallback')=>void;onZoom:(zoom:number)=>void;onSpin:(spinning:boolean)=>void;onCustom:()=>void;
};
export type GlobeController=ReturnType<typeof mountGlobe>;

export function mountGlobe(options:Options){
 const {canvas,viewport,marker,readout}=options;
 let selected=options.selected,density=options.density,showLabels=options.labels??true,hovered=0,dark=document.documentElement.dataset.theme==='green';
 const destination=bySlug.get(selected);
 let camera:GlobeCamera=constrainGlobe({longitude:destination?.longitude??15,latitude:Math.max(-24,Math.min(24,destination?.latitude??22)),zoom:1});
 let size={width:viewport.clientWidth,height:viewport.clientHeight},renderer:GlobeRenderer|null=null;
 let disposed=false,frame=0,spinning=false,visible=true,lastFrame=0;
 let flight:{from:GlobeCamera;to:GlobeCamera;start:number;duration:number;pullback:number}|null=null;
 let wheelTarget:GlobeCamera|null=null,wheelTime=0;
 let previousSelected=selected,selectionStart=-Infinity,selectionMix=1;
 let velocity={longitude:0,latitude:0};
 let drag:{start:Pointer;origin:GlobeCamera;last:Pointer;time:number;longitude:number;latitude:number;moved:boolean;picked:number}|null=null;
 let pinch:{distance:number;origin:GlobeCamera;centre:Pointer}|null=null,gestureUsed=false;
 const pointers=new Map<number,Pointer>();
 const preference=matchMedia('(prefers-reduced-motion: reduce)');let forceReduced=false,reduced=preference.matches;
 const abort=new AbortController();let attempt:AbortController|null=null;
 const smallMarkers=Array.from(viewport.querySelectorAll<HTMLElement>('[data-globe-country]')).map(element=>({element,country:bySlug.get(element.dataset.globeCountry!)!}));
 const labels=Array.from(viewport.querySelectorAll<HTMLElement>('[data-country-label]')).map(element=>({element,country:worldByIndex.get(Number(element.dataset.countryLabel))!}));
 let labelMetrics:GlobeLabel[]=[];
 let visibleLabelAreas:{index:number;x:number;y:number;width:number;height:number}[]=[];
 function measureLabels(){labelMetrics=labels.map(({element,country})=>({index:country.index,longitude:country.longitude,latitude:country.latitude,area:country.area,width:element.offsetWidth||70,height:element.offsetHeight||14,listed:!!country.slug}));}
 measureLabels();

 function setHover(index:number){
  const next=worldByIndex.has(index)?index:0;if(next===hovered)return;hovered=next;
  options.onHover(next);canvas.dataset.hover=String(byIndex.has(next));requestDraw();
 }
 function markerPosition(element:HTMLElement,longitude:number,latitude:number){
  const position=projectGlobe(longitude,latitude,camera,size);
  const show=!!renderer&&position.visible&&position.x>12&&position.x<size.width-12&&position.y>12&&position.y<size.height-12;
  element.style.visibility=show?'visible':'hidden';
  if(show){element.style.transform=`translate3d(${position.x}px,${position.y}px,0)`;element.style.opacity=String(Math.min(1,position.depth*4));}
 }
 function paint(){
  renderer?.draw(camera,size,{dark,density,selected:bySlug.get(selected)?.index||0,previousSelected:bySlug.get(previousSelected)?.index||0,selectionMix,hovered});
  readout.value=`${Math.round(camera.zoom*100)}%`;
  const chosen=bySlug.get(selected);if(chosen)markerPosition(marker,chosen.longitude,chosen.latitude);
  for(const {element,country} of smallMarkers)markerPosition(element,country.longitude,country.latitude);
  const placed=new Map((showLabels&&renderer?layoutGlobeLabels(labelMetrics,camera,size,bySlug.get(selected)?.index||0,hovered):[]).map(label=>[label.index,label]));
  visibleLabelAreas=[...placed.values()].map(position=>{const metrics=labelMetrics.find(c=>c.index===position.index)!;return {...position,width:metrics.width,height:metrics.height};});
  for(const {element,country} of labels){
   const position=placed.get(country.index),visibility=position?'visible':'hidden';
   if(element.style.visibility!==visibility)element.style.visibility=visibility;
   element.style.opacity=position?'1':'0';
   if(position){element.style.transform=`translate3d(${position.x}px,${position.y}px,0) translate(-50%,-50%)`;element.dataset.emphasized=String(position.emphasized);}
  }
 }
 function animate(now:number){
  frame=0;if(disposed||!visible||document.hidden)return;
  const dt=Math.min((now-(lastFrame||now-16))/1000,.05);lastFrame=now;
  selectionMix=reduced?1:Math.min(1,(now-selectionStart)/420);
  if(flight){
   const progress=Math.min(1,(now-flight.start)/flight.duration),ease=progress**3*(progress*(progress*6-15)+10);
   camera=interpolateGlobe(flight.from,flight.to,ease);
   camera=constrainGlobe({...camera,zoom:camera.zoom-flight.pullback*Math.sin(Math.PI*ease)});
   if(progress===1){camera=flight.to;flight=null;viewport.dataset.motion='idle';options.onZoom(camera.zoom);}
  }else if(wheelTarget){
   camera=interpolateGlobe(camera,wheelTarget,reduced?1:1-Math.exp(-dt*22));
   const remaining=Math.abs(wrapLongitude(wheelTarget.longitude-camera.longitude))+Math.abs(wheelTarget.latitude-camera.latitude)+Math.abs(wheelTarget.zoom-camera.zoom)*100;
   if(remaining<.015&&now-wheelTime>90){camera=wheelTarget;wheelTarget=null;viewport.dataset.motion='idle';options.onZoom(camera.zoom);}
  }else if(spinning&&!drag&&!pinch){camera=constrainGlobe({...camera,longitude:camera.longitude+dt*5});}
  else if(!reduced&&!drag&&(Math.abs(velocity.longitude)+Math.abs(velocity.latitude)>.06)){
   camera=constrainGlobe({...camera,longitude:camera.longitude+velocity.longitude*dt,latitude:camera.latitude+velocity.latitude*dt});
   const friction=Math.exp(-dt*6.8);velocity.longitude*=friction;velocity.latitude*=friction;
  }
  paint();
  if(flight||wheelTarget||selectionMix<1||spinning||Math.abs(velocity.longitude)+Math.abs(velocity.latitude)>.06)requestDraw();
 }
 function requestDraw(){if(!disposed&&!frame&&visible&&!document.hidden)frame=requestAnimationFrame(animate);}
 function stop(){flight=null;wheelTarget=null;viewport.dataset.motion='idle';velocity={longitude:0,latitude:0};lastFrame=0;if(spinning){spinning=false;options.onSpin(false);}}
 function travel(next:GlobeCamera,closeUp=false){
  stop();setHover(0);const to=constrainGlobe(next);
  const distance=Math.hypot(wrapLongitude(to.longitude-camera.longitude),to.latitude-camera.latitude);
  if(reduced){camera=to;options.onZoom(camera.zoom);}else{
   flight={from:{...camera},to,start:performance.now(),duration:closeUp?430:Math.min(1450,700+distance*4),pullback:!closeUp&&distance>35?Math.min(.65,(distance/180)*Math.max(camera.zoom,to.zoom)*.3):0};
   viewport.dataset.motion='flying';
  }
  requestDraw();
 }
 function zoom(factor:number){const target=flight?.to||wheelTarget||camera;travel({...camera,zoom:target.zoom*factor},true);options.onCustom();}
 function focus(){const country=bySlug.get(selected);if(country)travel({longitude:country.longitude,latitude:country.latitude,zoom:country.area>.04?1.2:country.area>.004?1.75:2.2});options.onCustom();}
 function choose(slug:string){if(!bySlug.has(slug))return;stop();options.onSelect(slug);if(slug===selected)focus();}
 function point(event:{clientX:number;clientY:number}){const rect=canvas.getBoundingClientRect();return {x:event.clientX-rect.left,y:event.clientY-rect.top};}
 function pick(p:Pointer){
  const label=visibleLabelAreas.find(label=>Math.abs(label.x-p.x)<label.width/2&&Math.abs(label.y-p.y)<label.height/2);
  if(label)return label.index;
  // Screen-sized targets keep small destinations selectable at world scale.
  let nearest=0,distance=12;
  for(const country of tinyGlobeCountries){const pos=projectGlobe(country.longitude,country.latitude,camera,size);const d=Math.hypot(pos.x-p.x,pos.y-p.y);if(pos.visible&&d<distance){distance=d;nearest=country.index;}}
  return nearest||renderer?.pick(p,camera,size)||0;
 }
 function pointerDown(event:PointerEvent){
  if(event.button!==0||!renderer)return;stop();setHover(0);
  const p=point(event);pointers.set(event.pointerId,p);canvas.setPointerCapture(event.pointerId);
  if(pointers.size===1){gestureUsed=false;drag={start:p,origin:{...camera},last:p,time:performance.now(),longitude:0,latitude:0,moved:false,picked:pick(p)};}
  else{const [a,b]=[...pointers.values()];pinch={distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),origin:{...camera},centre:{x:(a.x+b.x)/2,y:(a.y+b.y)/2}};drag=null;gestureUsed=true;options.onDragging(true);}
 }
 function pointerMove(event:PointerEvent){
  const p=point(event);
  if(!pointers.has(event.pointerId)){if(event.pointerType==='mouse'&&renderer&&!flight&&!wheelTarget)setHover(pick(p));return;}
  pointers.set(event.pointerId,p);
  if(pinch&&pointers.size>=2){
   const [a,b]=[...pointers.values()],factor=70/(Math.max(1,Math.min(size.width,size.height))*.405*pinch.origin.zoom);
   camera=constrainGlobe({longitude:pinch.origin.longitude-((a.x+b.x)/2-pinch.centre.x)*factor,latitude:pinch.origin.latitude+((a.y+b.y)/2-pinch.centre.y)*factor,zoom:pinch.origin.zoom*Math.hypot(a.x-b.x,a.y-b.y)/pinch.distance});
   options.onCustom();requestDraw();return;
  }
  if(!drag)return;const dx=p.x-drag.start.x,dy=p.y-drag.start.y;
  if(Math.abs(dx)+Math.abs(dy)<4&&!drag.moved)return;
  if(!drag.moved){drag.moved=true;gestureUsed=true;options.onDragging(true);options.onCustom();}
  const factor=70/(Math.min(size.width,size.height)*.405*camera.zoom),now=performance.now(),dt=Math.max(8,now-drag.time);
  drag.longitude=-(p.x-drag.last.x)*factor/dt*1000;drag.latitude=(p.y-drag.last.y)*factor/dt*1000;drag.last=p;drag.time=now;
  camera=constrainGlobe({...drag.origin,longitude:drag.origin.longitude-dx*factor,latitude:drag.origin.latitude+dy*factor});requestDraw();
 }
 function pointerEnd(event:PointerEvent){
  if(!pointers.has(event.pointerId))return;
  pointers.delete(event.pointerId);if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);
  const cancelled=event.type!=='pointerup';
  if(drag?.moved&&!cancelled&&!reduced&&performance.now()-drag.time<100)velocity={longitude:Math.max(-180,Math.min(180,drag.longitude)),latitude:Math.max(-100,Math.min(100,drag.latitude))};
  else if(!gestureUsed&&!cancelled){const country=byIndex.get(drag?.picked??pick(point(event)));if(country)choose(country.slug);}
  pinch=null;drag=null;
  if(pointers.size){const p=[...pointers.values()][0];drag={start:p,origin:{...camera},last:p,time:performance.now(),longitude:0,latitude:0,moved:true,picked:0};}
  else{options.onDragging(false);options.onZoom(camera.zoom);}
  requestDraw();
 }
 function wheel(event:WheelEvent){
  if(!renderer||pointers.size)return;
  // Trackpad pan arrives as wheel deltas; native pinch arrives with ctrlKey.
  // Consume gestures only over the canvas. The rest of the page scrolls normally.
  event.preventDefault();
  const target=wheelTarget||{...camera};
  if(!wheelTarget){stop();setHover(0);options.onCustom();}
  const unit=event.deltaMode===1?16:event.deltaMode===2?size.height:1;
  const dx=Math.max(-160,Math.min(160,(event.deltaX||0)*unit)),dy=Math.max(-160,Math.min(160,event.deltaY*unit));
  if(event.ctrlKey||event.metaKey){wheelTarget=constrainGlobe({...target,zoom:target.zoom*Math.exp(-dy*.006)});viewport.dataset.motion='zooming';}
  else{
   const factor=52/(Math.max(1,Math.min(size.width,size.height))*.405*target.zoom);
   wheelTarget=constrainGlobe({...target,longitude:target.longitude+dx*factor,latitude:target.latitude-dy*factor});viewport.dataset.motion='panning';
  }
  wheelTime=performance.now();if(reduced)camera={...wheelTarget};requestDraw();
 }
 function keyDown(event:KeyboardEvent){
  if(!renderer)return;
  const moves:Record<string,[number,number]>={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,12],ArrowDown:[0,-12]};
  if(moves[event.key]){event.preventDefault();travel({...camera,longitude:camera.longitude+moves[event.key][0],latitude:camera.latitude+moves[event.key][1]});options.onCustom();}
  else if(['+','=','-','Home'].includes(event.key)){event.preventDefault();if(event.key==='Home'){travel(globeViews[0]);options.onCustom();}else zoom(event.key==='-'?1/1.2:1.2);}
  else if(event.key==='Escape'){stop();setHover(0);requestDraw();}
 }
 const events={signal:abort.signal};
 canvas.addEventListener('pointerdown',pointerDown,events);canvas.addEventListener('pointermove',pointerMove,events);
 canvas.addEventListener('pointerup',pointerEnd,events);canvas.addEventListener('pointercancel',pointerEnd,events);
 canvas.addEventListener('lostpointercapture',pointerEnd,events);
 canvas.addEventListener('pointerleave',()=>{if(!pointers.size)setHover(0)},events);
 canvas.addEventListener('wheel',wheel,{...events,passive:false});canvas.addEventListener('keydown',keyDown,events);
 const resize=new ResizeObserver(()=>{size={width:viewport.clientWidth,height:viewport.clientHeight};measureLabels();requestDraw();});resize.observe(viewport);
 const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;lastFrame=0;if(visible)requestDraw();else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:'80px'});intersection.observe(viewport);
 const theme=new MutationObserver(()=>{dark=document.documentElement.dataset.theme==='green';measureLabels();requestDraw();});theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','lang']});
 const fontReady=()=>{if(!disposed){measureLabels();requestDraw();}};
 if(document.fonts){void document.fonts.ready.then(fontReady);document.fonts.addEventListener('loadingdone',fontReady,events);}
 const syncMotion=()=>{reduced=preference.matches||forceReduced;if(reduced){if(flight)camera=flight.to;if(wheelTarget)camera=wheelTarget;selectionMix=1;stop();options.onZoom(camera.zoom);requestDraw();}};
 preference.addEventListener('change',syncMotion,events);
 document.addEventListener('visibilitychange',()=>{lastFrame=0;if(document.hidden){cancelAnimationFrame(frame);frame=0;}else requestDraw();},events);
 async function initialise(){
  attempt?.abort();const loading=new AbortController();attempt=loading;options.onStatus('loading');
  try{const next=await createGlobeRenderer(canvas,loading.signal);if(disposed||loading.signal.aborted){next.dispose();return;}renderer=next;options.onStatus('ready');requestDraw();}
  catch(error){if(disposed||loading.signal.aborted)return;console.warn('ARJAA globe fallback:',error instanceof Error?error.message:error);renderer=null;options.onStatus('fallback');}
 }
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();attempt?.abort();stop();renderer?.dispose();renderer=null;options.onStatus('fallback');marker.style.visibility='hidden';[...smallMarkers,...labels].forEach(({element})=>element.style.visibility='hidden');},events);
 canvas.addEventListener('webglcontextrestored',()=>{void initialise()},events);
 void initialise();
 return {
  zoom,focus,choose,
  preset:(index:number)=>travel(globeViews[index]||globeViews[0]),
  setReducedMotion(value:boolean){forceReduced=value;syncMotion();},
  toggleSpin(){if(reduced)return;const next=!spinning;stop();spinning=next;options.onSpin(next);setHover(0);requestDraw();},
  sync(slug:string,showDensity:boolean,names=true){const changed=selected!==slug;if(changed){previousSelected=selected;selectionStart=performance.now();selectionMix=reduced?1:0;}selected=slug;density=showDensity;showLabels=names;if(changed)focus();else requestDraw();},
  dispose(){disposed=true;attempt?.abort();abort.abort();cancelAnimationFrame(frame);resize.disconnect();intersection.disconnect();theme.disconnect();renderer?.dispose();},
 };
}
