'use client';
import type {ComponentProps} from 'react';
import {MinistryGuide as Guide} from './study-guide';
import {DirectoryProvider} from './directory-content';
export function MinistryGuide(props:ComponentProps<typeof Guide>){return <DirectoryProvider><Guide {...props}/></DirectoryProvider>}
