import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {constrainCamera,zoomCamera,focusCamera,densityBand} from '../lib/atlas-camera.ts';

const root=new URL('../',import.meta.url);
const json=async p=>JSON.parse(await readFile(new URL(p,root),'utf8'));
// Zoom preserves the point beneath a pointer; map bounds remain covered.
const original={x:-540,y:-270,z:2},point={x:360,y:190};
const zoom=zoomCamera(original,4,point);
assert.equal((point.x-original.x)/original.z,(point.x-zoom.x)/zoom.z);
assert.equal((point.y-original.y)/original.z,(point.y-zoom.y)/zoom.z);
assert.deepEqual(constrainCamera({x:1000,y:-9999,z:1}),{x:0,y:0,z:1});
assert.deepEqual(zoomCamera(original,.1),{x:0,y:0,z:1});
assert.equal(zoomCamera(original,99).z,7);
assert.deepEqual(focusCamera(540,270,3),{x:-1080,y:-540,z:3});
for(const z of [1,1.2,2,3.4,5,7])for(const x of [-9999,-100,0,600,9999]){
 const c=constrainCamera({x,y:x,z});assert.ok(c.x<=0&&c.x>=1080*(1-z));assert.ok(c.y<=0&&c.y>=540*(1-z));
}
assert.deepEqual([1,9,10,49,50,99,100,644].map(densityBand),[0,0,1,1,2,2,3,3]);
const entries=await json('lib/ministry-institutions.json'),ids=new Set(entries.map(e=>e.id));
const media=await json('lib/atlas-media.json'),brands=await json('lib/institution-branding.json');
const used=new Set(),hashes=new Set(),countryPhotos=new Set(Object.values(media.countries).map(m=>m.src));
for(const [id,image] of Object.entries(media.institutions)){
 assert.ok(ids.has(id),id);assert.ok(!countryPhotos.has(image.src),`${id}: no destination fallback`);
 const key=image.file.replaceAll('_',' ').toLowerCase();assert.ok(!used.has(key),`${id}: repeated source photograph`);used.add(key);
 const bytes=await readFile(new URL('public'+image.src,root)),hash=createHash('sha256').update(bytes).digest('hex');
 assert.ok(!hashes.has(hash),`${id}: repeated image content`);hashes.add(hash);
}
for(const [id,brand] of Object.entries(brands)){
 assert.ok(ids.has(id),id);const bytes=await readFile(new URL('public'+brand.logo,root));
 assert.equal(bytes.subarray(1,4).toString(),'PNG',`${id}: actual PNG logo`);
 if(brand.entity)assert.ok(brand.source&&brand.license&&brand.article,`${id}: logo provenance`);
 assert.ok(brand.colors?.length&&brand.colors.length<=3,`${id}: palette available`);
 assert.ok(brand.colors.every(color=>/^#[0-9a-f]{6}$/i.test(color)),`${id}: safe CSS hex colours`);
 assert.ok(brand.colorSource&&brand.source&&brand.artist&&brand.license,`${id}: colour and logo source recorded`);
}
for(const id of ['saudi-arabia-2','saudi-arabia-4','saudi-arabia-5','saudi-arabia-10','saudi-arabia-12','saudi-arabia-13','saudi-arabia-15','saudi-arabia-16','saudi-arabia-17','saudi-arabia-18','saudi-arabia-23']){
 assert.ok(media.institutions[id]&&brands[id],`${id}: reviewed campus and logo available`);
}
const native=await readFile(new URL('lib/ministry-native.ts',root),'utf8');
assert.ok(!native.includes('||atlasMedia.countries[entry.country]'),'Institution images never fall back to a repeated country photograph');
console.log(`PASS: anchored zoom, camera bounds, colour bands; ${used.size} unique institution photos; ${Object.keys(brands).length} sourced PNG logos; no destination-photo fallback.`);
