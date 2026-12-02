'use client';
import {CmsImage} from './editable-media';


import {useCallback,useState, type ReactNode} from 'react';
import {Combobox} from '@base-ui/react/combobox';
import {Select} from '@base-ui/react/select';
import {DirectionProvider} from '@base-ui/react/direction-provider';
import {Check, ChevronDown, Search, X} from 'lucide-react';
import {useLang} from './shell';
import './glass-select.css';

export type GlassOption = {
  value: string;
  label: string;
  description?: string;
  keywords?: string;
  image?: string;
};

type GlassSelectProps = {
  value: string;
  onValueChange: (value: string) => void;
  options: GlassOption[];
  label: string;
  caption?: string;
  icon?: ReactNode;
  className?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
};

const normalize = (text: string) => text.normalize('NFKD').toLocaleLowerCase()
  .replace(/[\u0300-\u036f\u064b-\u065f]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي');
const matches = (option: GlassOption, query: string) => {
  const text = normalize(`${option.label} ${option.keywords || ''}`);
  return normalize(query).trim().split(/\s+/).every(word => text.includes(word));
};
const sameOption = (a: GlassOption, b: GlassOption) => a.value === b.value;

function OptionCopy({option}: {option: GlassOption}) {
  return <>
    {option.image && <CmsImage className="arjaa-select-thumbnail" src={option.image} alt="" width={42} height={42} loading="lazy" decoding="async"/>}
    <span className="arjaa-select-option-copy"><span>{option.label}</span>{option.description && <small>{option.description}</small>}</span>
  </>;
}

/** Shared visual treatment; Base UI owns focus, dismissal and keyboard selection. */
export function GlassSelect({value, onValueChange, options, label, caption, icon, className = '', searchable = false, searchPlaceholder}: GlassSelectProps) {
  const {lang, t} = useLang();
  const [search, setSearch] = useState('');
  const [portalContainer,setPortalContainer]=useState<HTMLElement|null>(null);
  // Keep menus inside a parent dialog's focus boundary when used in a modal.
  const triggerRef=useCallback((element:HTMLButtonElement|null)=>setPortalContainer(element?.closest<HTMLElement>('[role="dialog"]')||null),[]);
  const selected = options.find(option => option.value === value) ?? null;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const trigger = <>
    {icon && <span className="arjaa-select-leading" aria-hidden="true">{icon}</span>}
    <span className="arjaa-select-value">{caption && <small>{caption}</small>}<span>{selected?.label || label}</span></span>
    <ChevronDown className="arjaa-select-chevron" size={15} aria-hidden="true"/>
  </>;

  return <DirectionProvider direction={dir}>
    {searchable ? <Combobox.Root<GlassOption>
      items={options} value={selected} isItemEqualToValue={sameOption} filter={matches} modal={false}
      inputValue={search} onInputValueChange={setSearch} autoHighlight
      onOpenChange={open => {if (!open) setSearch('');}}
      onValueChange={option => {if (option) onValueChange(option.value);}}
    >
      <Combobox.Trigger ref={triggerRef} className={`arjaa-select-trigger ${className}`} aria-label={label} dir={dir}>{trigger}</Combobox.Trigger>
      <Combobox.Portal container={portalContainer??undefined}>
        <Combobox.Positioner className="arjaa-select-positioner" positionMethod="fixed" sideOffset={9} align="start" collisionPadding={12}>
          <Combobox.Popup className="arjaa-select-popup arjaa-select-searchable" dir={dir} aria-label={label}>
            <div className="arjaa-select-heading"><span>{t('Choose your destination', 'اختر وجهتك')}</span><span>{options.length.toLocaleString(lang === 'ar' ? 'ar-OM' : 'en-GB')} {t('destinations', 'وجهة')}</span></div>
            <div className="arjaa-select-search">
              <Search size={16} aria-hidden="true"/>
              <Combobox.Input aria-label={t('Search destinations', 'البحث في الوجهات')} placeholder={searchPlaceholder || t('Search in English or Arabic…', 'ابحث بالعربية أو الإنجليزية…')}/>
              {search && <button type="button" onClick={() => setSearch('')} aria-label={t('Clear destination search', 'مسح بحث الوجهات')}><X size={14}/></button>}
            </div>
            <Combobox.Empty><div className="arjaa-select-empty"><Search size={22}/><strong>{t('No destinations found', 'لم نجد وجهة مطابقة')}</strong><span>{t('Try another country name.', 'جرّب اسم دولة أخرى.')}</span></div></Combobox.Empty>
            <Combobox.List className="arjaa-select-list" aria-label={label}>
              {(option: GlassOption) => <Combobox.Item key={option.value} value={option} className="arjaa-select-option">
                <OptionCopy option={option}/>
                <span className="arjaa-select-check"><Combobox.ItemIndicator><Check size={16} strokeWidth={2}/></Combobox.ItemIndicator></span>
              </Combobox.Item>}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root> : <Select.Root<string> value={value} items={options} modal={false} onValueChange={next => {if (next !== null) onValueChange(next);}}>
      <Select.Trigger ref={triggerRef} className={`arjaa-select-trigger ${className}`} aria-label={label} dir={dir}>{trigger}</Select.Trigger>
      <Select.Portal container={portalContainer??undefined}>
        <Select.Positioner className="arjaa-select-positioner" positionMethod="fixed" sideOffset={9} align="start" alignItemWithTrigger={false} collisionPadding={12}>
          <Select.Popup className="arjaa-select-popup arjaa-select-compact" dir={dir}>
            <div className="arjaa-select-heading">{label}</div>
            <Select.List className="arjaa-select-list" aria-label={label}>
              {options.map(option => <Select.Item key={option.value} value={option.value} className="arjaa-select-option">
                <Select.ItemText className="arjaa-select-option-copy">{option.label}</Select.ItemText>
                <span className="arjaa-select-check"><Select.ItemIndicator><Check size={16} strokeWidth={2}/></Select.ItemIndicator></span>
              </Select.Item>)}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>}
  </DirectionProvider>;
}
