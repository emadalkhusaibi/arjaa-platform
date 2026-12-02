import {NextResponse,type NextRequest} from 'next/server';
import {societyByHostLabel,rootDomain} from './lib/societies';

// Subdomain label for society hosts: liverpool.arjaa.om → "liverpool".
// liverpool.localhost:3000 works the same way for local testing.
function societyLabel(host:string){
 const name=host.split(':')[0].toLowerCase();
 for(const suffix of ['.'+rootDomain,'.localhost']){
  if(name.endsWith(suffix)){const label=name.slice(0,-suffix.length);return label&&!label.includes('.')&&label!=='www'?label:null}
 }
 return null;
}

function societyRoute(request:NextRequest){
 const label=societyLabel(request.headers.get('host')||'');
 const society=label?societyByHostLabel(label):undefined;
 if(!society)return null;
 const {pathname}=request.nextUrl;
 const host=request.headers.get('host')||'';
 // Alias subdomains (e.g. loss.arjaa.om) redirect to the society's main address, keeping the path.
 if(label!==society.hosts[0]){const url=new URL(pathname+request.nextUrl.search,`${host.includes('.localhost')?'http':'https'}://${host.replace(/^[^.]+/,society.hosts[0])}`);return NextResponse.redirect(url,308)}
 // The society page lives at the subdomain root.
 if(pathname==='/'){const url=request.nextUrl.clone();url.pathname=`/societies/${society.slug}`;return NextResponse.rewrite(url)}
 // Shared files and APIs (enquiry form, robots.txt, images) are served as they are.
 if(pathname.startsWith('/api/')||pathname.startsWith('/_next/')||/\.[a-z0-9]+$/i.test(pathname))return NextResponse.next();
 // Everything else belongs to the main site.
 const origin=host.split(':')[0].endsWith('.localhost')?'http://'+host.replace(/^[^.]+\./,''):'https://www.'+rootDomain;
 return NextResponse.redirect(new URL(pathname+request.nextUrl.search,origin),308);
}

export function proxy(request:NextRequest){
 const response=societyRoute(request)||NextResponse.next();
 if(request.cookies.has('__Host-arjaa-preview')||request.cookies.has('arjaa-preview')||request.nextUrl.pathname.startsWith('/api/studio-preview')){response.headers.set('X-Robots-Tag','noindex, nofollow, noarchive');response.headers.set('Cache-Control','private, no-store');response.headers.set('Referrer-Policy','no-referrer')}
 return response;
}
export const config={matcher:['/((?!_next/static|_next/image|assets|favicon).*)']};
