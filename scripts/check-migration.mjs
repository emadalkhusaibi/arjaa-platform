import assert from 'node:assert/strict';
import http from 'node:http';
import {legacyRedirects} from '../lib/legacy-redirects.ts';
const local=process.argv[2];
const targetOrigin='https://www.arjaa.om';
function redirectResponse(host,path){
 if(!local)return fetch(`https://${host}${path}`,{redirect:'manual',signal:AbortSignal.timeout(30000)});
 // Node fetch normalizes Host; use the HTTP client to exercise host-based rules.
 return new Promise((resolve,reject)=>{
  const request=http.get(new URL(path,local),{headers:{Host:host}},response=>{
   response.resume();resolve({status:response.statusCode,headers:new Headers(Object.entries(response.headers).filter(([,v])=>typeof v==='string'))});
  });request.on('error',reject);request.setTimeout(30000,()=>request.destroy(new Error('Timeout')));
 });
}
for(const host of ['arjaaom.com','www.arjaaom.com']){
 for(const [path,target] of Object.entries(legacyRedirects)){
  const response=await redirectResponse(host,path);
  assert.ok([301,308].includes(response.status),`${host}${path}: ${response.status}`);
  assert.equal(new URL(response.headers.get('location'),targetOrigin).href,new URL(target,targetOrigin).href,host+path+' target');
 }
 console.log('PASS',host,'20 direct permanent redirects');
}
for(const target of new Set(Object.values(legacyRedirects))){
 const url=new URL(target,local||targetOrigin);
 const response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(30000)});
 assert.equal(response.status,200,url.href+' destination');
 const html=await response.text();
 assert.ok(!/name="robots" content="[^"]*noindex/.test(html),url.href+' indexable');
}
const tracked=await redirectResponse('www.arjaaom.com','/study-destinations/germany?utm_source=legacy');
const trackedUrl=new URL(tracked.headers.get('location'));
assert.equal(trackedUrl.searchParams.get('country'),'germany');
assert.equal(trackedUrl.searchParams.get('utm_source'),'legacy');
console.log('PASS all replacement pages return 200 and tracking queries survive');
