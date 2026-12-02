import arabicNames from './institution-names-ar.json';
import type {MinistryEntry} from './ministry-guide';

const names:Record<string,string>=arabicNames;

/** Original Ministry names remain intact; the locale only changes presentation. */
export function institutionName(entry:MinistryEntry,arabic:boolean){
 if(entry.cms)return entry.cms.name[arabic?'ar':'en'];
 if(arabic)return names[entry.id]||entry.name;
 return /[\u0600-\u06ff]/.test(entry.name)&&entry.aliases?entry.aliases:entry.name;
}

export function institutionOriginalName(entry:MinistryEntry,arabic:boolean){
 const original=arabic?institutionName(entry,false):entry.name;
 return original!==institutionName(entry,arabic)?original:undefined;
}
