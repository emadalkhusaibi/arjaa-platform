# Vercel deployment

Project: `arjaa` in `emadalkhusaibi17-7526`.

Production: https://www.arjaa.om (apex https://arjaa.om redirects here).

Verified deployment: `dpl_HFwoqKQBnzqiKZiojmKRcryxbdhV` (16 October 2026, Europe/London).

Latest update: dedicated Arabic homepage at /ar, reciprocal English/Arabic homepage
alternates and a 63-URL sitemap. Production HTTP SEO checks passed for the main
pages, both homepage languages, destination examples, exclusions and redirects.

Homepage video update: the supplied 1920×832 hero film replaces the hero picture,
with looping muted autoplay and bilingual pause/play and sound controls. The full
frame is preserved. Local production build and focused ESLint checks passed;
mobile framing, Arabic/light theme controls, and live autoplay were checked.
The production MP4 serves HTTP 206 byte ranges with video/mp4 content type.

Validation: all eight main pages returned HTTP 200 publicly; the legacy guide route
redirects to destinations with its country parameter; brand assets return 200;
invalid enquiry input returns 400. Browser checks confirmed theme/language switching,
the Arabic programme title and the initialized destinations globe, with no browser
console errors or broken loaded images in those checks.

The Vercel configuration builds this App Router application with native Next.js
using webpack. Local preview continues to use the existing Vinext setup on port
5173. The runtime is pinned to Node.js 24.x. `vercel.json` is the production build configuration; do not replace it with
the Cloudflare/Vinext build output.

Local validation:

```powershell
node node_modules/next/dist/bin/next build --webpack
node scripts/test-enquiries.mjs
node scripts/check-institution-translations.mjs
```

Deploy from this application directory after checking the linked project:

```powershell
vercel project inspect --scope emadalkhusaibi17-7526 --non-interactive
vercel deploy --prod --scope emadalkhusaibi17-7526 --non-interactive
```

`.vercelignore` excludes local runtime state, generated builds, review artifacts
and environment files from source uploads. Keep `.vercel` and `.env.local` private.

## Email configuration active

Production server-only RESEND_API_KEY (Secret) and ENQUIRY_FROM_EMAIL are configured.
Resend verifies mail.arjaa.om; sender is ARJAA <enquiries@mail.arjaa.om>.
The recipient remains fixed server-side to arjaaom@gmail.com.
A labelled live form test was accepted by Resend with HTTP 200, and the user
confirmed receipt in Gmail. Resend dashboard still showed queued at last check.
See arjaa-domain-setup.md for the test IDs and evidence.
The separate info@arjaa.om mailbox is deferred at the user's request.

The dependency lockfile includes the optional Rolldown WASM dependencies required
by npm 12 on the Linux builder. Regenerate it with npm 12 or newer if editing
dependencies; npm 11 may omit these entries.





