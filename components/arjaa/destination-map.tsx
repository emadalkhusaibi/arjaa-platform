'use client';
import {CmsImage} from './editable-media';

import {Maximize2} from 'lucide-react';
import {Dialog,DialogContent,DialogDescription,DialogTitle,DialogTrigger} from '@/components/ui/dialog';
import {useLang} from './shell';
import './destination-map.css';

type MapProps={image:string;name:string;index:number};

function MapArtwork({image,name}:Pick<MapProps,'image'|'name'>){
 const {t}=useLang();
 return <div className="map-art-frame">
  <span className="map-compass" aria-hidden="true"><span>N</span><i/></span>
  <CmsImage key={image} src={image} alt={t('Paper-relief artwork of '+name,'مجسم ورقي لخريطة '+name)} width={1254} height={1254} loading="lazy" decoding="async"/>
 </div>;
}
export function DestinationMap({image,name,index}:MapProps){
 const {t}=useLang();
 return <Dialog>
  <div className="home-map destination-art">
   <div className="map-edition"><span>{t('A world to discover','عالم يستحق الاكتشاف')}</span><span>{String(index+1).padStart(2,'0')} / 09</span></div>
   <MapArtwork image={image} name={name}/>
   <div className="map-caption"><div><strong>{name}</strong><p>{t('A new perspective','آفاق جديدة')}</p></div><DialogTrigger className="map-expand" aria-label={t('View '+name+' map','عرض خريطة '+name)}><Maximize2 size={15} strokeWidth={1.6}/><span>{t('Expand','تكبير')}</span></DialogTrigger></div>
  </div>
  <DialogContent className="arjaa-modal destination-art-modal">
   <div className="map-modal-heading"><p className="detail-label">{t('Your next destination','وجهتك القادمة')}</p><DialogTitle>{name}</DialogTitle><DialogDescription>{t('A new perspective. A world of possibilities.','آفاق جديدة. وعالم من الإمكانيات.')}</DialogDescription></div>
   <div className="map-modal-canvas"><MapArtwork image={image} name={name}/></div>
  </DialogContent>
 </Dialog>;
}
