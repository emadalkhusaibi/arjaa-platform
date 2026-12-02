// Original line-art motif inspired by the cover of the LOSS student guide:
// Liverpool's waterfront (Liverpool Wheel, the Three Graces) facing an Omani
// scene (Hajar mountains, mosque, date palms, a Nizwa-style fort), with a dhow
// between them and a ribbon in Oman's colours along the water. Decorative only;
// not an official mark.
import type {ReactNode} from 'react';

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const G=375; // ground / waterline (viewBox 0 0 1200 420)

// Liver bird (simplified, original)
const bird='m0 0c2-4 6-7 11-7l-2 2c5 0 9 2 11 5l-7 0 3 5-6-3-2 6-2-5-5 2 2-4z';

function Clock({cx,cy,r}:{cx:number;cy:number;r:number}){
 return <g>
  <circle cx={cx} cy={cy} r={r}/><circle cx={cx} cy={cy} r={r-3} opacity=".6"/>
  {range(12).map(i=>{const a=i*Math.PI/6,o=r-3,n=r-(i%3===0?8:6);return <path key={i} d={`M${cx+Math.sin(a)*n} ${cy-Math.cos(a)*n}L${cx+Math.sin(a)*o} ${cy-Math.cos(a)*o}`}/>})}
  <path d={`M${cx} ${cy}V${cy-r+9}M${cx} ${cy}l${r*.42} ${r*.22}`}/>
 </g>;
}

/** One Liver Building clock tower, drawn around centre x, base at y. */
function LiverTower({x,y}:{x:number;y:number}){
 const w=56,h=w/2;
 return <g>
  {/* shaft */}
  <path d={`M${x-h} ${y}V${y-78}H${x+h}V${y}`}/>
  <path d={`M${x-h+5} ${y}V${y-74}M${x+h-5} ${y}V${y-74}`} opacity=".55"/>
  {range(3).map(i=><path key={i} d={`M${x-h+10} ${y-12-i*14}h12v-8a6 6 0 0 0-12 0z M${x+h-22} ${y-12-i*14}h12v-8a6 6 0 0 0-12 0z`} opacity=".7"/>)}
  {/* clock stage */}
  <path d={`M${x-h-4} ${y-78}h${w+8}v-6h-${w+8}z`}/>
  <path d={`M${x-h} ${y-84}V${y-132}H${x+h}V${y-84}`}/>
  <Clock cx={x} cy={y-108} r={20}/>
  <path d={`M${x-h-5} ${y-132}h${w+10}v-6h-${w+10}z`}/>
  {/* colonnade drum */}
  <path d={`M${x-h+4} ${y-138}V${y-170}H${x+h-4}V${y-138}`}/>
  {range(7).map(i=><path key={i} d={`M${x-h+9+i*6.3} ${y-140}v-26`} opacity=".75"/>)}
  <path d={`M${x-h+1} ${y-170}h${w-2}v-5h-${w-2}z`}/>
  {/* ribbed dome */}
  <path d={`M${x-h+4} ${y-175}C${x-h+4} ${y-205} ${x-8} ${y-218} ${x} ${y-222}C${x+8} ${y-218} ${x+h-4} ${y-205} ${x+h-4} ${y-175}`}/>
  {[-14,-6,6,14].map(d=><path key={d} d={`M${x+d} ${y-175}Q${x+d*.55} ${y-206} ${x} ${y-221}`} opacity=".6"/>)}
  {/* lantern + bird */}
  <path d={`M${x-6} ${y-222}v-14h12v14M${x-8} ${y-236}h16M${x} ${y-236}v-6`}/>
  <path d={bird} transform={`translate(${x-9} ${y-246})`} className="sky-fill"/>
 </g>;
}

function Windows({x,y,cols,rows,dx,dy,w=6,h=8,arch=false}:{x:number;y:number;cols:number;rows:number;dx:number;dy:number;w?:number;h?:number;arch?:boolean}){
 return <g className="sky-win">{range(rows).map(r=>range(cols).map(c=>arch
  ?<path key={`${r}-${c}`} d={`M${x+c*dx} ${y+r*dy+h}v-${h-w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z`}/>
  :<rect key={`${r}-${c}`} x={x+c*dx} y={y+r*dy} width={w} height={h} rx="1"/>))}</g>;
}

function Palm({x,lean=1,h=92}:{x:number;lean?:number;h?:number}){
 const top={x:x+lean*14,y:G-h};
 const fronds:[number,number][]=[[-40,10],[-30,-14],[-12,-26],[14,-24],[34,-10],[42,14],[-22,22],[24,24]];
 return <g>
  <path d={`M${x-4} ${G}Q${x+lean*4} ${G-h/2} ${top.x-2} ${top.y}M${x+4} ${G}Q${x+lean*10} ${G-h/2} ${top.x+2} ${top.y}`}/>
  {range(9).map(i=>{const t=(i+1)/10,px=x+(top.x-x)*t+lean*3*Math.sin(t*3),py=G-h*t;return <path key={i} d={`M${px-4} ${py}l8 -3`} opacity=".6"/>})}
  {fronds.map(([dx,dy],i)=><path key={i} d={`M${top.x} ${top.y}q${dx*.5} ${dy-16} ${dx} ${dy}`}/>)}
  <path d={`M${top.x-5} ${top.y+4}q5 8 10 0`} className="sky-fill"/>
 </g>;
}

/** Omani stepped merlons along a wall top from x1 to x2 at height y. */
function Merlons({x1,x2,y,size=10}:{x1:number;x2:number;y:number;size?:number}){
 const n=Math.floor((x2-x1)/(size*1.6));const step=(x2-x1)/n;
 return <path d={`M${x1} ${y}`+range(n).map(i=>{const a=x1+i*step+step*.18,b=a+size;return `H${a}v-${size*.45}h${size*.18}v-${size*.4}h${size*.64}v${size*.4}h${size*.18}v${size*.45}H${b}`}).join('')+`H${x2}`}/>;
}

function Group({children,className}:{children:ReactNode;className?:string}){return <g className={className}>{children}</g>}

export type SkylineCity='liverpool'|'manchester'|'london'|'auckland'|'hamilton';
export type SkylineSpot='wheel'|'liver'|'cunard'|'port'|'beetham'|'townhall'|'library'|'tram'|'eye'|'bigben'|'stpauls'|'shard'|'towerbridge'|'onetreehill'|'skytower'|'yacht'|'harbourbridge'|'balloon'|'gardens'|'claudelands'|'dhow'|'mosque'|'fort';
type Side={active:SkylineSpot|null};
const on=(active:SkylineSpot|null,id:SkylineSpot)=>active===id?'is-on':undefined;

/** Liverpool waterfront: the Wheel and the Three Graces. */
function LiverpoolSide({active}:Side){
 return <>
   {/* Liverpool Wheel */}
   <g data-spot="wheel" className={on(active,'wheel')}>
    <circle cx="96" cy={G-122} r="84"/><circle cx="96" cy={G-122} r="76" opacity=".55"/><circle cx="96" cy={G-122} r="9"/>
    {range(24).map(i=>{const a=i*Math.PI/12;return <path key={i} d={`M${96+Math.cos(a)*9} ${G-122+Math.sin(a)*9}L${96+Math.cos(a)*76} ${G-122+Math.sin(a)*76}`} opacity=".5"/>})}
    {range(24).map(i=>{const a=i*Math.PI/12+.13;return <rect key={i} x={96+Math.cos(a)*86-3.5} y={G-122+Math.sin(a)*86-3} width="7" height="6" rx="2" className="sky-fill"/>})}
    <path d={`M96 ${G-122}L52 ${G}M96 ${G-122}L140 ${G}M70 ${G-50}h52`}/>
   </g>

   {/* Royal Liver Building */}
   <g data-spot="liver" className={on(active,'liver')}>
    <path d={`M196 ${G}V${G-128}H420V${G}`}/>
    <path d={`M190 ${G-128}h236v-7h-236z`}/>
    <path d={`M196 ${G-30}H420M196 ${G-34}H420`} opacity=".5"/>
    <Windows x={206} y={G-118} cols={18} rows={6} dx={11.8} dy={14} w={5} h={8} arch/>
    {range(5).map(i=><path key={i} d={`M${240+i*34} ${G-135}v-10h22v10`} opacity=".7"/>)}
    <path d={`M290 ${G}v-22a18 18 0 0 1 36 0v22`}/>
    {[232,384].map(x=><g key={x} transform={`translate(${x} ${G-135}) scale(.86) translate(${-x} ${-(G-135)})`}><LiverTower x={x} y={G-135}/></g>)}
   </g>

   {/* Cunard Building */}
   <g data-spot="cunard" className={on(active,'cunard')}>
    <path d={`M440 ${G}V${G-118}H548V${G}`}/>
    <path d={`M435 ${G-118}h118v-6h-118zM440 ${G-40}H548`}/>
    <Windows x={450} y={G-110} cols={8} rows={5} dx={12.4} dy={14} w={5} h={8}/>
    {range(6).map(i=><path key={i} d={`M440 ${G-6-i*6}H548`} opacity=".3"/>)}
    <path d={`M486 ${G}v-20a8 8 0 0 1 16 0v20`}/>
   </g>

   {/* Port of Liverpool Building */}
   <g data-spot="port" className={on(active,'port')}>
    <path d={`M566 ${G}V${G-100}H678V${G}`}/>
    <path d={`M561 ${G-100}h122v-6h-122z`}/>
    <Windows x={576} y={G-92} cols={8} rows={5} dx={12.6} dy={15} w={5} h={9} arch/>
    <path d={`M600 ${G-106}v-22h44v22`}/>
    {range(6).map(i=><path key={i} d={`M${604+i*7} ${G-108}v-16`} opacity=".7"/>)}
    <path d={`M598 ${G-128}C598 ${G-162} 612 ${G-176} 622 ${G-178}C632 ${G-176} 646 ${G-162} 646 ${G-128}`}/>
    {[-12,-4,4,12].map(d=><path key={d} d={`M${622+d} ${G-128}Q${622+d*.5} ${G-160} 622 ${G-177}`} opacity=".6"/>)}
    <path d={`M618 ${G-178}v-10h8v10M622 ${G-188}v-6`}/>
    {[566,678].map(cx=><path key={cx} d={`M${cx-9} ${G-106}v-16h18v16M${cx-9} ${G-122}q9-16 18 0M${cx} ${G-130}v-4`}/>)}
   </g>

 </>;
}

/** Manchester: Beetham Tower, the Town Hall clock tower, Central Library's rotunda and a Metrolink tram on a Castlefield-style viaduct. */
function ManchesterSide({active}:Side){
 const bx=58,townX=270,libX=500;
 return <>
  {/* Beetham Tower */}
  <g data-spot="beetham" className={on(active,'beetham')}>
   <path d={`M${bx-20} ${G}V${G-190}H${bx+20}V${G}`}/>
   <path d={`M${bx-24} ${G-190}V${G-300}H${bx+30}V${G-190}Z`}/>
   <path d={`M${bx+30} ${G-300}v-22l-6 0v22`}/>
   {range(13).map(i=><path key={i} d={`M${bx-20} ${G-12-i*14}H${bx+20}`} opacity=".3"/>)}
   {range(10).map(i=><path key={i} d={`M${bx-24} ${G-198-i*10.5}H${bx+30}`} opacity=".35"/>)}
   {[-10,0,10].map(d=><path key={d} d={`M${bx+d} ${G}V${G-188}`} opacity=".25"/>)}
   {[-12,3,18].map(d=><path key={d} d={`M${bx+d} ${G-192}V${G-298}`} opacity=".25"/>)}
  </g>

  {/* Manchester Town Hall */}
  <g data-spot="townhall" className={on(active,'townhall')}>
   <path d={`M120 ${G}V${G-104}H420V${G}`}/>
   {/* gables and pinnacles along the roofline */}
   {[150,200,340,390].map(x=><path key={x} d={`M${x-18} ${G-104}L${x} ${G-128}L${x+18} ${G-104}M${x} ${G-128}v-8`}/>)}
   {[120,232,308,420].map(x=><path key={x} d={`M${x-4} ${G-104}v-20l4-8 4 8v20`}/>)}
   <Windows x={130} y={G-92} cols={22} rows={4} dx={12.8} dy={20} w={5} h={11} arch/>
   <path d={`M120 ${G-22}H420`} opacity=".45"/>
   <path d={`M${townX-14} ${G}v-26a14 14 0 0 1 28 0v26`}/>
   {/* clock tower */}
   <path d={`M${townX-20} ${G-104}V${G-246}H${townX+20}V${G-104}`}/>
   {range(3).map(i=><path key={i} d={`M${townX-8} ${G-120-i*24}v-12a8 8 0 0 1 16 0v12z`} opacity=".7"/>)}
   <Clock cx={townX} cy={G-200} r={14}/>
   <path d={`M${townX-24} ${G-224}h48v-6h-48z`}/>
   <path d={`M${townX-20} ${G-230}V${G-262}H${townX+20}V${G-230}`}/>
   {[-12,-4,4,12].map(d=><path key={d} d={`M${townX+d-3} ${G-234}v-18a3 3 0 0 1 6 0v18`} opacity=".7"/>)}
   <path d={`M${townX-24} ${G-262}h48v-5h-48z`}/>
   <path d={`M${townX-20} ${G-267}L${townX} ${G-336}L${townX+20} ${G-267}`}/>
   <path d={`M${townX-10} ${G-267}L${townX} ${G-320}M${townX+10} ${G-267}L${townX} ${G-320}`} opacity=".5"/>
   {[-22,22].map(d=><path key={d} d={`M${townX+d-3} ${G-262}v-14l3-9 3 9v14`}/>)}
   <path d={`M${townX} ${G-336}v-8`}/>
  </g>

  {/* Central Library rotunda */}
  <g data-spot="library" className={on(active,'library')}>
   <path d={`M${libX-62} ${G}V${G-18}H${libX+62}V${G}`}/>
   <path d={`M${libX-54} ${G-18}V${G-112}H${libX+54}V${G-18}`}/>
   <Windows x={libX-48} y={G-104} cols={9} rows={1} dx={11} dy={0} w={5} h={12} arch/>
   <path d={`M${libX-58} ${G-112}h116v-6h-116z`}/>
   <path d={`M${libX-54} ${G-118}C${libX-50} ${G-146} ${libX-22} ${G-158} ${libX} ${G-158}C${libX+22} ${G-158} ${libX+50} ${G-146} ${libX+54} ${G-118}`}/>
   {[-30,-12,12,30].map(d=><path key={d} d={`M${libX+d} ${G-118}Q${libX+d*.6} ${G-148} ${libX} ${G-157}`} opacity=".5"/>)}
   <path d={`M${libX-6} ${G-158}v-10h12v10M${libX} ${G-168}v-6`}/>
   {/* portico */}
   <path d={`M${libX-34} ${G-18}V${G-80}H${libX+34}V${G-18}`}/>
   <path d={`M${libX-38} ${G-80}h76v-6h-76z`}/>
   {range(6).map(i=><path key={i} d={`M${libX-28+i*11.2} ${G-20}V${G-78}`}/>)}
  </g>

  {/* Metrolink tram on a brick viaduct */}
  <g data-spot="tram" className={on(active,'tram')}>
   <path d={`M572 ${G-48}H688M572 ${G-42}H688`}/>
   {range(3).map(i=><path key={i} d={`M${574+i*38} ${G}V${G-24}a16 16 0 0 1 32 0V${G}`}/>)}
   {range(4).map(i=><path key={i} d={`M${572+i*38} ${G}V${G-42}`} opacity=".6"/>)}
   <path d={`M586 ${G-48}v-30q0-6 6-6h78q8 0 12 8l4 28`}/>
   <Windows x={592} y={G-76} cols={7} rows={1} dx={11} dy={0} w={7} h={11}/>
   <path d={`M590 ${G-56}H684`} opacity=".5"/>
   <path d={`M630 ${G-84}l-8-16h22l-8 16M622 ${G-100}H650`}/>
   <path d={`M566 ${G-100}H694`} opacity=".4"/>
  </g>
 </>;
}

/** London: the Eye, Elizabeth Tower and Parliament, St Paul's, The Shard and Tower Bridge. */
function LondonSide({active}:Side){
 const ex=64,ey=G-96,bx=212;
 return <>
  {/* London Eye */}
  <g data-spot="eye" className={on(active,'eye')}>
   <circle cx={ex} cy={ey} r="66"/><circle cx={ex} cy={ey} r="60" opacity=".5"/><circle cx={ex} cy={ey} r="7"/>
   {range(20).map(i=>{const a=i*Math.PI/10;return <path key={i} d={`M${ex+Math.cos(a)*7} ${ey+Math.sin(a)*7}L${ex+Math.cos(a)*60} ${ey+Math.sin(a)*60}`} opacity=".45"/>})}
   {range(16).map(i=>{const a=i*Math.PI/8+.2;return <ellipse key={i} cx={ex+Math.cos(a)*70} cy={ey+Math.sin(a)*70} rx="4.5" ry="3" className="sky-fill"/>})}
   <path d={`M${ex} ${ey}L${ex+46} ${G}M${ex} ${ey}L${ex+30} ${G}`}/>
  </g>

  {/* Elizabeth Tower (Big Ben) and the Houses of Parliament */}
  <g data-spot="bigben" className={on(active,'bigben')}>
   <path d={`M150 ${G}V${G-70}H372V${G}`}/>
   {range(10).map(i=><path key={i} d={`M${244+i*12.5} ${G-70}v-10l3-5 3 5v10`} opacity=".8"/>)}
   <Windows x={156} y={G-60} cols={17} rows={3} dx={12.8} dy={18} w={4} h={11} arch/>
   <path d={`M318 ${G-70}V${G-126}H346V${G-70}M314 ${G-126}h36l-4-8h-28zM332 ${G-134}v-12`}/>
   {/* tower */}
   <path d={`M${bx-16} ${G}V${G-176}H${bx+16}V${G}`}/>
   {range(6).map(i=><path key={i} d={`M${bx-10} ${G-20-i*24}v-14M${bx} ${G-20-i*24}v-14M${bx+10} ${G-20-i*24}v-14`} opacity=".6"/>)}
   <path d={`M${bx-20} ${G-176}h40v-6h-40z`}/>
   <path d={`M${bx-18} ${G-182}V${G-222}H${bx+18}V${G-182}`}/>
   <Clock cx={bx} cy={G-202} r={14}/>
   <path d={`M${bx-21} ${G-222}h42v-5h-42z`}/>
   <path d={`M${bx-16} ${G-227}V${G-246}H${bx+16}V${G-227}`}/>
   {[-10,-3,4,11].map(d=><path key={d} d={`M${bx+d-2} ${G-230}v-12a2 2 0 0 1 4 0v12`} opacity=".7"/>)}
   <path d={`M${bx-19} ${G-246}L${bx} ${G-268}L${bx+19} ${G-246}`}/>
   <path d={`M${bx-7} ${G-262}h14l-7 0M${bx-5} ${G-262}L${bx} ${G-300}L${bx+5} ${G-262}`}/>
   <path d={`M${bx} ${G-300}v-8`}/>
  </g>

  {/* St Paul's Cathedral */}
  <g data-spot="stpauls" className={on(active,'stpauls')}>
   <path d={`M394 ${G}V${G-52}H498V${G}`}/>
   {range(8).map(i=><path key={i} d={`M${400+i*12.6} ${G-4}V${G-46}`} opacity=".6"/>)}
   <path d={`M390 ${G-52}h112v-6h-112z`}/>
   <path d={`M418 ${G-58}V${G-92}H474V${G-58}`}/>
   {range(7).map(i=><path key={i} d={`M${422+i*8} ${G-60}V${G-90}`} opacity=".7"/>)}
   <path d={`M414 ${G-92}h64v-5h-64z`}/>
   <path d={`M420 ${G-97}C420 ${G-132} 436 ${G-146} 446 ${G-147}C456 ${G-146} 472 ${G-132} 472 ${G-97}`}/>
   {[-16,-6,6,16].map(d=><path key={d} d={`M${446+d} ${G-97}Q${446+d*.55} ${G-132} 446 ${G-146}`} opacity=".55"/>)}
   <path d={`M441 ${G-147}v-14h10v14M446 ${G-161}v-12`}/><circle cx="446" cy={G-176} r="3" className="sky-fill"/>
   {[400,492].map(x=><path key={x} d={`M${x-7} ${G-58}v-36h14v36M${x-7} ${G-94}q7-14 14 0M${x} ${G-104}v-6`}/>)}
  </g>

  {/* The Shard */}
  <g data-spot="shard" className={on(active,'shard')}>
   <path d={`M508 ${G}L538 ${G-296}L568 ${G}`}/>
   <path d={`M538 ${G-296}L531 ${G-262}M538 ${G-296}L546 ${G-258}`} opacity=".7"/>
   <path d={`M523 ${G}L538 ${G-250}M553 ${G}L540 ${G-240}`} opacity=".4"/>
   {range(14).map(i=>{const y=G-14-i*18,k=(G-y)/296*30;return <path key={i} d={`M${508+k} ${y}H${568-k}`} opacity=".25"/>})}
  </g>

  {/* Tower Bridge */}
  <g data-spot="towerbridge" className={on(active,'towerbridge')}>
   <path d={`M578 ${G-40}H692`}/>
   {[598,660].map(x=><g key={x}>
    <path d={`M${x-12} ${G}V${G-112}H${x+12}V${G}`}/>
    <path d={`M${x-12} ${G-112}L${x} ${G-136}L${x+12} ${G-112}`}/>
    {[-12,12].map(d=><path key={d} d={`M${x+d-2} ${G-112}v-14l2-5 2 5v14`}/>)}
    <path d={`M${x-6} ${G-58}v-30a6 6 0 0 1 12 0v30`} opacity=".7"/>
   </g>)}
   <path d={`M610 ${G-98}H648M610 ${G-92}H648`}/>
   {range(5).map(i=><path key={i} d={`M${613+i*8} ${G-98}v6`} opacity=".6"/>)}
   <path d={`M586 ${G-104}Q580 ${G-62} 578 ${G-40}M672 ${G-104}Q680 ${G-62} 692 ${G-40}`}/>
   <path d={`M610 ${G-40}Q629 ${G-56} 648 ${G-40}`} opacity=".7"/>
  </g>
 </>;
}

/** Auckland: One Tree Hill, the city centre and Sky Tower, a yacht in the City of Sails, Rangitoto and the Harbour Bridge. */
function AucklandSide({active}:Side){
 const tx=232; // Sky Tower centre
 const bx0=448,bx1=628,bridgeY=G-44; // truss span of the Harbour Bridge
 const chord=(x:number)=>{const t=(x-bx0)/(bx1-bx0);return bridgeY-200*t*(1-t)};
 const n=12,step=(bx1-bx0)/n;
 return <>
  {/* Rangitoto, the island volcano, far across the harbour */}
  <path className="sky-far" d={`M372 ${G-8}L470 ${G-52}Q520 ${G-78} 548 ${G-80}L566 ${G-84}L586 ${G-80}Q614 ${G-76} 650 ${G-52}L700 ${G-30}`}/>

  {/* One Tree Hill (Maungakiekie) and its obelisk */}
  <g data-spot="onetreehill" className={on(active,'onetreehill')}>
   <path d={`M0 ${G-10}C22 ${G-30} 34 ${G-64} 58 ${G-68}C82 ${G-66} 100 ${G-40} 122 ${G-8}`}/>
   <path d={`M14 ${G-20}q12-8 22-6M88 ${G-30}q10 2 18 10`} opacity=".45"/>
   <path d={`M47 ${G-66}h22v-12h-22z`}/>
   <path d={`M51 ${G-78}L55 ${G-162}L58 ${G-172}L61 ${G-162}L65 ${G-78}`}/>
   <path d={`M53 ${G-108}h10M54 ${G-136}h8`} opacity=".55"/>
   <path d={`M100 ${G-26}v-22M100 ${G-40}l-8-8M100 ${G-44}l7-9M100 ${G-34}l9-4`} opacity=".7"/>
  </g>

  {/* City centre towers */}
  <g opacity=".85">
   {([[130,168,128],[172,204,176],[262,298,150],[302,334,104]] as const).map(([x1,x2,h])=><g key={x1}>
    <path d={`M${x1} ${G}V${G-h}H${x2}V${G}`}/>
    <Windows x={x1+5} y={G-h+8} cols={Math.floor((x2-x1-6)/8)} rows={Math.floor((h-16)/14)} dx={8} dy={14} w={4} h={7}/>
   </g>)}
   <path d={`M188 ${G-176}v-14M280 ${G-150}l0-10`} opacity=".7"/>
  </g>

  {/* Sky Tower */}
  <g data-spot="skytower" className={on(active,'skytower')}>
   <path d={`M${tx-16} ${G}L${tx-7} ${G-208}M${tx+16} ${G}L${tx+7} ${G-208}`}/>
   <path d={`M${tx-24} ${G}L${tx-12} ${G-60}M${tx+24} ${G}L${tx+12} ${G-60}`} opacity=".7"/>
   {range(9).map(i=>{const y=G-20-i*21,k=16-(G-y)/208*9;return <path key={i} d={`M${tx-k} ${y}H${tx+k}`} opacity=".3"/>})}
   <path d={`M${tx-7} ${G-208}L${tx-24} ${G-216}H${tx+24}L${tx+7} ${G-208}`}/>
   <path d={`M${tx-26} ${G-216}V${G-228}H${tx+26}V${G-216}`}/>
   <Windows x={tx-22} y={G-225} cols={8} rows={1} dx={5.6} dy={0} w={3} h={6}/>
   <path d={`M${tx-30} ${G-228}H${tx+30}L${tx+26} ${G-238}H${tx-26}Z`}/>
   <path d={`M${tx-22} ${G-238}V${G-248}H${tx+22}V${G-238}`}/>
   <path d={`M${tx-22} ${G-248}L${tx-12} ${G-258}H${tx+12}L${tx+22} ${G-248}`}/>
   <path d={`M${tx-6} ${G-258}V${G-274}H${tx+6}V${G-258}M${tx-8} ${G-268}h16`}/>
   <path d={`M${tx-3} ${G-274}L${tx-1} ${G-338}M${tx+3} ${G-274}L${tx+1} ${G-338}`}/>
   {range(4).map(i=><path key={i} d={`M${tx-3+i*.4} ${G-286-i*12}h${6-i*.8}`} opacity=".6"/>)}
   <path d={`M${tx} ${G-338}v-8`}/>
  </g>

  {/* A yacht: Auckland is the City of Sails */}
  <g data-spot="yacht" className={on(active,'yacht')}>
   <path d={`M326 ${G+2}Q348 ${G+12} 376 ${G-2}H324z`}/>
   <path d={`M350 ${G-2}V${G-96}`}/>
   <path d={`M352 ${G-92}L352 ${G-8}L382 ${G-10}Z`}/>
   <path d={`M348 ${G-86}L326 ${G-8}H346`}/>
   <path d={`M352 ${G-60}L370 ${G-30}`} opacity=".4"/>
  </g>

  {/* Auckland Harbour Bridge */}
  <g data-spot="harbourbridge" className={on(active,'harbourbridge')}>
   <path d={`M382 ${bridgeY}H690M382 ${bridgeY+6}H690`}/>
   {[400,424,666,686].map(x=><path key={x} d={`M${x-3} ${G}V${bridgeY+6}M${x+3} ${G}V${bridgeY+6}`}/>)}
   {[bx0,bx1].map(x=><path key={x} d={`M${x-5} ${G}V${bridgeY+6}M${x+5} ${G}V${bridgeY+6}M${x-8} ${G-8}h16`}/>)}
   <path d={`M${bx0} ${bridgeY}`+range(n+1).map(i=>{const x=bx0+i*step;return `L${x} ${chord(x)}`}).join('')}/>
   {range(n).map(i=>{const x=bx0+i*step,x2=x+step;return <path key={i} d={`M${x} ${bridgeY}V${chord(x)}M${x} ${i%2?chord(x):bridgeY}L${x2} ${i%2?bridgeY:chord(x2)}`} opacity=".6"/>})}
   <path d={`M${bx1} ${bridgeY}V${chord(bx1)}`} opacity=".6"/>
   {range(8).map(i=><path key={i} d={`M${384+i*8} ${bridgeY+3}h4M${632+i*7} ${bridgeY+3}h3`} opacity=".35"/>)}
  </g>
 </>;
}

/** One hot-air balloon: envelope with gores, basket and ropes. */
function Balloon({x,y,r}:{x:number;y:number;r:number}){
 const k=r*.42;
 return <g>
  <path d={`M${x-k} ${y+r*.92}C${x-r*1.15} ${y+r*.3} ${x-r*1.05} ${y-r} ${x} ${y-r}C${x+r*1.05} ${y-r} ${x+r*1.15} ${y+r*.3} ${x+k} ${y+r*.92}Z`}/>
  {[-.55,0,.55].map(f=><path key={f} d={`M${x+f*k} ${y+r*.92}Q${x+f*r*1.3} ${y-r*.1} ${x} ${y-r}`} opacity=".55"/>)}
  <path d={`M${x-r*.98} ${y}Q${x} ${y+r*.22} ${x+r*.98} ${y}`} opacity=".45"/>
  <path d={`M${x-k} ${y+r*.92}L${x-r*.22} ${y+r*1.4}M${x+k} ${y+r*.92}L${x+r*.22} ${y+r*1.4}`} opacity=".7"/>
  <path d={`M${x-r*.24} ${y+r*1.4}h${r*.48}v${r*.3}h-${r*.48}z`} className="sky-fill"/>
 </g>;
}

/** Hamilton: balloons over the Waikato, Hamilton Gardens, the city and Claudelands Bridge over the Waikato River. */
function HamiltonSide({active}:Side){
 const deck=G-66,b0=430,b1=690;
 const arch=(x:number,x0:number,x1:number)=>{const t=(x-x0)/(x1-x0);return G-6-(G-6-deck)*4*t*(1-t)};
 const spans:[number,number][]=[[b0,560],[560,690]];
 return <>
  {/* Mount Pirongia, far to the west */}
  <path className="sky-far" d={`M0 ${G-30}L60 ${G-62}L120 ${G-96}L150 ${G-104}L184 ${G-92}L250 ${G-60}L330 ${G-34}L420 ${G-20}`}/>

  {/* Balloons over Waikato */}
  <g data-spot="balloon" className={on(active,'balloon')}>
   <Balloon x={118} y={G-262} r={30}/>
   <Balloon x={310} y={G-300} r={19}/>
   <Balloon x={392} y={G-226} r={13}/>
  </g>

  {/* Hamilton Gardens: a domed pavilion between clipped hedges and trees */}
  <g data-spot="gardens" className={on(active,'gardens')}>
   <path d={`M20 ${G}V${G-14}H200V${G}`}/>
   {range(9).map(i=><path key={i} d={`M${24+i*20} ${G-14}q8-12 16 0`} opacity=".7"/>)}
   <path d={`M70 ${G-14}V${G-82}H150V${G-14}`}/>
   {range(4).map(i=><path key={i} d={`M${80+i*20} ${G-14}v-48`} opacity=".75"/>)}
   {range(3).map(i=><path key={i} d={`M${80+i*20} ${G-62}a10 10 0 0 1 20 0`} opacity=".75"/>)}
   <path d={`M66 ${G-82}h88v-6h-88z`}/>
   <path d={`M84 ${G-88}C84 ${G-118} 104 ${G-132} 110 ${G-140}C116 ${G-132} 136 ${G-118} 136 ${G-88}`}/>
   <path d={`M110 ${G-140}v-10`}/><circle cx="110" cy={G-153} r="3" className="sky-fill"/>
   {[66,154].map(x=><path key={x} d={`M${x-6} ${G-88}v-18l6-10 6 10v18`}/>)}
   {[38,182].map(x=><g key={x}><path d={`M${x} ${G-14}v-26`}/><path d={`M${x-16} ${G-42}c0-22 32-22 32 0c0 10-32 10-32 0z`}/></g>)}
  </g>

  {/* City centre */}
  <g opacity=".85">
   {([[222,256,118],[262,292,150],[300,336,96]] as const).map(([x1,x2,h])=><g key={x1}>
    <path d={`M${x1} ${G}V${G-h}H${x2}V${G}`}/>
    <Windows x={x1+5} y={G-h+8} cols={Math.floor((x2-x1-6)/8)} rows={Math.floor((h-16)/14)} dx={8} dy={14} w={4} h={7}/>
   </g>)}
   <path d={`M277 ${G-150}v-12`} opacity=".7"/>
  </g>

  {/* Willow on the riverbank */}
  <g>
   <path d={`M372 ${G}q2-26-2-50M371 ${G-34}q-10-8-18-8M372 ${G-40}q10-10 20-10`}/>
   <path d={`M338 ${G-36}C338 ${G-70} 354 ${G-80} 370 ${G-80}C386 ${G-80} 402 ${G-70} 402 ${G-36}`}/>
   {range(11).map(i=>{const x=342+i*5.8,top=G-36-Math.sin(Math.PI*(i+.5)/11)*40;return <path key={i} d={`M${x} ${top}q${i<5?-3:3} ${(G-12-top)/2} ${i<5?-1:1} ${G-12-top-(i%3)*5}`} opacity=".55"/>})}
  </g>

  {/* Claudelands Bridge: steel arches under the deck, across the Waikato River */}
  <g data-spot="claudelands" className={on(active,'claudelands')}>
   <path d={`M404 ${deck}H704M404 ${deck-6}H704`}/>
   {range(16).map(i=><path key={i} d={`M${410+i*18.5} ${deck-6}v-10`} opacity=".55"/>)}
   <path d={`M404 ${deck-16}H704`} opacity=".55"/>
   {spans.map(([x0,x1])=>{const n=8,st=(x1-x0)/n;return <g key={x0}>
    <path d={`M${x0} ${G-6}`+range(n+1).map(i=>{const x=x0+i*st;return `L${x} ${arch(x,x0,x1)}`}).join('')}/>
    {range(n-1).map(i=>{const x=x0+(i+1)*st;return <path key={i} d={`M${x} ${arch(x,x0,x1)}V${deck}`} opacity=".7"/>})}
   </g>})}
   {[b0,560,b1].map(x=><path key={x} d={`M${x-7} ${G}V${G-10}H${x+7}V${G}`}/>)}
   <path d={`M404 ${deck}V${G}M418 ${deck}V${G}`} opacity=".6"/>
  </g>
 </>;
}

export function SocietySkyline({className='',active=null,city='liverpool'}:{className?:string;active?:SkylineSpot|null;city?:SkylineCity}){
 return <svg className={`soc-skyline ${className}${active?' has-active':''}`} viewBox="0 22 1200 378" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
  <Group className="sky-line">
   {/* Hajar mountains behind the Omani scene */}
   <path className="sky-far" d={`M640 ${G-40}L690 ${G-92}L716 ${G-70}L760 ${G-128}L800 ${G-86}L842 ${G-150}L880 ${G-112}L930 ${G-168}L985 ${G-118}L1030 ${G-152}L1080 ${G-104}L1130 ${G-136}L1200 ${G-80}`}/>
   <path className="sky-far" d={`M760 ${G-128}l-10 22 14-6M930 ${G-168}l-12 26 16-8M1030 ${G-152}l-9 20 12-6`} opacity=".7"/>

   {city==='manchester'?<ManchesterSide active={active}/>:city==='london'?<LondonSide active={active}/>:city==='auckland'?<AucklandSide active={active}/>:city==='hamilton'?<HamiltonSide active={active}/>:<LiverpoolSide active={active}/>}

   {/* Dhow between the two shores */}
   <g data-spot="dhow" className={active==='dhow'?'is-on':undefined}>
    <path d={`M704 ${G+6}C716 ${G+20} 770 ${G+20} 790 ${G+4}L796 ${G-4}H698z`}/>
    <path d={`M744 ${G-4}V${G-96}M744 ${G-94}L700 ${G-20}Q740 ${G-16} 786 ${G-26}Z`}/>
    <path d={`M744 ${G-94}Q770 ${G-60} 786 ${G-26}`} opacity=".6"/>
    {range(4).map(i=><path key={i} d={`M${716+i*8} ${G-30-i*14}L${744} ${G-30-i*14+4}`} opacity=".45"/>)}
   </g>

   {/* Mosque */}
   <g data-spot="mosque" className={active==='mosque'?'is-on':undefined}>
    <path d={`M806 ${G}V${G-60}H900V${G}`}/>
    <Merlons x1={806} x2={900} y={G-60} size={8}/>
    <path d={`M826 ${G-60}v-16h54v16M826 ${G-76}C826 ${G-112} 846 ${G-126} 853 ${G-128}C860 ${G-126} 880 ${G-112} 880 ${G-76}`}/>
    <path d={`M853 ${G-128}v-12`}/><path d={`M849 ${G-146}a5 5 0 1 0 7 6a4 4 0 1 1-7-6z`} className="sky-fill"/>
    {range(4).map(i=><path key={i} d={`M${816+i*22} ${G}v-26q7-12 14 0v26`}/>)}
    {/* minaret */}
    <path d={`M914 ${G}V${G-150}h16V${G}M910 ${G-104}h24M910 ${G-150}h24M916 ${G-150}l6-22 6 22`}/>
    <path d={`M922 ${G-172}v-8`}/><Windows x={919} y={G-140} cols={1} rows={3} dx={0} dy={18} w={6} h={10} arch/>
   </g>
   <Palm x={790} lean={-1} h={98}/>
   <Palm x={948} lean={1} h={84}/>

   {/* Nizwa-style round fort */}
   <g data-spot="fort" className={active==='fort'?'is-on':undefined}>
    <path d={`M968 ${G}L982 ${G-196}H1090L1104 ${G}`}/>
    {range(9).map(i=>{const y=G-22-i*20,k=(G-y)/196*14;return <path key={i} d={`M${968+k} ${y}H${1104-k}`} opacity=".28"/>})}
    <path d={`M976 ${G-196}h120v-8h-120z`}/>
    <Merlons x1={978} x2={1094} y={G-204} size={13}/>
    {range(6).map(i=><path key={i} d={`M${990+i*19} ${G-178}v14`} opacity=".8"/>)}
    {range(4).map(i=><path key={i} d={`M${998+i*22} ${G-120}v12M${1004+i*22} ${G-70}v12`} opacity=".7"/>)}
    <path d={`M1018 ${G}v-40a18 18 0 0 1 36 0v40`}/>
    {range(3).map(r=>range(3).map(c=><circle key={`${r}${c}`} cx={1028+c*8} cy={G-26+r*9} r="1.4" className="sky-fill"/>))}
    <path d={`M1036 ${G-212}V${G-292}`}/>
   </g>
   {/* Walls and corner tower */}
   <g>
    <path d={`M1104 ${G}V${G-92}H1200`}/>
    <Merlons x1={1104} x2={1200} y={G-92} size={10}/>
    <path d={`M1146 ${G-92}V${G-150}h40V${G-92}`}/>
    <Merlons x1={1146} x2={1186} y={G-150} size={9}/>
    <path d={`M1160 ${G-128}v12M1172 ${G-128}v12`} opacity=".8"/>
    <path d={`M1120 ${G}v-26q10-16 20 0v26`}/>
   </g>

   {/* Waterline with reflections */}
   <path d={`M0 ${G}H1200`}/>
   {range(25).map(i=>{const x=12+i*46+(i%3)*9,w=Math.min(14+(i*7)%22,1188-x);return <path key={i} d={`M${x} ${G+8+(i%3)*5}h${w}`} opacity=".4"/>})}
  </Group>

  {/* Omani flag on the fort */}
  <g className="sky-flag" transform={`translate(1036 ${G-292})`}>
   <rect width="44" height="9" className="f-white"/>
   <rect y="9" width="44" height="9" className="f-red"/>
   <rect y="18" width="44" height="9" className="f-green"/>
   <rect width="13" height="27" className="f-red"/>
  </g>

 </svg>;
}

/** Full-bleed ribbon in Oman's colours that runs along the Mersey under the skyline. */
export function SocietyRibbon(){
 return <svg className="soc-ribbon" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <g className="sky-ribbon" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke">
   <path className="f-red-s" d="M0 18C220 -6 380 30 600 14s420-26 600-4" vectorEffect="non-scaling-stroke" pathLength={1}/>
   <path className="f-white-s" d="M0 23C220 -1 380 35 600 19s420-26 600-4" vectorEffect="non-scaling-stroke" pathLength={1}/>
   <path className="f-green-s" d="M0 28C220 4 380 40 600 24s420-26 600-4" vectorEffect="non-scaling-stroke" pathLength={1}/>
  </g>
 </svg>;
}
