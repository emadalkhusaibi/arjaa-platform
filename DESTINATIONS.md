# Arjaa — refined destinations experience

Preview: http://localhost:5173/destinations

## Experience

The flip cards have been removed. Desktop uses a browsable directory beside an expanded profile. Below 850px, selection opens a focused sheet with an explicit return control and restored keyboard focus.

The flow is: choose a destination → explore institutions → discuss next steps with Arjaa. All nine destinations and 37 original profiles remain, including the separately listed THM campus.

Each profile includes its real PNG logo, location, original description, selected study areas, stable guide facts, official resources, and a four-step research checklist. The three profile tabs are Overview, Study options and Your plan. The checklist covers course fit, entry requirements, budget and documents; progress is separate for every institution.

Search supports English and Arabic names, locations and study-area tags. School/university and subject filters, global saved choices and a maximum-three comparison support shortlisting. The light and dark green themes remain available. Arabic uses locally hosted Tajawal, with the native Apple font stack for English where available.

## Content provenance

The base records remain the existing extraction from [Arjaa's destination guide](https://www.arjaaom.com/study-destinations) in `lib/content.json`. Older guide figures remain inside each profile's sources disclosure. They are explicitly attributed rather than presented as newly verified statistics. Discovery tags are not complete course lists.

Official course resources were checked on 28 September 2026: [UCL](https://www.ucl.ac.uk/prospective-students/undergraduate/degrees), [Edinburgh](https://study.ed.ac.uk/undergraduate), [Sheffield](https://www.sheffield.ac.uk/undergraduate/courses), [Liverpool](https://www.liverpool.ac.uk/international/find-a-course/), [Manchester](https://www.manchester.ac.uk/study/undergraduate/courses/), [Glasgow](https://www.gla.ac.uk/undergraduate/degrees/index.html), [Strathclyde](https://www.strath.ac.uk/courses/), [Nottingham Trent](https://www.ntu.ac.uk/study-and-courses/undergraduate/subject-areas), [Portsmouth](https://www.port.ac.uk/study/subject-area), [Gloucestershire](https://www.glos.ac.uk/study/subjects/), [Ohio State](https://undergrad.osu.edu/majors-and-academics/majors), and [Auckland](https://www.auckland.ac.nz/en/study/international-students/study-options-for-international-students.html).

The St. Michaels IB reference was corrected to [Advanced Placement](https://www.smus.ca/senior-school/subject-areas/advanced-placement) in the shared data and new profile. UCL and Nottingham Trent content was available through web search, although automated HTTP status checks returned 403. No claim is made that every guide figure or admissions rule has been independently reverified.

## Maps and logos

Generation mode: built-in image generation. Nine new ivory paper-relief maps have visible paper fibres, layered contours, champagne accents and transparent backgrounds, without city markers. These are illustrative artworks, not survey maps.

- Exact prompt set and original generated paths: `lib/paper-map-artwork.json`.
- Full PNGs: `public/assets/maps-paper/<country>.png`.
- Responsive PNG derivatives: `@640.png` for the hero and `@180.png` for the strip. All nine strip previews total about 313 KB.
- Maps update both the homepage and dedicated page. Original gold artwork is retained.

All 37 institution profiles now reference PNGs with alpha channels. The existing 35 already had transparency; the white card surfaces were removed. Missing logos were sourced from [Ohio State](https://www.osu.edu/assets/web/logo-web/osu-web-header-horiz.png) and Auckland's official SVG sprite at https://www.auckland.ac.nz/etc.clientlibs/uoa-digital/clientlibs/resources/img/sprite.svg?v=9. Auckland's `logo-small-new` symbol was rendered to PNG without changing its artwork. No institutional logo was generated with AI.

Logos use a light monochrome presentation in dark mode for contrast. UCL and NC State preserve their original branded lockups.

## UI provenance

The tabs adapt the retrieved [Animated Tabs by educalvolpz on 21st.dev](https://21st.dev/@educalvolpz/components/animated-tabs), demo 24930. Controlled state, tab semantics and keyboard navigation are retained. A CSS sliding indicator replaces the Motion dependency; RTL navigation, panel associations and reduced-motion handling are added.

Earlier Mobbin Apple references informed the existing project. The connector returned errors for the new searches during this refinement, so no new Mobbin screen is claimed as inspected or copied.

## Validation and limits

Production build and TypeScript passed. Focused lint has no errors, with advisory static-image warnings. Browser checks cover all destination counts, search in both languages, school and subject filters, saved choices across countries and reloads, profile tabs, checklist persistence, comparison limits, modal focus return, and phone/desktop layouts. All 37 PNG logos exist and have alpha. No broken loaded images or horizontal overflow were observed at checked sizes.

Saved choices use `arjaa-institutions-v1`; checklist progress uses `arjaa-study-checklist-v1`. Both are local to the browser, with a session fallback if storage is unavailable. The checklist is a research aid, not an application. WhatsApp prepares a message for the visitor to review and send. This change does not deploy the website or add account sync.

