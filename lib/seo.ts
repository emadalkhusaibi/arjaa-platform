import type {Metadata} from 'next';

export const siteUrl = 'https://www.arjaa.om';
export const siteName = 'ARJAA';
export const shareImage = '/assets/video/arjaa-hero-poster.jpg';
export const homeLanguages = {en: `${siteUrl}/`, ar: `${siteUrl}/ar`, 'x-default': `${siteUrl}/`};

export const seoPages = {
 '/student-success-stories': {title: 'Student Success Stories & Study Abroad Experiences',description: 'Read ARJAA students’ experiences of mentoring, ambassador connections and life abroad. Meet Omani students and discover the support behind their journeys.'},
 '/partnerships': {title: 'Partner with ARJAA — Supporting Omani Students',description: 'Explore partnerships with ARJAA in education, tutoring, student accommodation and life abroad. Discuss a collaboration that supports Omani students and families.'},
 '/': {title: 'Study Abroad Guidance & Scholarship Mentoring in Oman', description: 'ARJAA helps Omani students plan study abroad, prepare scholarship applications and connect with student ambassadors. Book a complimentary first consultation.'},
 '/programmes': {title: 'Scholarship Mentoring & Takatuf Preparation', description: 'Compare ARJAA’s scholarship mentoring, Takatuf and Scholars Oman preparation, and life abroad guidance. Find support for your next stage of study.'},
 '/destinations': {title: 'Study Destinations & University Guide for Omani Students', description: 'Explore 54 study destinations and 2,258 entries from Oman’s Ministry university directory. Compare institutions, review conditions and build your shortlist.'},
 '/scholars': {title: 'Omani Scholars & Student Ambassadors', description: 'Meet ARJAA’s Omani scholars and student ambassadors. Discover their study abroad experiences, Ambassador of the Month and opportunities to connect.'},
 '/about': {title: 'About ARJAA — Omani-Led Study Abroad Guidance', description: 'Meet the people behind ARJAA. Discover our Omani-led approach to study abroad guidance, scholarship mentoring and a supportive student community.'},
 '/podcast': {title: 'A Scholar’s Voice — Study Abroad Podcast', description: 'Listen to ARJAA’s A Scholar’s Voice podcast. Hear Omani students share university experiences, life abroad and the lessons behind their journeys.'},
 '/faqs': {title: 'Study Abroad & Scholarship Questions Answered', description: 'Find answers about ARJAA, studying abroad, scholarship mentoring, applications, consultations and student life. Browse questions in English or Arabic.'},
 '/consultation': {title: 'Book a Free Study Abroad Consultation', description: 'Start with a complimentary ARJAA consultation. Share your study goals and questions about scholarships, universities or preparing for life abroad.'},
} as const;

export function pageMetadata(path: string, title: string, description: string): Metadata {
 const url = new URL(path, siteUrl).href;
 const fullTitle = `${title} | ${siteName}`;
 return {
  title: {absolute: fullTitle}, description,
  alternates: {canonical: url},
  openGraph: {type: 'website', siteName, title: fullTitle, description, url, locale: 'en_GB', images: [{url: new URL(shareImage, siteUrl).href, width: 1920, height: 832, alt: 'ARJAA — a journey from Oman to the world'}]},
  twitter: {card: 'summary_large_image', title: fullTitle, description, images: [new URL(shareImage, siteUrl).href]},
 };
}

export function metadataFor(path: keyof typeof seoPages): Metadata {
 const {title, description} = seoPages[path];
 const metadata = pageMetadata(path, title, description);
 if(path === '/') metadata.alternates = {canonical: `${siteUrl}/`, languages: homeLanguages};
 return metadata;
}

export const arabicHomeMetadata: Metadata = {
 ...pageMetadata('/ar', 'أرجاء — الدراسة في الخارج والإرشاد للطلاب العُمانيين', 'تساعد أرجاء الطلاب العُمانيين على التخطيط للدراسة في الخارج، والاستعداد للمنح الدراسية، واختيار الجامعات، والتواصل مع سفراء الطلاب. ابدأ باستشارة أولى مجانية.'),
 alternates: {canonical: `${siteUrl}/ar`, languages: homeLanguages},
 openGraph: {
  type: 'website', siteName: 'أرجاء | ARJAA', locale: 'ar_OM', alternateLocale: ['en_GB'],
  url: `${siteUrl}/ar`, title: 'أرجاء — الدراسة في الخارج والإرشاد للطلاب العُمانيين | ARJAA',
  description: 'إرشاد للطلاب العُمانيين في الدراسة بالخارج والاستعداد للمنح واختيار الجامعات. تعرّف على أرجاء وابدأ باستشارة أولى مجانية.',
  images: [{url: new URL(shareImage, siteUrl).href, width: 1920, height: 832, alt: 'أرجاء — من عُمان إلى العالم'}],
 },
};

export const organizationSchema = {
 '@context': 'https://schema.org', '@type': 'Organization', '@id': `${siteUrl}/#organization`,
 name: 'ARJAA', alternateName: ['Arjaa', 'أرجاء'], url: siteUrl,
 description: 'Omani-led study abroad guidance, scholarship mentoring and a global student community.',
 logo: {'@type': 'ImageObject', url: `${siteUrl}/assets/brand/arjaa-favicon-192.png`, width: 192, height: 192},
 email: 'arjaaom@gmail.com', telephone: '+96872665405',
 contactPoint: {'@type': 'ContactPoint', telephone: '+96872665405', email: 'arjaaom@gmail.com', contactType: 'customer service', availableLanguage: ['English', 'Arabic']},
 sameAs: ['https://instagram.com/arjaaom', 'https://youtube.com/@arjaa', 'https://linkedin.com/company/arjaaom'],
};

export const websiteSchema = {
 '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl}/#website`,
 name: 'ARJAA', alternateName: ['Arjaa', 'أرجاء'], url: `${siteUrl}/`,
 publisher: {'@id': `${siteUrl}/#organization`}, inLanguage: ['en', 'ar'],
};
