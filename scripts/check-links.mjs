#!/usr/bin/env node
/**
 * Crawls a running instance of the site and verifies every internal link
 * and in-page anchor resolves. Usage:
 *   npm run build && npm start &   # then
 *   BASE_URL=http://localhost:3000 npm run check-links
 */
const BASE = process.env.BASE_URL || "http://localhost:3000";
const seen = new Map(); // path -> status
const queue = ["/"];
const anchorsByPage = new Map();
const pendingAnchors = [];
let failures = 0;

function extract(html, re) {
  return [...html.matchAll(re)].map((m) => m[1]);
}

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(BASE + path, { redirect: "manual" });
  seen.set(path, res.status);
  if (res.status >= 300 && res.status < 400) {
    const loc = res.headers.get("location");
    console.log(`REDIRECT ${path} -> ${loc}`);
    if (loc) queue.push(new URL(loc, BASE).pathname);
    continue;
  }
  if (res.status !== 200) {
    console.error(`FAIL ${res.status} ${path}`);
    failures++;
    continue;
  }
  const html = await res.text();
  anchorsByPage.set(path, new Set(extract(html, /\sid="([^"]+)"/g)));
  for (const href of extract(html, /<a[^>]+href="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const u = new URL(href.replace(/&amp;/g, "&"), BASE + path);
    if (u.origin !== new URL(BASE).origin) continue;
    if (u.hash) pendingAnchors.push({ from: path, page: u.pathname, id: decodeURIComponent(u.hash.slice(1)) });
    if (!seen.has(u.pathname)) queue.push(u.pathname);
  }
}

for (const a of pendingAnchors) {
  const ids = anchorsByPage.get(a.page);
  if (!ids || !ids.has(a.id)) {
    console.error(`FAIL anchor #${a.id} on ${a.page} (linked from ${a.from})`);
    failures++;
  }
}

for (const p of ["/sitemap.xml", "/robots.txt", "/opengraph-image"]) {
  const r = await fetch(BASE + p);
  if (r.status !== 200) {
    console.error(`FAIL ${r.status} ${p}`);
    failures++;
  }
}

console.log(`Checked ${seen.size} pages, ${pendingAnchors.length} anchors. Failures: ${failures}`);
process.exit(failures ? 1 : 0);
