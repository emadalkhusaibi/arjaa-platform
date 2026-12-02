export type AtlasCamera = {x:number;y:number;z:number};
export const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export function constrainCamera(c:AtlasCamera):AtlasCamera {
 const z=clamp(c.z,1,7);
 return {x:clamp(c.x,1080*(1-z),0),y:clamp(c.y,540*(1-z),0),z};
}
export function zoomCamera(c:AtlasCamera,z:number,point={x:540,y:270}):AtlasCamera {
 const scale=clamp(z,1,7);
 return constrainCamera({x:point.x-(point.x-c.x)/c.z*scale,y:point.y-(point.y-c.y)/c.z*scale,z:scale});
}
export function focusCamera(x:number,y:number,z:number):AtlasCamera {
 return constrainCamera({x:540-x*z,y:270-y*z,z});
}
export const densityBand=(count:number)=>count<10?0:count<50?1:count<100?2:3;
