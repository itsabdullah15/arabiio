# Arabiio website

Marketing site for [Arabiio](https://www.arabiio.com), a video production "content factory" in Dubai. English and Arabic (right-to-left), built with Next.js.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript
- Tailwind CSS v4
- three.js for the small 3D scenes (loaded only when they scroll into view)
- Fonts: Poppins and Changa through `next/font`

> This Next.js version has breaking changes. Check `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm start            # http://localhost:3000
npm run lint
```

Optional environment variable:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, sitemap and structured data | `https://www.arabiio.com` |

## Project layout

```
app/
  [lang]/               en and ar routes (layout, home, services, portfolio,
                        case-studies, blog, contact, about/team, about/brand-assets)
  globals.css           theme tokens and all custom CSS
  robots.ts, sitemap.ts
components/             UI pieces (hero, pinned scroll sections, cards, forms)
lib/
  i18n/en.ts, ar.ts     all page copy; en.ts defines the Dict type
  flags.ts              show or hide the blog, team and careers pages
  social.ts             social links and WhatsApp number
  videos.ts, vimeo.ts   YouTube and Vimeo videos used on the site
  team.ts               team members
  blog.ts               reading time and date helpers
  clients.ts            client logos
public/
  brand/                logo downloads (PNG, SVG, PDF) used by the Brand Assets page
  team/, clients/, vimeo/, blog/   images
```

## Content

- **Copy and translations:** edit `lib/i18n/en.ts` and `lib/i18n/ar.ts`. Both must have the same keys, and TypeScript will tell you when one is missing.
- **Blog posts:** add an entry to `blog.posts` in both dictionaries. Each post has a `tag`, a `pull` quote and `sections` (heading plus paragraphs), which feed the table of contents. Add a cover at `public/blog/<slug>.svg`.
- **Team:** edit `lib/team.ts` and add a photo (640 x 800) in `public/team/`.
- **Videos:** YouTube ids live in `lib/videos.ts`, Vimeo ids and groups in `lib/vimeo.ts` (thumbnails in `public/vimeo/<id>.jpg`).
- **Pages on or off:** `lib/flags.ts`.

## Brand

| Colour | Hex |
| --- | --- |
| Red | `#f84c44` |
| Yellow | `#fdc13a` |
| Navy | `#182433` |
| Sand | `#f4f1ea` |

Red is used for emphasis on light backgrounds, yellow on dark ones. Logo files for download are in `public/brand/`. The SVG and PDF were traced from a small PNG, so replace them with the original vector files when available.

## Performance notes

- Link clicks start navigation immediately; the page-transition curtain only covers the load.
- three.js loads only when a 3D scene is near the viewport.
- Video players (YouTube, Vimeo) load on click. The hero background video starts after the page has loaded.
- Scroll-driven sections use transforms and opacity only.

## Known gaps

- The contact and project forms hand off to WhatsApp; there is no backend yet.
- Arabic copy (team roles, newer cards) still needs a native-speaker review.
- The hero would load faster with a short self-hosted loop instead of the YouTube background.
