# Sculpted Paper Atlas — design QA

Historical QA record: the live destinations page was restored to the original interactive globe on 15 October 2026 at the user's request. These checks describe the earlier paper concept.

Status: **passed**. No remaining P0, P1, or P2 findings in the changed atlas flow.

## Reference and evidence

- Selected reference: `../arjaa-map-concepts-2026-10-15/03-sculpted-paper-atlas.png`, 1536 × 1024.
- Final comparison: `output/paper-atlas/paper-window-desktop-comparison.jpg`, captured at 1536 × 1024 CSS pixels, device scale approximately 1. The source and implementation were inspected together in one comparison input.
- Full window: `output/paper-atlas/paper-window-desktop.jpg`, 1536 × 1152 viewport.
- Focused material review: `output/paper-atlas/paper-relief-detail.jpg`.
- Mobile: `output/paper-atlas/paper-window-mobile-light.jpg` and `output/paper-atlas/paper-window-mobile-arabic.jpg`, 390 × 844 viewport.
- Dark-theme checks: `output/paper-atlas/paper-window-mobile-arabic-dark.jpg` and `output/paper-atlas/paper-window-desktop-dark.jpg`.
- Earlier images prefixed `before-widget-` are historical comparisons, not the final implementation.

The browser returns JPEG screenshot bytes; evidence is saved with the correct `.jpg` extension. The final comparison and detail captures were inspected for readable UI and paper detail.

## Resolved findings

1. **P1 — material was too flat.** The original faint stationery texture did not reproduce the chosen sculpted-paper treatment. Replaced country faces with a stronger AI-generated cotton-paper relief, layered coastlines, cut edges, and cast shadows. The quiet background remains a separate, fine-grain material.
2. **P1 — map lacked the requested window.** Added a rounded ivory window with an inset toolbar, paper surface, subtle edge, and soft exterior shadow. Hero, search, atlas, and country preview share this frame.
3. **P2 — initial gold coverage overwhelmed the reference.** The default now highlights featured and selected countries; other available study destinations retain gold outlines. A functional toggle highlights all 54 destinations when requested.
4. **P2 — mobile country picker overflowed its grid.** Added zero minimum widths and constrained grid tracks; the country chips scroll within their own row.
5. **P2 — Arabic heading wrapped across three lines in the narrower window.** Adjusted the mobile Tajawal display size to 40px. Final heading height is 100px over two lines.
6. **P2 — canvas intrinsic-size changes triggered resize-observer notifications.** The canvas now fills a separately sized aspect-ratio container. Pixel dimensions update only when changed, and observer updates are scheduled on an animation frame. No console errors appeared during final desktop/mobile resizing.

## Required visual surfaces

| Surface | Result |
| --- | --- |
| Typography | Serif display typography and spaced cartographic labels follow the reference. Existing system UI type and local Tajawal remain legible. Arabic maps keep true geographic orientation. |
| Spacing and layout | Heading/search balance, large central map, and horizontal photo preview follow the concept. Mobile stacks the same content without overflowing controls. The requested window adds a toolbar and inset margin, so the full composition is taller than the original edge-to-edge concept. |
| Colors and tokens | Warm ivory, champagne gold, soft beige shadows, and dark ink. The physical paper stays ivory against both the light and deep-green page themes. |
| Image quality | AI-generated material is visible on every country. Real Natural Earth paths and lakes preserve geography; the actual country photograph and its attribution are retained. The selected Canada photograph is the existing Moraine Lake image. |
| Copy and content | Clear destination search, map controls, selected-country count, and directory action. Ministry provenance and conditions are retained. No fictional institutions or approval claims were introduced. |
| Icons and surfaces | Existing Lucide icons remain consistent. The small window dots are decorative, not nonfunctional controls. Focus, selected, disabled, and hover states remain visible. |

## Functional verification

- Country shortcut changes the preview photograph, heading, and institution count.
- Clicking Spain on the actual map selects Spain; Explore destination opens `/destinations?country=spain` and its 59 entries.
- Searchable picker exposes all 54 countries; Bahrain search, selection, and 700% country focus work.
- World reset, zoom buttons, keyboard Home, and focus controls work.
- “Highlight all 54 destinations” toggles its pressed state and map rendering without changing the directory data.
- University profile opens with its photo, logo, requirements, and source links.
- Saving a university updates the shortlist. The temporary test entry was removed afterwards.
- Arabic/English switching and both themes work.
- Mobile document width stays within the viewport; controls remain available.
- Reduced-motion preferences bypass camera animation and CSS transitions.
- Final fresh-tab browser checks returned no console errors after responsive resizing.

## Automated checks

- `npm run build` — passed after the final code and CSS changes.
- `npx tsc --noEmit` — passed.
- ESLint on the new map component, renderer, and destination metadata — passed.
- `node output/playwright/verify-paper-atlas.mjs` — passed: all 54 destinations have geometry, all 2,258 records remain present, focus/zoom keep every destination in bounds, and projected lake data is available.

The build retains the existing large-chunk advisory and Vinext's route-classification notice. These are not build failures.

## Intentional differences from the image

- Geographic outlines come from real map data, rather than the generated concept's approximate countries. Brazil is not falsely highlighted as a Ministry-listed destination.
- The user's follow-up explicitly requested a rounded window, so the final framing differs from the original full-bleed page concept.
- Actual site navigation and real destination photos are retained.
- Gold highlighting is interactive and data-driven; generated textures do not replace the map's hit targets or data.

Generation details and full prompt: [SCULPTED-PAPER-ATLAS.md](./SCULPTED-PAPER-ATLAS.md).

## Completion checklist

- [x] Selected direction implemented on `/destinations`.
- [x] Rounded window and strong physical paper material.
- [x] Desktop, mobile, Arabic, and both themes reviewed.
- [x] Directory, profile, and shortlist flows preserved.
- [x] Build, types, lint, geography, and camera checks passed.
- [x] Local preview left running; no deployment performed.
