import type {MetadataRoute} from 'next';
import {siteUrl,seoPages,homeLanguages} from '@/lib/seo';
import {ministryCountries} from '@/lib/ministry-guide';

export default function sitemap(): MetadataRoute.Sitemap {
 // Omit filters, private shortlists, old aliases and design experiments.
 // Do not invent lastmod dates; Google should receive actual content dates only.
 return [
  ...Object.keys(seoPages).map(path=>({url:siteUrl+path,...(path==='/'?{alternates:{languages:homeLanguages}}:{})})),
  {url:siteUrl+'/ar',alternates:{languages:homeLanguages}},
  ...ministryCountries.map(country=>({url:`${siteUrl}/destinations?country=${country.slug}`})),
 ];
}
