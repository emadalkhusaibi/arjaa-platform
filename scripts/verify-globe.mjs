import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import sharp from 'sharp';
import ts from 'typescript';
import {globeBasis,globeCoordinate,projectGlobe,constrainGlobe,interpolateGlobe,globeTexturePixel,wrapLongitude} from '../lib/globe-math.ts';

const root=new URL('../',import.meta.url);
const countries=JSON.parse(await readFile(new URL('lib/globe-countries.json',root),'utf8'));
const docs=JSON.parse(await readFile(new URL('lib/ministry-summary.json',root),'utf8')).documents.slice(0,54);
const selected=countries.filter(c=>c.slug);
const palettes=JSON.parse(await readFile(new URL('lib/globe-palette.json',root),'utf8'));
assert.equal(countries.length,242);
assert.deepEqual(selected.map(c=>c.slug).sort(),docs.map(c=>c.slug).sort());
assert.equal(new Set(countries.map(c=>c.index)).size,242);
for(const country of selected)assert.equal(country.count,docs.find(c=>c.slug===country.slug).count);
let edges=0;
for(const country of countries){
 assert.ok(country.name&&country.nameAr&&country.area>0,`${country.code}: named geographic feature`);
 for(const id of country.neighbours){
  const neighbour=countries.find(c=>c.index===id);assert.ok(neighbour);assert.notEqual(country.shade,neighbour.shade,`${country.code}/${neighbour.code}: adjacent countries have distinct tones`);edges++;
  for(const palette of Object.values(palettes)){
   const a=palette[country.slug?'destinations':'land'][country.shade],b=palette[neighbour.slug?'destinations':'land'][neighbour.shade];
   assert.ok(Math.hypot(...a.map((v,i)=>v-b[i]))>18,`${country.code}/${neighbour.code}: colour separation`);
  }
 }
}
const near=(a,b,epsilon=1e-7)=>assert.ok(Math.abs(a-b)<epsilon,`${a} should equal ${b}`);
const size={width:800,height:480};
for(const longitude of [-179,-120,-45,0,45,120,179])for(const latitude of [-70,-30,0,30,70]){
 const camera={longitude,latitude,zoom:1};
 const coordinate=globeCoordinate({x:400,y:240},camera,size);
 near(wrapLongitude(coordinate.longitude-longitude),0);near(coordinate.latitude,latitude);
 const centre=projectGlobe(longitude,latitude,camera,size);near(centre.x,400);near(centre.y,240);assert.ok(centre.visible);
 assert.equal(projectGlobe(longitude+180,-latitude,camera,size).visible,false,'Backside never visible');
 assert.equal(globeCoordinate({x:0,y:0},camera,size),null,'Outside sphere never selects a country');
 const basis=globeBasis(camera);for(const vector of basis)near(Math.hypot(...vector),1);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)near(basis[i].reduce((sum,v,k)=>sum+v*basis[j][k],0),0);
 for(const dx of [-110,0,110])for(const dy of [-90,0,90]){
  const point={x:400+dx,y:240+dy},coord=globeCoordinate(point,camera,size),projected=projectGlobe(coord.longitude,coord.latitude,camera,size);
  near(projected.x,point.x);near(projected.y,point.y);
 }
}
assert.equal(interpolateGlobe({longitude:179,latitude:0,zoom:1},{longitude:-179,latitude:0,zoom:1},.5).longitude,-180,'Camera crosses the dateline by the short route');
assert.deepEqual(constrainGlobe({longitude:540,latitude:100,zoom:99}),{longitude:-180,latitude:75,zoom:2.4});
assert.equal(constrainGlobe({longitude:0,latitude:-100,zoom:0}).zoom,.85);
assert.deepEqual(globeTexturePixel(180,-90,4096,2048),{x:0,y:2047});

// Validate geographic IDs in the actual GPU textures, not a separate lookup table.
for(const width of [2048,4096]){
 const {data,info}=await sharp(new URL(`public/assets/globe/countries-${width}.png`,root).pathname.replace(/^\/([A-Z]:)/,'$1')).raw().toBuffer({resolveWithObject:true});
 const at=(longitude,latitude)=>{const p=globeTexturePixel(longitude,latitude,info.width,info.height);return data[(p.y*info.width+p.x)*info.channels];};
 const ids=new Set();for(let i=0;i<data.length;i+=info.channels)ids.add(data[i]);
 for(const id of ids)assert.ok(id===0||countries.some(c=>c.index===id),`No antialiased phantom ID ${id}`);
 for(const c of selected){
  assert.ok(ids.has(c.index),`${width}: ${c.slug} exists in texture`);
  assert.equal(at(c.longitude,c.latitude),c.index,`${width}: ${c.slug} centre picks the right country`);
 }
 assert.equal(at(-30,0),0,'Atlantic stays ocean');
 for(const [name,longitude,latitude] of [['Lake Superior',-87,47.5],['Lake Victoria',33,-1],['Lake Baikal',108,53.5],['Caspian Sea',51,42],['Mediterranean Sea',18,35],['Black Sea',35,43],['Red Sea',38,20],['Persian Gulf',52,26]])assert.equal(at(longitude,latitude),0,`${width}: ${name} is water, not land`);
 for(const [code,longitude,latitude] of [['DEU',10,51],['FRA',2,47],['ESP',-4,40],['ITA',12.5,43],['ROU',25,46],['IND',78,23],['CHN',104,35],['AUS',134,-25],['BRA',-52,-10],['USA',-100,40],['CAN',-105,57],['SAU',45,24]])assert.equal(at(longitude,latitude),countries.find(c=>c.code===code).index,`${width}: independent ${code} geographic reference`);
}
const labelsCode=ts.transpileModule(await readFile(new URL('lib/globe-labels.ts',root),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText.replace("'./globe-math'",JSON.stringify(new URL('lib/globe-math.ts',root).href));
const {layoutGlobeLabels}=await import(`data:text/javascript;base64,${Buffer.from(labelsCode).toString('base64')}`);
const labels=countries.map(c=>({...c,width:70,height:18,listed:!!c.slug}));
for(const longitude of [-120,15,90,175])for(const zoom of [1,1.75,2.4]){
 const camera={longitude,latitude:24,zoom},placed=layoutGlobeLabels(labels,camera,size,0,0);
 assert.ok(placed.length>0&&placed.length<=28);
 for(let i=0;i<placed.length;i++){
  const a=placed[i],country=countries.find(c=>c.index===a.index);assert.ok(projectGlobe(country.longitude,country.latitude,camera,size).visible,'No labels behind the horizon');
  assert.ok(a.x>=49&&a.x<=size.width-97&&a.y>58&&a.y<size.height-76,'Names stay within the visible globe area');
  for(let j=i+1;j<placed.length;j++){const b=placed[j];assert.ok(Math.abs(a.x-b.x)>=82||Math.abs(a.y-b.y)>=28,'Country labels never overlap');}
 }
}
for(const mode of ['light','green']){const meta=await sharp(new URL(`public/assets/globe/poster-${mode}.webp`,root).pathname.replace(/^\/([A-Z]:)/,'$1')).metadata();assert.equal(meta.width,900);assert.ok(meta.hasAlpha);}
console.log(`PASS: all 54 destinations; ${edges/2} distinct neighbouring pairs; real country/sea/lake reference points at both resolutions; non-overlapping labels; projection/occlusion; dateline travel; zoom limits; light/dark fallbacks.`);
