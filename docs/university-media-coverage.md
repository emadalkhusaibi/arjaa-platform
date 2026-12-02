# University media coverage

Updated: 2026-10-15T17:55:26.058Z. All 2,258 Ministry records remain on the website, across 54 destinations. Media coverage is complete.

| Asset | Available | Coverage | Missing |
|---|---:|---:|---:|
| Institution photograph | 2,258 | 100.0% | 0 |
| Original-colour PNG logo | 2,258 | 100.0% | 0 |
| Both | 2,258 | 100.0% | 0 |

1,985 logos contain actual transparent pixels. Opaque backgrounds that are part of original artwork are preserved. White marks use a dark neutral display surface.

8,710 of 9,018 staged candidates have a recorded visual-review decision. 4,631 candidates were approved; multiple variants do not count as additional institutions. The per-entry CSV lists the exact published sources and each remaining gap.

## Source and review rules

- Real institution photography and original university marks; no AI-generated campus or invented logo.
- Source, author and rights metadata are retained. An official public URL alone is not a grant of a reusable licence; institution-owned assets are identified as copyright/trademark material.
- Institution identity and country are matched before image review. Parent universities, namesakes and overseas branches are not interchangeable.
- Campus buildings, grounds, facilities and university learning spaces are accepted. Documented photographs of the institution's activities may be used where a suitable campus image is unavailable; captions identify the actual subject. Generic country photographs, event posters and unrelated portraits are rejected.
- Exact photo hashes, source URLs and a 64-bit difference-hash comparison help detect duplicates. Perceptual matching uses Hamming distance ≤3; it is not an exhaustive guarantee against every crop or edit.
- Missing photographs show a labelled identity panel; missing logos show initials explicitly identified as initials. No directory entry is removed because its media is missing.
- Public source restrictions and upstream cooldowns are respected. Collection is a manual maintenance operation, not a background production crawler.

## Country coverage

| Country | Entries | Photos | Logos |
|---|---:|---:|---:|
| Algeria | 13 | 13 | 13 |
| Australia | 38 | 38 | 38 |
| Austria | 32 | 32 | 32 |
| Bahrain | 9 | 9 | 9 |
| Belarus | 7 | 7 | 7 |
| Belgium | 13 | 13 | 13 |
| Brunei | 2 | 2 | 2 |
| Canada | 86 | 86 | 86 |
| China | 193 | 193 | 193 |
| Cyprus | 9 | 9 | 9 |
| Czechia | 19 | 19 | 19 |
| Denmark | 8 | 8 | 8 |
| Egypt | 38 | 38 | 38 |
| Finland | 17 | 17 | 17 |
| France | 100 | 100 | 100 |
| Germany | 112 | 112 | 112 |
| Greece | 10 | 10 | 10 |
| Hong Kong | 9 | 9 | 9 |
| Hungary | 11 | 11 | 11 |
| India | 71 | 71 | 71 |
| Iran | 17 | 17 | 17 |
| Ireland | 16 | 16 | 16 |
| Italy | 74 | 74 | 74 |
| Japan | 53 | 53 | 53 |
| Jordan | 14 | 14 | 14 |
| Kenya | 1 | 1 | 1 |
| Kuwait | 7 | 7 | 7 |
| Lithuania | 5 | 5 | 5 |
| Malaysia | 40 | 40 | 40 |
| Malta | 1 | 1 | 1 |
| Morocco | 13 | 13 | 13 |
| Netherlands | 31 | 31 | 31 |
| New Zealand | 8 | 8 | 8 |
| Norway | 8 | 8 | 8 |
| Pakistan | 15 | 15 | 15 |
| Poland | 27 | 27 | 27 |
| Portugal | 21 | 21 | 21 |
| Qatar | 12 | 12 | 12 |
| Russia | 60 | 60 | 60 |
| Saudi Arabia | 29 | 29 | 29 |
| Singapore | 8 | 8 | 8 |
| Slovenia | 4 | 4 | 4 |
| South Africa | 18 | 18 | 18 |
| South Korea | 46 | 46 | 46 |
| Spain | 59 | 59 | 59 |
| Sri Lanka | 3 | 3 | 3 |
| Sweden | 17 | 17 | 17 |
| Switzerland | 17 | 17 | 17 |
| Taiwan | 5 | 5 | 5 |
| Tunisia | 12 | 12 | 12 |
| Türkiye | 27 | 27 | 27 |
| United Arab Emirates | 21 | 21 | 21 |
| United Kingdom | 128 | 128 | 128 |
| United States | 644 | 644 | 644 |

## Maintenance

Full source/review records are in `work/moheri/full-media`. `build-full-media-index.mjs` applies verified website corrections. `scan-all-university-sites.mjs`, `collect-depth-media.mjs` and `prepare-remaining-media.mjs` find candidates; `stage-all-official-media.mjs` stages local files. `stage-remaining-commons.mjs` supplements these with country-matched, attributed reusable sources. Nothing is published until its stable candidate key is approved in `review/decisions.json`.

The latest source and review records are in `work/moheri/final-media`. `final-media-identities.mjs` resolves exact names with a country check; `final-media-wiki.mjs`, `final-media-official.mjs`, `final-media-svg.mjs` and `final-media-international.mjs` collect candidate artwork. `final-media-review.mjs` creates contact sheets; `final-media-decide.mjs` records visual review. `publish-final-media.mjs` adds approved media while retaining existing reviewed assets. `audit-perceptual-media.mjs` writes potential duplicate pairs for review. `write-full-media-audit.mjs` regenerates this report and the complete per-entry CSV. Older publication scripts and manifests must not overwrite the current publication.

For an incorrect published asset, remove its manifest entry and reject its candidate before publishing a replacement. Publication deliberately does not silently delete existing assets.
