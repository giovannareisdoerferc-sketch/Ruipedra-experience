# RUIPEDRA — The Nature of Stone

A concept prototype of a premium B2B website for **RUIPEDRA – World of Natural Stone, S.A.**

> **This is an independent concept, not an official company publication.** It is not connected to any RUIPEDRA system, and the enquiry form sends nothing. Search indexing is disabled by default.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000  (redirects to /pt)
npm run build && npm start
npm run lint
npx tsc --noEmit
```

Requires Node 20+. Fonts load through `next/font/google`, so the first build needs network access.

| Env var | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical, Open Graph and sitemap URLs |
| `ALLOW_INDEXING` | unset (no indexing) | Set to `true` only after the company approves a public launch |

## Stack

| Package | Version / role |
| --- | --- |
| Next.js | 16.4: App Router, Cache Components and Partial Prefetching; every route is statically prerendered |
| React | 19.3 |
| TypeScript | |
| Tailwind CSS | v4; design tokens live in `src/app/globals.css` |
| GSAP + ScrollTrigger | via `@gsap/react` `useGSAP`, with automatic cleanup |
| Three.js + React Three Fiber + Drei | Material pages only, dynamically imported |
| Lucide | Icons |

## Routes

All routes are prefixed with the locale (`/pt` is the default, `/en` is the alternative). `src/proxy.ts` redirects any unprefixed URL to `/pt`.

| Route | Content |
| --- | --- |
| `/[locale]` | Cinematic homepage: hero, origin, collection, quarry→architecture (horizontal, pinned), industrial, projects, Smart Stones, closing CTA |
| `/[locale]/materials` | Catalogue: search, facet filters, sort |
| `/[locale]/materials/[slug]` | Material detail: gallery, close-up, specification, 3D viewer, related materials, quotation CTA, "save to enquiry" |
| `/[locale]/projects` | Portfolio gallery with an application filter |
| `/[locale]/production` | Quarries, industrial units, products |
| `/[locale]/innovation` | Smart Stones and other co-funded projects |
| `/[locale]/about` | Company, values, timeline |
| `/[locale]/contact` | Enquiry form (demo mode) and verified direct contacts |

## Project structure

```
src/
  app/[locale]/          routes (root layout lives here; html lang per locale)
  app/sitemap.ts         sitemap with hreflang alternates
  app/robots.ts          disallow-all unless ALLOW_INDEXING=true
  proxy.ts               locale redirect
  i18n/                  locale config + dictionaries (pt is the source, en is typed against it)
  content/               verified company data — the future CMS layer
    company.ts           facts, quarries, facilities, contacts, funded projects
    materials.ts         Material model + data
    projects.ts          portfolio items (identity deliberately null)
    media.ts             replaceable hero video / section images
  components/
    layout/  home/  materials/  projects/  contact/  three/  ui/  motion/
  lib/
    gsap.ts              plugin registration + motion media queries
    enquiry-store.ts     session-only "save to enquiry" list
    enquiry/submit.ts    form submission boundary (demo adapter)
scripts/process-images.mjs   image pipeline (sharp → WebP / textures)
```

### Motion system

Server components mark elements with `data-words`, `data-reveal`, `data-reveal-image`, `data-parallax` and `data-expand`. Each page renders `<PageMotion />` as its **last child**. That component animates those elements after the page has hydrated, and reverts everything when the page unmounts or is hidden by Next's `<Activity>`. With `prefers-reduced-motion`, no animation runs, the horizontal sequence falls back to a vertical stack, and content is never hidden.

### 3D viewer

`components/three/StoneShowcase.tsx` loads `StoneViewer` (Three.js) only when it is needed:
- **Desktop:** loads when the viewer is scrolled near.
- **Touch or small screens:** loads after an explicit "View in 3D" tap.
- **No WebGL:** shows a static close-up instead.

The texture is the company's published photograph, not a scan, and the viewer is labelled as a prototype.

## Content integrity

Only facts published on ruipedra.pt or in its public project sheets (ALT20-01-0853-FEDER-046365, POCI-02-0853-FEDER-181020, COMPETE2030-FEDER-00354600) are stated. Each statement in `src/content` carries its source.

The following were **not published** and are displayed as `[REQUIRES COMPANY VALIDATION]` or "Information available on request":

- Technical properties and finishes for each stone
- Availability
- Production capacity and equipment
- Certifications and sustainability results
- Mission statement
- Project names, clients and locations
- Privacy policy
- Quarry photography and the official logo

Colour families in the catalogue are *indicative*, taken from each stone's name and photograph.

**Inferred, to confirm:** the programme labels "Alentejo 2020" and "COMPETE 2020" are inferred from the ALT20 / POCI code prefixes.

To change company content, edit the typed data in `src/content`. UI copy is in `src/i18n/dictionaries`.

## Adding a language (FR / ES)

1. Add the locale code to `src/i18n/config.ts`.
2. Create `src/i18n/dictionaries/fr.ts` typed as `Dictionary` (TypeScript lists any missing keys) and register it in `get-dictionary.ts`.
3. Optionally add `fr:` strings to the `Localized` fields in `src/content`. Any field without one falls back to PT.

Product names are never translated.

## Assets

See **[ASSETS.md](./ASSETS.md)** for the full manifest, the replacement status of every image and the replacement steps.

## Future phases (not implemented)

- **CMS:** the `src/content` types map onto Payload CMS collections (`materials`, `projects`, `facilities`), and `Localized<T>` maps onto localized fields.
- **Leads:** implement `EnquirySubmitter` in `src/lib/enquiry/submit.ts` against a Route Handler or Server Action that writes to PostgreSQL or a CRM. The form does not change.
- **Enquiry list:** `src/lib/enquiry-store.ts` can be replaced with a server-backed basket.
