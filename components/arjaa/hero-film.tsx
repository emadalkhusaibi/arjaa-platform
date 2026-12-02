'use client';
import {CmsVideo,CmsAnchor} from './editable-media';


import {useEffect,useRef,useState} from 'react';
import {Pause,Play,Volume2,VolumeX} from 'lucide-react';
import {useLang} from './shell';
import {useStudioContent} from './studio-content';

export function HeroFilm(){
 const {extensions}=useStudioContent();const settings=extensions?.settings;const {t}=useLang();
 const video=useRef<HTMLVideoElement>(null);
 const [playing,setPlaying]=useState(false);
 const [muted,setMuted]=useState(settings?.heroMuted??true);
 const [failed,setFailed]=useState(false);
 const [ready,setReady]=useState(false);
 const userPaused=useRef(false);

 useEffect(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const player=video.current;
  if(!player)return;
  // Explicit DOM properties keep muted autoplay reliable through hydration.
  player.defaultMuted=settings?.heroMuted??true;
  player.muted=settings?.heroMuted??true;
  const start=()=>{if(settings?.heroAutoplay!==false&&!preference.matches&&!userPaused.current)void player.play().then(()=>{setPlaying(!player.paused);setReady(player.readyState>=3)}).catch(()=>setPlaying(false))};
  const respectMotion=()=>{player.autoplay=settings?.heroAutoplay!==false&&!preference.matches;if(preference.matches)player.pause();else start()};
  respectMotion();
  player.addEventListener('canplay',start);
  preference.addEventListener('change',respectMotion);
  return()=>{preference.removeEventListener('change',respectMotion);player.removeEventListener('canplay',start)};
 },[settings?.heroAutoplay,settings?.heroMuted]);

 async function togglePlayback(){
  const player=video.current;
  if(!player)return;
  if(!player.paused){userPaused.current=true;player.pause();return;}
  userPaused.current=false;
  try{await player.play()}catch{setPlaying(false)}
 }

 function toggleSound(){
  if(video.current)video.current.muted=!video.current.muted;
 }

 return <div className="hero-stage hero-film" role="region" aria-label={t('ARJAA brand film','فيلم أرجاء التعريفي')}>
  <CmsVideo
   ref={video}
   id="arjaa-hero-film"
   src={settings?.heroVideo||'/assets/video/arjaa-hero-web.mp4'}
   poster={settings?.heroPoster||'/assets/video/arjaa-hero-web-poster.jpg'}
   width={1920}
   height={832}
   autoPlay={settings?.heroAutoplay??true}
   muted={muted}
   loop={settings?.heroLoop??true}
   playsInline
   preload="auto"
   aria-label={t('ARJAA — a journey from Oman to the world','أرجاء — رحلة من عُمان إلى العالم')}
   onLoadedMetadata={()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)video.current?.pause()}}
   onPlay={()=>setPlaying(true)}
   onCanPlay={()=>setReady(true)}
   onPause={()=>setPlaying(false)}
   onVolumeChange={()=>setMuted(video.current?.muted??true)}
   onError={()=>{setFailed(true);setPlaying(false)}}
  >{t('Your browser cannot play this video.','متصفحك لا يدعم تشغيل هذا الفيديو.')}</CmsVideo>
  {ready&&!playing&&!failed&&<button className="hero-film-play" type="button" onClick={togglePlayback} aria-label={t('Play ARJAA film','تشغيل فيلم أرجاء')} aria-controls="arjaa-hero-film"><Play size={24} fill="currentColor"/><span>{t('Play film','شاهد الفيلم')}</span></button>}
  <div className="hero-film-toolbar">
   <p className="hero-film-title">{t('A wider world. A brighter Oman.','عالم أوسع. عُمان أكثر إشراقاً.')}</p>
   <div className="hero-film-controls" role="group" aria-label={t('Video controls','التحكم بالفيديو')}>
    <button type="button" onClick={togglePlayback} disabled={failed} aria-controls="arjaa-hero-film" aria-label={playing?t('Pause video','إيقاف الفيديو مؤقتاً'):t('Play video','تشغيل الفيديو')}>
     {playing?<Pause size={16} aria-hidden="true"/>:<Play size={16} aria-hidden="true"/>}
     <span>{playing?t('Pause','إيقاف مؤقت'):t('Play','تشغيل')}</span>
    </button>
    <button type="button" onClick={toggleSound} disabled={failed} aria-controls="arjaa-hero-film" aria-label={muted?t('Unmute video','تشغيل صوت الفيديو'):t('Mute video','كتم صوت الفيديو')}>
     {muted?<VolumeX size={17} aria-hidden="true"/>:<Volume2 size={17} aria-hidden="true"/>}
     <span>{muted?t('Sound off','الصوت مكتوم'):t('Sound on','الصوت مفعّل')}</span>
    </button>
   </div>
  </div>
  {failed&&<p className="hero-film-error" role="status">{t('The film couldn’t load.','تعذّر تحميل الفيديو.')} <CmsAnchor href="/assets/video/arjaa-hero-web.mp4">{t('Open the video','افتح الفيديو')}</CmsAnchor></p>}
 </div>;
}
