# RoboRacers · FTC 16481

Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

## Updating the site

- Edit navigation in `lib/navigation.ts`, and contact details and season information in `lib/site-config.ts`.
- The roster, awards, outreach programs, FAQs and resource links live beside their pages in `app/`.
- Sponsor names, logos and contribution levels live in `lib/sponsors.ts`.
- Robot descriptions, pictures and individual page slugs are in `lib/robots.ts`. The site uses static images; the Lunala image is a color render from the supplied STEP assembly.
- The fabrication form and API share prices and limits from `lib/cut-pricing.ts`. Configure at least one delivery destination using `.env.example` as a guide. Keep credentials in `.env.local` or the hosting environment.

Run `npm run lint` and `npm run build` before publishing.

## Local preview

This source folder includes the original Git history and all website assets. It does not include `node_modules` or `.next`; install the locked dependencies with `npm ci`, then run `npm run dev`.

### Robot pages

`/robot` lists all five robots. Each robot has its own `/robot/[slug]` page generated from `lib/robots.ts`. The homepage slideshow crossfades automatically and provides a pause/play button, with no previous or next arrows. Photos retain their full aspect ratio.
