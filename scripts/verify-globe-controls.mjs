// Headless controller tests with a fake DOM/renderer. These are not browser or GPU tests.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {setMaxListeners} from 'node:events';
import ts from 'typescript';
setMaxListeners(50);
const root=new URL('../',import.meta.url);
const countries=JSON.parse(await readFile(new URL('lib/globe-countries.json',root),'utf8'));
const germany=countries.find(c=>c.slug==='germany');
class Target extends EventTarget{
 style={};dataset={};clientWidth=800;clientHeight=480;captured=new Set();value='';
 getBoundingClientRect(){return {left:0,top:0,width:800,height:480};}
 setPointerCapture(id){this.captured.add(id);}hasPointerCapture(id){return this.captured.has(id);}releasePointerCapture(id){this.captured.delete(id);}
 querySelectorAll(){return [];}
}
const document=new Target();document.documentElement=new Target();document.documentElement.dataset.theme='light';document.hidden=false;
const preference=new Target();preference.matches=false;
let now=0,nextFrame=1,draws=0,lastCamera,lastAppearance;
const frames=new Map(),observers=[];
globalThis.document=document;
globalThis.matchMedia=()=>preference;
Object.defineProperty(globalThis,'performance',{value:{now:()=>now},configurable:true});
globalThis.requestAnimationFrame=fn=>{const id=nextFrame++;frames.set(id,fn);return id;};
globalThis.cancelAnimationFrame=id=>frames.delete(id);
globalThis.ResizeObserver=class{constructor(callback){this.callback=callback;}observe(){this.callback();}disconnect(){}};
globalThis.IntersectionObserver=class{constructor(callback){observers.push(callback);}observe(){}disconnect(){}};
globalThis.MutationObserver=class{constructor(callback){this.callback=callback;}observe(){}disconnect(){}};
globalThis.__globeRenderer=async()=>({draw(camera,_size,appearance){draws++;lastCamera={...camera};lastAppearance={...appearance};},pick:()=>germany.index,dispose(){}});
let code=ts.transpileModule(await readFile(new URL('lib/globe-controller.ts',root),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const labelsCode=ts.transpileModule(await readFile(new URL('lib/globe-labels.ts',root),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText.replace("'./globe-math'",JSON.stringify(new URL('lib/globe-math.ts',root).href));
const labelsUrl=`data:text/javascript;base64,${Buffer.from(labelsCode).toString('base64')}`;
code=code.replace(/import countries from ['"]\.\/globe-countries.json['"];?/,`const countries=${JSON.stringify(countries)};`)
 .replace(/import \{ createGlobeRenderer \} from ['"]\.\/globe-renderer['"];?/,`const createGlobeRenderer=globalThis.__globeRenderer;`)
 .replace("'./globe-math'",JSON.stringify(new URL('lib/globe-math.ts',root).href)).replace("'./globe-labels'",JSON.stringify(labelsUrl));
const {mountGlobe}=await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
const canvas=new Target(),viewport=new Target(),marker=new Target(),readout=new Target();
const labelElements=countries.map(c=>{const element=new Target();element.dataset.countryLabel=String(c.index);element.offsetWidth=70;element.offsetHeight=18;return element;});
viewport.querySelectorAll=selector=>selector==='[data-country-label]'?labelElements:[];
let selections=[],status,spinning=false,dragging=false;
const controller=mountGlobe({canvas,viewport,marker,readout,selected:'germany',density:true,
 onSelect:slug=>selections.push(slug),onHover:()=>{},onDragging:v=>dragging=v,onStatus:s=>status=s,onZoom:()=>{},onSpin:v=>spinning=v,onCustom:()=>{}});
await Promise.resolve();await Promise.resolve();
const tick=(duration=16)=>{now+=duration;const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn(now));};
const settle=()=>{for(let i=0;i<200&&frames.size;i++)tick();assert.equal(frames.size,0,'Idle globe releases its animation loop');};
function event(type,properties={}){const event=new Event(type,{cancelable:true});Object.assign(event,properties);canvas.dispatchEvent(event);return event;}
function pointer(type,id,x,y,pointerType='mouse'){return event(type,{pointerId:id,clientX:x,clientY:y,pointerType,button:0});}
tick();assert.equal(status,'ready');assert.equal(lastAppearance.selected,germany.index);
assert.ok(labelElements.some(e=>e.style.visibility==='visible'),'Country names are drawn with the globe');
controller.sync('germany',true,false);tick();assert.ok(labelElements.every(e=>e.style.visibility==='hidden'),'Names toggle hides every label');
controller.sync('germany',true,true);tick();assert.ok(labelElements.some(e=>e.style.visibility==='visible'),'Names toggle restores the labels');
const anotherLabel=labelElements.find(e=>e.style.visibility==='visible'&&countries.find(c=>c.index===Number(e.dataset.countryLabel))?.slug&&Number(e.dataset.countryLabel)!==germany.index);
assert.ok(anotherLabel,'Another study destination has a visible name');
const [,labelX,labelY]=anotherLabel.style.transform.match(/translate3d\(([-\d.]+)px,([-\d.]+)px/);
pointer('pointerdown',9,Number(labelX),Number(labelY));controller.sync('germany',true,false);tick();pointer('pointerup',9,Number(labelX),Number(labelY));controller.sync('germany',true,true);tick();
assert.equal(selections.at(-1),countries.find(c=>c.index===Number(anotherLabel.dataset.countryLabel)).slug,'Clicking a country name selects that country');selections=[];
pointer('pointerdown',1,400,240);pointer('pointerup',1,400,240);assert.deepEqual(selections,['germany']);settle();
selections=[];const original=lastCamera.longitude;
pointer('pointerdown',2,400,240);tick();pointer('pointermove',2,460,260);assert.equal(dragging,true);tick();pointer('pointerup',2,460,260);settle();
assert.deepEqual(selections,[],'Dragging never activates the country below it');assert.notEqual(lastCamera.longitude,original);assert.equal(dragging,false);
const beforePinch=lastCamera.zoom;
pointer('pointerdown',3,350,240,'touch');pointer('pointerdown',4,450,240,'touch');pointer('pointermove',4,520,240,'touch');tick();
pointer('pointerup',4,520,240,'touch');pointer('pointerup',3,350,240,'touch');settle();
assert.ok(lastCamera.zoom>beforePinch);assert.deepEqual(selections,[],'Pinch does not activate a destination');
controller.preset(0);settle();
const beforePan={...lastCamera};
const panScroll=event('wheel',{clientX:400,clientY:240,deltaX:95,deltaY:35,deltaMode:0,ctrlKey:false,metaKey:false});
assert.equal(panScroll.defaultPrevented,true,'Two-finger scrolling over the canvas turns the globe');
tick();assert.notEqual(lastCamera.longitude,beforePan.longitude);assert.notEqual(lastCamera.latitude,beforePan.latitude);assert.equal(lastCamera.zoom,beforePan.zoom,'Pan does not change zoom');
const panFirstFrame=lastCamera.longitude;settle();assert.ok(lastCamera.longitude>panFirstFrame,'Trackpad movement settles smoothly');
const outsideScroll=new Event('wheel',{cancelable:true});document.dispatchEvent(outsideScroll);assert.equal(outsideScroll.defaultPrevented,false,'Page scrolling outside the canvas remains native');
const beforeZoom=lastCamera.zoom;
const zoomScroll=event('wheel',{clientX:400,clientY:240,deltaY:-60,deltaMode:0,ctrlKey:true,metaKey:false});assert.equal(zoomScroll.defaultPrevented,true);settle();
assert.ok(lastCamera.zoom>beforeZoom,'Native trackpad pinch zooms in');
event('wheel',{clientX:400,clientY:240,deltaY:90,deltaMode:0,ctrlKey:true,metaKey:false});settle();assert.ok(lastCamera.zoom<beforeZoom,'Native trackpad pinch zooms out');
controller.preset(0);settle();event('wheel',{deltaX:2,deltaY:1,deltaMode:1,ctrlKey:false});settle();const linePan={...lastCamera};
controller.preset(0);settle();event('wheel',{deltaX:32,deltaY:16,deltaMode:0,ctrlKey:false});settle();assert.deepEqual(lastCamera,linePan,'Line-mode wheel deltas normalize to pixels');
controller.preset(0);settle();
const beforeTouchPan={...lastCamera};pointer('pointerdown',5,300,230,'touch');pointer('pointerdown',6,400,230,'touch');
pointer('pointermove',5,330,250,'touch');pointer('pointermove',6,430,250,'touch');tick();
assert.equal(lastCamera.zoom,beforeTouchPan.zoom,'Moving two touch points together keeps the scale');assert.notEqual(lastCamera.longitude,beforeTouchPan.longitude);assert.notEqual(lastCamera.latitude,beforeTouchPan.latitude);
pointer('pointerup',5,330,250,'touch');pointer('pointerup',6,430,250,'touch');settle();
controller.zoom(1.2);controller.zoom(1.2);settle();assert.ok(Math.abs(lastCamera.zoom-1.44)<1e-7,'Rapid zoom clicks accumulate their targets');
controller.sync('japan',false);settle();const japan=countries.find(c=>c.slug==='japan');assert.ok(Math.abs(lastCamera.longitude-japan.longitude)<1e-7);assert.equal(lastAppearance.selected,japan.index);assert.equal(lastAppearance.density,false);
controller.sync('canada',false);tick(200);assert.ok(lastAppearance.selectionMix>0&&lastAppearance.selectionMix<1,'Selection colour blends while flying');
controller.sync('germany',false);settle();assert.ok(Math.abs(lastCamera.longitude-germany.longitude)<1e-7,'A new selection interrupts the old flight and reaches the latest destination');
controller.sync('japan',false);tick(100);event('wheel',{deltaX:35,deltaY:0,deltaMode:0,ctrlKey:false});settle();assert.notEqual(lastCamera.longitude,japan.longitude,'Trackpad input interrupts a destination flight');
controller.toggleSpin();assert.equal(spinning,true);const spinStart=lastCamera.longitude;tick(16);tick(50);assert.notEqual(lastCamera.longitude,spinStart);
document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));assert.equal(frames.size,0,'Hidden tab stops rendering');
document.hidden=false;document.dispatchEvent(new Event('visibilitychange'));tick();
observers[0]([{isIntersecting:false}]);assert.equal(frames.size,0,'Offscreen globe stops rendering');observers[0]([{isIntersecting:true}]);tick();
preference.matches=true;preference.dispatchEvent(new Event('change'));assert.equal(spinning,false);settle();
controller.toggleSpin();assert.equal(spinning,false,'Reduced motion prevents automatic rotation');
controller.setReducedMotion(false);controller.toggleSpin();assert.equal(spinning,false,'Preview control cannot override the device motion preference');
preference.matches=false;preference.dispatchEvent(new Event('change'));controller.toggleSpin();assert.equal(spinning,true);
controller.setReducedMotion(true);assert.equal(spinning,false,'Preview calm mode stops an active rotation');controller.toggleSpin();assert.equal(spinning,false,'Preview calm mode prevents rotation');
controller.sync('canada',true);tick();assert.ok(Math.abs(lastCamera.longitude-countries.find(c=>c.slug==='canada').longitude)<1e-7,'Reduced-motion travel arrives immediately');
controller.zoom(100);tick();assert.equal(lastCamera.zoom,2.4);controller.zoom(.001);tick();assert.equal(lastCamera.zoom,.85);
event('keydown',{key:'Home'});tick();assert.deepEqual(lastCamera,{longitude:15,latitude:22,zoom:1});
const contextLoss=event('webglcontextlost');assert.equal(contextLoss.defaultPrevented,true);assert.equal(status,'fallback');
event('webglcontextrestored');await Promise.resolve();await Promise.resolve();tick();assert.equal(status,'ready');
controller.dispose();const previousDraws=draws;event('keydown',{key:'+'});tick();assert.equal(draws,previousDraws);assert.equal(frames.size,0);
console.log('PASS: selection vs drag, two-axis trackpad rotation, native pinch in/out, delta modes, two-touch pan/pinch, accumulated zoom, interruptible destination flights, selection blending, page scrolling outside canvas, reduced motion, offscreen suspension and cleanup (mock DOM/renderer).');
