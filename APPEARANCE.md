# Arjaa homepage appearance

The homepage now has a deep forest green theme and a pearl light theme. The header and footer appearance controls share state, and the selected appearance persists across reloads. Deep green is the default for a new visitor.

## Visual changes

- Forest, mint, sage and restrained gold gradients on the hero, headline, buttons, journey panel and contact section.
- Translucent navigation and floating section dock, with specular edges and a sliding selected state.
- Programme and scholar photo cards with pointer-following highlights, subtle perspective, image zoom, refined captions and glass controls.
- Programme and scholar detail dialogs retain Arjaa's original information and imagery.
- A moving gradient border on the hero image and journey panel, adapted from Magic UI's Shine Border.
- Consistent dark styling for comparison, recommendation, programme, institution and scholar dialogs, plus the mobile navigation sheet.
- Keyboard focus styles, touch alternatives, and reduced-motion support. Pointer tilt is disabled for touch input and reduced-motion preferences.

## Arabic typography

Arabic uses self-hosted Tajawal consistently across platforms, in weights 400, 500, 700 and 800. This replaces the previous native Apple/Noto stack at the user's request. The Open Font License is included in `public/fonts/Tajawal-OFL.txt`. Headings, captions and body text have adjusted Arabic line heights and RTL spacing.

## Gold destination artwork update

All nine destination maps are transparent PNGs with a satin champagne-gold face, bronze depth, polished edges and finely engraved contour details. The background changes between a softly lit ivory surface and a dark charcoal surface with the website theme. Maps include a north indicator, a subtle grid and an expanded artwork dialog. City markers, city selectors and city detail panels were removed at the user's request. Country selection and the separate institution lists remain; institution names and links come from the existing Arjaa guide.

Three new portrait programme illustrations replace the lower-resolution landscape stock photos: a mentoring desk, a modern library and an academic courtyard. Real scholar portraits remain unchanged. Original images remain in the asset folder. Generated PNGs are in `public/assets/maps-gold/` and `public/assets/programmes-editorial/`. The complete prompt set and generation method are in `lib/generated-artwork.json`.

## Component provenance

- Existing 21st.dev carousel and comparison adaptations were retained: `@shadcnspace/carousel-08` and `@7ovr/comparison-3`. Additional 21st.dev components were researched; new source retrieval was unavailable because the connected free source quota had been exhausted.
- [Magic UI Shine Border](https://magicui.design/docs/components/shine-border): actual source adapted to the site's CSS animation; license retained in `public/licenses/magic-ui.txt`.
- [Aceternity 3D Card](https://ui.aceternity.com/components/3d-card-effect): reference for the custom restrained pointer-perspective treatment.
- [Apple Music on Mobbin](https://mobbin.com/screens/b166b10a-4ed4-4ed1-8a8a-1446dad381a9): visual reference for artwork, rounded controls and tonal depth; no source code copied from Mobbin.
- [Apple fonts](https://developer.apple.com/fonts/): native system typography reference.

## Verification

- Gold artwork update: production build and TypeScript passed; nine PNGs verified with alpha transparency; three portrait programme PNGs integrated.
- Tajawal loaded successfully in the browser. Arabic and English were checked at desktop width during the gold artwork update. No browser errors or broken images were observed.
- City-location cleanup: TypeScript and production build passed. Browser checks confirmed no city controls, working UK/Canada switching, a working expanded map and intact institution lists. No horizontal overflow, broken images or console errors were observed at the desktop QA width.
- Production build passed.
- TypeScript check passed.
- Both themes rendered in the live browser; light appearance survived reload.
- Arabic and English layouts checked at the current 758px preview width, without horizontal overflow or broken images.
- Programme and scholar card dialogs opened correctly after introducing the new PhotoCard component.
- Browser console reported no errors during these checks.
- A fresh 390px viewport check could not be completed because the browser viewport override timed out. Responsive CSS is included, but narrow-phone verification for this appearance update remains unconfirmed.

This is a local homepage preview. Existing original-site links and contact actions are preserved. No production deployment was performed by this update.
