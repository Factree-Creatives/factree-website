# Factree Creatives website

Next.js (App Router) site for factreesg.com. Homepage is an interactive, draggable work wall.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build

## Where things live
- `src/data/content.ts`  all work items, categories, contact details, nav. Edit titles/clients here.
- `src/components/Wall.tsx`  the interactive homepage (pan, drag cards, filters, shuffle, intro).
- `src/components/Overlay.tsx`  full-size image / YouTube viewer.
- `src/app/*`  pages: /works, /aboutus, /reviews, /muse, /contactus.
- `next.config.ts`  301 redirects for the old Squarespace URLs.
- `scripts/assets.json` + `scripts/optimise.mjs`  image pipeline:
  `node scripts/optimise.mjs "<folder with originals>"` writes `public/work/*-card.webp` and `*-full.webp`.
- `scripts/og.mjs`  regenerates the link-preview image `public/og.jpg`.

## Adding a project
1. Add the original to `scripts/assets.json` as `["slug","filename.jpg"]`, run the optimise script.
2. Add an `img(...)` line in `src/data/content.ts` (or `vid(...)` with a YouTube id).

## Planned
Content moves to Sanity so projects can be added without touching code.
