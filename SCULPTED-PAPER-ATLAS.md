# Sculpted Paper Atlas

Historical concept: the live destinations page was restored to the original interactive globe on 15 October 2026 at the user's request. The paper implementation and assets are retained for reference; the notes below describe that earlier concept.

Local page: http://localhost:5173/destinations

The destinations page now uses the selected paper-atlas direction, contained in a rounded ivory window. The frame contains the country picker, a real interactive world map, and the selected country's photograph, institution count, and directory action.

## Material and geography

- The physical paper material is AI-generated, then clipped into every country's real Natural Earth boundary. The generated asset supplies texture, not invented geography.
- Layered edges, cast shadows, fine borders, an oval selection ring, and letterspaced country labels create the sculpted-paper treatment.
- The quiet default uses gold for featured and selected countries. Gold outlines also identify other study destinations; “Highlight all 54 destinations” fills all listed countries in gold.
- World paths retain all 54 Ministry destinations, and the existing 2,258 institution records remain unchanged. Natural Earth lake outlines are projected onto the same coordinate system.
- Zoom, drag, country selection, searchable destination menus, small-country focus, keyboard navigation, and reduced-motion preferences remain functional.
- The paper window stays ivory in both themes. The surrounding page supports the existing light and deep-green appearances. Arabic uses the existing local Tajawal fonts.

## Generated assets

Built-in imagegen was used for both material assets. The final country material is:

- `public/assets/paper-atlas/paper-relief.webp` — 1536 × 1024, 413,604 bytes; used by the renderer.
- `public/assets/paper-atlas/paper-relief.png` — full-quality source.
- `public/assets/paper-atlas/paper-relief.prompt.txt` — complete generation prompt.
- `public/assets/paper-atlas/cotton-paper.webp` — the quieter texture used for the window's paper background.

Final prompt:

> Use case: product-mockup. Asset type: high-resolution raster material tile for an interactive sculpted-paper atlas, landscape 1536 x 1024.
>
> Create a single uninterrupted full-frame macro material of sculpted handmade warm ivory cotton-rag paper. This is tactile PAPER RELIEF, not flat stationery: clearly visible raised pressed-pulp ridges, tiny interwoven cotton fibres, uneven organic paper thickness, delicate crumpled-paper micro valleys and fine raised fibrils. Like the thick embossed continental surfaces of a luxurious paper-cut atlas. The shallow sculptural texture is dense and distributed across the WHOLE frame, recognizable as white paper rather than rock, plaster, leather or fabric. Fine directional raking studio illumination from upper-left illuminates the fibre ridges and creates tiny soft grey-beige recess shadows. Luminous ivory ridges, pale warm recesses; clean premium unaged archival paper. Real detailed high-end material photography. Geometrically flat overhead view; material fills every pixel with consistent density and illumination. No scene or subject composition. Texture detail should be strong enough to read clearly when reduced, without deep cracks or dramatic folds. Preserve a neutral warm ivory overall color, never yellow or brown.
>
> Constraints: no map, no geography, no country outline, no shapes, no letters, no type, no symbols, no icons, no sheet edge, no borders, no central object, no scene, no canvas weave, no stains, no parchment aging, no broad shadows, no vignette. Only the richly tactile sculpted cotton paper material.

## Implementation

- `components/arjaa/study-guide.tsx`: new window, hero, and country preview; existing directory preserved.
- `components/arjaa/paper-atlas.tsx`: accessible map controls and material mode.
- `lib/paper-atlas-renderer.ts`: real geographic hit testing, material rendering, camera movement, and lifecycle cleanup.
- `lib/paper-atlas-lakes.json`: projected Natural Earth lakes.
- `components/arjaa/sculpted-paper-atlas.css`: responsive window and page treatment.
- `output/playwright/verify-paper-atlas.mjs`: data and camera verification.

Existing university media coverage was preserved; this work does not claim to add missing university photographs or logos. No deployment or external data mutation was performed.
