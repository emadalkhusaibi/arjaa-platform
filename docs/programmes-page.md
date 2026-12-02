# Programmes page

Implemented 15 October 2026 at `/programmes`. Legacy `/our-courses-mentoring` redirects here.

## Content

The three published pathways and their benefit lists are retained from the existing `lib/content.json`, checked against https://www.arjaaom.com/our-courses-mentoring:

1. High School Scholarship Mentoring.
2. Takatuf Scholars’ Programme — preparation for Grade 11 students.
3. Life Abroad Scholarship Guidance.

Expanded explanatory copy describes each support area and suggests what students can bring to a consultation. There are no invented prices, durations, available appointments, success rates or admission guarantees. Visitors are asked to confirm scope, availability, session format, duration and fees with ARJAA.

## Features

- Stage-based entry choices and three photographic pathway cards using the existing editorial assets.
- Hash-addressable programme explorer with expandable support areas, audience, focus and preparation checklist.
- Side-by-side comparison, four-step process, scholar/community links and five programme FAQs.
- Bilingual content, dark/light themes, shared page geometry, responsive comparison table and reduced-motion handling.
- Main navigation/footer links and homepage programme-detail links lead into the new page.
- Programme enquiry links pass a validated slug into the consultation page. The selected programme, relevant study stage and discussion topic are carried into the draft. The programme can be removed. No request is sent automatically.

## Verification

- TypeScript passes; targeted ESLint has no errors (standard image optimization warnings only).
- Browser checked all three selections, opening support details, hash deep links and selection preservation when viewing comparison.
- Life Abroad enquiry verified end-to-end through the consultation review: programme title, offer-stage and arrival topic are present.
- English desktop and Arabic mobile/light layouts inspected. Shared heading baseline 209px and 64px font on desktop; 40px mobile. No horizontal page overflow; comparison region scrolls independently.
- Images load correctly. Screenshots: `programmes-preview.jpg`, `programmes-mobile-details.jpg`.
