# arjaaom.com → www.arjaa.om migration

Prepared 16 October 2026 (Europe/London).

## Authorization and source inventory

The user requested moving the old site's visibility to arjaa.om, signed into Webador,
and explicitly approved verifying arjaaom.com in the Emad Search Console account.

- Old website: Webador website 7737929. Domain remains registered there.
- Public sitemap contains 19 pages. A linked legacy /meet-our-scholars URL also
  returns 200, giving 20 known source URLs.
- Public source HTML, sitemap and URL/status inventory: docs/migration-source/.
- Existing DNS backup: docs/old-domain-dns-before.json.
- Existing mailbox info@arjaaom.com uses MX mail.webador.com. Keep its MX, SPF,
  DKIM, DMARC, autodiscover, autoconfig and mail records unchanged.
- Keep nameservers ns1.openprovider.nl, ns2.openprovider.be, ns3.openprovider.eu.

## Google verification and baseline

arjaaom.com ownership verified under emad.alkhusaibi17@gmail.com using apex TXT:
google-site-verification=d6OF_MNExYL_WnGdQsKPNItjuduZOmbMmqv5a7TIZsI

Do not remove that record. Proof: old-domain-ownership-verified.png.
Baseline snapshot and screenshot: old-domain-search-baseline.txt/.png. The report's
selected range was "3 months": 17 clicks, 296 impressions, 5.7% CTR, average position
5.9. These are Search Console web-search figures, not all website or social traffic.
Overview showed 6 indexed and 6 not-indexed pages at this time.

## Prepared website changes

- lib/legacy-redirects.ts maps all 20 source URLs.
- next.config.ts redirects both old hostnames directly to the canonical new targets.
  Unknown old paths retain their path and return a real 404 if absent on the new site.
- Restored /student-success-stories with the three published testimonials and Omar's
  source portrait. Arabic translations use the existing language controls.
- Restored /partnerships with the seven collaboration categories and four levels.
  The old site labels provider examples "Coming Soon"; these are not represented as
  confirmed partners. Partnership scope and commercial terms remain subject to agreement.
- Updated remaining homepage/team/footer links to the new internal destinations.
- Sitemap now has 65 canonical URLs, including the two preserved pages and /ar.
- Local build and SEO checks passed. Both old hosts' 20 redirect mappings passed
  local HTTP tests, including replacement-page availability and tracking queries.

## DNS cutover preparation

Both arjaaom.com and www.arjaaom.com are attached to the existing Vercel arjaa project.
Vercel recommended these records for this project (read 16 October 2026):
- apex A 216.150.1.1
- apex A 216.150.16.1
- www CNAME 2c2693542dc27b3e.vercel-dns-016.com.

Before cutover, apex A is 35.204.150.5 and www uses the wildcard CNAME
website-rendering.webador.com. Add a specific www CNAME; preserve the wildcard.
Deploy and validate replacement pages before changing DNS.

Rollback, only if needed: restore apex A 35.204.150.5, remove the second new apex A
and remove the explicit www CNAME (the existing wildcard restores Webador routing).
Do not restore all defaults, cancel subscriptions or remove email/verification records.

Keep arjaaom.com registered and redirects active for at least one year; preferably
keep them longer for people following old links. Google migration processing and
rankings can fluctuate for weeks. A successful technical migration is not a ranking
guarantee. No recurring monitoring automation has been configured.

Source guidance: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

## Completed migration setup — 16 October 2026, 15:09 Europe/London

Google accepted BOTH Change of Address submissions:
- https://www.arjaaom.com/ -> arjaa.om
- https://arjaaom.com/ -> arjaa.om

Both screens show "This site is currently moving", new site arjaa.om, and start date
October 16, 2026. These URL-prefix properties inherited the already-approved parent
DNS ownership under Emad. Google's documentation states a move covers all protocols
of its source hostname; www is submitted separately as required. No extra domain-property
submission is necessary for the same apex hostname.

Proof: google-www-migration-accepted.png and google-apex-migration-accepted.png.

Production deployment dpl_HFwoqKQBnzqiKZiojmKRcryxbdhV is READY. Old-host rules now
return explicit 301 responses. Local build, all 40 local redirect mappings and all
40 live HTTPS mappings passed, including target-page availability and tracking queries.
Live checks used Google Public DNS because the local www cache still temporarily
served Webador; TLS verification remained enabled. Production SEO suite passed with
65 canonical sitemap URLs. Website DNS and both HTTPS certificates are active.

The www sample check noted duplicate targets for the combined ambassador/scholar and
programme/enquiry pages. All sampled sources have working redirects to relevant content.
This non-blocking warning did not prevent Google accepting the move.

Google's robots report had an earlier failed www fetch during certificate setup. The file
now resolves to the new crawlable robots.txt; a recrawl request was accepted. Evidence:
google-www-robots-recrawl.png. Google processing and changes to indexed URLs/rankings
are ongoing, not claimed complete. No ranking or traffic guarantee is implied.

Existing Webador email DNS and subscriptions were preserved. Keep the old domain
registered and redirects running for at least one year. The local test server was stopped.
No scheduled monitor or automatic follow-up was created.

References:
- https://support.google.com/webmasters/answer/9370220?hl=en
- https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
