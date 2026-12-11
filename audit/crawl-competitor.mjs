import * as cheerio from "cheerio";
import { writeFileSync } from "node:fs";

const BASE = "https://fuelconsumptioncalc.com";
const UA = "Mozilla/5.0 (compatible; FuelTallyAudit/1.0; +https://fueltally.app)";

const fetchText = async (url, tries = 3) => {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    const started = Date.now();
    try {
      const res = await fetch(url, { headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml" }, redirect: "follow" });
      const buf = await res.arrayBuffer();
      return {
        status: res.status,
        finalUrl: res.url,
        ms: Date.now() - started,
        bytes: buf.byteLength,
        headers: Object.fromEntries(res.headers.entries()),
        html: new TextDecoder("utf-8").decode(buf),
      };
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  throw lastErr;
};

const collectTypes = (node, out = new Set()) => {
  if (Array.isArray(node)) return node.forEach((n) => collectTypes(n, out));
  if (node && typeof node === "object") {
    if (node["@type"]) [].concat(node["@type"]).forEach((t) => out.add(t));
    if (node["@graph"]) collectTypes(node["@graph"], out);
    for (const [k, v] of Object.entries(node)) {
      if (k !== "@context" && typeof v === "object") collectTypes(v, out);
    }
  }
  return out;
};

const clean = (s) => (s || "").replace(/\s+/g, " ").trim();

const parsePage = (url, doc) => {
  const $ = cheerio.load(doc.html);
  const host = new URL(doc.finalUrl || url).hostname;

  const meta = (name) => clean($(`meta[name="${name}"]`).attr("content"));
  const prop = (p) => clean($(`meta[property="${p}"]`).attr("content"));

  const title = clean($("head title").first().text());
  const description = meta("description");
  const canonical = $('link[rel="canonical"]').attr("href") || "";
  const lang = $("html").attr("lang") || "";
  const viewport = meta("viewport");
  const robots = meta("robots");

  const headings = { h1: [], h2: [], h3: [], h4: [] };
  for (const tag of Object.keys(headings)) {
    $(tag).each((_, el) => headings[tag].push(clean($(el).text())));
  }

  const scripts = $("script");
  const scriptSrcs = [];
  scripts.each((_, el) => {
    const src = $(el).attr("src");
    if (src) scriptSrcs.push(src);
  });
  const inlineScriptBytes = scripts
    .filter((_, el) => !$(el).attr("src"))
    .map((_, el) => ($(el).html() || "").length)
    .get()
    .reduce((a, b) => a + b, 0);

  const styles = [];
  $('link[rel="stylesheet"]').each((_, el) => {
    const href = $(el).attr("href");
    if (href) styles.push(href);
  });

  const externalScriptHosts = [...new Set(scriptSrcs.map((s) => { try { return new URL(s, doc.finalUrl).hostname; } catch { return ""; } }).filter((h) => h && h !== host))];
  const externalStyleHosts = [...new Set(styles.map((s) => { try { return new URL(s, doc.finalUrl).hostname; } catch { return ""; } }).filter((h) => h && h !== host))];

  const imgs = $("img");
  let missingAlt = 0, lazy = 0, srcset = 0;
  imgs.each((_, el) => {
    const alt = $(el).attr("alt");
    if (alt === undefined || alt.trim() === "") missingAlt++;
    if (($(el).attr("loading") || "") === "lazy") lazy++;
    if ($(el).attr("srcset")) srcset++;
  });

  const links = $("a[href]");
  let internalLinks = 0, externalLinks = 0;
  const externalHosts = new Set();
  links.each((_, el) => {
    const href = $(el).attr("href") || "";
    if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    try {
      const u = new URL(href, doc.finalUrl);
      if (u.hostname === host) internalLinks++;
      else { externalLinks++; externalHosts.add(u.hostname); }
    } catch {}
  });

  const jsonLd = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = $(el).html() || "";
    try {
      const parsed = JSON.parse(raw);
      jsonLd.push({ ok: true, types: [...collectTypes(parsed)], raw: raw.slice(0, 4000) });
    } catch (e) {
      jsonLd.push({ ok: false, types: [], error: String(e), raw: raw.slice(0, 500) });
    }
  });

  const siteHtml = doc.html;
  const theme = (siteHtml.match(/wp-content\/themes\/([a-z0-9-]+)/i) || [])[1] || "";
  const plugins = [...new Set([...siteHtml.matchAll(/wp-content\/plugins\/([a-z0-9-]+)/gi)].map((m) => m[1]))];
  const generator = (siteHtml.match(/<meta name="generator" content="([^"]+)"/i) || [])[1] || "";

  // Content words: prefer the main entry content
  const candidates = [".entry-content", "article", "main", "#content", ".site-main"];
  let contentText = "";
  for (const sel of candidates) {
    const node = $(sel).first();
    if (node.length) {
      const text = node.clone().find("script, style, noscript, svg, form, nav, footer").remove().end().text();
      if (text.split(/\s+/).filter(Boolean).length > contentText.split(/\s+/).filter(Boolean).length) contentText = text;
    }
  }
  if (!contentText) contentText = $("body").clone().find("script, style, noscript, svg").remove().end().text();
  const contentWords = clean(contentText).split(/\s+/).filter(Boolean).length;
  const bodyText = $("body").clone().find("script, style, noscript, svg").remove().end().text();
  const bodyWords = clean(bodyText).split(/\s+/).filter(Boolean).length;

  const formCount = $("form").length;
  const inputCount = $("input, select, textarea").length;
  const tableCount = $("table").length;
  const iframeCount = $("iframe").length;

  const headerLinks = [];
  $("header a, .site-header a, #masthead a").each((_, el) => {
    const text = clean($(el).text());
    if (text) headerLinks.push(text);
  });

  const firstFormPos = siteHtml.indexOf("<form");
  const firstH1Pos = siteHtml.indexOf("<h1");
  const firstArticlePos = siteHtml.indexOf("<article");

  const adSignals = ["adsbygoogle", "googlesyndication", "googletagmanager", "doubleclick", "mediavine", "ezoic", "adthrive", "cookieyes", "complianz", "cookie-law-info", "onetrust"].filter((s) => siteHtml.toLowerCase().includes(s));
  const adSlots = $("ins.adsbygoogle").length;
  const adClient = ($('meta[name="google-adsense-account"]').attr("content") || (siteHtml.match(/ca-pub-\d+/) || [])[0] || "");
  const webAppCount = (siteHtml.match(/"@type"\s*:\s*"WebApplication"/g) || []).length;
  const h1Text = headings.h1[0] || "";
  const hasFaqHeading = headings.h2.concat(headings.h3).some((h) => /faq|frequently asked/i.test(h));
  const hasBreadcrumb = $('[class*="breadcrumb"], nav[aria-label*="readcrumb" i]').length > 0;
  const authorLink = $('[rel="author"], .author, [class*="author"]').first().text().replace(/\s+/g, " ").trim().slice(0, 80);
  const dateVisible = $("time").first().text().replace(/\s+/g, " ").trim();

  const dates = {
    published: meta("article:published_time") || prop("article:published_time") || "",
    modified: meta("article:modified_time") || prop("article:modified_time") || "",
  };

  const path = new URL(url).pathname;
  let type = "page";
  const allTypes = jsonLd.flatMap((j) => j.types);
  if (path === "/") type = "home";
  else if (path === "/blog/") type = "blog-index";
  else if (/disclaimer|terms|privacy/.test(path)) type = "legal";
  else if (/about-us|about-author|contact|methodology/.test(path)) type = "info";
  else if (allTypes.some((t) => /WebApplication|SoftwareApplication/.test(t)) || (formCount > 0 && inputCount >= 2)) type = "calculator";
  else if (allTypes.some((t) => /Article|BlogPosting|NewsArticle/.test(t))) type = "article";

  return {
    url,
    path,
    type,
    status: doc.status,
    finalUrl: doc.finalUrl,
    ms: doc.ms,
    bytes: doc.bytes,
    server: doc.headers.server || "",
    poweredBy: doc.headers["x-powered-by"] || "",
    cache: doc.headers["x-cache"] || doc.headers["cf-cache-status"] || "",
    encoding: doc.headers["content-encoding"] || "",
    title,
    titleLen: title.length,
    description,
    descriptionLen: description.length,
    canonical,
    canonicalMatches: canonical.replace(/\/$/, "") === url.replace(/\/$/, ""),
    lang,
    viewport,
    robots,
    og: { title: prop("og:title"), description: prop("og:description"), image: prop("og:image"), type: prop("og:type") },
    twitter: { card: meta("twitter:card"), title: meta("twitter:title") },
    headings,
    headingCounts: { h1: headings.h1.length, h2: headings.h2.length, h3: headings.h3.length, h4: headings.h4.length },
    contentWords,
    bodyWords,
    scriptTags: scripts.length,
    scriptSrcs,
    externalScriptHosts,
    externalStyleHosts,
    styleCount: styles.length,
    inlineScriptBytes,
    jsonLd: jsonLd.map(({ raw, ...rest }) => rest),
    jsonLdTypes: [...new Set(allTypes)],
    theme,
    plugins,
    generator,
    images: imgs.length,
    missingAlt,
    lazyImages: lazy,
    srcsetImages: srcset,
    internalLinks,
    externalLinks,
    externalHosts: [...externalHosts],
    formCount,
    inputCount,
    tableCount,
    iframeCount,
    headerLinks,
    adSlots,
    adClient,
    webAppCount,
    h1Text,
    hasFaqHeading,
    hasBreadcrumb,
    authorLink,
    dateVisible,
    dates,
    adSignals,
    firstFormPos,
    firstH1Pos,
    firstArticlePos,
  };
};

const indexRes = await fetchText(`${BASE}/sitemap_index.xml`);
const sitemaps = [...indexRes.html.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const urls = [];
const sitemapLastmod = {};
for (const sm of sitemaps) {
  const r = await fetchText(sm);
  for (const m of r.html.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = (m[1].match(/<loc>(.*?)<\/loc>/) || [])[1];
    const lm = (m[1].match(/<lastmod>(.*?)<\/lastmod>/) || [])[1] || "";
    if (loc) { urls.push(loc); sitemapLastmod[loc] = lm; }
  }
}

const unique = [...new Set(urls)];
console.log("sitemaps", sitemaps, "urls", unique.length);

const results = [];
const queue = [...unique];
const workers = Array.from({ length: 3 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    try {
      const doc = await fetchText(url);
      const page = parsePage(url, doc);
      page.lastmod = sitemapLastmod[url] || "";
      results.push(page);
      console.log("ok", page.status, page.type, page.contentWords, url);
    } catch (e) {
      results.push({ url, error: String(e) });
      console.log("ERR", url, String(e));
    }
  }
});
await Promise.all(workers);
results.sort((a, b) => unique.indexOf(a.url) - unique.indexOf(b.url));

writeFileSync("competitor-audit.json", JSON.stringify({ base: BASE, fetchedAt: new Date().toISOString(), urls: unique, sitemaps, pages: results }, null, 2));
console.log("wrote competitor-audit.json", results.length);
