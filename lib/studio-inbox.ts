import 'server-only';
export async function storeInStudio(body:unknown){
 const origin=process.env.STUDIO_API_URL;const secret=process.env.STUDIO_INGEST_SECRET;
 if(!origin||!secret)return;
 const response=await fetch(origin+'/api/ingest',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${secret}`},body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw new Error('Studio persistence unavailable');
}
