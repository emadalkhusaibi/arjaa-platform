'use client';
import { WorldAtlas } from './world-atlas';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from './shell';
import './study-atlas.css';
import './study-refinements.css';
import './study-globe.css';
export default function StudioAtlas({selected,onSelect,onExplore,quiet}:{selected:string;quiet:boolean;onSelect:(slug:string)=>void;onExplore:(slug:string)=>void}){
  const {t}=useLang();
  return <div className="studio-atlas"><WorldAtlas reducedMotion={quiet} selected={selected} onSelect={onSelect} onExplore={onExplore}/><div className="studio-atlas-link"><span>{t('54 destinations. One world to discover.','٥٤ وجهة. وعالم ينتظر اكتشافك.')}</span><button className="studio-setting-button" onClick={()=>onExplore(selected)}>{t('Explore selected destination','استكشف الوجهة المختارة')}<ArrowUpRight size={16}/></button></div></div>;
}
