export const guideKinds=['all','public','private','other'];
export const guideViews=['directory','saved','online','planning'];
export function guidePage(value:string|number|undefined|null){const n=Number(value);return Number.isSafeInteger(n)&&n>0?n:1}
export function guideKind(value:string|undefined|null){return value&&guideKinds.includes(value)?value:'all'}
export function guideView(value:string|undefined|null){return value&&guideViews.includes(value)?value:'directory'}
export function destinationsUrl(params:Record<string,string|string[]|undefined>){const query=new URLSearchParams();for(const [key,value] of Object.entries(params)){if(Array.isArray(value))value.forEach(item=>query.append(key,item));else if(value!==undefined)query.set(key,value)}return '/destinations'+(query.size?'?'+query.toString():'')}
