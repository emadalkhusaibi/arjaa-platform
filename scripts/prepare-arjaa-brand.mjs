// Web-sized derivatives of the supplied artwork. No recolouring or redrawing.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const destination=path.join(root,'public/assets/brand');
await fs.mkdir(destination,{recursive:true});
const source=process.argv[2]||path.join(destination,'arjaa-original.png');
if(path.resolve(source)!==path.join(destination,'arjaa-original.png'))await fs.copyFile(source,path.join(destination,'arjaa-original.png'));
const wordmark={left:2048,top:5628,width:3509,height:933};
const lockup={left:2048,top:1013,width:3509,height:5548};
const emblem={left:2176,top:1013,width:3332,height:4395};
await sharp(source).extract(wordmark).resize({width:840}).png().toFile(path.join(destination,'arjaa-wordmark.png'));
await sharp(source).extract(lockup).resize({width:480}).png().toFile(path.join(destination,'arjaa-lockup.png'));
// Flatten the transparent artwork onto green before clipping the outer corners.
// A resize background alone only fills letterboxing, leaving the emblem's centre clear.
const iconSize=384;
const inset=48;
const iconArtwork=await sharp(source).extract(emblem)
  .resize(iconSize-inset*2,iconSize-inset*2,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}})
  .png().toBuffer();
const faviconSvg=`<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" viewBox="0 0 384 384"><rect width="384" height="384" rx="80" fill="#081d18"/><image x="${inset}" y="${inset}" width="${iconSize-inset*2}" height="${iconSize-inset*2}" href="data:image/png;base64,${iconArtwork.toString('base64')}"/></svg>`;
await fs.writeFile(path.join(destination,'arjaa-favicon.svg'),faviconSvg);
for(const size of [32,48,192,180])await sharp(Buffer.from(faviconSvg)).resize(size,size).png().toFile(path.join(destination,`arjaa-favicon-${size}.png`));
console.log('Prepared original gold artwork for navigation, footer and browser icons.');
