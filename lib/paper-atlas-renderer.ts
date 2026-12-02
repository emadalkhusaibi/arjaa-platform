import geography from './world-atlas.json';
import lakeGeometry from './paper-atlas-lakes.json';
import {constrainCamera, focusCamera, zoomCamera, type AtlasCamera} from './atlas-camera';

type Feature = (typeof geography.countries)[number];
type Shape = Feature & {path: Path2D; bounds:{x:number;y:number;rx:number;ry:number}};
type Point = {x:number;y:number};
function mainlandBounds(d:string){
  const rings=d.split('M').filter(Boolean).map(r=>[...r.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)].map(p=>({x:Number(p[1]),y:Number(p[2])})));
  const area=(points:Point[])=>Math.abs(points.reduce((sum,p,i)=>{const next=points[(i+1)%points.length];return sum+p.x*next.y-next.x*p.y;},0));
  const main=rings.sort((a,b)=>area(b)-area(a))[0]||[{x:540,y:270}];
  const xs=main.map(p=>p.x),ys=main.map(p=>p.y),left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
  return {x:(left+right)/2,y:(top+bottom)/2,rx:(right-left)/2,ry:(bottom-top)/2};
}
export type PaperAtlasController = {
  select: (slug:string)=>void;
  zoom: (direction:number)=>void;
  reset: ()=>void;
  focus: ()=>void;
  highlightAll: (value:boolean)=>void;
  destroy: ()=>void;
};

/** Real Natural Earth boundaries. The raster texture is material only, never geography. */
export function createPaperAtlas(canvas:HTMLCanvasElement, options:{
  selected:string;
  names:Record<string,string>;
  arabic:boolean;
  onSelect:(slug:string)=>void;
  onZoom:(zoom:number)=>void;
  onHover:(slug:string)=>void;
}):PaperAtlasController {
  const ctx=canvas.getContext('2d');
  if(!ctx) throw new Error('Canvas is unavailable');
  const hit=document.createElement('canvas').getContext('2d')!;
  const shapes:Shape[]=geography.countries.map(feature=>({...feature,path:new Path2D(feature.d),bounds:mainlandBounds(feature.d)}));
  const land=new Path2D();shapes.forEach(shape=>land.addPath(shape.path));
  const graticule=new Path2D(geography.graticule);
  const lakes=new Path2D(lakeGeometry.d);
  const material=new Image();
  const baked=document.createElement('canvas');
  baked.width=2700;baked.height=1350;
  const bake=baked.getContext('2d')!;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let camera:AtlasCamera={x:0,y:0,z:1};
  let selected=options.selected, hovered='', width=1,height=1,dpr=1,scale=1,ox=0,oy=0;
  let highlightAll=false;
  const featured=new Set(['canada','uk','germany','china','india','japan','australia','new-zealand','south-africa']);
  const isPaperWindow=Boolean(canvas.closest('.paper-atlas-window'));
  let dark=!isPaperWindow&&document.documentElement.dataset.theme==='green';
  let paintId=0, animationId=0, resizeId=0, disposed=false;
  let start:Point|null=null, previous:Point|null=null, moved=false, pinched=false;
  const pointers=new Map<number,Point>();
  let pinchDistance=0;

  function bakePaper(){
    bake.setTransform(2.5,0,0,2.5,0,0);bake.clearRect(0,0,1080,540);
    // A stack of cotton paper: soft cast shadow, layered edges, then the face.
    bake.save();
    bake.shadowColor=dark?'#00000080':'#66503065';
    bake.shadowBlur=13;bake.shadowOffsetY=7;bake.shadowOffsetX=2;
    bake.fillStyle=dark?'#c0b298':'#e4dbcb';bake.fill(land);bake.restore();
    for(const shape of shapes){
      bake.save();bake.translate(.6,3);bake.fillStyle=dark?'#796b54':'#c1b49d';bake.fill(shape.path);
      bake.strokeStyle='#a5977a50';bake.lineWidth=1;bake.stroke(shape.path);bake.restore();
    }
    for(const shape of shapes){
      bake.save();
      bake.translate(.2,1.4);
      bake.fillStyle=dark?'#b2a28a':'#e9dfcc';bake.fill(shape.path);bake.restore();
      const gradient=bake.createLinearGradient(0,50,450,540);
      if(shape.slug&&(highlightAll||featured.has(shape.slug)||shape.slug===selected)){gradient.addColorStop(0,dark?'#d7bd85':'#eddbaf');gradient.addColorStop(.55,dark?'#c3a567':'#e5cd96');gradient.addColorStop(1,dark?'#a78a50':'#d9bd80');}
      else {gradient.addColorStop(0,dark?'#d2c8b5':'#fffcf4');gradient.addColorStop(1,dark?'#b1a48b':'#f2eadb');}
      bake.fillStyle=gradient;bake.fill(shape.path);
      bake.lineWidth=shape.slug?.75:.45;bake.strokeStyle=shape.slug?'#a27e458c':dark?'#8b7a5b9c':'#b4a58d75';bake.stroke(shape.path);
    }
    if(material.complete&&material.naturalWidth){
      bake.save();bake.clip(land);bake.globalCompositeOperation='multiply';bake.globalAlpha=.98;
      for(let x=0;x<1080;x+=540)for(let y=0;y<540;y+=360)bake.drawImage(material,x,y,540,360);
      bake.restore();
      // An offset light edge gives each country a tactile, cut-paper seam.
      bake.save();bake.clip(land);bake.translate(-.25,-.6);bake.strokeStyle='#fffdf4e0';bake.lineWidth=.65;
      shapes.forEach(shape=>bake.stroke(shape.path));bake.restore();
    }
    schedule();
  }
  function schedule(){if(!paintId&&!disposed)paintId=requestAnimationFrame(draw);}
  function modelPoint(p:Point):Point{return {x:(p.x-ox)/scale,y:(p.y-oy)/scale};}
  function localPoint(event:PointerEvent|WheelEvent):Point{const box=canvas.getBoundingClientRect();return {x:event.clientX-box.left,y:event.clientY-box.top};}
  function findCountry(p:Point):Shape|undefined{
    const model=modelPoint(p);const x=(model.x-camera.x)/camera.z,y=(model.y-camera.y)/camera.z;
    if(hit.isPointInPath(lakes,x,y))return undefined;
    return shapes.find(shape=>shape.slug&&hit.isPointInPath(shape.path,x,y));
  }
  function draw(){
    paintId=0;
    ctx!.setTransform(dpr,0,0,dpr,0,0);ctx!.clearRect(0,0,width,height);
    ctx!.translate(ox,oy);ctx!.scale(scale,scale);
    ctx!.translate(camera.x,camera.y);ctx!.scale(camera.z,camera.z);
    ctx!.strokeStyle=dark?'#dbca9e12':'#8e7b5719';ctx!.lineWidth=.5/camera.z;ctx!.stroke(graticule);
    ctx!.drawImage(baked,0,0,1080,540);
    if(camera.z>2){ctx!.strokeStyle='#fff5deaa';ctx!.lineWidth=.65/camera.z;shapes.forEach(shape=>ctx!.stroke(shape.path));}
    for(const slug of [selected,hovered].filter(Boolean)){
      const shape=shapes.find(s=>s.slug===slug);if(!shape)continue;
      ctx!.save();ctx!.fillStyle=slug===selected?'#f7db9d30':'#fff5db40';ctx!.fill(shape.path);
      ctx!.strokeStyle=dark?'#fff2ca':'#a17936';ctx!.lineWidth=(slug===selected?.8:.65)/camera.z;ctx!.stroke(shape.path);ctx!.restore();
    }
    ctx!.save();ctx!.globalCompositeOperation='destination-out';ctx!.fill(lakes);ctx!.restore();
    ctx!.strokeStyle=dark?'#907c5a80':'#a99b8050';ctx!.lineWidth=.4/camera.z;ctx!.stroke(lakes);
    const selectedShape=shapes.find(s=>s.slug===selected);
    if(selectedShape){
      const b=selectedShape.bounds;ctx!.save();ctx!.strokeStyle='#aa823cca';ctx!.lineWidth=.8/camera.z;
      ctx!.beginPath();ctx!.ellipse(b.x,b.y,Math.max(9,b.rx+10),Math.max(7,b.ry+8),-.12,0,Math.PI*2);ctx!.stroke();ctx!.restore();
    }
    // Labels stay legible as the map zooms. Dense regions reveal progressively.
    const important=new Set(['canada','usa','china','russia','australia','india','south-africa']);
    const occupied:{x:number;y:number;w:number;h:number}[]=[];
    const candidates=shapes.filter(s=>s.slug&&s.x!==undefined).sort((a,b)=>Number(b.slug===hovered||b.slug===selected)-Number(a.slug===hovered||a.slug===selected));
    for(const shape of candidates){
      const active=shape.slug===selected||shape.slug===hovered;
      if(!active&&camera.z<1.8&&!important.has(shape.slug!))continue;
      const x=shape.x!,y=shape.y!;
      const sx=(x*camera.z+camera.x)*scale+ox,sy=(y*camera.z+camera.y)*scale+oy;
      if(sx<18||sx>width-18||sy<20||sy>height-18)continue;
      const size=(active?12:10)/(scale*camera.z);
      ctx!.font=`400 ${size}px ${options.arabic?'Alexandria, Tajawal':'Georgia'}, serif`;
      ctx!.letterSpacing=options.arabic?'0px':`${(active?1.6:.9)/(scale*camera.z)}px`;
      const countryName=options.names[shape.slug!]||shape.name;
      const label=options.arabic?countryName:countryName.toLocaleUpperCase('en');
      const textWidth=ctx!.measureText(label).width;
      const bw=textWidth*scale*camera.z+18;
      if(!active&&occupied.some(b=>Math.abs(b.x-sx)<(b.w+bw)/2&&Math.abs(b.y-sy)<22))continue;
      occupied.push({x:sx,y:sy,w:bw,h:22});
      ctx!.textAlign='center';ctx!.textBaseline='middle';
      if(shape.slug===hovered&&shape.slug!==selected){
        const pad=8/(scale*camera.z),h=27/(scale*camera.z);
        ctx!.save();ctx!.shadowColor='#493c2025';ctx!.shadowBlur=7;ctx!.shadowOffsetY=2;
        ctx!.fillStyle=dark?'#1f2e26ed':'#faf6edee';ctx!.beginPath();ctx!.roundRect(x-textWidth/2-pad,y-h/2,textWidth+pad*2,h,5/(scale*camera.z));ctx!.fill();ctx!.restore();
      }
      ctx!.fillStyle=active?(dark?'#f6e8c8':'#3c3020'):'#453a27';ctx!.fillText(label,x,y);
    }
    // Ocean names are geographical orientation, not interactive city markers.
    if(camera.z<1.5&&width>580){
      ctx!.letterSpacing='0px';
      ctx!.font='8px Georgia, serif';ctx!.textAlign='center';ctx!.fillStyle=dark?'#c4b895':'#92836a';
      const oceans=options.arabic?[[100,280,'المحيط الهادئ'],[430,256,'المحيط الأطلسي'],[744,409,'المحيط الهندي']]:[[100,280,'P A C I F I C   O C E A N'],[430,256,'A T L A N T I C'],[744,409,'I N D I A N   O C E A N']];
      for(const [x,y,label] of oceans)ctx!.fillText(String(label),Number(x),Number(y));
    }
  }
  function resize(){
    const box=canvas.getBoundingClientRect();width=box.width;height=box.height;dpr=Math.min(devicePixelRatio||1,2);
    const pixelWidth=Math.round(width*dpr),pixelHeight=Math.round(height*dpr);
    if(canvas.width!==pixelWidth)canvas.width=pixelWidth;
    if(canvas.height!==pixelHeight)canvas.height=pixelHeight;
    scale=Math.min(width/1080,height/540);ox=(width-1080*scale)/2;oy=(height-540*scale)/2;schedule();
  }
  function moveTo(target:AtlasCamera){
    cancelAnimationFrame(animationId);const from={...camera},begin=performance.now();
    options.onZoom(target.z);
    function tick(now:number){
      const progress=reduced.matches?1:Math.min(1,(now-begin)/550),ease=1-Math.pow(1-progress,4);
      camera={x:from.x+(target.x-from.x)*ease,y:from.y+(target.y-from.y)*ease,z:from.z+(target.z-from.z)*ease};schedule();
      if(progress<1)animationId=requestAnimationFrame(tick);else options.onZoom(camera.z);
    }
    animationId=requestAnimationFrame(tick);
  }
  function focus(){const shape=shapes.find(s=>s.slug===selected);const small=['bahrain','qatar','kuwait','singapore','hong-kong','malta','cyprus','brunei'].includes(selected);if(shape?.x!==undefined)moveTo(focusCamera(shape.x,shape.y!,small?7:3.3));}
  function hover(slug:string){if(slug===hovered)return;hovered=slug;options.onHover(slug);canvas.style.cursor=slug?'pointer':camera.z>1?'grab':'default';schedule();}
  function down(e:PointerEvent){
    if(e.button!==0)return;cancelAnimationFrame(animationId);
    const p=localPoint(e);pointers.set(e.pointerId,p);canvas.setPointerCapture(e.pointerId);
    if(pointers.size===1){start=p;previous=p;moved=false;pinched=false;}
    else if(pointers.size===2){const [a,b]=[...pointers.values()];pinchDistance=Math.hypot(a.x-b.x,a.y-b.y);pinched=true;}
  }
  function move(e:PointerEvent){
    const p=localPoint(e);
    if(!pointers.has(e.pointerId)){hover(findCountry(p)?.slug||'');return;}
    pointers.set(e.pointerId,p);
    if(pointers.size===2){
      const [a,b]=[...pointers.values()],distance=Math.hypot(a.x-b.x,a.y-b.y);
      if(pinchDistance>0){camera=zoomCamera(camera,camera.z*distance/pinchDistance,modelPoint({x:(a.x+b.x)/2,y:(a.y+b.y)/2}));schedule();options.onZoom(camera.z);}
      pinchDistance=distance;return;
    }
    if(start&&Math.hypot(p.x-start.x,p.y-start.y)>5)moved=true;
    if(previous&&moved&&camera.z>1){camera=constrainCamera({...camera,x:camera.x+(p.x-previous.x)/scale,y:camera.y+(p.y-previous.y)/scale});canvas.style.cursor='grabbing';hover('');schedule();}
    previous=p;
  }
  function up(e:PointerEvent){
    if(!moved&&!pinched&&e.type!=='pointercancel'){const shape=findCountry(localPoint(e));if(shape?.slug)options.onSelect(shape.slug);}
    pointers.delete(e.pointerId);if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
    previous=pointers.values().next().value||null;if(!pointers.size)start=null;
    canvas.style.cursor=camera.z>1?'grab':'default';
  }
  function wheel(e:WheelEvent){
    if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();cancelAnimationFrame(animationId);
    camera=zoomCamera(camera,camera.z*Math.exp(-e.deltaY*.006),modelPoint(localPoint(e)));options.onZoom(camera.z);schedule();
  }
  function key(e:KeyboardEvent){
    const step=90;let target:AtlasCamera|undefined;
    switch(e.key){case '+':case '=':target=zoomCamera(camera,camera.z*1.5);break;case '-':target=zoomCamera(camera,camera.z/1.5);break;case 'Home':target={x:0,y:0,z:1};break;case 'ArrowLeft':target=constrainCamera({...camera,x:camera.x+step});break;case 'ArrowRight':target=constrainCamera({...camera,x:camera.x-step});break;case 'ArrowUp':target=constrainCamera({...camera,y:camera.y+step});break;case 'ArrowDown':target=constrainCamera({...camera,y:camera.y-step});break;case 'Enter':e.preventDefault();focus();return;default:return;}
    e.preventDefault();moveTo(target);
  }
  const leave=()=>{if(!pointers.size)hover('');};
  const observer=new ResizeObserver(()=>{cancelAnimationFrame(resizeId);resizeId=requestAnimationFrame(()=>{if(!disposed)resize();});});observer.observe(canvas);
  const themeObserver=new MutationObserver(()=>{const next=!isPaperWindow&&document.documentElement.dataset.theme==='green';if(next!==dark){dark=next;bakePaper();}});
  themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('wheel',wheel,{passive:false});canvas.addEventListener('keydown',key);
  material.onload=()=>{if(!disposed)bakePaper();};material.src='/assets/paper-atlas/paper-relief.webp';
  document.fonts.ready.then(()=>{if(!disposed)schedule();});
  bakePaper();resize();
  return {
    select(slug){if(selected===slug)return;selected=slug;bakePaper();if(camera.z>1.1)focus();},
    zoom(direction){moveTo(zoomCamera(camera,camera.z*(direction>0?1.5:1/1.5)));},
    reset(){moveTo({x:0,y:0,z:1});},focus,
    highlightAll(value){highlightAll=value;bakePaper();},
    destroy(){disposed=true;cancelAnimationFrame(paintId);cancelAnimationFrame(animationId);cancelAnimationFrame(resizeId);observer.disconnect();themeObserver.disconnect();material.onload=null;canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up);canvas.removeEventListener('pointerleave',leave);canvas.removeEventListener('wheel',wheel);canvas.removeEventListener('keydown',key);}
  };
}
