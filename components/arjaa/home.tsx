'use client';
import {CmsAnchor} from './editable-media';

import {useStudioContent} from './studio-content';
import {HeroFilm} from './hero-film';
import {ArrowRight} from 'lucide-react';
import {HomeDestinations,HomeScholars,HomeFAQ,HomeContact} from './home-sections';
import {HomeMotion,HomeDock,JourneyFinder,GuidedJourney} from './home-experience';
import {useLang} from './shell';
import {ProgrammeCarousel} from './programme-carousel';
import './homepage.css';
export function Home(){const {home}=useStudioContent();const{t}=useLang();return <HomeMotion><section id="overview" className="hero new-hero"><div className="hero-copy"><p className="hero-name">{t(home.eyebrow.en,home.eyebrow.ar)}</p><h1>{t(home.headline.en,home.headline.ar)}<br/><span>{t(home.headlineAccent.en,home.headlineAccent.ar)}</span></h1><p className="hero-description">{t(home.description.en,home.description.ar)}<br/><span>{t(home.descriptionAccent.en,home.descriptionAccent.ar)}</span></p><div className="hero-actions"><JourneyFinder className="pill hero-primary"/><CmsAnchor className="hero-secondary" href="#programmes">{t('Explore programmes','اكتشف البرامج')}<ArrowRight size={17}/></CmsAnchor></div></div><HeroFilm/><div className="hero-proof"><span>{t('Omani roots. Global perspective.','جذور عُمانية. آفاق عالمية.')}</span><span>{t('3 mentoring programmes','٣ برامج إرشادية')}</span><span>{t('54 study destinations','٥٤ وجهة للدراسة')}</span></div></section><div className="reveal"><ProgrammeCarousel/></div><GuidedJourney/><div className="reveal"><HomeDestinations/></div><div className="reveal"><HomeScholars/></div><div className="reveal"><HomeFAQ/></div><div className="reveal"><HomeContact/></div><HomeDock/></HomeMotion>}
