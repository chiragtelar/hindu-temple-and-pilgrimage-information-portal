# Teerth Bharat — Hindu Temple & Pilgrimage Information Portal

Production-ready Next.js portal for Hindu temples, pilgrimage circuits, festivals, and Kumbh Mela information across India.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + shadcn-style UI primitives
- next-intl (`en` / `hi` / `gu`)
- React Hook Form + Zod
- Lucide icons
- Google Maps iframe embeds (no API key required)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en`).

```bash
npm run build
npm start
```

Optional: regenerate image folder placeholders:

```bash
node scripts/scaffold-assets.mjs
```

## Theme

All colors flow from [`src/config/theme.ts`](src/config/theme.ts) → CSS variables in [`src/app/globals.css`](src/app/globals.css). Components use semantic tokens (`bg-cream`, `text-primary`, `border-border`) — do not hardcode hex values in UI.

## Content & images

- Typed CMS-ready temple schema: [`src/types/temple.ts`](src/types/temple.ts)
- Data modules: [`src/data/temples/`](src/data/temples/) (114 temples across circuits)
- Kumbh: [`src/data/kumbh/`](src/data/kumbh/) with `historical` / `officially_announced` / `estimated` date status
- Replaceable images under `public/images/{category}/{slug}/` (`cover.svg`, `gallery-01.svg`, …)

## Key routes

| Path | Description |
|------|-------------|
| `/{locale}` | Homepage |
| `/{locale}/shakti-peeth/[slug]` | Shakti Peeth listing & detail |
| `/{locale}/jyotirlinga/[slug]` | 12 Jyotirlingas |
| `/{locale}/char-dham/[slug]` | Traditional Char Dham |
| `/{locale}/chota-char-dham/[slug]` | Uttarakhand Chota Char Dham |
| `/{locale}/temples/[category]/[slug]` | Famous, ancient, deity categories |
| `/{locale}/temples/state/[state]` | Explore by state |
| `/{locale}/kumbh-mela/[city]` | Kumbh Mela hub & cities |
| `/{locale}/search` | Global search |

Set `NEXT_PUBLIC_SITE_URL` for production canonical URLs (defaults to an example domain).

## Notes

- Temple timings and some historical details are written as guidance with source notes — verify locally before travel.
- Shakti Peeth lists vary by tradition; pages include tradition notes.
- Char Dham and Chota Char Dham are kept as separate circuits.
- Hindi and Gujarati UI/content should be reviewed by native speakers before production launch.
