# ARJAA Google migration progress — 28 October 2026

Read-only review of the signed-in Google Search Console properties and public HTTP responses. No production configuration or indexing requests changed.

## Migration

Google's new-domain Change of Address report lists both arjaaom.com and www.arjaaom.com as moving to arjaa.om. The old domain reports that it is currently moving. Prior recorded acceptance: 16 October 2026 (12 days before this review).

Live checks: both HTTPS old-domain homepages return 301 to https://www.arjaa.om/. The old /our-courses-mentoring URL returns 301 directly to /programmes. HTTP old apex redirects to HTTPS with 308; new apex redirects to new www with 308. robots.txt allows public crawling. Sitemap returns 200. Existing scripts/check-seo.mjs passes against production (canonical metadata, raw bilingual HTML, 65 sitemap URLs, robots, deliberate noindex states, alias redirects, real 404).

## Indexing

Report last updated 23 October 2026: 50 indexed; 31 excluded. Exclusions break down into 14 crawled/not indexed URLs (all 14 are CSS assets), 2 redirect URLs, and 15 discovered/not indexed destination URLs. Do not interpret 31 as 31 failed content pages or the ratio as migration completion.

Pending destination slugs: belarus, egypt, india, iran, italy, kenya, poland, qatar, russia, singapore, south-africa, spain, taiwan, tunisia, uk. Last crawled is N/A in this report. Its five-day reporting delay means current individual status can differ.

Sitemap status Success, last read 26 October 2026, 65 discovered pages.

## Search visibility

Comparable Web performance window: 20–26 October 2026.

| Property | Clicks | Impressions | CTR | Average position |
| --- | ---: | ---: | ---: | ---: |
| arjaa.om | 1 | 32 | 3.1% | 11.0 |
| arjaaom.com | 4 | 38 | 10.5% | 3.9 |

New-domain query `arjaa`: 4 impressions, 0 clicks, average position 5.0 in this seven-day window. Across the new property's available 15–26 October data: 44 impressions, 1 click, average position 11.9; `arjaa` has 7 impressions and average position 4.1. These are small samples and averages, not universal current ranks.

Arabic homepage /ar: 4 page impressions in the seven-day view. The exact query أرجاء was absent from the displayed query table; query privacy/aggregation means this does not prove zero impressions. Page-level clicks can aggregate differently from property totals; use the headline property metrics for comparison.

Conclusion: indexing and visibility have started; Google recognises the migration; the old domain still receives search traffic. Full replacement and ranking transfer cannot yet be declared complete.

## Next review

Compare the same-length windows around 4 November 2026, including brand queries and the pending destinations. Preserve the old domain and redirects. Prioritise destination-specific useful content and Arabic landing pages if indexing/visibility stalls. No recurring monitor was created.

Sources: Google Search Console domain properties sc-domain:arjaa.om and sc-domain:arjaaom.com; https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes . Google describes replacement as gradual, potentially a few weeks or more, with no fixed crawl frequency.
