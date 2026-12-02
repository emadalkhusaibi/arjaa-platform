# University name localisation

Updated 15 October 2026. All **2,258 Ministry entries** have Arabic display names in `lib/institution-names-ar.json`, keyed by their stable Ministry IDs.

## Behaviour

- The existing AR/EN language switch controls card headings, profile headings, shortlist exports, consultation drafts, image alternatives, save/explore labels, logo credits and design-studio university names.
- Search indexes both the Arabic display name and the original name/aliases, regardless of the interface language. Existing Arabic normalisation removes diacritics and normalises alef variants.
- Profiles retain the original name beneath the Arabic heading when it differs. Translated names are display labels, not a change to Ministry records or a claim about an institution's official Arabic branding.
- Language changes preserve selected countries, filters, open profiles and saved institution IDs. Translations are bundled locally; no visitor data is sent to a translation API.

## Provenance

`institution-names-ar-sources.json` records the method for every ID:

| Method | Entries |
| --- | ---: |
| Existing Arabic Ministry names, preserved | 168 |
| Arabic Wikidata labels | 1,116 |
| Editorial Arabic translations/transliterations and corrections | 974 |
| Total | 2,258 |

Wikidata labels use the previously matched institution entity IDs. Labels were checked for missing Arabic text, overly broad names and conflicting campus names. Editorial corrections include Changzhou University, Chiba University, UC Riverside and Merced, Maryland College Park, Louvain/Leuven, and the two Miami universities. Names derived from Wikidata are not represented as official translations. [Wikidata data access and CC0 licensing](https://www.wikidata.org/wiki/Wikidata:Data_access).

Original university names, websites, recognition conditions, source IDs and media are unchanged. Historical or repeated Ministry entries remain separate records. Arabic spellings may differ from an institution's preferred transliteration; the original name remains available for identification.

## Maintenance and validation

Add a translation and provenance entry whenever a Ministry entry is added. Keep campus/branch qualifiers and avoid replacing a specific institution with the name of a university system.

Run `node scripts/check-institution-translations.mjs` from the application directory. It validates complete ID coverage, Arabic text, unchanged English names, bilingual search for every entry, non-repeating original profile names, and important campus distinctions. TypeScript and a production build provide integration checks.
