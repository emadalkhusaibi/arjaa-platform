'use client';
// Interactive pieces for the rich society page. Every one renders complete,
// readable content on the server; behaviour is layered on after mount and
// respects prefers-reduced-motion.
import {useEffect,useRef,useState,useSyncExternalStore,type ReactNode,type RefObject} from 'react';
import {Check,Copy,MapPin,X} from 'lucide-react';
import {useLang} from './shell';
import {SocietySkyline,type SkylineCity,type SkylineSpot} from './society-skyline';
import type {Bilingual} from '@/lib/society-profiles/types';

const reduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Skyline with landmark hotspots ---------- */
type Spot={id:SkylineSpot;x:number;y:number;name:Bilingual;text:Bilingual};
const omanSpots:Spot[]=[
 {id:'dhow',x:744,y:300,name:{en:'Dhow',ar:'السفينة الشراعية'},text:{en:'Oman’s traditional sailing ship, linking the two shores.',ar:'السفينة العُمانية التقليدية، تصل بين الضفتين.'}},
 {id:'mosque',x:853,y:250,name:{en:'Mosque & minaret',ar:'المسجد والمئذنة'},text:{en:'A reminder of home: the domes and minarets of Oman.',ar:'لمسة من الوطن: قباب عُمان ومآذنها.'}},
 {id:'fort',x:1036,y:178,name:{en:'Omani fort',ar:'القلعة العُمانية'},text:{en:'A round tower in the style of Nizwa Fort, an icon of Omani heritage.',ar:'برج دائري على طراز قلعة نزوى، من أيقونات التراث العُماني.'}},
];
const liverpoolSpots:Spot[]=[
 {id:'wheel',x:96,y:150,name:{en:'Liverpool Wheel',ar:'عجلة ليفربول'},text:{en:'A 60-metre wheel with panoramic views over the city.',ar:'عجلة بارتفاع 60 متراً بإطلالة بانورامية على معالم المدينة.'}},
 {id:'liver',x:308,y:150,name:{en:'Royal Liver Building',ar:'مبنى رويال ليفر'},text:{en:'Its clock towers carry the Liver birds, the city’s symbol and the bird in the LOSS logo.',ar:'تعلو أبراجه طيور الليفر، رمز المدينة والطائر في شعار الجمعية.'}},
 {id:'cunard',x:494,y:262,name:{en:'Cunard Building',ar:'مبنى كونارد'},text:{en:'One of the “Three Graces” on Liverpool’s Pier Head waterfront.',ar:'أحد «المباني الثلاثة» الشهيرة على واجهة بير هيد البحرية.'}},
 {id:'port',x:622,y:200,name:{en:'Port of Liverpool Building',ar:'مبنى ميناء ليفربول'},text:{en:'The domed third Grace, facing the River Mersey.',ar:'ثالث المباني الثلاثة بقبته المطلة على نهر ميرسي.'}},
];
const manchesterSpots:Spot[]=[
 {id:'beetham',x:62,y:128,name:{en:'Beetham Tower',ar:'برج بيثام'},text:{en:'The glass tower with its overhanging upper floors, a landmark of the city skyline.',ar:'البرج الزجاجي بطوابقه العلوية البارزة، من أبرز معالم أفق المدينة.'}},
 {id:'townhall',x:270,y:118,name:{en:'Manchester Town Hall',ar:'مبنى بلدية مانشستر'},text:{en:'The Gothic clock tower on Albert Square, also on the cover of the society’s student guide.',ar:'برج الساعة القوطي في ساحة ألبرت، ويظهر أيضاً على غلاف دليل الطالب الخاص بالجمعية.'}},
 {id:'library',x:500,y:232,name:{en:'Central Library',ar:'المكتبة المركزية'},text:{en:'The domed rotunda on St Peter’s Square, a short walk from the tram.',ar:'المبنى الدائري ذو القبة في ساحة سانت بيترز، على بعد خطوات من الترام.'}},
 {id:'tram',x:640,y:298,name:{en:'Metrolink tram',ar:'ترام Metrolink'},text:{en:'Part of the Bee Network, linking the city with the airport, MediaCityUK and the Trafford Centre.',ar:'جزء من شبكة Bee Network، يربط المدينة بالمطار وMediaCityUK وTrafford Centre.'}},
];
const londonSpots:Spot[]=[
 {id:'eye',x:64,y:236,name:{en:'London Eye',ar:'عين لندن'},text:{en:'A slow 30-minute ride above the Thames with views over Big Ben. Book online; it is cheaper.',ar:'جولة هادئة لمدة 30 دقيقة فوق نهر التايمز بإطلالة على بيغ بن، والحجز أونلاين أرخص.'}},
 {id:'bigben',x:212,y:172,name:{en:'Big Ben & Westminster',ar:'بيغ بن ووستمنستر'},text:{en:'The clock tower also on the association’s logo. Walk across Westminster Bridge for the classic photo.',ar:'برج الساعة الذي يظهر أيضاً في شعار الجمعية. اعبر جسر وستمنستر لالتقاط الصورة الكلاسيكية.'}},
 {id:'stpauls',x:446,y:250,name:{en:'St Paul’s Cathedral',ar:'كاتدرائية القديس بولس'},text:{en:'Wren’s great dome in the City of London.',ar:'قبة رين الشهيرة في حي المال بلندن.'}},
 {id:'shard',x:538,y:200,name:{en:'The Shard',ar:'ذا شارد'},text:{en:'The glass spire by London Bridge, the city’s tallest tower.',ar:'البرج الزجاجي قرب جسر لندن، الأعلى في المدينة.'}},
 {id:'towerbridge',x:629,y:300,name:{en:'Tower Bridge',ar:'جسر البرج'},text:{en:'Next to the Tower of London, which offers a student ticket online.',ar:'بجوار برج لندن الذي يوفر تذكرة طلابية عبر الإنترنت.'}},
];
const aucklandSpots:Spot[]=[
 {id:'onetreehill',x:58,y:238,name:{en:'One Tree Hill (Maungakiekie)',ar:'One Tree Hill ‏(Maungakiekie)'},text:{en:'A volcanic cone and park topped by an obelisk, where OSAA held its 2026 winter gathering.',ar:'مخروط بركاني ومتنزه تعلوه مسلة، وفيه أقامت الجمعية لقاء الشتاء 2026.'}},
 {id:'skytower',x:232,y:126,name:{en:'Sky Tower',ar:'برج سكاي'},text:{en:'At 328 metres, the tallest freestanding structure in the Southern Hemisphere, and on the association’s logo.',ar:'بارتفاع 328 متراً، أعلى منشأة قائمة بذاتها في نصف الكرة الجنوبي، ويظهر في شعار الجمعية.'}},
 {id:'yacht',x:352,y:318,name:{en:'City of Sails',ar:'مدينة الأشرعة'},text:{en:'Auckland’s nickname: the Waitematā Harbour is full of yachts.',ar:'لقب أوكلاند، إذ يمتلئ ميناء Waitematā باليخوت الشراعية.'}},
 {id:'harbourbridge',x:538,y:300,name:{en:'Auckland Harbour Bridge',ar:'جسر ميناء أوكلاند'},text:{en:'Links the city with the North Shore, with Rangitoto island behind. It is on the association’s logo too.',ar:'يربط المدينة بالشاطئ الشمالي وخلفه جزيرة Rangitoto، ويظهر أيضاً في شعار الجمعية.'}},
];
const hamiltonSpots:Spot[]=[
 {id:'balloon',x:118,y:116,name:{en:'Balloons over Waikato',ar:'مناطيد وايكاتو'},text:{en:'Hamilton’s hot-air balloon festival, when balloons fill the sky over the city each autumn.',ar:'مهرجان المناطيد في هاملتون، حين تملأ المناطيد سماء المدينة كل خريف.'}},
 {id:'gardens',x:110,y:268,name:{en:'Hamilton Gardens',ar:'حدائق هاملتون'},text:{en:'Themed gardens from around the world, the city’s best-known sight.',ar:'حدائق بطابع ثقافات مختلفة من أنحاء العالم، أشهر معالم المدينة.'}},
 {id:'claudelands',x:560,y:318,name:{en:'Claudelands Bridge',ar:'جسر كلودلاندز'},text:{en:'A historic steel-arch bridge across the Waikato River, New Zealand’s longest river.',ar:'جسر تاريخي بأقواس فولاذية فوق نهر وايكاتو، أطول أنهار نيوزيلندا.'}},
];
const spotsFor=(city:SkylineCity)=>[...(city==='manchester'?manchesterSpots:city==='london'?londonSpots:city==='auckland'?aucklandSpots:city==='hamilton'?hamiltonSpots:liverpoolSpots),...omanSpots];
// Skyline viewBox is 0 22 1200 378; convert to percentages of the scene box.
const px=(x:number)=>`${x/1200*100}%`,py=(y:number)=>`${(y-22)/378*100}%`;

export function SkylineScene({city='liverpool'}:{city?:SkylineCity}){
 const spots=spotsFor(city);
 const {t,b,lang}=useLang();
 const [active,setActive]=useState<SkylineSpot|null>(null);
 const [pinned,setPinned]=useState(false);
 const box=useRef<HTMLDivElement>(null);
 // Escape or a press outside the scene closes the card. Listeners stay attached so a
 // key pressed right after a tap is never missed.
 useEffect(()=>{
  const close=(e:Event)=>{if(e instanceof KeyboardEvent?e.key==='Escape':!box.current?.contains(e.target as Node)){setActive(null);setPinned(false)}};
  document.addEventListener('pointerdown',close);document.addEventListener('keydown',close);
  return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',close)};
 },[]);
 const spot=spots.find(s=>s.id===active);
 return <div className="soc-scene" dir="ltr" ref={box} onPointerLeave={()=>{if(!pinned)setActive(null)}}>
  <SocietySkyline active={active} city={city}/>
  <div className="soc-spots" role="group" aria-label={t('Explore the skyline','استكشف المعالم')}>
   {spots.map(s=><button key={s.id} type="button" className={'soc-spot'+(active===s.id?' is-on':'')} style={{left:px(s.x),top:py(s.y)}}
    aria-label={b(s.name)} aria-expanded={active===s.id} aria-controls="soc-spot-card"
    onPointerEnter={e=>{if(e.pointerType==='mouse'&&!pinned)setActive(s.id)}}
    // Mouse/touch presses don't move focus: focusing here would scroll the page (html scroll-padding) and swallow the click.
    onMouseDown={e=>e.preventDefault()}
    onFocus={()=>setActive(s.id)} onBlur={()=>{if(!pinned)setActive(null)}}
    onClick={()=>{if(active===s.id&&pinned){setActive(null);setPinned(false)}else{setActive(s.id);setPinned(true)}}}><span aria-hidden="true"/></button>)}
  </div>
  <div id="soc-spot-card" dir={lang==='ar'?'rtl':'ltr'} className={'soc-spot-card'+(spot?' is-open':'')} role="status" aria-live="polite" style={spot?{left:`clamp(130px, ${px(spot.x)}, calc(100% - 130px))`,top:`calc(${py(spot.y)} - 14px)`}:{left:'50%',top:'50%'}}>
   {spot&&<><strong><MapPin size={14} aria-hidden="true"/>{b(spot.name)}</strong><span>{b(spot.text)}</span>{pinned&&<button type="button" className="soc-spot-close" aria-label={t('Close','إغلاق')} onClick={()=>{setActive(null);setPinned(false)}}><X size={14}/></button>}</>}
  </div>
  <p className="soc-scene-hint" aria-hidden="true" dir={lang==='ar'?'rtl':'ltr'}>{t('Tap a landmark to explore','اضغط على أحد المعالم لاستكشافه')}</p>
 </div>;
}

/* ---------- Active section in the nav ---------- */
export function useScrollSpy(ids:string[]){
 const [active,setActive]=useState<string|null>(null);
 useEffect(()=>{
  const els=ids.map(id=>document.getElementById(id)).filter(Boolean) as HTMLElement[];
  if(!els.length)return;
  const pick=()=>{const line=innerHeight*.35;let cur:string|null=null;for(const el of els){if(el.getBoundingClientRect().top<=line)cur=el.id}setActive(cur)};
  pick();addEventListener('scroll',pick,{passive:true});addEventListener('resize',pick);
  return()=>{removeEventListener('scroll',pick);removeEventListener('resize',pick)};
 },[ids.join()]);// eslint-disable-line react-hooks/exhaustive-deps
 return active;
}

/* ---------- Count-up numbers ---------- */
export function CountUp({value}:{value:string}){
 const m=value.match(/^([\d,]+)(.*)$/);
 const target=m?Number(m[1].replace(/,/g,'')):NaN;
 const el=useRef<HTMLElement>(null);
 const [shown,setShown]=useState(value);
 useEffect(()=>{
  // Years stay as they are; only counts animate.
  if(!m||isNaN(target)||reduced()||(target>=1900&&target<=2100))return;
  const node=el.current;if(!node)return;
  let raf=0;
  const io=new IntersectionObserver(([e])=>{
   if(!e.isIntersecting)return;io.disconnect();
   const start=performance.now(),dur=1300;
   const tick=(now:number)=>{const k=Math.min(1,(now-start)/dur),eased=1-Math.pow(1-k,3);setShown(Math.round(target*eased).toLocaleString('en-US')+m[2]);if(k<1)raf=requestAnimationFrame(tick)};
   setShown('0'+m[2]);raf=requestAnimationFrame(tick);
  },{threshold:.6});
  io.observe(node);return()=>{io.disconnect();cancelAnimationFrame(raf)};
 },[value]);// eslint-disable-line react-hooks/exhaustive-deps
 return <strong ref={el} dir="ltr">{shown}</strong>;
}

/* ---------- Live countdown for an event ---------- */
function londonOffsetMinutes(at:Date){
 const name=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',timeZoneName:'shortOffset'}).formatToParts(at).find(p=>p.type==='timeZoneName')?.value??'GMT';
 const mm=name.match(/GMT([+-]\d+)(?::(\d+))?/);return mm?Number(mm[1])*60+Math.sign(Number(mm[1]))*Number(mm[2]??0):0;
}
const subscribeClock=(notify:()=>void)=>{const id=setInterval(notify,30000);return()=>clearInterval(id)};
const clockSnapshot=()=>Math.floor(Date.now()/30000)*30000;
export function EventCountdown({date,time}:{date:string;time?:string}){
 const {t}=useLang();
 // A clock that ticks every 30 s on the client and is absent on the server (no hydration mismatch).
 const now=useSyncExternalStore(subscribeClock,clockSnapshot,()=>null);
 if(now===null||!time)return null;
 const [h,mi]=time.split(':').map(Number),[y,mo,d]=date.split('-').map(Number);
 const guess=Date.UTC(y,mo-1,d,h,mi);const start=guess-londonOffsetMinutes(new Date(guess))*60000;
 const diff=start-now;
 if(diff< -4*3600000)return null;
 let label:string;
 if(diff<=0)label=t('Happening now','جارية الآن');
 else{const mins=Math.round(diff/60000),days=Math.floor(mins/1440),hrs=Math.floor(mins%1440/60),m=mins%60;
  label=days>0?t(`Starts in ${days} d ${hrs} h`,`تبدأ خلال ${days} يوم و${hrs} ساعة`):hrs>0?t(`Starts in ${hrs} h ${m} min`,`تبدأ خلال ${hrs} ساعة و${m} دقيقة`):t(`Starts in ${m} min`,`تبدأ خلال ${m} دقيقة`)}
 return <span className={'soc-countdown'+(diff<=0?' is-live':'')} role="timer" aria-live="off">{label}</span>;
}

/* ---------- Tickable checklist, remembered on this device ---------- */
// Fallback when browser storage is blocked: ticks still work for this visit.
const memory=new Map<string,string>();
const subscribeChecklist=(notify:()=>void)=>{addEventListener('storage',notify);addEventListener('arjaa-checklist',notify);return()=>{removeEventListener('storage',notify);removeEventListener('arjaa-checklist',notify)}};
export function Checklist({id,items}:{id:string;items:Bilingual[]}){
 const {t,b}=useLang();
 const key=`arjaa-society-checklist:${id}`;
 const raw=useSyncExternalStore(subscribeChecklist,()=>{try{return localStorage.getItem(key)??memory.get(key)??'[]'}catch{return memory.get(key)??'[]'}},()=>'[]');
 let saved:unknown=[];try{saved=JSON.parse(raw)}catch{}
 const done=items.map((_,i)=>Array.isArray(saved)&&!!saved[i]);
 const toggle=(i:number)=>{const next=JSON.stringify(done.map((x,j)=>j===i?!x:x));memory.set(key,next);try{localStorage.setItem(key,next)}catch{}window.dispatchEvent(new Event('arjaa-checklist'))};
 const count=done.filter(Boolean).length;
 return <>
  <div className="soc-check-progress"><span>{t(`${count} of ${items.length} done`,`أنجزت ${count} من ${items.length}`)}</span><span className="soc-check-bar" aria-hidden="true"><span style={{transform:`scaleX(${count/items.length})`}}/></span></div>
  <ul className="soc-checks">{items.map((x,i)=><li key={x.en}><button type="button" role="checkbox" aria-checked={done[i]} onClick={()=>toggle(i)}><span className="soc-box" aria-hidden="true">{done[i]&&<Check size={13} strokeWidth={3}/>}</span><span>{b(x)}</span></button></li>)}</ul>
  <p className="soc-check-note">{t('Ticks are saved only on this device.','تُحفظ العلامات على هذا الجهاز فقط.')}</p>
 </>;
}

/* ---------- Copy-to-clipboard ---------- */
export function CopyButton({value,label}:{value:string;label:string}){
 const {t}=useLang();
 const [copied,setCopied]=useState(false);
 return <button type="button" className={'soc-copy'+(copied?' is-done':'')} aria-label={copied?t('Copied','تم النسخ'):t(`Copy ${label}`,`نسخ ${label}`)} onClick={async()=>{try{await navigator.clipboard.writeText(value);setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{}}}>
  {copied?<Check size={16} aria-hidden="true"/>:<Copy size={16} aria-hidden="true"/>}<span className="soc-sr" aria-live="polite">{copied?t('Copied','تم النسخ'):''}</span>
 </button>;
}

/* ---------- Gentle reveal on scroll ---------- */
export function useReveal(root:RefObject<HTMLElement|null>){
 useEffect(()=>{
  const node=root.current;if(!node||reduced()||!('IntersectionObserver' in window))return;
  const items=[...node.querySelectorAll<HTMLElement>('[data-reveal]')].filter(el=>el.getBoundingClientRect().top>innerHeight);
  if(!items.length)return;
  items.forEach(el=>el.classList.add('is-hidden'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('is-hidden');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  items.forEach(el=>io.observe(el));
  return()=>{io.disconnect();items.forEach(el=>el.classList.remove('is-hidden'))};
 },[root]);
}

export function Sr({children}:{children:ReactNode}){return <span className="soc-sr">{children}</span>}
