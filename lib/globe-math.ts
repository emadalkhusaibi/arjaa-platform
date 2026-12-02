export type GlobeCamera = {longitude:number;latitude:number;zoom:number};
export type GlobePoint = {x:number;y:number};
export type GlobeSize = {width:number;height:number};
type Vector = [number,number,number];
const rad=Math.PI/180;
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export const wrapLongitude=(longitude:number)=>((longitude+180)%360+360)%360-180;
export function constrainGlobe(camera:GlobeCamera):GlobeCamera {
 return {longitude:wrapLongitude(camera.longitude),latitude:clamp(camera.latitude,-75,75),zoom:clamp(camera.zoom,.85,2.4)};
}
export function interpolateGlobe(from:GlobeCamera,to:GlobeCamera,progress:number):GlobeCamera {
 const p=clamp(progress,0,1);
 return constrainGlobe({longitude:from.longitude+wrapLongitude(to.longitude-from.longitude)*p,latitude:from.latitude+(to.latitude-from.latitude)*p,zoom:from.zoom+(to.zoom-from.zoom)*p});
}
export function globeBasis(camera:GlobeCamera):[Vector,Vector,Vector] {
 const lon=camera.longitude*rad,lat=camera.latitude*rad;
 return [[Math.cos(lon),0,-Math.sin(lon)],[-Math.sin(lat)*Math.sin(lon),Math.cos(lat),-Math.sin(lat)*Math.cos(lon)],[Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)]];
}
export const globeRadius=(camera:GlobeCamera,size:GlobeSize)=>Math.min(size.width,size.height)*.405*camera.zoom;
export function globeCoordinate(point:GlobePoint,camera:GlobeCamera,size:GlobeSize):{longitude:number;latitude:number}|null {
 const radius=globeRadius(camera,size),x=(point.x-size.width/2)/radius,y=(size.height/2-point.y)/radius;
 if(x*x+y*y>1)return null;
 const z=Math.sqrt(Math.max(0,1-x*x-y*y)),[east,north,centre]=globeBasis(camera);
 const world=east.map((v,i)=>v*x+north[i]*y+centre[i]*z);
 return {longitude:Math.atan2(world[0],world[2])/rad,latitude:Math.asin(clamp(world[1],-1,1))/rad};
}
export function projectGlobe(longitude:number,latitude:number,camera:GlobeCamera,size:GlobeSize):GlobePoint & {visible:boolean;depth:number} {
 const lon=longitude*rad,lat=latitude*rad,world:Vector=[Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)];
 const [east,north,centre]=globeBasis(camera),dot=(v:Vector)=>world.reduce((sum,n,i)=>sum+n*v[i],0),depth=dot(centre),radius=globeRadius(camera,size);
 return {x:size.width/2+dot(east)*radius,y:size.height/2-dot(north)*radius,visible:depth>.075,depth};
}
export function globeTexturePixel(longitude:number,latitude:number,width:number,height:number){
 return {x:Math.floor((wrapLongitude(longitude)/360+.5)*width)%width,y:Math.min(height-1,Math.max(0,Math.floor((.5-latitude/180)*height)))};
}
