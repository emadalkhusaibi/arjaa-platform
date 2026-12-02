# Our Scholars

Route: `/scholars`. Header, mobile navigation, footer and the homepage scholars link now lead here.

Fajer Al Balushi is the October 2026 Ambassador of the Month, selected by ARJAA in this conversation. Portrait and role come from the existing asset library and https://www.arjaaom.com/meet-the-team. The feature highlights Scottish chapter leadership, student guidance and community support; it does not invent academic awards or qualifications. Update the explicit edition and featured ID in `lib/scholars.ts` when selecting a future recipient.

The initial gallery includes Fajer, Shihab Al Kindi, Rawan Al Sidairi and Tariq Al Quri. Additional scholar details are grounded in https://www.arjaaom.com/meet-our-ambassadors and the existing content library. Each detail dialog links to its source. The profiles do not imply recruitment availability.

Features: bilingual search and destination filters, local saved profiles, profile dialogs, student introduction requests, monthly nominations, company collaboration enquiry, student/company perspective switch, FAQs, dark/light themes, responsive cards and reduced-motion support.

Enquiries are reviewable email/WhatsApp drafts, not backend submissions. The site does not store contact form data or claim a message was sent. Company drafts include saved scholar names. Ambassador applications use ARJAA's existing form link.

Validation: TypeScript passed; targeted ESLint returned zero errors and three existing-style `img` optimization warnings. Browser checks covered profile opening, introduction review, filtering, saving, company drafts containing saved profiles, Arabic search, dark/light appearances, 1440px desktop and 390px mobile. No broken images or horizontal overflow observed on mobile, and no console warnings/errors were reported. No test enquiry was sent; the saved test profile was removed.

Screenshot: `docs/our-scholars-spotlight.jpg`.

## Refinement — 15 October 2026

Corrected the award to Ambassador of the Month, including nomination copy, draft subject, FAQ, metadata and the Arabic feature badge (سفيرة الشهر). The page remains Our Scholars.

Removed opacity-gated entrance animations so server-rendered sections are immediately readable. Adjusted anchor offsets, restored direct hash links after fonts settle, fixed profile heading markup, restored focus after dialogs close, focused the draft-review heading, rejected whitespace-only form inputs, added topic/name-alias search, localised counters, corrected save/unsave labels, increased mobile save targets and prevented mobile search zoom.

Browser checks covered direct hash reload, nomination draft in Arabic, required-name validation, dialog focus restoration, the Fajr alias and topic search, light/dark appearances and 390/1024/1440px layouts. No enquiries were sent. Screenshot: `docs/ambassador-of-the-month-refined.jpg`.
