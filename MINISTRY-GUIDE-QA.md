# Study atlas verification — 29 September 2026

## Full-directory university media pass

- All 2,258 native institution profiles and 54 destinations remain intact. The library now includes 1,777 distinct institution photographs and 1,784 original-colour PNG logos; 1,547 records have both. This adds 1,501 photographs and 1,642 logos over the preceding 276/142 snapshot.
- Reviewed all 5,790 staged candidates. The decision archive contains 3,365 approved variants and 2,425 rejected candidates; variants are not counted as additional institutions. Official homepages, deeper campus/brand pages, embedded artwork and reusable Wikimedia sources were considered.
- 1,614 PNGs have actual transparent pixels. Original artwork backgrounds and colours are preserved. White marks use dark neutral badges. Photos and logos retain source/author/rights metadata; logo credits offer a PNG download. Missing imagery is explicitly labelled, with no destination-photo fallback.
- Corrected namesake/website matches before publication, including Xavier University of Louisiana, Northeastern University in China, Imam Abdulrahman Bin Faisal University and Changzhou University. Rejected portraits, event graphics, unrelated flags, sports-only marks, historical images, wrong overseas campuses, low-quality originals and malformed logo conversions.
- Photo and logo error state follows the individual file, so a failed asset does not hide a different institution's valid image. Photograph links use readable bilingual labels and image alternative text identifies the institution. Paginated imagery remains lazy-loaded and asynchronously decoded.
- `verify-atlas-refinements.mjs` passes for all 1,777 photo files and 1,784 PNG logos, uniqueness, provenance, palettes and no destination-photo fallback. `verify-ministry-guide.mjs --verify-archive` passes for all profiles, 25 programme groups, 46 affiliated colleges, 55 source document hashes and 163 archived pages. Source validation accepts real HTTP/HTTPS institutional credit URLs; rendered images remain local WebP files.
- A separate 64-bit difference-hash comparison found zero image pairs at Hamming distance 3 or below. This supplements exact file/source checks; it does not establish uniqueness against every possible crop or edit.
- TypeScript and focused ESLint pass with no errors; two native-image optimisation advisories remain. The production build passes with the existing large-chunk advisory. All four application routes are emitted.
- Source images were inspected in local contact sheets. Fresh browser interaction, responsive layout and live visual checks remain unavailable because browser access was rejected by its URL-security policy; no alternate browser protocol was used to bypass it. The development server is running and its localhost IPv6 port 5173 listener was confirmed.
- Media coverage is still incomplete: 481 photographs and 474 logos are missing; 711 records lack one or both assets. [Country coverage](docs/university-media-coverage.md) and the [2,258-entry source/gap CSV](docs/university-media-coverage.csv) record the remaining work. All collectors have finished; no background importer remains running.

The sections below are historical verification snapshots.

## University media and brand colours — preceding pass

- Added 25 reviewed campus photographs and 19 PNG logos: totals are 276 unique photographs and 142 logos across 2,258 records. Saudi Arabia now has 14 photos and 16 logos, including official university media. All 16 new Saudi logos are transparent. Across the entire library, 120 files contain actual transparency; coloured backgrounds belonging to original artwork are preserved.
- Original PNG colours remain intact. Subtle brand accents are sampled from the logos; Princess Nourah uses its official identity-page values. All logo records now have source/rights metadata, including the 18 original Arjaa imports. The attribution disclosure offers a local PNG download.
- Rejected a campus-map sign, a low-visibility sandstorm view, a historical image, a shared University City building and a graduation group. Reclassified the British University in Dubai logo instead of presenting it as a campus photograph.
- Asset uniqueness, actual PNG signatures, safe palette values, provenance, the Ministry data/archive checks, TypeScript and focused ESLint pass. Two native-image optimisation advisories remain. The production build passes with the existing large-chunk advisory.
- Source photographs and logos were reviewed in contact sheets. Fresh live browser visual/interaction checks remain unavailable under the previously reported browser URL-security restriction. The local development server was restarted and its localhost TCP listener verified.
- Coverage remains incomplete. Wikimedia repeatedly returned HTTP 429 with 600-second cooldowns; the importer honours them and is stopped. Some official university sites were unavailable or did not expose suitable media. Remaining gaps are recorded in work/moheri/media-completion/coverage.json. No placeholder is presented as a real university photo or logo.

The earlier sections below describe previous verification snapshots and counts.

## Verified data

- 54 destinations exactly match the Ministry catalogue, map geometry and local country photographs.
- 2,258 unique institution records each have a native detail record and valid source-page reference.
- 25 programme groups; 46 named affiliated/constituent colleges. No broken CID/OCR placeholder strings in native details.
- 251 unique, reviewed institution photographs; 123 sourced PNG logos. Germany has 70 photographs and 74 logos. No university card falls back to its country’s photograph. Missing imagery is explicitly labelled.
- All referenced photos have licence/source/credit metadata and valid local WebP files.
- All 55 original PDFs still match their recorded SHA-256 hashes and all 163 source-page images remain intact in the non-public work archive.
- Exact online-study country and UK-exclusion sets verified.
- No PDF links, page-reader component or page-scan image is used by the visitor interface.

## Earlier browser baseline — before the latest map refinement

These checks describe the preceding implementation. They are not a claim that the newly added camera gestures and styling received a fresh browser interaction pass.

- All 54 map controls render; country selection updates its preview and opens the correct directory.
- Zoomed Kuwait and Bahrain selections were retested after fixing moving hit targets. Map panning changes the view without changing the selection; reset returns the whole world.
- All 54 photographic destination cards load through pagination; Gulf filtering returns the five expected destinations. English country search works in Arabic mode.
- US directory shows 644 entries; next-page range is 13–24. Impossible-query empty state and reset work.
- Searching Cybersecurity finds the relevant Jordanian institutions. Zarqa’s profile displays the native approved programmes; in-profile filtering returns the bachelor’s and master’s matches.
- University of Madras profile shows eight named college records. Its institution URL reopens the same profile after reload.
- Saving Acadia, reloading the shortlist, language switching and removing the saved test record work. The test record was removed.
- Profile close/Escape restores focus to the opening control; a direct-link profile has a results-heading focus fallback.
- 390px Arabic mobile layout and full-screen profile have no horizontal overflow. Tajawal and RTL are applied. 1440px desktop uses four country-card columns and three institution-card columns, with no overflow or broken loaded images.
- Light and deep-green theme controls apply the expected colours. Map controls have 44px minimum hit areas; keyboard map/tab/country navigation works.
- Online study shows 11 destinations, seven grouped requirements and the three named exclusions.
- Added explicit hydration readiness so a visible initial-loading state precedes interactive controls.

## Build and limits

TypeScript and focused ESLint checks passed for the latest changes (no errors; three native-image optimisation advisories). Camera bounds, pointer-anchored zoom and count bands passed their unit checks. Photo source and file-content uniqueness, local PNG logos and all existing data/archive checks passed. The latest production build passed. The existing large-chunk advisory remains; no build errors occurred. The map display data was reduced from 1.11 MB to 0.47 MB without dropping any of the 54 highlighted destinations.

Browser screenshot capture returned “Unable to capture screenshot” on both the existing and isolated preview tabs. Interaction, accessibility-tree and DOM/layout checks were performed; this is not a claim of a completed screenshot-based visual review. The browser service also intermittently timed out during concurrent builds; final interactions were checked outside those timeouts.

Bulk media retrieval hit upstream rate limits, including a 600-second cooldown. Campus photography and logos are incomplete. Destination-photo fallbacks have been removed; labelled identity panels/initials cover missing assets. The Ministry dataset is a dated snapshot. Institution website addresses are those in the source and have not all been independently checked for current redirects or availability.

## Latest visual and interaction limits

The source map palette was rendered independently in light and green themes for colour inspection. All 251 retained institution photographs were reviewed in contact sheets; new German branding was also inspected. These source-asset checks are not screenshots of the running website. The browser tool previously denied access under its URL security policy, so that blocked action was not retried through another browser or raw browser protocol. Fresh browser checks of animated zoom, drag/pinch, expanded-map layout and responsive rendering remain pending.

Map implementation: transient camera coordinates update SVG transforms directly rather than rebuilding country shapes each frame; requests cancel previous camera motion; reduced-motion settings skip camera animation and inertia; pointer capture starts after drag recognition or a two-pointer gesture, and completed drags suppress country activation. Native page scrolling remains available on the unzoomed mobile map.

## 3D globe replacement — 28 September 2026

The preceding SVG camera description is now historical. The guide renders a native WebGL globe with surface shading, curved geographic boundaries, country-ID picking, a champagne palette, theme-specific lighting and local fallback posters. Drag and pinch control the sphere. Native wheel scrolling remains available unless Ctrl/Command is held; touch dragging within the globe rotates it, while the surrounding page remains scrollable. No perpetual animation runs while the globe is idle, offscreen or in a hidden tab. Reduced motion disables automatic rotation/inertia and makes destination travel immediate.

Verified:

- Every one of the 54 source destinations exists in both the 2048×1024 and 4096×2048 country textures, with the expected Ministry count. Every selection anchor resolves to the correct country at both resolutions. New Zealand's original offshore label anchor was corrected; subpixel Malta retains a geographic hit target in the smaller texture.
- Projection/inverse-projection round trips, orthonormal camera bases, backside occlusion, zoom/pole limits and shortest travel across the date line pass `scripts/verify-globe.mjs`.
- Click-versus-drag, pinch suppression of accidental selection, ordinary page scrolling, modified-wheel zoom, destination travel, auto-rotation, reduced motion, offscreen/background suspension, context restoration and cleanup pass `scripts/verify-globe-controls.mjs`. This is a mock-DOM/renderer unit test, not a browser interaction or GPU execution test.
- Existing Ministry/archive, institution image uniqueness and logo checks pass unchanged: 2,258 records, 251 unique photos and 123 PNG logos.
- TypeScript, focused ESLint and the production build pass. Native-image optimisation advisories and the existing large-chunk advisory remain.
- Light and green fallback/source renders were visually inspected. They are generated from the geographic data and are not screenshots of the running website.

Fresh browser interaction, responsive screenshot and real-device GPU checks remain pending because browser access was rejected by its URL security policy. No alternate browser interface was used to bypass that restriction.

## Globe geography and country clarity refinement

- Rebuilt the map textures with Natural Earth's 412 lake/reservoir geometries. The earlier administrative mask filled inland lakes as land; Lake Superior, Lake Victoria and Lake Baikal are now water. The Finland label anchor was moved off an inland lake to the nearest land pixel shared by both texture resolutions.
- Increased geographic boundary weight, reduced the glare and deep shading, and separated water from land with blue-grey oceans. Gold remains the study-destination accent in both site themes.
- Graph-coloured neighbouring countries into distinct tones. All 324 detected neighbouring pairs have different classes and palette colours. Destination mode is the default; the university-count layer remains available.
- Added English/Arabic country names with front-hemisphere culling, zoom-dependent detail, measured text bounds and collision avoidance. Names can be switched off. Non-listed countries expose their names and a clear “not listed in this study guide” hover caption.
- The initial latitude is limited to 24° for a more familiar world view. Selecting a destination focuses and zooms according to its geographic size.
- `verify-globe.mjs` now additionally checks independent land/sea/lake reference points at both texture resolutions, distinct adjacent colours and label placement across several world views and zoom levels. `verify-globe-controls.mjs` additionally exercises the country-name toggle.

Source renders are inspected independently; the previously recorded restriction on live browser/GPU visual checks still applies.
