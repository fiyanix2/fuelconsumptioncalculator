import type { APIRoute } from "astro";
import { guides, site } from "../data/site";
import { socialImageFor } from "../data/covers";

const esc = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export const GET: APIRoute = () => {
  const items = guides
    .map(
      (g) => `    <item>
      <title>${esc(g.title)}</title>
      <link>${site.url}/guides/${g.slug}/</link>
      <guid>${site.url}/guides/${g.slug}/</guid>
      <description>${esc(g.description)}</description>
      <enclosure url="${site.url}${socialImageFor(g.slug)}" type="image/png" />
      <pubDate>${new Date(g.updated).toUTCString()}</pubDate>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(site.name)} guides</title>
    <link>${site.url}/guides/</link>
    <description>${esc(site.description)}</description>
    <language>en</language>
    <lastBuildDate>${new Date("2026-12-11").toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
