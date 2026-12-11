# FuelTally

Static fuel-calculator site built with Astro 5 and Tailwind CSS 4. Twenty-four calculators and eight guides, in US, UK and metric units.

Live URL in config: `https://fueltally.app` (placeholder — change `site` in `src/data/site.ts` and `site` in `astro.config.mjs` before launch).

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # static build to dist/
npm run preview   # serve the built site
npm run audit     # post-build SEO/link/content checks (scripts/audit.mjs)
```

Node 20+ required. On Windows PowerShell, use `npm.cmd` if script execution is disabled.

## Structure

```
src/
  components/     Header, Footer, Calculator, Breadcrumbs, FAQ, RelatedCalculators
  data/           calculators.ts (24 definitions), site.ts (nav, guides, constants)
  layouts/        BaseLayout, CalcPage, GuidePage
  lib/schema.ts   JSON-LD builders
  pages/          42 routes, including 24 calculator pages and 8 guides
  scripts/calcs.ts  one calculation engine for every tool
  styles/global.css design tokens, prose, calculator/result styles
public/           favicon, logo, robots.txt, og.png
scripts/          audit.mjs, og.mjs (regenerates the social image)
audit/            competitor crawl data and scripts
competitor-audit.md  full 34-URL competitor audit
```

Every calculator page is a thin content file over `CalcPage.astro`. Formulas live only in `src/scripts/calcs.ts`; metadata lives only in `src/data/calculators.ts`.

## Competitor audit: fuelconsumptioncalc.com

Full crawl of the sitemap: 34 URLs (25 pages, 9 posts), all HTTP 200, no sampling. Full per-page record in [`competitor-audit.md`](competitor-audit.md), raw data and scripts in `audit/`.

| Area | Finding | FuelTally response |
| --- | --- | --- |
| Stack | WordPress 7.2 + Kadence, 15-23 script tags and 8-12 external scripts per page | Astro static HTML, one small bundle, no framework runtime |
| Performance | 422-567 KB decoded weight, 4 ad iframes, GTM, Analytics, AdSense, DoubleClick and Google Fonts | Zero webfonts, inline SVG only, no ads/trackers, no third-party requests |
| Schema | Homepage carries 2 `WebApplication` blocks; every page, including legal pages, carries 1 | One `@graph` per page: Organization, WebSite, WebApplication, Breadcrumb, FAQ, Article/HowTo as appropriate |
| Headings | Flat structure; MPG page has 22 H2 and 0 H3, `/km-l-calculator/` has no H1 | Single H1, nested H2/H3, one topic per section; audit fails on a missing H1 |
| Content | Median 1,911 words, range 67-3,479; repetitive template; 4 thin support pages | 800-1,300 focused words per page, tables, ranges with stated limits, linked primary sources |
| URLs | Flat slugs with correct canonicals, but inconsistent naming (`monthly-fuel-cost`, `cost-per-mile`, `ev-vs-petrol`) | One flat slug per tool, canonical with trailing slash, consistent sitemap |
| Coverage | 17 calculators including boat, generator, tractor, fleet, towing and truck; no motorcycle, motorhome, CO2 or speed tools; hybrid and EV charging are article-only | 24 calculators covering those gaps, with interactive hybrid, EV charging and speed tools |
| Above the fold | Calculator is genuinely above the fold (first input at 202 px) | Calculator first on the homepage and on every tool page, with no ads around it |
| Trust | Named author page is 67 words; no byline or reviewer on posts; visible breadcrumbs and dates absent | Methodology with constants, editorial-team byline, breadcrumbs and last-updated dates |
| Accessibility | `minimum-scale=1` blocks pinch zoom on every page | Zoom enabled, WCAG AA contrast, skip link, visible focus, labelled inputs |

## What was built

- **Calculators (24):** consumption, MPG, L/100km, km/L, unit converter, fuel cost, trip fuel, monthly cost, cost per mile, gas mileage comparison, EV vs petrol, EV charging, hybrid vs petrol, motorcycle, motorhome, boat, truck, towing, idling, CO2, speed vs economy, fleet, generator, tractor.
- **Guides (8):** good consumption benchmarks, MPG vs L/100km, tank-to-tank measurement, best speed, 22 fuel-saving tactics, EV running costs, full car running costs, diesel vs petrol.
- **Supporting pages:** calculators hub, guides hub, about, methodology, contact, privacy, terms, accessibility, 404.
- **SEO:** unique titles/descriptions, canonical URLs, Open Graph and Twitter cards with a generated 1200×630 image, JSON-LD per page, `sitemap-index.xml`, `robots.txt`, RSS feed.
- **Accessibility:** skip link, semantic landmarks, labelled inputs, unit selects with accessible names, `aria-live` results, visible focus, 7:1 body contrast, reduced-motion support, mobile menu with keyboard-accessible `<details>`.
- **Responsive:** single-column calculator on mobile; no horizontal page overflow at 375 px.

## Verification

`npm run build && npm run audit` checks all built HTML for:

- title and description length
- exactly one H1
- canonical presence
- valid JSON-LD
- duplicate titles/descriptions
- missing image alt text
- thin pages (<350 words, excluding 404)
- broken internal links

Latest run: **42 pages, 0 issues, 0 broken links, 41 sitemap URLs** (404 excluded), 41 JSON-LD blocks. All 24 calculators were also loaded in a browser and produced results with no console errors or `NaN`/`undefined` output.

## Notes

- No raster content images are used, so no image sitemap is included. The only PNG is the social-share card, generated from `scripts/og.mjs`.
- The site works without JavaScript for reading; calculators require it for live results, and the Calculate button submits the same calculation.
- Deploy `dist/` to any static host (Cloudflare Pages, Netlify, S3). Set the real domain in the two config locations first, then rebuild so canonicals, sitemap and RSS use it.
