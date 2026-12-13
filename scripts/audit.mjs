import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = "dist";
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) files.push(p);
  }
};
walk(root);

const titles = new Map();
const descs = new Map();
const rows = [];
let issues = 0;

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const url = "/" + relative(root, file).replaceAll("\\", "/").replace("index.html", "");
  const title = (html.match(/<title>(.*?)<\/title>/s) || [])[1] || "";
  const desc = (html.match(/<meta name="description" content="(.*?)"/s) || [])[1] || "";
  const canon = (html.match(/<link rel="canonical" href="(.*?)"/) || [])[1] || "";
  const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
  const noAlt = [...html.matchAll(/<img\b[^>]*>/g)].filter((m) => !/alt=/.test(m[0])).length;
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let ldOk = true;
  for (const m of ld) {
    try { JSON.parse(m[1]); } catch { ldOk = false; }
  }
  const text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text.split(" ").length;
  const row = { url, title: title.length, desc: desc.length, h1: h1s, words, ld: ld.length, ldOk, canon: !!canon, noAlt };
  rows.push(row);
  // Redirect stubs (Astro generates these for config redirects) are intentional: no H1/description/word count expected.
  if (/http-equiv="refresh"/.test(html)) continue;
  if (title.length < 15 || title.length > 65) { console.log("TITLE LEN", title.length, url, title); issues++; }
  if (desc.length < 70 || desc.length > 170) { console.log("DESC LEN", desc.length, url); issues++; }
  if (h1s !== 1) { console.log("H1 COUNT", h1s, url); issues++; }
  if (!canon) { console.log("NO CANONICAL", url); issues++; }
  if (!ldOk) { console.log("BAD JSON-LD", url); issues++; }
  if (noAlt) { console.log("IMG NO ALT", noAlt, url); issues++; }
  if (!url.startsWith("/404") && words < 350) { console.log("THIN", words, url); issues++; }
  if (titles.has(title)) { console.log("DUP TITLE", url, titles.get(title)); issues++; } else titles.set(title, url);
  if (descs.has(desc)) { console.log("DUP DESC", url, descs.get(desc)); issues++; } else descs.set(desc, url);
}

// internal links
let broken = 0;
for (const file of files) {
  const html = readFileSync(file, "utf8");
  const from = "/" + relative(root, file).replaceAll("\\", "/");
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1];
    if (href.startsWith("/_astro") || href.endsWith(".xml") || href.endsWith(".png") || href.endsWith(".svg") || href.endsWith(".txt")) continue;
    const target = join(root, href.endsWith("/") ? href + "index.html" : href.endsWith(".html") ? href : href + "/index.html");
    if (!existsSync(target)) { console.log("BROKEN LINK", from, "->", href); broken++; issues++; }
  }
}

console.log("\nPages:", files.length, "Issues:", issues, "Broken links:", broken);
console.log("Word count min/avg/max:", Math.min(...rows.map(r=>r.words)), Math.round(rows.reduce((a,b)=>a+b.words,0)/rows.length), Math.max(...rows.map(r=>r.words)));
console.log("Schema blocks total:", rows.reduce((a,b)=>a+b.ld,0));
