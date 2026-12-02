import countries from './globe-countries.json';
import palettes from './globe-palette.json';
import {globeBasis,globeCoordinate,globeRadius,globeTexturePixel,type GlobeCamera,type GlobePoint,type GlobeSize} from './globe-math';

export type GlobeAppearance={dark:boolean;density:boolean;selected:number;previousSelected:number;selectionMix:number;hovered:number};
export type GlobeRenderer={draw:(camera:GlobeCamera,size:GlobeSize,appearance:GlobeAppearance)=>void;pick:(point:GlobePoint,camera:GlobeCamera,size:GlobeSize)=>number;dispose:()=>void};

const vertex=`attribute vec2 position;
void main(){gl_Position=vec4(position,0.0,1.0);}`;
const fragment=`precision highp float;
uniform vec2 resolution;
uniform float radius;
uniform mat3 basis;
uniform sampler2D countryTexture;
uniform sampler2D borderTexture;
uniform sampler2D palette;
uniform float selected;
uniform float previousSelected;
uniform float selectionMix;
uniform float hovered;
uniform float dark;
const float PI=3.14159265359;
void main(){
 vec2 p=(gl_FragCoord.xy-resolution*.5)/radius;
 float distanceToCentre=length(p);
 float aa=1.8/radius;
 // No halo band outside the sphere: phones composited it as a hard ring around the globe.
 if(distanceToCentre>1.0)discard;
 vec3 normal=vec3(p,sqrt(max(0.0,1.0-dot(p,p))));
 vec3 world=basis*normal;
 vec2 uv=vec2(atan(world.x,world.z)/(2.0*PI)+.5,.5-asin(clamp(world.y,-1.0,1.0))/PI);
 float id=floor(texture2D(countryTexture,uv).r*255.0+.5);
 vec3 colour=texture2D(palette,vec2((id+.5)/256.0,.5)).rgb;
 float land=step(.5,id);
 float arriving=(1.0-step(.5,abs(id-selected)))*step(.5,selected);
 float leaving=(1.0-step(.5,abs(id-previousSelected)))*step(.5,previousSelected);
 float active=mix(leaving,arriving,smoothstep(0.0,1.0,selectionMix));
 float hover=(1.0-step(.5,abs(id-hovered)))*step(.5,hovered);
 colour=mix(colour,vec3(1.0,.9,.64),active*.86);
 colour=mix(colour,vec3(1.0,.95,.80),hover*.42);
 float border=smoothstep(.04,.88,texture2D(borderTexture,uv).r);
 vec3 borderInk=mix(vec3(.28,.32,.32),vec3(.09,.16,.18),dark);
 borderInk=mix(borderInk,vec3(1.0,.95,.77),active*.88);
 colour=mix(colour,borderInk,border*.88);
 // Very fine engraved meridians, visible only on the water.
 vec2 grid=abs(fract(uv*vec2(24.0,12.0)+.5)-.5);
 float lines=1.0-smoothstep(.006,.015,min(grid.x,grid.y));
 colour=mix(colour,colour*.78,lines*(1.0-land)*.21);
 vec3 light=normalize(vec3(-.52,.72,1.3));
 float diffuse=max(dot(normal,light),0.0);
 float shade=.84+.18*diffuse;
 vec3 halfLight=normalize(light+vec3(0.0,0.0,1.0));
 float specular=pow(max(dot(normal,halfLight),0.0),32.0)*mix(.035,.065,land);
 float grain=fract(sin(dot(floor(uv*vec2(6200.0,3100.0)),vec2(12.9898,78.233)))*43758.5453)-.5;
 colour=colour*shade+vec3(1.0,.94,.80)*specular+grain*.004;
 float rim=pow(1.0-normal.z,5.0);
 colour=mix(colour,vec3(.83,.89,.91),rim*mix(.10,.17,dark));
 float alpha=1.0-smoothstep(1.0-aa,1.0,distanceToCentre);
 // Premultiplied output keeps the anti-aliased edge clean on mobile compositors.
 gl_FragColor=vec4(colour*alpha,alpha);
}`;

function loadImage(src:string,signal:AbortSignal):Promise<HTMLImageElement>{
 return new Promise((resolve,reject)=>{
  const image=new Image();
  const cleanup=()=>{image.onload=null;image.onerror=null;signal.removeEventListener('abort',abort)};
  const abort=()=>{cleanup();image.src='';reject(new DOMException('Globe loading cancelled','AbortError'))};
  image.onload=()=>{cleanup();resolve(image)};
  image.onerror=()=>{cleanup();reject(new Error('Globe texture failed to load'))};
  if(signal.aborted){abort();return;}
  signal.addEventListener('abort',abort,{once:true});image.src=src;
 });
}

export async function createGlobeRenderer(canvas:HTMLCanvasElement,signal:AbortSignal):Promise<GlobeRenderer>{
 const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,depth:false,stencil:false,powerPreference:'low-power'});
 if(!gl)throw new Error('WebGL unavailable');
 const textures:WebGLTexture[]=[],buffers:WebGLBuffer[]=[],shaders:WebGLShader[]=[];
 let program:WebGLProgram|null=null;
 const dispose=()=>{textures.forEach(t=>gl.deleteTexture(t));buffers.forEach(b=>gl.deleteBuffer(b));shaders.forEach(s=>gl.deleteShader(s));if(program)gl.deleteProgram(program)};
 try{
  const resolution=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096?4096:2048;
  const [mask,borders]=await Promise.all([loadImage(`/assets/globe/countries-${resolution}.png`,signal),loadImage(`/assets/globe/borders-${resolution}.png`,signal)]);
  if(signal.aborted)throw new DOMException('Globe loading cancelled','AbortError');
  const pixelCanvas=document.createElement('canvas');pixelCanvas.width=mask.width;pixelCanvas.height=mask.height;
  const context=pixelCanvas.getContext('2d',{willReadFrequently:true});
  if(!context)throw new Error('Country selection unavailable');
  context.drawImage(mask,0,0);const rgba=context.getImageData(0,0,mask.width,mask.height).data;
  const ids=new Uint8Array(mask.width*mask.height);for(let i=0;i<ids.length;i++)ids[i]=rgba[i*4];
  pixelCanvas.width=1;pixelCanvas.height=1;
  const compile=(type:number,source:string)=>{
   const shader=gl.createShader(type);if(!shader)throw new Error('Shader allocation failed');shaders.push(shader);
   gl.shaderSource(shader,source);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader)||'Globe shader failed');
   return shader;
  };
  program=gl.createProgram();if(!program)throw new Error('Globe program allocation failed');
  const highPrecision=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision;
  gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));
  const safeFragment=highPrecision?fragment:fragment.replace('precision highp float','precision mediump float').replace(/float grain=.*?;/,'float grain=0.0;');
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,safeFragment));
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'Globe linking failed');
  gl.useProgram(program);
  const buffer=gl.createBuffer();if(!buffer)throw new Error('Globe buffer allocation failed');buffers.push(buffer);
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const attribute=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  const uniform=(name:string)=>gl.getUniformLocation(program!,name);
 const uniforms={resolution:uniform('resolution'),radius:uniform('radius'),basis:uniform('basis'),selected:uniform('selected'),previousSelected:uniform('previousSelected'),selectionMix:uniform('selectionMix'),hovered:uniform('hovered'),dark:uniform('dark')};
  const texture=(unit:number,name:string,image:HTMLImageElement|null,filter:number)=>{
   const tex=gl.createTexture();if(!tex)throw new Error('Globe texture allocation failed');textures.push(tex);
   gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   if(image)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
   gl.uniform1i(uniform(name),unit);return tex;
  };
  texture(0,'countryTexture',mask,gl.NEAREST);texture(1,'borderTexture',borders,gl.LINEAR);
  const palette=texture(2,'palette',null,gl.NEAREST);
  let paletteKey='';
  const updatePalette=(appearance:GlobeAppearance)=>{
   const key=`${appearance.dark}-${appearance.density}`;if(key===paletteKey)return;paletteKey=key;
   const pixels=new Uint8Array(256*4),colours=appearance.dark?palettes.dark:palettes.light;
   const countryColours=new Map(countries.map(c=>[c.index,c.slug?(appearance.density?colours.density[c.count<10?0:c.count<50?1:c.count<100?2:3]:colours.destinations[c.shade]):colours.land[c.shade]]));
   for(let i=0;i<256;i++){pixels.set(i===0?colours.ocean:(countryColours.get(i)||colours.land[0]),i*4);pixels[i*4+3]=255;}
   gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,palette);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,1,0,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
  };
  return {
   draw(camera,size,appearance){
    if(gl.isContextLost()||!size.width||!size.height)return;
    const dpr=Math.min(Math.max(window.devicePixelRatio||1,1.5),2,1800/Math.max(size.width,size.height));
    const width=Math.round(size.width*dpr),height=Math.round(size.height*dpr);
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
    gl.viewport(0,0,width,height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);
    updatePalette(appearance);
    gl.uniform2f(uniforms.resolution,width,height);gl.uniform1f(uniforms.radius,globeRadius(camera,size)*dpr);
    gl.uniformMatrix3fv(uniforms.basis,false,new Float32Array(globeBasis(camera).flat()));
    gl.uniform1f(uniforms.selected,appearance.selected);gl.uniform1f(uniforms.previousSelected,appearance.previousSelected);gl.uniform1f(uniforms.selectionMix,appearance.selectionMix);gl.uniform1f(uniforms.hovered,appearance.hovered);gl.uniform1f(uniforms.dark,appearance.dark?1:0);
    gl.drawArrays(gl.TRIANGLES,0,6);
   },
   pick(point,camera,size){const coordinate=globeCoordinate(point,camera,size);if(!coordinate)return 0;const pixel=globeTexturePixel(coordinate.longitude,coordinate.latitude,mask.width,mask.height);return ids[pixel.y*mask.width+pixel.x]||0;},
   dispose,
  };
 }catch(error){dispose();throw error;}
}
