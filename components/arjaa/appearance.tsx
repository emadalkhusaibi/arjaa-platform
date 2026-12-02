'use client';
import {createContext,useContext,useSyncExternalStore} from 'react';
import {Moon,Sun} from 'lucide-react';
type Theme='green'|'light';
const Appearance=createContext<{theme:Theme;setTheme:(theme:Theme)=>void}>({theme:'green',setTheme:()=>{}});
const snapshot=():Theme=>document.documentElement.dataset.theme==='light'?'light':'green';
const serverSnapshot=():Theme=>'green';
function applyTheme(theme:Theme){document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme==='green'?'dark':'light'}
const subscribe=(notify:()=>void)=>{const sync=(event:Event)=>{if(event instanceof StorageEvent){if(event.key!=='arjaa-theme'&&event.key!==null)return;applyTheme(event.newValue==='light'?'light':'green')}notify()};window.addEventListener('storage',sync);window.addEventListener('arjaa-theme-change',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('arjaa-theme-change',sync)}};
export function AppearanceProvider({children}:{children:React.ReactNode}){
 const theme=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
 function setTheme(next:Theme){applyTheme(next);try{localStorage.setItem('arjaa-theme',next)}catch{}window.dispatchEvent(new Event('arjaa-theme-change'))}
 return <Appearance.Provider value={{theme,setTheme}}>{children}</Appearance.Provider>
}
export function ThemeSwitch({lang='en'}:{lang?:'en'|'ar'}){const{theme,setTheme}=useContext(Appearance);return <div className="theme-switch" role="group" aria-label={lang==='ar'?'مظهر الموقع':'Website appearance'}><span aria-hidden="true" className="theme-switch-thumb" data-theme-selected={theme}/><button type="button" aria-pressed={theme==='light'} aria-label={lang==='ar'?'المظهر الفاتح':'Light theme'} title={lang==='ar'?'فاتح':'Light'} onClick={()=>setTheme('light')}><Sun size={16} strokeWidth={1.65}/></button><button type="button" aria-pressed={theme==='green'} aria-label={lang==='ar'?'المظهر الأخضر الداكن':'Deep green theme'} title={lang==='ar'?'أخضر داكن':'Deep green'} onClick={()=>setTheme('green')}><Moon size={15} strokeWidth={1.65}/></button></div>}
