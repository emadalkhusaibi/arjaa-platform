import {siteUrl} from '@/lib/seo';

export function StructuredData({data}:{data:object|object[]}) {
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;
}

export function PageBreadcrumbs({path,name}:{path:string;name:string}) {
 return <StructuredData data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
  {'@type':'ListItem',position:1,name:'ARJAA',item:siteUrl+'/'},
  {'@type':'ListItem',position:2,name,item:siteUrl+path},
 ]}}/>;
}
