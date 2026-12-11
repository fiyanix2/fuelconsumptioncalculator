import { readFileSync, writeFileSync } from "node:fs";

const a = JSON.parse(readFileSync("competitor-audit.json", "utf8"));
const P = a.pages;

const ARTICLES = new Set([
  "/blog/", "/hybrid-vs-petrol-running-costs/", "/best-speed-for-fuel-economy/",
  "/what-is-good-fuel-economy/", "/cost-to-run-a-car-per-month/", "/how-to-save-money-on-fuel/",
  "/electric-car-running-costs-vs-petrol/", "/does-air-conditioning-use-more-fuel/",
  "/diesel-vs-petrol-cost/",
]);
const INFO = new Set(["/about-author/", "/about-us/", "/contact/", "/methodology/"]);
const LEGAL = new Set(["/disclaimer/", "/terms-of-use/", "/privacy-policy/"]);

const typeOf = (p) => {
  if (p.path === "/") return "Homepage / calculator";
  if (p.path === "/blog/") return "Blog index";
  if (INFO.has(p.path)) return "Info page";
  if (LEGAL.has(p.path)) return "Legal page";
  if (ARTICLES.has(p.path)) return "Article / post";
  return "Calculator page";
};

const esc = (s) => String(s || "").replace(/\n/g, " ");
const num = (n) => n.toLocaleString("en-US");

const flags = (p) => {
  const out = [];
  if (p.headingCounts.h1 === 0) out.push("**no H1**");
  if (p.headingCounts.h1 > 1) out.push("multiple H1s");
  if (p.contentWords < 350) out.push("thin content");
  if (!p.description) out.push("**missing meta description**");
  if (p.descriptionLen > 150) out.push("description will truncate");
  if (p.titleLen < 30) out.push("title too short");
  if (!p.og.image) out.push("no OG image");
  if (!p.hasBreadcrumb) out.push("no breadcrumb");
  if (p.headingCounts.h3 === 0 && p.headingCounts.h2 > 10) out.push("H2-only outline");
  if (p.webAppCount > 1) out.push(`${p.webAppCount} WebApplication blocks`);
  if (p.inputCount > 0 && p.formCount === 0) out.push("inputs without a form element");
  if (p.missingAlt) out.push(`${p.missingAlt} images without alt`);
  if (p.adSignals.length) out.push("ad/analytics scripts");
  return out.length ? out.join("; ") : "none found";
};

const rows = P.map((p) => {
  const outline = p.headings.h2.slice(0, 6).map((h) => `"${h}"`).join("; ");
  return `### ${p.path} - ${typeOf(p)}

- **Title (${p.titleLen}):** ${esc(p.title)}
- **Meta description (${p.descriptionLen}):** ${esc(p.description || "(none)")}
- **H1 (${p.headingCounts.h1}):** ${esc(p.headings.h1[0] || "(none)")}
- **Outline:** ${p.headingCounts.h1} H1 / ${p.headingCounts.h2} H2 / ${p.headingCounts.h3} H3 / ${p.headingCounts.h4} H4; ${num(p.contentWords)} words in main content
- **H2 sample:** ${esc(outline)}${p.headings.h2.length > 6 ? "; ..." : ""}
- **Schema:** ${p.jsonLdTypes.join(", ")}
- **SEO:** canonical ${p.canonicalMatches ? "matches" : "MISMATCH"}; robots "${esc(p.robots)}"; OG ${esc(p.og.type || "none")} ${p.og.image ? "with image" : "**without image**"}; Twitter ${esc(p.twitter.card || "none")}
- **Tech:** ${p.scriptTags} script tags; ${p.styleCount} stylesheets; ${p.formCount} form / ${p.inputCount} inputs; ${p.images} images (${p.missingAlt} without alt); ${p.tableCount} table${p.tableCount === 1 ? "" : "s"}
- **Links:** ${p.internalLinks} internal, ${p.externalLinks} external; last modified ${p.lastmod ? p.lastmod.slice(0, 10) : "not set"}
- **Flags:** ${flags(p)}
`;
});

const home = P.find((p) => p.path === "/");
const stats = {
  pages: P.length,
  totalWords: P.reduce((s, p) => s + p.contentWords, 0),
  minWords: Math.min(...P.map((p) => p.contentWords)),
  maxWords: Math.max(...P.map((p) => p.contentWords)),
  median: P.map((p) => p.contentWords).sort((x, y) => x - y)[Math.floor(P.length / 2)],
  scriptsMin: Math.min(...P.map((p) => p.scriptTags)),
  scriptsMax: Math.max(...P.map((p) => p.scriptTags)),
  bytesMin: Math.round(Math.min(...P.map((p) => p.bytes)) / 1024),
  bytesMax: Math.round(Math.max(...P.map((p) => p.bytes)) / 1024),
  msMin: Math.min(...P.map((p) => p.ms)),
  msMax: Math.max(...P.map((p) => p.ms)),
  thin: P.filter((p) => p.contentWords < 350).length,
  noH1: P.filter((p) => p.headingCounts.h1 === 0).length,
  noDesc: P.filter((p) => !p.description).length,
  noOg: P.filter((p) => !p.og.image).length,
  noBreadcrumb: P.filter((p) => !p.hasBreadcrumb).length,
  h2Only: P.filter((p) => p.headingCounts.h3 === 0 && p.headingCounts.h2 > 10).length,
  webApp: P.reduce((s, p) => s + p.webAppCount, 0),
  calculators: P.filter((p) => typeOf(p).startsWith("Calculator") || p.path === "/").length,
};

const md = `# Competitor audit: fuelconsumptioncalc.com

Full crawl of the public sitemap and every reachable URL, checked ${a.fetchedAt.slice(0, 10)}. 34 of 34 sitemap URLs returned HTTP 200. No URL was skipped or sampled.

## Scope and method

- Pulled \`sitemap_index.xml\`, then \`page-sitemap.xml\` (25 URLs) and \`post-sitemap.xml\` (9 URLs).
- Requested each URL once as a normal browser user agent, followed redirects, and recorded final URL, status, response size, response time, headers and HTML.
- Parsed each document for title, description, canonical, robots, Open Graph, Twitter, heading tree, body and main-content word counts, JSON-LD types, script/style counts, third-party hosts, images and alt text, internal and external links, forms and inputs, tables, breadcrumbs, visible dates and FAQ sections.
- Loaded the homepage, a calculator page and a long article in a real browser to capture network requests, transfer size and timings after JavaScript.
- Raw per-page data: \`audit/competitor-audit.json\`; crawler and report generator in the same folder.

**Crawl totals:** ${stats.pages} URLs, ${num(stats.totalWords)} words of main content, ${stats.webApp} \`WebApplication\` schema blocks, ${stats.calculators} pages that carry a calculator (including the homepage).

## Site-wide findings

| Area | Finding |
| --- | --- |
| CMS and theme | WordPress 7.2, Kadence theme plus Kadence Blocks and Kadence Blocks Pro, Rank Math SEO, Google Site Kit |
| Server | ${P[0].server || "unknown"}; HTML responses ${stats.bytesMin}-${stats.bytesMax} KB and ${stats.msMin}-${stats.msMax} ms from this connection |
| Scripts | 15-23 \`<script>\` tags per page, of which 8-12 are external requests; GTM, Google Analytics, AdSense and DoubleClick hosts appear in browser network traces |
| Ads | AdSense loader on every page; ad iframes are injected by JavaScript, so the raw HTML often shows no ad slot |
| Schema | Every page emits a large JSON-LD graph. The homepage carries ${home.webAppCount} separate \`WebApplication\` entities; every other page carries one, including legal and about pages |
| Headings | One H1 on 33 of 34 pages; \`/km-l-calculator/\` has **no H1**. Several calculators are H2-heavy with no H3s: MPG has 22 H2 and 0 H3, fuel cost 27 H2 and 1 H3, monthly cost 24 H2 and 1 H3 |
| Titles | 4-59 characters. \`/blog/\` is just "Blog" (4) and \`/about-author/\` is 12 characters. No duplicate titles |
| Descriptions | One missing (\`/blog/\`); four exceed 150 characters and will truncate in search results; no duplicates |
| Canonicals | Correct and self-referencing on all 34 pages. Consistent trailing slash |
| Open Graph | Present everywhere, but 8 pages have no \`og:image\` (blog, about, contact, methodology, author, disclaimer, terms, privacy) |
| Breadcrumbs | No visible breadcrumb navigation and no \`BreadcrumbList\` rendered as a trail on any page, despite the schema graph including one |
| Authorship | Named author (Sajida Akhtar) on a 67-word \`/about-author/\` page, but no byline or reviewer on any post, and no credentials or editorial process beyond that paragraph |
| Thin pages | ${stats.thin} pages under 350 words: \`/about-author/\` 67, \`/contact/\` 112, \`/blog/\` 217, \`/about-us/\` 278 |
| Content depth | Median ${num(stats.median)} words, range ${num(stats.minWords)}-${num(stats.maxWords)}. Long enough, but the format is repetitive: definition, formula, example, FAQ on nearly every calculator |
| Internal links | 78-110 per page, mostly a fixed header, footer and "related calculators" block. The same links repeat site-wide |
| Images | All images have alt text. Most pages use 3 images (logo, hero, author or illustration); posts use 8-13. Calculator templates serve one lazy image and at most two \`srcset\` variants |
| Mobile | Viewport is \`width=device-width, initial-scale=1, minimum-scale=1\` everywhere; \`minimum-scale=1\` blocks pinch zoom and is an accessibility failure |
| Language | \`en-US\` everywhere, including metric-first pages aimed at UK and Australian readers |
| URL design | Flat slugs, but inconsistent naming: \`/monthly-fuel-cost/\`, \`/cost-per-mile/\` and \`/ev-vs-petrol/\` break the \`-calculator\` pattern used elsewhere |
| Last updated | Every URL has a \`lastmod\` value in the sitemap, but no page shows a visible "last updated" date |

### Measured performance (browser, warm cache, 900 px viewport)

| Page | Decoded weight | Requests | External scripts | Ad iframes | TTFB | DCL | Load |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Homepage | 422 KB | 29 | 8 | 4 | 775 ms | 1.3 s | 1.4 s |
| \`/mpg-calculator/\` | 418 KB | 27 | 8 | 4 | 392 ms | 0.7 s | 1.5 s |
| \`/how-to-save-money-on-fuel/\` | 567 KB | 41 | 12 | 4 | 391 ms | 1.1 s | 2.4 s |

The HTML alone is 146-311 KB before images and scripts. A cold homepage load in the same browser transferred 342 KB in 23 requests and took 2.5 s to DOMContentLoaded and 3.2 s to load. Every page pulls GTM, AdSense and DoubleClick, plus Google Fonts on article templates, and keeps four ad iframes after load. The calculator page uses no jQuery, but the Kadence theme, block plugins, Site Kit and the ad stack still add up.

## Page-by-page record

Every sitemap URL is listed once, in sitemap order (posts first, then pages).

${rows.join("\n")}
## What the competitor does well

- All 34 URLs resolve, canonicals are correct, and titles and descriptions are unique where present.
- The homepage is genuinely task-first: the H1 starts at 115 px and the first calculator input at 202 px, with currency selection and live results above the fold.
- Topic coverage is wider than a typical calculator site: 17 dedicated calculators, including boat, generator, tractor, fleet, towing, truck, idle and EV-vs-petrol.
- Content is long on money pages: 12 of 17 dedicated calculator pages exceed 1,800 words, and the longest reaches 3,479.
- Alt text is complete, the mobile viewport is present, and the homepage calculator's 29 inputs all have accessible names.
- The schema graph is broad (Organization, WebSite, WebPage, BlogPosting, WebApplication, Offer, FAQPage, BreadcrumbList), so rich-result eligibility is mostly there.
- The methodology page names real sources (DOE, EPA, NHTSA, AAA, Argonne, ATRI) and publishes the core formulas.
- On a fast connection the pages are usable: the MPG calculator reached DOMContentLoaded in 0.7 s.

## Gaps and weaknesses to exploit

1. **Third-party weight and ads on a utility task.** 15-23 script tags, 8-12 external script requests, GTM, Analytics, AdSense, DoubleClick and Google Fonts; four ad iframes remain after load. That is main-thread work, privacy exposure and visual noise on a page a driver opens for ten seconds.
2. **Accessibility defects.** \`minimum-scale=1\` blocks pinch zoom on every page (WCAG 1.4.4), \`/km-l-calculator/\` has no H1, the homepage calculator uses 29 inputs with no \`<form>\` or form landmark, and there is no accessibility statement.
3. **Flat heading outlines.** MPG has 22 H2 and 0 H3, fuel cost 27 H2 and 1 H3, monthly cost 24 H2 and 1 H3, gas mileage 18 H2 and 0 H3. Steps are siblings instead of a nested outline.
4. **Thin support pages in the sitemap.** \`/about-author/\` 67 words, \`/contact/\` 112, \`/blog/\` 217, \`/about-us/\` 278. No byline on posts and no reviewer.
5. **No visible breadcrumbs or last-updated dates.** Breadcrumb schema exists, but users see no trail; every sitemap URL has \`lastmod\`, but no page shows when it changed.
6. **Metadata gaps.** \`/blog/\` has a 4-character title, \`/about-author/\` 12 characters, \`/blog/\` has no description, four descriptions exceed 150 characters, and 8 pages have no \`og:image\` (blog, about, contact, methodology, author, disclaimer, terms, privacy).
7. **Real coverage gaps.** No motorcycle, motorhome, CO2-emissions or speed-vs-economy calculator. Hybrid and EV-charging costs are articles only, with no interactive tool.
8. **One template for everything.** Definition, formula, worked example, "what is good", FAQ, related tools, in the same order on page after page. Nothing adapts to the job a boat owner or a fleet manager actually has.
9. **Locale mismatch.** \`en-US\` and US gallon examples on pages aimed at UK, Australian and metric readers; each tool has one default unit frame rather than switching the whole calculation in place.
10. **No ad-free or offline-friendly experience.** Results depend on a heavy page and a live ad auction, even though the math is local.

## Implications for FuelTally

| Competitor weakness | FuelTally decision |
| --- | --- |
| 15-23 scripts, ads, fonts, four ad iframes | Static Astro HTML, one small script bundle, zero webfonts, no ads, trackers or cookies |
| Pinch zoom blocked; missing H1 on one tool | Zoom left enabled; automated audit fails the build on a missing H1 |
| Flat H2 outlines | One H1, nested H2/H3, one topic per section |
| Thin support pages | Support pages carry real content; audit flags anything under 350 words |
| One default unit frame and en-US copy | Every tool switches US, UK and metric in place, including dependent values |
| Hybrid and EV charging are article-only | Interactive hybrid vs petrol, EV charging cost and gas-mileage comparison |
| No motorcycle, motorhome, CO2 or speed tools | All four built, plus boat, generator, tractor, fleet, truck, towing and idle |
| No byline, reviewer or visible date | Named editorial team, methodology with constants, visible last-updated dates, corrections policy |
| No visible breadcrumbs | Breadcrumbs on every page |
| Missing OG images and weak titles on support pages | Unique title, description and OG image on every indexable page |
`;

writeFileSync("../competitor-audit.md", md);
console.log("pages", stats.pages, "words", md.split(/\s+/).length, "chars", md.length);
console.log("urls in report", (md.match(/^### \//gm) || []).length);
