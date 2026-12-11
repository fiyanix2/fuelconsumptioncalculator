# Competitor audit data

Source data for [`../competitor-audit.md`](../competitor-audit.md), a full crawl of `fuelconsumptioncalc.com` on 2026-12-11.

| File | Purpose |
| --- | --- |
| `competitor-audit.json` | One record per URL: status, bytes, response time, title, description, canonical, robots, Open Graph, headings, word counts, JSON-LD types, scripts, styles, images, links, forms and dates |
| `crawl-competitor.mjs` | Fetches both sitemaps, crawls every URL once, writes `competitor-audit.json` |
| `build-report.mjs` | Reads the JSON and writes `../competitor-audit.md` |

## Re-run

```bash
npm init -y
npm install cheerio
node crawl-competitor.mjs
node build-report.mjs
```

The crawler sends one request per URL with a descriptive user agent and a short retry on network errors. It does not bypass rate limits or log in to anything. Re-running after the competitor changes their sitemap will overwrite the JSON; keep a copy if you need a point-in-time comparison.

The markdown report is generated, so edit `build-report.mjs` rather than the `.md` if you need a lasting wording change.
