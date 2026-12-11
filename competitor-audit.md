# Competitor audit: fuelconsumptioncalc.com

Full crawl of the public sitemap and every reachable URL, checked 2026-12-11. 34 of 34 sitemap URLs returned HTTP 200. No URL was skipped or sampled.

## Scope and method

- Pulled `sitemap_index.xml`, then `page-sitemap.xml` (25 URLs) and `post-sitemap.xml` (9 URLs).
- Requested each URL once as a normal browser user agent, followed redirects, and recorded final URL, status, response size, response time, headers and HTML.
- Parsed each document for title, description, canonical, robots, Open Graph, Twitter, heading tree, body and main-content word counts, JSON-LD types, script/style counts, third-party hosts, images and alt text, internal and external links, forms and inputs, tables, breadcrumbs, visible dates and FAQ sections.
- Loaded the homepage, a calculator page and a long article in a real browser to capture network requests, transfer size and timings after JavaScript.
- Raw per-page data: `audit/competitor-audit.json`; crawler and report generator in the same folder.

**Crawl totals:** 34 URLs, 60,413 words of main content, 35 `WebApplication` schema blocks, 18 pages that carry a calculator (including the homepage).

## Site-wide findings

| Area | Finding |
| --- | --- |
| CMS and theme | WordPress 7.2, Kadence theme plus Kadence Blocks and Kadence Blocks Pro, Rank Math SEO, Google Site Kit |
| Server | LiteSpeed; HTML responses 146-311 KB and 486-2011 ms from this connection |
| Scripts | 15-23 `<script>` tags per page, of which 8-12 are external requests; GTM, Google Analytics, AdSense and DoubleClick hosts appear in browser network traces |
| Ads | AdSense loader on every page; ad iframes are injected by JavaScript, so the raw HTML often shows no ad slot |
| Schema | Every page emits a large JSON-LD graph. The homepage carries 2 separate `WebApplication` entities; every other page carries one, including legal and about pages |
| Headings | One H1 on 33 of 34 pages; `/km-l-calculator/` has **no H1**. Several calculators are H2-heavy with no H3s: MPG has 22 H2 and 0 H3, fuel cost 27 H2 and 1 H3, monthly cost 24 H2 and 1 H3 |
| Titles | 4-59 characters. `/blog/` is just "Blog" (4) and `/about-author/` is 12 characters. No duplicate titles |
| Descriptions | One missing (`/blog/`); four exceed 150 characters and will truncate in search results; no duplicates |
| Canonicals | Correct and self-referencing on all 34 pages. Consistent trailing slash |
| Open Graph | Present everywhere, but 8 pages have no `og:image` (blog, about, contact, methodology, author, disclaimer, terms, privacy) |
| Breadcrumbs | No visible breadcrumb navigation and no `BreadcrumbList` rendered as a trail on any page, despite the schema graph including one |
| Authorship | Named author (Sajida Akhtar) on a 67-word `/about-author/` page, but no byline or reviewer on any post, and no credentials or editorial process beyond that paragraph |
| Thin pages | 4 pages under 350 words: `/about-author/` 67, `/contact/` 112, `/blog/` 217, `/about-us/` 278 |
| Content depth | Median 1,911 words, range 67-3,479. Long enough, but the format is repetitive: definition, formula, example, FAQ on nearly every calculator |
| Internal links | 78-110 per page, mostly a fixed header, footer and "related calculators" block. The same links repeat site-wide |
| Images | All images have alt text. Most pages use 3 images (logo, hero, author or illustration); posts use 8-13. Calculator templates serve one lazy image and at most two `srcset` variants |
| Mobile | Viewport is `width=device-width, initial-scale=1, minimum-scale=1` everywhere; `minimum-scale=1` blocks pinch zoom and is an accessibility failure |
| Language | `en-US` everywhere, including metric-first pages aimed at UK and Australian readers |
| URL design | Flat slugs, but inconsistent naming: `/monthly-fuel-cost/`, `/cost-per-mile/` and `/ev-vs-petrol/` break the `-calculator` pattern used elsewhere |
| Last updated | Every URL has a `lastmod` value in the sitemap, but no page shows a visible "last updated" date |

### Measured performance (browser, warm cache, 900 px viewport)

| Page | Decoded weight | Requests | External scripts | Ad iframes | TTFB | DCL | Load |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Homepage | 422 KB | 29 | 8 | 4 | 775 ms | 1.3 s | 1.4 s |
| `/mpg-calculator/` | 418 KB | 27 | 8 | 4 | 392 ms | 0.7 s | 1.5 s |
| `/how-to-save-money-on-fuel/` | 567 KB | 41 | 12 | 4 | 391 ms | 1.1 s | 2.4 s |

The HTML alone is 146-311 KB before images and scripts. A cold homepage load in the same browser transferred 342 KB in 23 requests and took 2.5 s to DOMContentLoaded and 3.2 s to load. Every page pulls GTM, AdSense and DoubleClick, plus Google Fonts on article templates, and keeps four ad iframes after load. The calculator page uses no jQuery, but the Kadence theme, block plugins, Site Kit and the ad stack still add up.

## Page-by-page record

Every sitemap URL is listed once, in sitemap order (posts first, then pages).

### /blog/ - Blog index

- **Title (4):** Blog
- **Meta description (0):** (none)
- **H1 (1):** Blog
- **Outline:** 1 H1 / 11 H2 / 0 H3 / 0 H4; 217 words in main content
- **H2 sample:** "Hybrid vs Petrol Running Costs: Which Is Cheaper in 2026?"; "What Is Good Fuel Economy? Average MPG by Car Type 2026"; "Diesel vs Petrol Cost Comparison: Which Is Cheaper to Run?"; "Best Speed for Fuel Economy: What the Data Actually Shows"; "25 Proven Ways to Save Money on Fuel in 2026"; "Electric Car Running Costs vs Petrol: Full Cost Comparison 2026"; ...
- **Schema:** Person, ImageObject, WebSite, CollectionPage, WebApplication, Offer, Organization, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG website **without image**; Twitter summary_large_image
- **Tech:** 19 script tags; 14 stylesheets; 0 form / 0 inputs; 11 images (0 without alt); 0 tables
- **Links:** 102 internal, 3 external; last modified 2026-07-12
- **Flags:** thin content; **missing meta description**; title too short; no OG image; no breadcrumb; H2-only outline; ad/analytics scripts

### /hybrid-vs-petrol-running-costs/ - Article / post

- **Title (57):** Hybrid Vs Petrol Running Costs: Which Is Cheaper In 2026?
- **Meta description (138):** Hybrid vs petrol running costs compared for 2026. Fuel savings, maintenance and real breakeven data for self-charging and plug-in hybrids.
- **H1 (1):** Hybrid vs Petrol Running Costs: Which Is Cheaper in 2026?
- **Outline:** 1 H1 / 19 H2 / 18 H3 / 0 H4; 2,507 words in main content
- **H2 sample:** "Hybrid vs Petrol: Quick Comparison"; "Self-Charging Hybrid vs Plug-In Hybrid"; "Hybrid vs Petrol Running Costs at a Glance"; "Cost Per Mile: Hybrid vs Petrol"; "Real Vehicle Example"; "Fuel Cost Comparison"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 5 tables
- **Links:** 102 internal, 3 external; last modified 2026-09-22
- **Flags:** no breadcrumb; ad/analytics scripts

### /best-speed-for-fuel-economy/ - Article / post

- **Title (57):** Best Speed For Fuel Economy: What The Data Actually Shows
- **Meta description (150):** Best speed for fuel economy is 45 to 55 mph. Argonne Lab data, speed vs MPG table, fuel vs time trade-off and motorway tips. Free calculator included.
- **H1 (1):** Best Speed for Fuel Economy: What the Data Actually Shows
- **Outline:** 1 H1 / 13 H2 / 14 H3 / 0 H4; 2,018 words in main content
- **H2 sample:** "Why Speed Affects Fuel Economy"; "The Optimal Speed Range"; "Speed vs MPG: Data Table"; "Fuel vs Time Trade-Off"; "Factors That Shift the Optimal Speed"; "Practical Application"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 2 tables
- **Links:** 102 internal, 3 external; last modified 2026-07-27
- **Flags:** no breadcrumb; ad/analytics scripts

### /what-is-good-fuel-economy/ - Article / post

- **Title (55):** What Is Good Fuel Economy? Average MPG By Car Type 2026
- **Meta description (126):** Good fuel economy is 30 to 40 MPG for most cars in 2026. Hybrids reach 45 to 57 PG. See average MPG by vehicle type and class.
- **H1 (1):** What Is Good Fuel Economy? Average MPG by Car Type 2026
- **Outline:** 1 H1 / 14 H2 / 10 H3 / 0 H4; 1,660 words in main content
- **H2 sample:** "What Counts as Good Fuel Economy"; "MPG Rating Classification"; "Average MPG by Vehicle Type"; "Most Fuel Efficient Cars in 2026"; "Why Real World MPG Is Lower Than EPA Ratings"; "MPG vs L/100km"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 3 tables
- **Links:** 103 internal, 3 external; last modified 2026-07-27
- **Flags:** no breadcrumb; ad/analytics scripts

### /cost-to-run-a-car-per-month/ - Article / post

- **Title (56):** How Much Does It Cost To Run A Car Per Month? 2026 Guide
- **Meta description (141):** The average car costs $965 per month in 2026. See the full breakdown by fuel, insurance and depreciation. New car vs used car costs included.
- **H1 (1):** How Much Does It Cost to Run a Car Per Month? 2026 Guide
- **Outline:** 1 H1 / 13 H2 / 15 H3 / 0 H4; 1,881 words in main content
- **H2 sample:** "Average Monthly Car Costs in 2026"; "Fixed Costs Breakdown"; "Variable Costs Breakdown"; "Monthly Cost by Vehicle Type"; "New Car vs Used Car Costs"; "How to Reduce Monthly Car Costs"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 4 tables
- **Links:** 104 internal, 3 external; last modified 2026-07-12
- **Flags:** no breadcrumb; ad/analytics scripts

### /how-to-save-money-on-fuel/ - Article / post

- **Title (44):** 25 Proven Ways To Save Money On Fuel In 2026
- **Meta description (116):** 25 proven ways to save money on fuel using cashback apps, loyalty programs and smart driving tips. Updated for 2026.
- **H1 (1):** 25 Proven Ways to Save Money on Fuel in 2026
- **Outline:** 1 H1 / 15 H2 / 32 H3 / 0 H4; 2,974 words in main content
- **H2 sample:** "Loyalty Programs"; "Cashback Apps and Price Finders"; "Credit Cards and Payment Methods"; "Membership Discounts"; "Where and When You Buy Fuel"; "How You Drive"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 2 tables
- **Links:** 106 internal, 3 external; last modified 2026-07-12
- **Flags:** no breadcrumb; ad/analytics scripts

### /electric-car-running-costs-vs-petrol/ - Article / post

- **Title (58):** Electric Car Running Costs Vs Petrol: Full Comparison 2026
- **Meta description (138):** Electric car vs petrol costs compared for 2026. Fuel, maintenance, insurance and depreciation. Find out which is cheaper for your mileage.
- **H1 (1):** Electric Car Running Costs vs Petrol: Full Cost Comparison 2026
- **Outline:** 1 H1 / 16 H2 / 26 H3 / 0 H4; 2,953 words in main content
- **H2 sample:** "1.Fuel vs Charging Costs"; "2. Maintenance Costs"; "3. Insurance Costs"; "4.Depreciation"; "5.Purchase Price"; "6. Full Cost Comparison"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 5 tables
- **Links:** 104 internal, 3 external; last modified 2026-07-11
- **Flags:** no breadcrumb; ad/analytics scripts

### /does-air-conditioning-use-more-fuel/ - Article / post

- **Title (58):** Does Air Conditioning Use More Fuel? The Numbers Explained
- **Meta description (152):** Yes, car AC uses more fuel. DOE data shows up to 25% reduction in fuel economy. Find out how much AC costs per year and when windows are more efficient.
- **H1 (1):** Does Air Conditioning Use More Fuel? The Numbers Explained
- **Outline:** 1 H1 / 14 H2 / 10 H3 / 0 H4; 1,655 words in main content
- **H2 sample:** "1.How AC Uses Fuel"; "2.How Much Fuel Does AC Use?"; "3. City vs Highway"; "4.Windows vs AC: The Speed Threshold"; "5. Annual Cost of Running AC"; "6.EV and Hybrid AC"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 3 tables
- **Links:** 103 internal, 3 external; last modified 2026-07-10
- **Flags:** description will truncate; no breadcrumb; ad/analytics scripts

### /diesel-vs-petrol-cost/ - Article / post

- **Title (58):** Diesel Vs Petrol Cost Comparison: Which Is Cheaper To Run?
- **Meta description (141):** Diesel vs petrol cost compared for 2026. Fuel, maintenance, depreciation and reakeven mileage. Find which is cheaper for your annual mileage.
- **H1 (1):** Diesel vs Petrol Cost Comparison: Which Is Cheaper to Run?
- **Outline:** 1 H1 / 14 H2 / 18 H3 / 0 H4; 1,906 words in main content
- **H2 sample:** "Quick Comparison Summary"; "Fuel Cost Comparison"; "Purchase Price Difference"; "Maintenance Costs"; "Insurance and Depreciation"; "Full Cost Comparison"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, WebPage, BlogPosting, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 23 script tags; 13 stylesheets; 0 form / 0 inputs; 13 images (0 without alt); 4 tables
- **Links:** 103 internal, 3 external; last modified 2026-07-10
- **Flags:** no breadcrumb; ad/analytics scripts

### / - Homepage / calculator

- **Title (54):** Fuel Consumption Calculator: L/100km, Km/L, MPG & Cost
- **Meta description (138):** Free fuel consumption calculator: enter distance and fuel used to get your real L/100km, km/L and MPG, plus trip cost and full tank range.
- **H1 (1):** Fuel Consumption Calculator: Find Your Real Fuel Use and Cost
- **Outline:** 1 H1 / 17 H2 / 4 H3 / 0 H4; 2,353 words in main content
- **H2 sample:** "What is Fuel Consumption?"; "How to Use This Fuel Consumption Calculator"; "How to Calculate Fuel Consumption"; "How to Measure Your Car’s Real Fuel Consumption"; "How to Calculate Diesel Consumption"; "From Fuel Consumption to Fuel Cost"; ...
- **Schema:** Person, Organization, ImageObject, WebSite, SearchAction, WebPage, WebApplication, Offer, ContactPoint, BreadcrumbList, ListItem, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG website with image; Twitter summary_large_image
- **Tech:** 19 script tags; 10 stylesheets; 0 form / 29 inputs; 3 images (0 without alt); 0 tables
- **Links:** 110 internal, 8 external; last modified 2026-11-22
- **Flags:** no breadcrumb; 2 WebApplication blocks; inputs without a form element; ad/analytics scripts

### /mpg-calculator/ - Calculator page

- **Title (53):** MPG Calculator: Find Your Car's Real Miles Per Gallon
- **Meta description (142):** Free MPG calculator to find your real miles per gallon from two fill-ups. See fuel used, cost per mile, and the L/100km equivalent in seconds.
- **H1 (1):** MPG Calculator: Know Your Car’s True Fuel Economy
- **Outline:** 1 H1 / 22 H2 / 0 H3 / 0 H4; 2,447 words in main content
- **H2 sample:** "How to Calculate MPG (Step by Step)"; "MPG Formula (With Worked Examples)"; "How Far Can You Travel on a Few Gallons?"; "Dashboard MPG vs Hand-Calculated MPG"; "Why Real-World MPG Is Lower Than the Sticker"; "What Your MPG Result Means"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 10 stylesheets; 0 form / 18 inputs; 3 images (0 without alt); 0 tables
- **Links:** 86 internal, 7 external; last modified 2026-11-01
- **Flags:** no breadcrumb; H2-only outline; inputs without a form element; ad/analytics scripts

### /about-author/ - Info page

- **Title (12):** About Author
- **Meta description (157):** "Hello, I am Sajida Akhtar, the creator and main author behind FuelConsumptionCalc.com. With a deep passion for automotive efficiency, vehicle running costs,
- **H1 (1):** About Author
- **Outline:** 1 H1 / 3 H2 / 0 H3 / 0 H4; 67 words in main content
- **H2 sample:** "Core Calculators"; "Specialty Calculators"; "Legal Pages"
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article **without image**; Twitter summary_large_image
- **Tech:** 15 script tags; 7 stylesheets; 0 form / 0 inputs; 3 images (0 without alt); 0 tables
- **Links:** 78 internal, 3 external; last modified 2026-10-31
- **Flags:** thin content; description will truncate; title too short; no OG image; no breadcrumb; ad/analytics scripts

### /fuel-unit-converter/ - Calculator page

- **Title (52):** MPG To L/100km & Km/L Converter + 1 To 100 MPG Chart
- **Meta description (129):** 30 MPG = 7.84 L/100km = 12.75 km/L. Convert US or UK (Canada) MPG to L/100km, km/L and L/km, with a full chart from 1 to 100 MPG.
- **H1 (1):** MPG to L/100km Converter: US and Imperial MPG, L/100km and km/L
- **Outline:** 1 H1 / 17 H2 / 21 H3 / 0 H4; 1,639 words in main content
- **H2 sample:** "MPG to L/100km Chart (1 to 100 MPG)"; "Popular MPG to L/100km Conversions"; "US MPG vs Imperial (UK) MPG to L/100km"; "MPG to km/L (kmpl)"; "MPG to L/km"; "L/100km to MPG"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 9 stylesheets; 0 form / 2 inputs; 3 images (0 without alt); 6 tables
- **Links:** 89 internal, 6 external; last modified 2026-10-31
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /fuel-cost-calculator/ - Calculator page

- **Title (55):** Fuel Cost Calculator: Gas Cost, Cost Per Mile & Fill-Up
- **Meta description (131):** Free fuel cost calculator: find the gas cost of any drive, your cost per mile, how far $20 of gas goes, and what a full tank costs.
- **H1 (1):** Fuel Cost Calculator: Know Exactly What Your Drive Will Cost
- **Outline:** 1 H1 / 27 H2 / 1 H3 / 0 H4; 1,973 words in main content
- **H2 sample:** "How This Fuel Cost Calculator Works"; "Who This Calculator Is For"; "Common Uses"; "How To Calculate Fuel Cost"; "Fuel Cost Formula"; "One Way Vs Round Trip Cost"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 10 stylesheets; 0 form / 19 inputs; 3 images (0 without alt); 0 tables
- **Links:** 91 internal, 4 external; last modified 2026-10-30
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /km-l-calculator/ - Calculator page

- **Title (44):** KM/L Calculator: Car Average In Km Per Litre
- **Meta description (126):** Calculate your car's average in km per litre from distance and fuel used. See L/100km, MPG, and fuel cost per km in one place.
- **H1 (0):** (none)
- **Outline:** 0 H1 / 24 H2 / 1 H3 / 0 H4; 1,588 words in main content
- **H2 sample:** "Who This Calculator Is For"; "Countries That Use km/L"; "How To Calculate km/L"; "km/L Formula"; "Why km/L Reads Backwards From L/100km"; "Fuel Efficiency Rating Table"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 4 inputs; 3 images (0 without alt); 2 tables
- **Links:** 91 internal, 3 external; last modified 2026-10-30
- **Flags:** **no H1**; no breadcrumb; inputs without a form element; ad/analytics scripts

### /trip-fuel-calculator/ - Calculator page

- **Title (49):** Trip Fuel Calculator: Fuel Needed For A Road Trip
- **Meta description (129):** Plan any road trip. See how many gallons or liters you need, how many fill-ups to expect, and when to stop for gas along the way.
- **H1 (1):** Trip Fuel Calculator: Know the Real Cost Before You Leave
- **Outline:** 1 H1 / 11 H2 / 10 H3 / 0 H4; 2,275 words in main content
- **H2 sample:** "Trip Fuel Formula Explained"; "Fuel Needed for Common Road Trip Distances"; "Fuel Cost as Part of Your Road Trip Budget"; "What Affects Your Trip Fuel Cost"; "How to Spend Less on Fuel During a Road Trip"; "Related Calculators"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 7 inputs; 3 images (0 without alt); 1 table
- **Links:** 91 internal, 3 external; last modified 2026-10-30
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /l-100km-calculator/ - Calculator page

- **Title (47):** L/100km Calculator: Fuel Consumption Per 100 Km
- **Meta description (121):** Work out your car's fuel consumption in liters per 100 km from distance and fuel used, with the MPG and km/L equivalents.
- **H1 (1):** L/100km Calculator: Find Your Car’s Fuel Consumption
- **Outline:** 1 H1 / 18 H2 / 15 H3 / 0 H4; 2,909 words in main content
- **H2 sample:** "Quick Answer"; "How This L/100km Calculator Works"; "Formula Used"; "Example Calculation"; "How to Use This L/100km Calculator"; "L/100km Formula Explained"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 4 inputs; 3 images (0 without alt); 2 tables
- **Links:** 92 internal, 3 external; last modified 2026-10-30
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /monthly-fuel-cost/ - Calculator page

- **Title (45):** Monthly Fuel Cost Calculator: Your Gas Budget
- **Meta description (124):** See what fuel costs you per day, week, month, and year. Enter daily miles, MPG and gas price for a clear monthly gas budget.
- **H1 (1):** Monthly Fuel Cost Calculator: See What Your Commute Really Costs
- **Outline:** 1 H1 / 24 H2 / 1 H3 / 0 H4; 1,897 words in main content
- **H2 sample:** "How Much Is Gas per Month?"; "Who This Calculator Is For"; "How To Calculate Monthly Fuel Cost"; "Monthly Fuel Cost Formula"; "Weekly Fuel Cost Breakdown"; "Monthly Budget By Driving Distance"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 10 stylesheets; 0 form / 10 inputs; 3 images (0 without alt); 3 tables
- **Links:** 89 internal, 4 external; last modified 2026-10-17
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /gas-mileage-calculator/ - Calculator page

- **Title (56):** Gas Mileage Calculator: Compare Cars And Yearly Gas Cost
- **Meta description (117):** Free gas mileage calculator: compare the gas mileage of two cars and see how much each one costs you in gas per year.
- **H1 (1):** Gas Mileage Calculator
- **Outline:** 1 H1 / 18 H2 / 0 H3 / 0 H4; 2,622 words in main content
- **H2 sample:** "How to Calculate Gas Mileage (Odometer Method)"; "Gas Mileage by the Tank Fill Method"; "Gas Mileage Formula (With a Worked Example)"; "How Many Miles Does a Gallon of Gas Get?"; "Compare Two Cars: Which One Saves More Gas?"; "What Is Good Gas Mileage for a Car?"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 16 inputs; 3 images (0 without alt); 2 tables
- **Links:** 85 internal, 5 external; last modified 2026-10-17
- **Flags:** no breadcrumb; H2-only outline; inputs without a form element; ad/analytics scripts

### /idle-fuel-consumption-calculator/ - Calculator page

- **Title (48):** Idle Fuel Consumption Calculator: Cost Of Idling
- **Meta description (125):** Find out how much fuel and money your engine burns while idling, per hour, per day, and per year, for cars, trucks, and SUVs.
- **H1 (1):** Idle Fuel Consumption Calculator: Know What Idling Really Costs
- **Outline:** 1 H1 / 15 H2 / 1 H3 / 0 H4; 1,214 words in main content
- **H2 sample:** "Who This Calculator Is For"; "How To Calculate Idle Fuel Cost"; "Idle Fuel Consumption Formula"; "How Much Fuel Idling Actually Wastes Nationally"; "Does Idling Really Waste More Fuel Than Restarting"; "Idle Fuel Use By Engine Size"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 7 inputs; 3 images (0 without alt); 1 table
- **Links:** 85 internal, 3 external; last modified 2026-09-29
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /boat-fuel-calculator/ - Calculator page

- **Title (53):** Boat Fuel Consumption Calculator | Cost Per Hour Tool
- **Meta description (123):** Free boat fuel consumption calculator for cost per hour and per trip. Built for outboards, sport boats, and marine engines.
- **H1 (1):** Boat Fuel Consumption Calculator: Know Your Real Cost Per Hour
- **Outline:** 1 H1 / 23 H2 / 1 H3 / 0 H4; 2,132 words in main content
- **H2 sample:** "Who This Calculator Is For"; "Engine Types Covered"; "How To Calculate Boat Fuel Cost"; "Boat Fuel Consumption Formula"; "Typical Fuel Consumption By Engine Horsepower"; "What Is Good Boat Fuel Consumption"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 12 inputs; 3 images (0 without alt); 2 tables
- **Links:** 87 internal, 3 external; last modified 2026-09-29
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /ev-vs-petrol/ - Calculator page

- **Title (55):** EV Vs Petrol Calculator | Real Cost, Charging & Savings
- **Meta description (115):** Compare EV charging cost against petrol, by charger type, vehicle, and region. Free calculator, no signup required.
- **H1 (1):** EV vs Petrol Calculator: Compare What Each Really Costs to Drive
- **Outline:** 1 H1 / 23 H2 / 1 H3 / 0 H4; 2,270 words in main content
- **H2 sample:** "Who This Calculator Is For"; "How To Calculate EV Vs Petrol Cost"; "EV Vs Petrol Formula"; "What MPGe Actually Means"; "EV Charging Cost By Charger Type"; "How Long Charging Actually Takes"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 11 inputs; 3 images (0 without alt); 4 tables
- **Links:** 85 internal, 5 external; last modified 2026-09-29
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /generator-calculator/ - Calculator page

- **Title (54):** Generator Calculator - Fuel Consumption & Runtime Cost
- **Meta description (143):** Free generator calculator estimates fuel consumption, runtime and cost by kW, load percentage and fuel type. Works for diesel, gas and propane.
- **H1 (1):** Generator Fuel Calculator: Estimate Fuel Use, Runtime, and Cost
- **Outline:** 1 H1 / 20 H2 / 12 H3 / 0 H4; 3,479 words in main content
- **H2 sample:** "Written by the FuelConsumptionCalc Research Team"; "Quick Answer"; "How This Generator Calculator Works"; "Formula Used"; "Example Calculation"; "How to Use This Generator Calculator"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 11 inputs; 3 images (0 without alt); 2 tables
- **Links:** 91 internal, 3 external; last modified 2026-09-29
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /towing-calculator/ - Calculator page

- **Title (47):** Towing Fuel Calculator | See Your Real MPG Drop
- **Meta description (102):** Calculate how much towing actually costs in fuel, based on trailer weight. Free calculator, no signup.
- **H1 (1):** Towing Fuel Calculator: Know What Pulling a Trailer Really Costs
- **Outline:** 1 H1 / 15 H2 / 14 H3 / 0 H4; 2,195 words in main content
- **H2 sample:** "Quick Answer"; "How This Towing Calculator Works"; "Formula Used"; "Example Calculation"; "How to Use This Towing Calculator"; "Towing MPG Formula Explained"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 6 inputs; 3 images (0 without alt); 1 table
- **Links:** 86 internal, 3 external; last modified 2026-09-29
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /truck-fuel-calculator/ - Calculator page

- **Title (59):** Truck Fuel Calculator - Diesel Consumption & Cost Estimator
- **Meta description (146):** Estimate truck fuel consumption, diesel usage and operating costs. Calculate fuel needs for trucks based on distance, mileage and fuel efficiency.
- **H1 (1):** Truck Fuel Consumption Calculator: Know Your Real Diesel Cost Per Mile
- **Outline:** 1 H1 / 27 H2 / 6 H3 / 0 H4; 3,383 words in main content
- **H2 sample:** "Who Is This Calculator For"; "Why Use This Truck Fuel Calculator"; "How To Calculate Truck Fuel Cost"; "Truck Fuel Consumption Formula"; "Real World Trucking Examples"; "What Your Result Means"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 13 inputs; 3 images (0 without alt); 1 table
- **Links:** 91 internal, 3 external; last modified 2026-09-29
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /cost-per-mile/ - Calculator page

- **Title (53):** Cost Per Mile Calculator | True Vehicle Cost Per Mile
- **Meta description (132):** Free cost per mile calculator. Calculate vehicle cost per mile including fuel, insurance, maintenance, depreciation and fixed costs.
- **H1 (1):** Cost Per Mile Calculator: Find Your True Driving Cost
- **Outline:** 1 H1 / 24 H2 / 1 H3 / 0 H4; 1,911 words in main content
- **H2 sample:** "Who This Calculator Is For"; "Fixed Cost vs Variable Cost"; "How To Calculate Cost Per Mile"; "Cost Per Mile Formula"; "Where Your Cost Per Mile Actually Goes"; "Cost Per Trip, Not Just Per Mile"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 10 stylesheets; 0 form / 7 inputs; 3 images (0 without alt); 0 tables
- **Links:** 86 internal, 6 external; last modified 2026-09-29
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /disclaimer/ - Legal page

- **Title (52):** Disclaimer | FuelConsumptionCalc.com Fuel Calculator
- **Meta description (149):** Read the FuelConsumptionCalc.com Disclaimer. Our fuel calculators provide estimates only. Results vary by vehicle, driving conditions, and fuel type.
- **H1 (1):** Disclaimer
- **Outline:** 1 H1 / 12 H2 / 0 H3 / 0 H4; 467 words in main content
- **H2 sample:** "General Information Only"; "Calculator Estimates"; "No Financial Advice"; "No Mechanic or Engineering Advice"; "External Data Sources"; "Advertising Disclaimer"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article **without image**; Twitter summary_large_image
- **Tech:** 15 script tags; 9 stylesheets; 0 form / 0 inputs; 3 images (0 without alt); 0 tables
- **Links:** 90 internal, 3 external; last modified 2026-09-02
- **Flags:** no OG image; no breadcrumb; H2-only outline; ad/analytics scripts

### /terms-of-use/ - Legal page

- **Title (50):** Terms Of Use | FuelConsumptionCalc.com Calculators
- **Meta description (138):** Read the FuelConsumptionCalc.com Terms of Use. Understand the rules for using our free fuel calculators, our content, and our advertising.
- **H1 (1):** Terms of Use
- **Outline:** 1 H1 / 13 H2 / 1 H3 / 0 H4; 597 words in main content
- **H2 sample:** "About the Site"; "Use of the Site"; "Advertising"; "Intellectual Property"; "Third-Party Links"; "Disclaimer of Warranties"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article **without image**; Twitter summary_large_image
- **Tech:** 15 script tags; 9 stylesheets; 0 form / 0 inputs; 3 images (0 without alt); 0 tables
- **Links:** 89 internal, 3 external; last modified 2026-09-02
- **Flags:** no OG image; no breadcrumb; ad/analytics scripts

### /privacy-policy/ - Legal page

- **Title (50):** Privacy Policy | Free Fuel Consumption Calculators
- **Meta description (154):** Read the FuelConsumptionCalc.com Privacy Policy. Learn how we collect, use and protect your data, how we use cookies, and your rights under GDPR and CCPA.
- **H1 (1):** Privacy Policy
- **Outline:** 1 H1 / 15 H2 / 10 H3 / 0 H4; 910 words in main content
- **H2 sample:** "Who We Are"; "Information We Collect"; "Cookies and Tracking Technologies"; "How We Use Your Information"; "Third-Party Services"; "Your Rights"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article **without image**; Twitter summary_large_image
- **Tech:** 15 script tags; 9 stylesheets; 0 form / 0 inputs; 3 images (0 without alt); 0 tables
- **Links:** 86 internal, 3 external; last modified 2026-09-02
- **Flags:** description will truncate; no OG image; no breadcrumb; ad/analytics scripts

### /contact/ - Info page

- **Title (53):** Contact Us | FuelConsumptionCalc.com Fuel Calculators
- **Meta description (133):** Contact FuelConsumptionCalc.com with questions, corrections, or business enquiries. We typically respond within 2 to 3 business days.
- **H1 (1):** Contact Us
- **Outline:** 1 H1 / 6 H2 / 0 H3 / 0 H4; 112 words in main content
- **H2 sample:** "General Enquiries"; "Privacy and Data Requests"; "What You Can Contact Us About"; "Core Calculators"; "Specialty Calculators"; "Legal Pages"
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article **without image**; Twitter summary_large_image
- **Tech:** 15 script tags; 9 stylesheets; 0 form / 0 inputs; 3 images (0 without alt); 0 tables
- **Links:** 81 internal, 3 external; last modified 2026-09-02
- **Flags:** thin content; no OG image; no breadcrumb; ad/analytics scripts

### /about-us/ - Info page

- **Title (51):** About Us | FuelConsumptionCalc.com Fuel Calculators
- **Meta description (157):** Learn about FuelConsumptionCalc.com, a free fuel economy calculator site for drivers in the US, UK, Canada, and Australia. Built for accuracy, not guesswork.
- **H1 (1):** About Us
- **Outline:** 1 H1 / 8 H2 / 0 H3 / 0 H4; 278 words in main content
- **H2 sample:** "What We Do"; "Who This Site Is For"; "How We Make Money"; "Our Editorial Standards"; "Contact Us"; "Core Calculators"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article **without image**; Twitter summary_large_image
- **Tech:** 15 script tags; 9 stylesheets; 0 form / 0 inputs; 3 images (0 without alt); 0 tables
- **Links:** 83 internal, 3 external; last modified 2026-09-02
- **Flags:** thin content; description will truncate; no OG image; no breadcrumb; ad/analytics scripts

### /tractor-fuel-calculator/ - Calculator page

- **Title (53):** Tractor Fuel Calculator | Diesel Cost Per Acre & Hour
- **Meta description (119):** Calculate tractor diesel cost per hour, acre, hectare, and season from horsepower and load. Free calculator, no signup.
- **H1 (1):** Tractor Fuel Calculator: Know Your Real Diesel Cost Per Acre
- **Outline:** 1 H1 / 24 H2 / 1 H3 / 0 H4; 2,137 words in main content
- **H2 sample:** "Who This Calculator Is For"; "How To Calculate Tractor Fuel Cost"; "Tractor Fuel Consumption Formula"; "How Much Fuel Does A Tractor Use Per Acre"; "Tractor Fuel Consumption By Load"; "Fuel Consumption by Implementation"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 5 inputs; 3 images (0 without alt); 5 tables
- **Links:** 87 internal, 6 external; last modified 2026-09-01
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /fleet-calculator/ - Calculator page

- **Title (54):** Fleet Fuel Calculator | Total Cost Across All Vehicles
- **Meta description (116):** Calculate fuel cost across a mixed fleet, vans, trucks, and cars, in one total. Free calculator, no signup required.
- **H1 (1):** Fleet Fuel Calculator: Know Your Total Fuel Spend Across Every Vehicle
- **Outline:** 1 H1 / 15 H2 / 1 H3 / 0 H4; 1,160 words in main content
- **H2 sample:** "Who This Calculator Is For"; "How To Calculate Fleet Fuel Cost"; "Fleet Fuel Cost Formula"; "Why Averaging Your Whole Fleet Gets It Wrong"; "Fuel Cost By Fleet Type"; "Fuel Is Only Part Of Fleet Operating Cost"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article with image; Twitter summary_large_image
- **Tech:** 17 script tags; 11 stylesheets; 0 form / 9 inputs; 3 images (0 without alt); 1 table
- **Links:** 85 internal, 6 external; last modified 2026-09-01
- **Flags:** no breadcrumb; inputs without a form element; ad/analytics scripts

### /methodology/ - Info page

- **Title (50):** Methodology | FuelConsumptionCalc.com Data Sources
- **Meta description (143):** Learn how FuelConsumptionCalc.com sources and verifies fuel economy data. All figures reference the EPA, DOE, AAA, NHTSA, and Consumer Reports.
- **H1 (1):** Methodology
- **Outline:** 1 H1 / 8 H2 / 13 H3 / 0 H4; 627 words in main content
- **H2 sample:** "Data Sources"; "Calculator Methodology"; "Content Accuracy Standards"; "Limitations"; "Contact"; "Core Calculators"; ...
- **Schema:** WebApplication, Offer, Organization, ImageObject, ContactPoint, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint
- **SEO:** canonical matches; robots "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"; OG article **without image**; Twitter summary_large_image
- **Tech:** 15 script tags; 9 stylesheets; 0 form / 0 inputs; 3 images (0 without alt); 0 tables
- **Links:** 90 internal, 3 external; last modified 2026-07-09
- **Flags:** no OG image; no breadcrumb; ad/analytics scripts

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
2. **Accessibility defects.** `minimum-scale=1` blocks pinch zoom on every page (WCAG 1.4.4), `/km-l-calculator/` has no H1, the homepage calculator uses 29 inputs with no `<form>` or form landmark, and there is no accessibility statement.
3. **Flat heading outlines.** MPG has 22 H2 and 0 H3, fuel cost 27 H2 and 1 H3, monthly cost 24 H2 and 1 H3, gas mileage 18 H2 and 0 H3. Steps are siblings instead of a nested outline.
4. **Thin support pages in the sitemap.** `/about-author/` 67 words, `/contact/` 112, `/blog/` 217, `/about-us/` 278. No byline on posts and no reviewer.
5. **No visible breadcrumbs or last-updated dates.** Breadcrumb schema exists, but users see no trail; every sitemap URL has `lastmod`, but no page shows when it changed.
6. **Metadata gaps.** `/blog/` has a 4-character title, `/about-author/` 12 characters, `/blog/` has no description, four descriptions exceed 150 characters, and 8 pages have no `og:image` (blog, about, contact, methodology, author, disclaimer, terms, privacy).
7. **Real coverage gaps.** No motorcycle, motorhome, CO2-emissions or speed-vs-economy calculator. Hybrid and EV-charging costs are articles only, with no interactive tool.
8. **One template for everything.** Definition, formula, worked example, "what is good", FAQ, related tools, in the same order on page after page. Nothing adapts to the job a boat owner or a fleet manager actually has.
9. **Locale mismatch.** `en-US` and US gallon examples on pages aimed at UK, Australian and metric readers; each tool has one default unit frame rather than switching the whole calculation in place.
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
