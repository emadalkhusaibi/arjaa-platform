# Interactive globe refinements — 15 October 2026

The destinations page retains the original geographic globe and all 54 destinations / 2,258 Ministry entries.

## Interaction

- Two-finger trackpad scrolling over the canvas rotates the globe on both axes. Wheel deltas are normalized across pixel, line and page modes. Scrolling outside the canvas remains native.
- Native Ctrl-modified trackpad pinch events zoom with bounded exponential scaling and frame-rate-independent damping. Ctrl + wheel is also supported.
- Two-touch gestures support both centroid panning and pinch zoom without selecting an underlying country.
- Destination flights take the shortest longitude path, use distance-sensitive timing and gently pull back for longer journeys. New gestures or selections interrupt the current flight. Repeated zoom clicks accumulate.
- Reduced-motion preferences remain respected; idle/offscreen rendering is suspended.

## Appearance

- Stronger geographic boundaries, brighter selected edges and blended country highlights.
- Larger bilingual labels with visibility fades and existing collision avoidance.
- Refined glass controls, a spring-animated region indicator, responsive gesture instructions and destination-preview arrival effects.
- Light and deep-green themes retained.

## Verification

- `node scripts/verify-globe-controls.mjs` — passed. Mock DOM/renderer tests cover two-axis wheel rotation, pinch in/out, normalized delta units, touch pan/pinch, repeated zoom, flight interruption, selection blending, reduced motion, context recovery and cleanup. These do not substitute for physical trackpad testing.
- `node scripts/verify-globe.mjs` — passed. All 54 country IDs, 324 neighbouring pairs, geographic reference points, label collision checks and projection/zoom limits.
- `npx tsc --noEmit` — passed.
- Focused ESLint — no errors; three existing raw-image warnings.
- `npm run build` — passed, with existing large-chunk and Vinext route-classification warnings.
- Live browser: horizontal and vertical wheel rotation, country selection, university navigation, region presets, expanded view, names toggle, English/Arabic, both themes, 1280px desktop and 390px phone layout. No horizontal overflow at phone width.
- A Vinext cold-start hydration warning reported different generated React IDs across the guide (including existing dropdowns and profile tabs); navigation and controls remained functional. No GPU/shader error was observed.

Screenshots: `output/playwright/enhanced-globe-light.jpg` and `output/playwright/enhanced-globe-arabic-green.jpg`.

References: [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Apple motion](https://developer.apple.com/design/human-interface-guidelines/motion), [MDN wheel events and pinch](https://developer.mozilla.org/en-US/docs/Web/API/Element/wheel_event).
