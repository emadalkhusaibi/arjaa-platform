'use client';
import type {ComponentProps} from 'react';
import NextLink from 'next/link';
import {useStudioContent} from './studio-content';
export function CmsImage(props:ComponentProps<'img'>){const {extensions}=useStudioContent();const src=typeof props.src==='string'?extensions?.media[props.src]??props.src:props.src;return <img {...props} src={src}/>}
export function CmsVideo(props:ComponentProps<'video'>){const {extensions}=useStudioContent();return <video {...props} src={typeof props.src==='string'?extensions?.media[props.src]??props.src:props.src} poster={props.poster?extensions?.media[props.poster]??props.poster:undefined}/>}
export function CmsSource(props:ComponentProps<'source'>){const {extensions}=useStudioContent();return <source {...props} src={props.src?extensions?.media[props.src]??props.src:undefined}/>}
export function CmsAnchor(props:ComponentProps<'a'>){const {extensions}=useStudioContent();const href=props.href?extensions?.links[props.href]??props.href:undefined;let children=props.children;if(typeof children==='string'&&href!==props.href&&props.href?.startsWith('mailto:'))children=href?.replace('mailto:','');if(typeof children==='string'&&href!==props.href&&props.href?.startsWith('tel:'))children=href?.replace('tel:','');return <a {...props} href={href}>{children}</a>}
export function CmsLink(props:ComponentProps<typeof NextLink>){const {extensions}=useStudioContent();const href=typeof props.href==='string'?extensions?.links[props.href]??props.href:props.href;return <NextLink {...props} href={href}/>}
