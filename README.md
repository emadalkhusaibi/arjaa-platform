# Arjaa: Student Platform for GCC Students Abroad

The website for **Arjaa**, the organisation I founded in 2025. Arjaa supports 4,000+ students from the Gulf (GCC) studying in the UK, US, Australia and beyond with academic, career and relocation help. The site is fully bilingual: English (left-to-right) and Arabic (right-to-left).

> Screenshots: add 3 to 4 images to `docs/screenshots/` and they will show here.

## Features

- **Bilingual, right-to-left aware:** separate Arabic routes (`/ar`) with their own typography, not just translated text
- **Destination guides:** country and city pages for studying abroad
- **Programmes, courses and mentoring:** what Arjaa offers, with sign-up paths
- **Societies:** pages for partner university societies
- **Scholars and success stories**
- **Podcast hub**
- **Consultation booking**
- **Interactive 3D globe** (Three.js) showing where Arjaa students study
- **SEO:** generated `sitemap.ts` and `robots.ts`, structured routes for every page

## Tech stack

- **Framework:** React with the Next.js App Router API, running on vinext (Vite) and deployed to Cloudflare Workers
- **Language:** TypeScript
- **Styling:** Tailwind CSS, shadcn/Base UI components
- **3D:** Three.js
- **Forms and validation:** React Hook Form, Zod
- **Data layer (prepared):** Drizzle ORM schema for Cloudflare D1

## Project structure

```
app/            Routes (English + /ar Arabic): destinations, programmes, societies,
                scholars, podcast, consultation, partnerships, faqs, ...
components/     129 React components (components/arjaa/ holds the site-specific ones)
lib/            Shared helpers
db/             Drizzle schema
scripts/        Build and run helpers
docs/           Design notes (globe, destinations, societies, appearance)
```

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

Image sequences and 3D assets are not stored in this repo, to keep it small.

## What I learned

- Building one design that works in both reading directions (right-to-left and left-to-right)
- Organising a large component library (129 components) so the site stays consistent
- Shipping a real product used by a real community, then iterating on feedback
