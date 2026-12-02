import {previewToken} from '@/lib/studio-preview';
import {storeInStudio} from '@/lib/studio-inbox';
import {createEnquiryHandler} from '@/lib/enquiry-handler';

const handler=createEnquiryHandler(()=>({apiKey:process.env.RESEND_API_KEY,from:process.env.ENQUIRY_FROM_EMAIL}),fetch,storeInStudio);

export async function POST(request:Request){if(await previewToken())return Response.json({error:'This is a private preview. Exit preview to send a real enquiry.'},{status:409});return handler(request)}
