# Arjaa live concept studio

Local route: `http://localhost:5173/concepts`.

Three directions share the same functional Arjaa content: Liquid Horizons, Editorial Journey, and Atlas Immersive. Use the top selector to compare them; appearance, Arabic/English, glass softness, and motion controls are available in the toolbar. Saved universities and favourite directions persist on this browser. Previous experiments remain at `/concepts/previous`.

This is a design preview, not a second university directory. Six destinations and 18 universities are selected from the existing Arjaa dataset. Full profiles and all 54 destinations link to `/destinations`. The source snapshot is 28 September 2026. Photography and logos reuse the existing verified media manifests, and source/artist/licence links are exposed in the page footer. No imagery was fabricated for institutions.

## Components and provenance

- Motion: spring transitions, shared layout expansion, scroll progress, parallax, image crossfades, pointer tilt, reveal animation, and dock magnification.
- Radix Dialog: keyboard focus, dismissal, accessible titles/descriptions, search/settings dialogs, and shortlist drawer.
- Embla: touch/drag destination carousel and navigation.
- cmdk: searchable destinations and universities with keyboard selection.
- Sonner: save/remove feedback.
- PhotoSwipe: zoomable photography with actual intrinsic dimensions.
- Existing Arjaa WebGL globe: real country geometry and existing destination controls; loaded only for Atlas Immersive.

The morphing profile pattern was retrieved from [ibelick / Morphing Dialog on 21st.dev](https://21st.dev/@ibelick/components/morphing-dialog). Its MIT-licensed Motion Primitives shared-layout approach was adapted around Radix accessibility, rather than using the reference's custom focus management. Copyright and licence are retained below.

The [Apple Liquid Glass Switcher reference on 21st.dev](https://21st.dev/@dennysdionigi/components/apple-liquid-glass-switcher) informed the material direction. Its implementation was not copied; the preview uses original layered CSS, backdrop blur, borders, highlights, and Motion's moving selection indicator.

[Apple Small Business on Mobbin](https://mobbin.com/sites/sections/3fdd8afe-80ee-4867-9da0-07f46ee986a4) and [Apple Enterprise on Mobbin](https://mobbin.com/sites/sections/2d70504c-69de-49a1-ae9c-afdece998232) informed typography, spacing, and photographic hierarchy. Mobbin is a visual reference, not an installed UI library. No Apple images, proprietary fonts, or product assets were copied. Arabic uses the site's Tajawal font; English uses a system font stack.

`scripts/build-concept-preview.mjs` regenerates the compact preview manifest and obtains the local photo dimensions. The main website and its media enrichment are not replaced by this preview. Choices stay local; no account or backend is required.

## Verification — 15 October 2026

- Production build and TypeScript passed. Focused ESLint passed with no errors; standard Next image warnings remain for the locally optimized images. The build reports the existing large-chunk warning for the app's directory/globe data.
- Browser checked at 1440px and 390px: all three directions, both appearances, Arabic RTL, carousel navigation, keyboard search and no-results handling, profile expansion, photo viewer close/return, shortlist persistence, direction favourites, glass controls, and calm motion.
- Globe zoom, region presets, rotation, destination dropdown, and calm-mode rotation prevention checked. Existing mocked globe-control tests also pass, with new checks that the preview cannot override device reduced motion.
- Consultation handoff carries the selected country and support goal into the existing form when opened. No message is sent by the preview.
- Preview manifest: six countries, 18 universities, 18 distinct university photo paths, 18 logo files, 42 referenced assets present. Browser check found no broken loaded images, no horizontal overflow, and no console errors after a clean load.
- Existing journey/navigation checks pass. Screenshots and browser interaction evidence are in `output/playwright/`.

## Motion Primitives MIT licence

Copyright (c) 2024 ibelick

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
