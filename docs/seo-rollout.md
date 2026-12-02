# SEO rollout — 16 October 2026

Canonical production origin: https://www.arjaa.om (apex redirects to www).

Implemented:
- Central page metadata for the eight main pages: descriptive titles, descriptions,
  absolute canonical URLs, Open Graph and Twitter cards using the existing hero poster.
- Organization and WebSite JSON-LD, including the English/Arabic brand names,
  published contact details, logo and social profiles. Breadcrumb JSON-LD for subpages.
- /robots.txt with public crawling allowed and a sitemap reference; API paths excluded.
- /sitemap.xml with 62 URLs: eight main pages and 54 country-specific guide URLs.
- Unique country titles/descriptions, country headings, and a visible expandable
  index with HTML links to all 54 destinations. This supplements the interactive globe.
- Search, shortlist and filtered guide states have noindex and clean country canonicals.
- Design concepts, including /concepts/previous, are noindex.
- Four old page aliases now use permanent redirects. The legacy guide preserves queries.
- Removed development preview metadata from production layout.

Validation:
- Next.js webpack production build passed, including TypeScript.
- Focused ESLint passed.
- scripts/check-seo.mjs passed against the local production server. It checks raw
  Googlebot HTML, metadata, JSON-LD, H1s, links, 62 sitemap URLs, robots, excluded
  states, aliases and a genuine 404.
- Browser: country index has 54 links; Kenya selection and Arabic heading work;
  no console errors during those checks.

Google Search Console:
- Domain property sc-domain:arjaa.om created.
- Owner account emad.alkhusaibi17@gmail.com explicitly approved by user.
- Ownership verified through Vercel DNS TXT record rec_d0ebc8fbbff4a60aa55d21a3.
- Keep the google-site-verification TXT record to retain ownership.
- Sitemap https://www.arjaa.om/sitemap.xml submitted and processed successfully.
  Google reports 62 discovered pages and a last-read date of 16 October 2026.
  The initial "Couldn't fetch" status resolved after processing; no sitemap changes
  or repeated submissions were necessary. Evidence: google-sitemap-success.png.
- Homepage live eligibility check completed and Google accepted the indexing request.
  Evidence: google-indexing-requested.png. The indexed-data report still showed
  "Discovered – currently not indexed" at submission, so search visibility is pending.

Scope and limits:
- Google decides whether and when to index and rank pages; submission is not indexing.
- The homepage now has a dedicated /ar version with server-rendered Arabic content,
  Arabic metadata, reciprocal en/ar/x-default annotations and crawlable language links.
  Its enclosing site element has Arabic language and RTL direction in the initial HTML.
  Other pages still translate client-side; dedicated Arabic subpages remain future work.
- Individual university modal profiles are not standalone indexable pages.
- A redirect migration from arjaaom.com requires access to the old site's hosting;
  only arjaa.om and the new deployment are configured here.
- No rankings, reviews, offices, accreditations or FAQ rich-result eligibility invented.

## Production verification

Deployment dpl_13eAoaCzkR1jcMJzqgWzn6uKUwM5 is READY and aliased to www.arjaa.om.
The full scripts/check-seo.mjs suite passed against https://www.arjaa.om after deploy.
Public requests using a Googlebot User-Agent returned the intended metadata and
content without authentication, noindex headers or crawl blocks on indexable URLs.

## Arabic brand discovery follow-up

- Added /ar to the sitemap (now 63 URLs), with reciprocal homepage language alternates.
- Both homepage URLs keep a stable language regardless of stored browser preference;
  choosing either updates the language used on existing subpages.
- Local production build and the expanded HTTP SEO regression suite passed.
- Browser checks confirmed Arabic -> English -> Arabic, Arabic persistence on programme
  navigation, correct RTL layout and no console errors in those interactions.
- This improves discovery eligibility; it does not establish ranking or AI citations.
- Deployed as dpl_625ZYM4uqQET5KnR2ChZZMDFXw3K, READY at www.arjaa.om.
  The expanded SEO suite passed on production, including Arabic HTML and 63 sitemap URLs.
- Google completed its live eligibility check for /ar and confirmed "Indexing requested".
  Saved proof: google-arabic-indexing-requested.png. This is a crawl-queue submission,
  not a confirmation that the Arabic URL is indexed or ranking. The previously processed
  sitemap report showed 62 pages; its newly updated XML contains 63 for the next read.

## Old-domain migration rollout

Deployment dpl_ELsM5HgTVfGmZFXHRDGkPophZnrA is READY on www.arjaa.om.
The expanded live SEO suite passed with 65 canonical sitemap URLs.
Old-domain ownership is verified. DNS cutover is saved and propagating; Google Change
of Address remains pending until HTTPS and redirects validate. See domain-migration.md.



## Migration submissions accepted — 16 October 2026

Google accepted Change of Address for both https://arjaaom.com/ and
https://www.arjaaom.com/ to arjaa.om. Both report This site is currently moving.
Deployment dpl_HFwoqKQBnzqiKZiojmKRcryxbdhV uses explicit 301 old-host redirects.
The live SEO suite and 40 mapping checks passed. Earlier pending migration status
above is superseded by this confirmation. See domain-migration.md and proof screenshots.

