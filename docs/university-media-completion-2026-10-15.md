# University media completion — 15 October 2026

Completed the remaining 11 logos and 61 photographs across 67 directory entries. All 2,258 Ministry entries now have both a genuine institution logo in PNG format and a corresponding institution photograph. No country, profile, or existing globe interaction was removed.

| Asset | Present | Missing |
|---|---:|---:|
| Institution logos | 2,258 | 0 |
| Institution photographs | 2,258 | 0 |
| Both | 2,258 | 0 |

The new images were selected from institution websites, government education directories, institutional partners, and identifiable editorial sources. Each candidate was visually reviewed against its institution and country. Misidentified campuses, unrelated logos, placeholders, and generic images were rejected. Source URLs and available credit information are stored in the media manifests and the per-entry coverage CSV. These records document provenance; they do not assert a new reuse licence for third-party copyrighted material.

Most additions show buildings, grounds, or facilities. The Higher Institute of Musical Arts uses a documented institute performance photograph, and Strathclyde Business School UAE uses a photograph of its Dubai campus opening. Their captions identify those subjects. Neither is represented as an exterior campus photograph. Logos retain their original colours and artwork; excess canvas was cropped from the 11 new logo assets to improve their display size.

## Validation

- Fully decoded all 2,258 referenced photographs and 2,258 logos: zero missing or invalid files.
- Checked PNG file signatures for every logo.
- Compared all 2,258 photographs using 64-bit difference hashes: zero potential duplicate pairs at Hamming distance ≤3. This is a duplicate-screening heuristic, not a guarantee against every possible crop or edit.
- Revalidated the 11 new PNG files after cropping their surrounding whitespace.
- Served and fetched all 378 assets added during both media-completion passes: every asset returned HTTP 200 with an image content type.
- `/destinations` returned HTTP 200. No application logic or page styling changed in this completion pass.

The current totals are also in `university-media-audit.json`; `university-media-missing.csv` now contains only its column headings. `university-media-coverage.csv` lists the published sources for all 2,258 entries.

Maintenance records are in `work/moheri/media-completion-2026-10-15`, including `continued-publication.json`, source manifests, candidate contact sheets, review decisions, and HTTP verification. The targeted collector is `work/moheri/continue-media.mjs`; it stages candidates only. `publish-complete-media.mjs` publishes approved candidates, and `finish-continued-media.mjs` preserves source credits and crops excess logo canvas.
