# Student society subdomains

Each Omani student society gets a page on its own subdomain, such as `liverpool.arjaa.om`.

## How it works

- `lib/societies.ts` holds the data: names (EN/AR), intro, highlights, theme colours, logo, and every link the society shares on Instagram.
  - Links are copied from the Instagram bio and the society's link pages (Linktree, website), so the page doesn't depend on Linktree. They are grouped as register/join, guides/website, and social. Last checked 28 Nov 2026.
  - When a society posts a new registration form, add it to `links`; remove past event links.
- A society can also have a **rich profile**: an optional `profile` field, with Liverpool's in `lib/society-profiles/liverpool.ts`. It adds these sections:
  - about and mission
  - events, which show Today, Upcoming or Past automatically using the date in Liverpool
  - an 8-topic tabbed student guide drawn from the society's own 31-page guide
  - emergency numbers, plus an after-acceptance checklist
  - a sourced timeline
  - three join steps
  - direct contacts

  Every fact names its source at the top of that file. To keep the page current, add new events to `events` when the society announces them.
- `components/arjaa/society-skyline.tsx` is original line art for the Liverpool hero: Liverpool's waterfront facing an Omani fort scene, joined by a ribbon in Oman's colours. It's decorative and not an official mark.
- `components/arjaa/society-interactive.tsx` holds the interactive parts. Each one renders complete content on the server first, and motion respects reduced-motion settings:
  - skyline landmarks you can tap or hover for a short description (a caption under the skyline on phones)
  - the menu highlights the section being read
  - the fact numbers count up
  - live event countdowns
  - a tickable after-acceptance checklist, saved in the visitor's browser only
  - copy buttons for the email and phone
  - a gentle reveal as sections scroll into view
- The header shows ARJAA × the society's logo.
- Logos live in `public/assets/societies/`. Liverpool's comes from its Linktree avatar (400px); Manchester's gold bee comes from its website (1177px PNG).
- `proxy.ts` reads the request host. When the subdomain label matches a society's `hosts`, it does this:
  - `/` is rewritten to `/societies/<slug>`.
  - `/api/*`, `/_next/*` and files are served as normal, so the enquiry form works on the subdomain.
  - Any other path gets a 308 redirect to the same path on `https://www.arjaa.om`.
  - The first item in `hosts` is the main address. Other labels redirect to it, so `loss.arjaa.om` redirects to `liverpool.arjaa.om`.
- Only societies with `published: true` are live: Liverpool, Manchester, London, Auckland and Hamilton. To preview them locally, set `SOCIETIES_PREVIEW=1` when building and starting.
- `app/societies/[slug]/page.tsx` and `components/arjaa/society-page.tsx` render the page, with styles in `society.css`. The canonical URL is the subdomain.
- The page has its own header and footer. The Shell skips the main-site header for `/societies/*`.
- Enquiries use the `society` topic and go to arjaaom@gmail.com, tagged `society:<slug>`.

| Society | Subdomains routed | Theme source |
|---|---|---|
| Liverpool (LOSS) | `liverpool`, `ossliverpool`, `loss` | Instagram @liverpool_oss: maroon liver-bird mark on parchment |
| Manchester (OSSM) | `manchester` (main), `ossm` and `ossmanchester` redirect | The society's 2026/27 guide: purple, gold and cream, with the bee logo. Rich profile in `lib/society-profiles/manchester.ts` |
| London (OSAL) | `london` (main), `osal`, `ossl` and `osallondon` redirect | Instagram @osal_london and its guide “London, sorted.”: crimson and cream with the Big Ben and Omani arches logo, plus a cream “paper” hero. Rich profile in `lib/society-profiles/london.ts` |
| Auckland (OSAA) | `auckland` (main), `osaa` and `osaauckland` redirect | Instagram @osaauckland and the logo: navy shield with the Omani flag, a kiwi, the Sky Tower and the Harbour Bridge. Rich profile in `lib/society-profiles/auckland.ts`, with no guide section because the association hasn't published a guide |
| Hamilton (OSA Hamilton) | `hamilton` (main), `osahamilton` and `osah` redirect | Instagram @osa_hamilton and its shield logo in Oman's green, red and white with a black-and-white bird. Rich profile in `lib/society-profiles/hamilton.ts`, with no guide section |

## Test locally

```
node node_modules/next/dist/bin/next build --webpack
node node_modules/next/dist/bin/next start -p 3107
```

Then open http://liverpool.localhost:3107. To also see unpublished pages such as Auckland, set `SOCIETIES_PREVIEW=1` before building and starting (the `arjaa-preview` launch configuration does this). Browsers resolve `*.localhost` to your machine. You can also open http://localhost:3107/societies/liverpool directly.

## Go live: Vercel and DNS

Do this only after deploying the code. The project is `arjaa`.

### Option A: one subdomain per society (works with any DNS provider)

1. In Vercel, open project **arjaa**, go to **Settings → Domains → Add**, and add `liverpool.arjaa.om`, `manchester.arjaa.om` and `london.arjaa.om`. Add any alias you want live too, such as `ossliverpool.arjaa.om`.
   - CLI alternative: run `vercel domains add liverpool.arjaa.om arjaa` once per subdomain.
2. At the DNS provider for `arjaa.om`, add one record for each subdomain:
   - Type `CNAME`, name `liverpool`, value `cname.vercel-dns.com`.
   - Repeat for `manchester` and `london`.

   Vercel's Domains screen shows the exact value it expects, so use that if it differs.
3. Wait for Vercel to show **Valid Configuration**. It issues the SSL certificates automatically.

### Option B: wildcard `*.arjaa.om` (new societies need no DNS changes)

Vercel can only issue a wildcard certificate when `arjaa.om` uses Vercel's nameservers.

1. At the domain registrar, set the nameservers to `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. Before switching, copy every existing DNS record into Vercel DNS: MX records for email, TXT records such as Resend's, and anything else.
2. In the project's **Settings → Domains**, add `*.arjaa.om`.
3. From then on, adding a society to `lib/societies.ts` and deploying is all it takes.

**Recommendation:** use Option A unless you plan to add many societies, because it leaves the current DNS setup and email records untouched.

## Add or update a society

1. Add an entry to `societies` in `lib/societies.ts`. The first item in `hosts` becomes the canonical subdomain.
2. Take the colours from the society's Instagram identity: `accent`, `accentDeep`, `paper`, `secondary`, plus `accentOnDark` and `night` for the deep-green site theme.
3. Build, deploy, then add the subdomain in Vercel and DNS (Option A).

## Skyline and link-preview cards
- `SocietySkyline` takes a `city`:
  - Liverpool: the Wheel and the Three Graces.
  - Manchester: Beetham Tower, the Town Hall, Central Library and a Metrolink tram.
  - London: the London Eye, Big Ben and Westminster, St Paul’s, The Shard and Tower Bridge.
  - Auckland: One Tree Hill, the Sky Tower and city centre, a yacht (City of Sails), Rangitoto and the Harbour Bridge.
  - Hamilton: balloons over the Waikato, Hamilton Gardens, the city centre, a riverside willow and Claudelands Bridge.
- A society can use `hero:'paper'`: a light cream hero in its print style, which falls back to the coloured hero in dark mode. Set `logo.fit` when a tall logo needs to fit inside the circle.
  - Both share the Omani side.
- Hotspot texts for each city are in `components/arjaa/society-interactive.tsx`.
- Each society's 1200×630 share card (`public/assets/societies/<slug>-share.jpg`) was rendered in Chrome from an HTML template, using the site fonts, the logo and the page's own skyline SVG.
