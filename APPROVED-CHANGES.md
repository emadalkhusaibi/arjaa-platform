# Approved changes in this deploy copy — do not strip

The site owner approved these for production (29 Nov and again 1 Dec 2026). They were
removed from this copy once by mistake, which reverted the live site. Keep them.

- Arabic fonts: Alexandria (h1/h2) + IBM Plex Sans Arabic (body). `app/arabic-font.css`,
  `public/fonts/alexandria*`, `public/fonts/ibm-plex-sans-arabic*`, the `var(--font-arabic)`
  rules in `components/arjaa/*.css`, `lib/paper-atlas-renderer.ts`.
- Pre-built pages: `lib/published-content.ts` reads the preview cookie only in draft mode;
  `app/api/studio-preview/{start,exit}/route.ts` toggle draft mode;
  `app/{consultation,destinations}/loading.tsx`.
- Globe: no halo band, premultiplied alpha in `lib/globe-renderer.ts`.
