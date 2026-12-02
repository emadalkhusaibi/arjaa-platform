import {PreviewBanner} from '@/components/arjaa/preview-banner';
import {publishedContent} from '@/lib/published-content';
import {StudioContentProvider} from '@/components/arjaa/studio-content';
import type { Metadata } from "next";
import "./globals.css";
import "./arabic-font.css";
import "./english-font.css";
import "@/components/arjaa/brand.css";
import "@/components/arjaa/themes.css";
import "@/components/arjaa/page-chrome.css";
import "@/components/arjaa/site-menu.css";
import {AppearanceProvider} from "@/components/arjaa/appearance";
import { Shell } from '@/components/arjaa/shell';
import {metadataFor,siteUrl,organizationSchema,websiteSchema} from '@/lib/seo';
import {StructuredData} from '@/components/arjaa/structured-data';
import {Analytics} from '@vercel/analytics/next';

export const metadata: Metadata = {
  ...metadataFor('/'),
  metadataBase: new URL(siteUrl),
  applicationName: 'ARJAA',
  robots: {index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1},
  icons: {
    icon: [{url:"/assets/brand/arjaa-favicon-32.png?v=2",sizes:"32x32",type:"image/png"},{url:"/assets/brand/arjaa-favicon-48.png?v=2",sizes:"48x48",type:"image/png"},{url:"/assets/brand/arjaa-favicon.svg?v=2",sizes:"any",type:"image/svg+xml"}],
    shortcut: "/assets/brand/arjaa-favicon-32.png?v=2",
    apple: {url:"/assets/brand/arjaa-favicon-180.png?v=2",sizes:"180x180",type:"image/png"},
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content=await publishedContent();
  return (
    <html lang="en" data-theme="green" suppressHydrationWarning>
      <body className="antialiased"><StructuredData data={[organizationSchema,websiteSchema]}/><script dangerouslySetInnerHTML={{__html: `(function(){try{var t=localStorage.getItem('arjaa-theme');var v=t==='light'?'light':'green';document.documentElement.dataset.theme=v;document.documentElement.style.colorScheme=v==='green'?'dark':'light'}catch(e){document.documentElement.dataset.theme='green'}})()`}}/><StudioContentProvider value={content}><AppearanceProvider><PreviewBanner/><Shell>{children}</Shell></AppearanceProvider></StudioContentProvider><Analytics/></body>
    </html>
  );
}
