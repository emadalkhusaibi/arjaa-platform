'use client';

import {useMemo} from 'react';
import {Globe2} from 'lucide-react';
import {regions} from '@/lib/ministry-guide';
import {useDirectory} from './directory-content';
import {GlassSelect} from './glass-select';
import {useLang} from './shell';

export function CountrySelect({value, onValueChange, label, caption, className}: {
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  caption?: string;
  className?: string;
}) {
  const {ministryCountries,atlasMedia}=useDirectory();const {lang} = useLang();
  const options = useMemo(() => ministryCountries.map(country => ({
    value: country.slug,
    label: lang === 'ar' ? country.nameAr : country.name,
    keywords: `${country.name} ${country.nameAr}`,
    description: `${regions[country.region][lang === 'ar' ? 1 : 0]} · ${country.count.toLocaleString(lang === 'ar' ? 'ar-OM' : 'en-GB')} ${lang === 'ar' ? 'مؤسسة' : country.count === 1 ? 'institution' : 'institutions'}`,
    image: atlasMedia.countries[country.slug]?.src,
  })).sort((a, b) => a.label.localeCompare(b.label, lang)), [lang,ministryCountries,atlasMedia]);

  return <GlassSelect value={value} onValueChange={onValueChange} options={options} label={label} caption={caption} className={className} searchable icon={<Globe2 size={18}/>}/>;
}
