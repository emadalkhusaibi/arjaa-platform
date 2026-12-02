# Arjaa study atlas

Source: https://eservices.moheri.gov.om/student/findextuniversity.aspx?culture=ar

Snapshot reviewed on **28 September 2026**. This is a dated snapshot, not an automatic Ministry feed.

## Visitor experience

- A native WebGL globe uses Natural Earth geography, distinct neighbouring countries, bilingual country labels, drag/pinch navigation, a country picker and theme-aware local fallbacks. All 54 Ministry destinations are selectable.
- Photographic destination cards are searchable and organised by the Ministry’s regional groups.
- 2,258 institution entries have native profiles with source classifications, locations, study levels, accreditation information, exceptions and websites where listed.
- 25 programme groups from the Jordanian tables and 46 named affiliated/constituent college records from India are displayed within the relevant profiles. Programme and college names participate in the main search.
- Country conditions, prior-approval requirements, online-study rules and an application sequence are readable directly on the website.
- Visitors can save institutions on their browser, search the shortlist, copy profile links, and continue to Arjaa’s consultation section.
- Arabic/Tajawal and English, light and deep-green themes, responsive dialogs, keyboard focus restoration, reduced-motion support, explicit initial-loading state.
- No PDF reader, page-scan viewer or document-download step remains in the visitor journey. Source material is retained outside the public website in the workspace’s work/moheri/source-archive for audit only.

## Routes

`/destinations` is the complete destination atlas and university directory. Parameters: `country=kuwait`, `q=...`, `institution=kuwait-1`, `view=saved|online|planning`, `kind=public|private|other`, and `page=2`. Profile links reopen the selected institution after reload. `/destinations/guide` is only a permanent compatibility redirect, preserving all query parameters. The homepage, navigation, footer and shared profile links point to the single `/destinations` experience.

## Data and media

- lib/ministry-summary.json: original catalogue dates, counts and source hashes.
- lib/ministry-institutions.json: source names, English aliases and record identifiers.
- lib/ministry-details.json: bilingual native institution fields, programme groups and college records.
- lib/ministry-native.ts: country rules, prior approval, search index and safe website links.
- lib/world-atlas.json: public-domain 1:50m Natural Earth shapes, simplified by 0.22 display pixels at world scale to reduce download/rendering cost.
- lib/atlas-media.json and public/assets/atlas: local WebP photos and their authors, licences and original source links.
- lib/institution-branding.json: 2,105 sourced PNG logos, with original colours, source/rights metadata, sampled colour accents and layout hints for wide wordmarks.
- lib/atlas-camera.ts: bounded camera math and point-preserving zoom.
- public/assets/institutions: added local campus photographs and PNG logos.

All 54 destinations have photographs. **2,033 institution records have unique, reviewed photographs; 2,105 have sourced PNG logos (1,882 contain actual transparent pixels). 1,988 entries have both.** All 2,258 Ministry entries remain available; full media coverage is still incomplete. [The coverage report](docs/university-media-coverage.md) summarises every country; [the audit CSV](docs/university-media-coverage.csv) lists sources and outstanding gaps for every entry.

Missing campus photography shows a labelled institution identity panel; missing logos show initials explicitly identified as initials. No repeated destination image is presented as a university photograph. Wide wordmarks receive wider badges; white marks receive a dark neutral surface. Original artwork colours and opaque artwork backgrounds are preserved. The attribution disclosure includes a local PNG download. Images are local, decoded asynchronously and lazy-loaded in paginated results. Image failures are tracked by file so moving to a different institution does not leave its valid media hidden.

The full-directory pass reviewed university homepages, campus/about/brand pages, embedded marks and reusable country-matched Wikimedia assets. It rejected unrelated event graphics, namesake mismatches, historical portraits, campus maps, third-party marks and unsuitable photographs. Source, author and rights metadata are retained. Public institutional media is explicitly identified as institution-owned; its public availability is not represented as an open licence.

Current collection and publication scripts live in work/moheri/final-media and work/moheri/final-media-*.mjs, with the original source archive retained in work/moheri/full-media. Every staged candidate needs an explicit visual-review decision before publication through publish-final-media.mjs. The importer preserves existing reviewed media, uses atomic staging checkpoints, and skips duplicate photograph content/source URLs. A separate perceptual comparison flags close visual matches for review. Exact website corrections are recorded in verified-website-overrides.json. No ongoing background importer is part of the website.

Older media-completion and enriched manifests are historical and must not overwrite the current media publication. The private source/review archive is retained for maintenance; visitors read all study details directly on the website.

## Interpretation

The 2,258 records include campuses and historical institution names from the source; this is not a claim that every record is a distinct currently operating university. The Ministry’s historic classifications and website addresses are reproduced as source information, not independently certified current details. Where the source omits a field, the profile says so rather than inventing it.

Listing does not establish approval for a particular course, equivalency, travel permission or an Arjaa partnership. Students must verify their exact institution, campus, programme, qualification and mode and obtain written Ministry approval before study. Important country restrictions and institution exceptions are included in the profiles.

The distance-learning section follows the updated notice dated 9 October 2025, published in the portal on 18 November 2025: 11 destinations, seven grouped requirements, and explicit exclusions for Heriot-Watt, Essex and Liverpool.

## Verification and refresh

### 3D study globe — 28 September 2026

The guide now uses a native WebGL sphere, with geographic country textures, spherical surface normals, horizon occlusion, soft studio lighting and theme-aware champagne/gold colours. It replaces the projected SVG in the guide; the original atlas geometry is retained as an offline source. No new runtime dependency or external map service is required.

Drag rotates at every zoom level; pinch or Ctrl/Command-scroll zooms. Arrow keys rotate, +/− zoom and Home resets. Region presets and country selection use shortest-route camera travel. Rotation is opt-in, suspends offscreen/in background tabs and respects reduced-motion preferences. All 54 destinations remain accessible through the native picker, including the far side of the globe. Expanded mode includes a direct directory action. Context loss and unsupported WebGL preserve the study workflow with local theme-aware posters and the country picker.

Implementation: `lib/globe-math.ts`, `lib/globe-renderer.ts`, `lib/globe-controller.ts`, `lib/globe-countries.json`, `components/arjaa/world-atlas.tsx`, `components/arjaa/study-globe.css`, and `public/assets/globe/`. The local Natural Earth source produces 2K/4K country-ID and border textures through `work/moheri/build-globe.mjs`. Small islands retain a one-pixel target at low resolution and larger screen-space selection targets. Country anchors are validated against both texture resolutions. `work/moheri/render-globe-posters.py` produces the no-WebGL fallback assets from the same geographic data.

Run `node scripts/verify-globe.mjs` for geographic/projection/asset checks and `node scripts/verify-globe-controls.mjs` for controller interaction tests with a mock DOM and renderer. These do not replace a real-device WebGL and visual interaction review.

Country clarity refinement: Natural Earth's 412 lakes/reservoirs are now cut out of the country mask, and all 324 detected neighbouring country pairs receive different tonal classes. A blue-grey ocean and stronger borders clarify the coastlines, with gold retained for study destinations. English/Arabic labels use measured text bounds and collision avoidance; their density increases with zoom and the Names control can hide them. The University count layer is optional. `lib/globe-labels.ts` manages label placement; `lib/globe-palette.json` is shared by the renderer and fallback generator. Geographic sources and licensing are recorded in `public/assets/globe/SOURCES.md`.

Run `node scripts/verify-ministry-guide.mjs` and `node scripts/verify-atlas-refinements.mjs`. The second check covers camera bounds/anchored zoom, colour bands, actual PNG logo files, unique photo sources/contents and the absence of a country-photo fallback. In this workspace, append `--verify-archive` to additionally check all 55 source PDF hashes and 163 archived source-page images. The ordinary check requires no PDFs or page images in the website.

Refresh the source catalogue and each changed document together, visually review OCR-sensitive Arabic decisions, regenerate native data and update the displayed date only after review. Extraction scripts and intermediate source comparisons are retained in work/moheri. Any regeneration must preserve manually verified exceptions, programme lists, merged college rows and source-language corrections. Recheck image licences/credits for replacement media.

