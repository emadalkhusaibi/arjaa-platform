# Podcast and consultation pages

Implemented 15 October 2026.

## Routes and navigation

- `/podcast`: dedicated bilingual podcast page. `/our-podcast` redirects here.
- `/consultation`: three-step consultation request. `/book-a-consultation` redirects here.
- Main navigation, mobile menu, footer and destination planning links point to the new pages.
- Existing FAQ and About consultation dialogs remain available.

## Content provenance

Podcast content was checked against https://www.arjaaom.com/our-podcast. One episode is published: Liverpool with Ahmed Al Hinai. Its video is https://www.youtube.com/watch?v=2EQS7jIZ5jA. Edinburgh, Ohio and Amsterdam are listed as upcoming, without invented release dates or playable episodes. Guest portrait comes from the existing ARJAA asset collection. YouTube supplies the episode poster.

## Consultation delivery

The page collects study goals, discussion topics, optional reply email, preferred times and location/time zone. It generates a bilingual request using the site's existing consultation message helper. The visitor reviews the request and explicitly opens WhatsApp or an email draft to send it.

There is no live calendar availability, appointment database, automatic submission, or confirmed booking. The interface states that ARJAA confirms the time. Form values stay in React state and reset on refresh. No visitor data was sent during verification.

## Verification

- TypeScript check passes. Targeted ESLint: no errors; two existing-style `<img>` optimization warnings on the podcast page.
- Podcast: all/available/upcoming filters; embedded YouTube player successfully played the actual episode.
- Consultation: empty-name validation; required topic validation; alternate time-zone input; family preference; review content and encoded WhatsApp destination; returning to earlier steps preserves values.
- Arabic review translates system-generated labels while preserving entered text.
- Desktop and 390px mobile views checked in light and deep green, including RTL. No mobile horizontal overflow or broken podcast images found.
- Screenshots: `podcast-page-preview.jpg` and `consultation-page-preview.jpg`.
