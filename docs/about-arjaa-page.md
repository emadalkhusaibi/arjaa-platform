# About ARJAA

Route: `/about`. Linked from the main navigation, mobile menu and footer. The footer team link opens `/about#team`.

## Content

- Brand-led introduction, purpose, three values and four interactive support stages.
- Eight real team profiles: founder Emad plus seven ambassadors, using the existing locally stored portraits.
- Accessible profile dialogs with introduction email links; existing consultation draft flow; collaboration email link; four FAQs.
- Full English/Arabic content and RTL layout, dark green/gold and light themes. No new dependency.

Sources: https://www.arjaaom.com/ and https://www.arjaaom.com/meet-the-team, checked 15 October 2026; existing `lib/content.json` process and team records. Biographies are editorial summaries, not quotations. No unsupported founding date, success-rate claim, active-partner claim or student-volume metric was added.

## Verification

- TypeScript no-emit: passed.
- Targeted ESLint: no errors; three standard Next image-optimisation warnings for the existing local-image approach.
- Browser: desktop 1440px and mobile 390px; English and Arabic; both themes.
- All eight team portraits loaded; no horizontal overflow on checked layouts; no runtime errors observed.
- Journey tab click and arrow-key operation; profile open/close and restored trigger focus; Arabic profile and FAQ expansion; existing consultation dialog opened successfully.
- Contact links prepare email or consultation drafts. Testing did not send any messages.
