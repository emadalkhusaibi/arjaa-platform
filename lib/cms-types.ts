export type CmsPhoto={src:string;title:string;subject:string;article:string;source:string;artist:string;license:string;licenseUrl:string;file:string};
export type CmsBrand={logo:string;name:string;source:string;artist:string;license:string;licenseUrl:string;wide:boolean;colors:string[];surface:'light'|'dark'};
export type CmsUniversity={name:{en:string;ar:string};aliases:string;website:string;description:{en:string;ar:string};hidden:boolean;photo:CmsPhoto;brand:CmsBrand;details:import('./ministry-native').NativeDetails};
export type CmsCountry={name:string;nameAr:string;image:CmsPhoto;rules:[string,string][]};
export type CmsSettings={youtubeId?:string;heroVideo?:string;heroPoster?:string;heroAutoplay?:boolean;heroLoop?:boolean;heroMuted?:boolean;ambassadorId?:string};
export type CmsExtensions={texts:Record<string,{en:string;ar:string}>;media:Record<string,string>;links:Record<string,string>;universities:Record<string,CmsUniversity>;countries:Record<string,CmsCountry>;settings:CmsSettings};
export const emptyExtensions:CmsExtensions={texts:{},media:{},links:{},universities:{},countries:{},settings:{}};
export function translated(en:string,ar:string,lang:'en'|'ar',ext?:CmsExtensions){const value=ext?.texts[JSON.stringify([en,ar])];return value?value[lang]:lang==='ar'?ar:en}
