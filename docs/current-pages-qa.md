# Current pages: polish and verification

Date: 29 September 2026. Scope confirmed by the owner: polish the current pages only. The current routes are the homepage, unified Destinations page, and existing concepts page. The former guide route permanently redirects to Destinations while retaining URL state. Team, podcast, partnerships, and success-story links continue to the original company website.

## Changes

- Unified the full globe, country directory, university profiles, shortlist and planning tools at `/destinations`. Removed duplicate guide navigation and redirected legacy links with their query parameters intact. Homepage destination cards now enter this complete directory directly.

- Added a bilingual, two-step consultation composer to the homepage. It validates the request, previews the exact message, and provides WhatsApp, email and copy actions. Drafts remain in page memory; closing and reopening retains the draft until navigation or reload. There is no false submission confirmation.
- Added institution-specific consultation drafts to Ministry profiles, preserving the institution and country in the message.
- Retained institution category and pagination in guide URLs, including reload and browser Back. Added visible removable search/category filters and validation of malformed page parameters.
- Corrected dropdown focus containment inside dialogs while retaining body portals for ordinary page controls.
- Made language, appearance and homepage/concept shortlists safe when browser storage is unavailable. Added cross-tab language/theme notifications, Arabic mobile-menu direction and labels, and corrected RTL journey-tab arrows.
- Removed punctuation from missing-logo initials and preserved explicit missing-photo/logo labels.
- Replaced an older ANU promotional portrait with an attributed photograph of its Di Riddell Student Centre after the final browser review.
- Added a repeatable file-based media audit and a spreadsheet of all remaining gaps.

## Verification evidence

- Final media audit: all 2,033 photo files and 2,105 PNG logo files exist; 2,033-source uniqueness and perceptual duplicate checks found no duplicate photograph pairs.
- TypeScript: `npx tsc --noEmit` passes.
- ESLint: full-project error check passes; existing native-image optimization warnings remain. The final shared-select and shell adjustments also pass their targeted error check.
- Production build passes all five Vinext stages. The existing client chunk-size warning remains; this is not a measured production performance certification.
- `node scripts/verify-journey-flows.mjs` passes invalid URL parameters, bilingual content, optional fields, and URL encoding with Arabic, ampersands, plus signs, question marks, hashes and newlines.
- Existing atlas, Ministry archive, globe geometry and globe-control checks pass: 54 destinations, 2,258 records, 25 programme groups, 46 affiliated-college records, 2,033 unique photographs and 2,105 PNG logos.
- Browser: the legacy Australia guide bookmark redirects to `/destinations?country=australia`. The Arabic Australia card opens its 38 institutions; the glass category menu filters Private to two entries. The Bond University profile opens within this same page in English, with its campus photo, original logo, study conditions and enquiry link. At 390px, the page and dialog fit without horizontal overflow in light and deep-green themes.
- Browser: required and whitespace-only consultation requests are rejected. Selecting a study stage works inside the modal; review/edit retains it. English and Arabic draft content and WhatsApp/email targets were inspected without sending an enquiry.
- Browser: Germany + Public + page 2 shows entries 13–24 of 107 after reload. Advancing to page 3 and using Back returns to page 2.
- Browser: opened Oldenburg's profile, checked its photo/logo/conditions/contact draft, saved it, verified persistence after reload, and removed the test-only saved entry.
- Browser: Arabic search for Norway returns the correct country from the English country menu. At 390px width, the menu and page fit the viewport. The consultation dialog also fits without horizontal overflow.
- Browser: light and deep-green themes and language changes persist through navigation. Arabic mobile navigation reaches the homepage consultation section.
- No new browser console errors appeared during final checks after the production build and development-server restart. The legacy Australia URL was rechecked, and the newly added Australian National University PNG logo and its campus photograph both decoded successfully in the profile dialog. Earlier intermediate HMR errors are retained in browser logs and were resolved.

Browser interactions were verified by keyboard. Pointer automation did not dispatch clicks reliably in this environment, so a separate pointer/touch interaction pass is not claimed. Existing automated globe-control tests cover pointer-selection versus dragging, pinch behavior and reduced motion.

## Remaining work and boundaries

The media audit reports **153 missing logos**, **225 missing institution photographs**, **108 entries missing both**, and **270 entries missing at least one**. No referenced local photo or PNG-logo file is missing or invalid. This update added 321 sourced PNG logos and 256 institution photographs, all visually reviewed before publication. Remaining gaps are recorded explicitly. Source/review provenance is retained in the coverage records.

This is the local website at `http://localhost:5173/`. It has not been deployed in this task. Consultation messages are reviewed and sent by the visitor through WhatsApp or their email client; they are not stored in a CRM or submitted to Supabase. Saved universities remain browser-local. No message was sent during verification.

See `university-media-audit.md`, `university-media-missing.csv`, and `university-media-coverage.csv` for aggregate counts, exact missing entries, and the full media inventory respectively. Re-run `node scripts/audit-university-media.mjs` after future asset additions.
