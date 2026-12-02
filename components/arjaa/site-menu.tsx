'use client';
import {CmsLink as Link} from './editable-media';



import {ArrowUpRight, BookOpen, Compass, GraduationCap, HelpCircle, Menu, Mic2, Users, X} from 'lucide-react';
import {Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger} from '@/components/ui/sheet';
import {Brand} from './brand';

const details: Record<string, {icon: typeof Compass; en: string; ar: string}> = {
  '/programmes': {icon: GraduationCap, en: 'Find your path', ar: 'اختر مسارك الدراسي'},
  '/destinations': {icon: Compass, en: 'Explore the possibilities', ar: 'اكتشف وجهتك القادمة'},
  '/scholars': {icon: Users, en: 'Meet our community', ar: 'تعرّف على مجتمعنا'},
  '/about': {icon: BookOpen, en: 'Our story and our people', ar: 'قصتنا وفريقنا'},
  '/podcast': {icon: Mic2, en: 'Conversations that inspire', ar: 'حوارات وتجارب ملهمة'},
  '/faqs': {icon: HelpCircle, en: 'A little more clarity', ar: 'إجابات عن تساؤلاتك'},
};

export function SiteMenu({lang, pathname, nav}: {
  lang: 'en' | 'ar'; pathname: string; nav: string[][];
}) {
  const ar = lang === 'ar';
  return <Sheet>
    <SheetTrigger className="mobile-menu site-menu-trigger" aria-label={ar ? 'فتح القائمة' : 'Open menu'}>
      <Menu size={21} strokeWidth={1.6}/>
    </SheetTrigger>
    <SheetContent className="site-menu-panel" overlayClassName="site-menu-backdrop"
      side={ar ? 'left' : 'right'} dir={ar ? 'rtl' : 'ltr'} lang={lang} showCloseButton={false}>
      <div className="site-menu-heading">
        <SheetClose asChild><Link href={ar ? '/ar' : '/'} aria-label={ar ? 'أرجاء — الصفحة الرئيسية' : 'ARJAA home'}><Brand/></Link></SheetClose>
        <SheetClose className="site-menu-close" aria-label={ar ? 'إغلاق القائمة' : 'Close menu'}><X size={20} strokeWidth={1.5}/></SheetClose>
      </div>
      <div className="site-menu-intro">
        <SheetTitle>{ar ? 'اكتشف أرجاء' : 'Explore ARJAA'}</SheetTitle>
        <SheetDescription>{ar ? 'عالم من الخيارات. وخطوة تبدأ بك.' : 'A world of possibilities. A place to begin.'}</SheetDescription>
      </div>
      <nav className="site-menu-links" aria-label={ar ? 'القائمة الرئيسية' : 'Main navigation'}>
        {nav.map(([url, en, arabic], index) => {
          const item = details[url];
          const Icon = item.icon;
          const active = pathname === url || pathname.startsWith(`${url}/`);
          return <SheetClose key={url} asChild>
            <Link href={url} className="site-menu-link" aria-current={active ? 'page' : undefined} style={{'--menu-order': index} as React.CSSProperties}>
              <span className="site-menu-link-icon"><Icon size={21} strokeWidth={1.45}/></span>
              <span className="site-menu-link-copy"><strong>{ar ? arabic : en}</strong><small>{ar ? item.ar : item.en}</small></span>
              <ArrowUpRight className="site-menu-link-arrow" size={17} strokeWidth={1.5}/>
            </Link>
          </SheetClose>;
        })}
      </nav>
      <div className="site-menu-footer">
        <p>{ar ? 'لنتحدث عن خطوتك القادمة.' : 'Let’s talk about your next step.'}</p>
        <SheetClose asChild><Link className="site-menu-cta" href="/consultation">{ar ? 'احجز استشارة' : 'Book a consultation'}<ArrowUpRight size={18}/></Link></SheetClose>
      </div>
    </SheetContent>
  </Sheet>;
}
