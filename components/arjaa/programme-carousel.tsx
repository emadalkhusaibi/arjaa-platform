'use client';
import {CmsImage} from './editable-media';

import {useStudioContent} from './studio-content';
// Adapted from 21st.dev / shadcnspace / Apple Card Carousel (demo 28160).
// https://21st.dev/@shadcnspace/components/carousel-08
import {PhotoCard} from './photo-card';
import {HomeCompare} from './home-experience';
import {ProgrammePanel} from './home-sections';
import {useState,useEffect} from 'react';
import {Plus,ArrowLeft,ArrowRight} from 'lucide-react';
import {Carousel,CarouselContent,CarouselItem,type CarouselApi} from '@/components/ui/carousel';
import data from '@/lib/content.json';import {useLang,TextLink} from './shell';
export function ProgrammeCarousel(){const data=useStudioContent();const {lang,t,b}=useLang();const[api,setApi]=useState<CarouselApi>();const[prev,setPrev]=useState(false);const[next,setNext]=useState(true);
 useEffect(()=>{if(!api)return;const sync=()=>{setPrev(api.canScrollPrev());setNext(api.canScrollNext())};sync();api.on('select',sync);api.on('reInit',sync);return()=>{api.off('select',sync);api.off('reInit',sync)}},[api]);
 return <section id="programmes" className="programmes-section"><div className="section-heading container"><h2>{t('Find your way forward.','اختر مسارك نحو المستقبل.')}</h2><div className="programme-section-links"><TextLink href="/programmes">{t('View all programmes','جميع البرامج')}</TextLink><HomeCompare/></div></div><Carousel key={lang} setApi={setApi} opts={{align:'start',dragFree:true,direction:lang==='ar'?'rtl':'ltr'}} className="programme-rail" aria-label="Arjaa programmes"><CarouselContent className="programme-track">{data.programmes.map((p,i)=><CarouselItem key={p.slug} className="programme-item"><ProgrammePanel index={i}><PhotoCard className="programme-card" type="button"><CmsImage src={p.image} alt={b(p.title)} loading="lazy"/><div className="card-shade"/><div className="card-copy"><p>{b(p.audience)}</p><h3>{b(p.title)}</h3></div><span className="card-bottom-label">{t('Explore programme','اكتشف البرنامج')}</span><span className="card-plus"><Plus size={20}/></span></PhotoCard></ProgrammePanel></CarouselItem>)}</CarouselContent></Carousel><div className="rail-controls container"><button aria-label="Previous programme" disabled={!prev} onClick={()=>api?.scrollPrev()}><ArrowLeft size={19}/></button><button aria-label="Next programme" disabled={!next} onClick={()=>api?.scrollNext()}><ArrowRight size={19}/></button></div></section>
}
