'use client';
import {useStudioContent} from './studio-content';

import {CmsImage} from './editable-media';
/** Uses the supplied ARJAA artwork, including its custom first letter. */
export function Brand({full=false}:{full?:boolean}){
 const {extensions}=useStudioContent();const original=`/assets/brand/arjaa-${full?'lockup':'wordmark'}.png`;const src=extensions?.media[original]??original;
 return <span style={{'--arjaa-logo-mask':`url(${JSON.stringify(src)})`} as React.CSSProperties} className={`arjaa-brand-art ${full?'arjaa-brand-full':'arjaa-brand-wordmark'}`} aria-hidden="true"><CmsImage src={`/assets/brand/arjaa-${full?'lockup':'wordmark'}.png`} alt="" width={full?480:840} height={full?759:223} decoding="async"/></span>;
}
