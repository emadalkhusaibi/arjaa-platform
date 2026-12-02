# University media update — 15 October 2026

Added 142 original university logos and 164 institution photographs across the existing 2,258 directory entries. The current publication contains 2,247 logos and 2,197 photos; 2,191 entries have both. There are 11 missing logos and 61 missing photographs across 67 entries, including five entries missing both. These unresolved assets have not been replaced with invented branding or unrelated photographs.

Candidates were matched to institution identity and country, then visually reviewed. Overseas branches were checked separately. Sources, attribution and rights information accompany the published assets. Monash Malaysia uses the shared corporate university mark, as confirmed by Monash's published Malaysia brand guidance.

## Validation

- Fully decoded every referenced logo and photograph: zero invalid or missing files.
- Requested all 306 newly added asset URLs from the local server: zero HTTP or content-type errors.
- Destinations route returned HTTP 200.
- Production build and TypeScript check passed. The build retains its existing chunk-size and route-classification notices.
- Compared all 2,197 photos using a 64-bit difference hash: zero pairs within Hamming distance 3 after replacing a duplicate Changsha campus image. This check is a useful duplicate screen, not an exhaustive guarantee against all crops or edits.
- Live browser visual inspection could not be completed because the browser security policy blocked access to the existing stale error tab. No alternate browser route was used to bypass that restriction.

## Remaining entries

See `university-media-missing.csv` for every unresolved entry and `university-media-coverage.csv` for the complete source inventory. Some sources were unavailable or restricted; other candidates were unsuitable, ambiguous, duplicated, or depicted another campus. Further assets require a suitable source and identity review before publication.

## Maintenance records

The completion run is preserved in `work/moheri/media-completion-2026-10-15`, including the baseline, candidate manifests, visual review decisions, source metadata and HTTP verification. `complete-media-review.mjs` prepares contact sheets; `complete-media-decide.mjs` records decisions; `publish-complete-media.mjs` publishes approved assets while preserving existing ones and rejecting duplicate sources. `write-full-media-audit.mjs` includes this run in the complete audit.
