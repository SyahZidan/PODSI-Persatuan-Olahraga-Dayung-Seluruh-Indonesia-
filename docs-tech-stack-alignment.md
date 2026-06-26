# PODSI Tech Stack Alignment

This repository is currently a Vite + React implementation. The approved target stack in `website-design.md`, `implementation-plan.md`, and `podsi prompt.md` is:

- Next.js App Router + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion
- Embla Carousel
- Strapi v5 REST API
- MySQL on Hostinger
- Hostinger media storage
- YouTube Embed
- React Leaflet

## What Is Aligned Now

- UI system uses Tailwind, shadcn-style Radix components, lucide-react icons, Embla Carousel, and motion animation.
- Required feature dependencies have been added:
  - `framer-motion`
  - `react-hook-form`
  - `zod`
  - `@hookform/resolvers`
  - `react-big-calendar`
  - `yet-another-react-lightbox`
  - `@tanstack/react-table`
  - `react-leaflet@4`
  - `leaflet@1`
  - `@formkit/auto-animate`
  - `embla-carousel-autoplay`
- Strapi-ready helpers are available in `src/lib/strapi.ts`.
- Shared formatting and YouTube helpers are available in `src/lib/utils.ts`.
- Contact form now validates with React Hook Form + Zod and posts to the Strapi `pesan-kontaks` endpoint.
- Contact and Know More maps use React Leaflet/OpenStreetMap.
- `.env.example` includes both current Vite variables and future Next.js variable names.

## Important Compatibility Notes

- `react-leaflet@5` requires React 19, so this app uses `react-leaflet@4.2.1`, which is compatible with React 18.
- The prompt mentions `@auto-animate/react`, but the published package is `@formkit/auto-animate`.
- A full Next.js App Router migration should be done as a separate project-level migration, not mixed into the current Vite router in small partial edits. Doing it halfway would break the current website.

## Next Migration Direction

When migrating to Next.js, move the current route pages into App Router structure:

- `/` -> `src/app/page.tsx`
- `/berita` -> `src/app/berita/page.tsx`
- `/berita/:slug` -> `src/app/berita/[slug]/page.tsx`
- `/event` -> `src/app/event/page.tsx`
- `/event/:id` -> `src/app/event/[slug]/page.tsx`
- `/jadwal` -> `src/app/jadwal-lomba/page.tsx`
- `/hasil` -> `src/app/hasil-lomba/page.tsx`
- `/info` -> `src/app/info-dayung/page.tsx`
- `/info/:id` -> `src/app/info-dayung/[slug]/page.tsx`

Use `src/lib/strapi.ts` as the base for server-side Strapi fetching, then adapt it to Next.js `fetch(..., { next: { revalidate } })`.
