import {globeRadius,projectGlobe,type GlobeCamera,type GlobeSize} from './globe-math';

export type GlobeLabel={index:number;longitude:number;latitude:number;area:number;width:number;height:number;listed:boolean};
export type PositionedGlobeLabel={index:number;x:number;y:number;emphasized:boolean};
/** Screen-space labels stay on the front hemisphere and yield to more useful names. */
export function layoutGlobeLabels(labels:GlobeLabel[],camera:GlobeCamera,size:GlobeSize,selected:number,hovered:number):PositionedGlobeLabel[]{
 const radius=globeRadius(camera,size),maxLabels=camera.zoom>1.6?28:20;
 const candidates=labels.map(label=>{
  const p=projectGlobe(label.longitude,label.latitude,camera,size),emphasized=label.index===selected||label.index===hovered;
  const projectedArea=label.area*radius*radius*Math.max(0,p.depth);
  return {...label,...p,y:p.y+(label.index===selected?21:0),emphasized,projectedArea,
   priority:label.index===selected?1e10:label.index===hovered?1e9:projectedArea*(label.listed?1.2:1)};
 }).filter(c=>c.depth>(c.emphasized ? 0.3 : 0.52)&&(c.emphasized||c.projectedArea>(c.listed?175:270))&&c.y>58&&c.y<size.height-76&&c.x-c.width/2>14&&c.x+c.width/2<size.width-62).sort((a,b)=>b.priority-a.priority);
 const occupied:{left:number;right:number;top:number;bottom:number}[]=[],result:PositionedGlobeLabel[]=[];
 for(const c of candidates){
  const box={left:c.x-c.width/2-6,right:c.x+c.width/2+6,top:c.y-c.height/2-5,bottom:c.y+c.height/2+5};
  if(occupied.some(b=>box.left<b.right&&box.right>b.left&&box.top<b.bottom&&box.bottom>b.top))continue;
  occupied.push(box);result.push({index:c.index,x:c.x,y:c.y,emphasized:c.emphasized});if(result.length>=maxLabels)break;
 }
 return result;
}
