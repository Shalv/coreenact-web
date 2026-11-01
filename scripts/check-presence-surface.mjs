#!/usr/bin/env node
/**
 * Digital presence surface checker.
 *
 * Compares the static route table in src/routes.ts against the two surfaces
 * crawlers and answer engines actually read: public/sitemap.xml and
 * public/llms.txt. A missing entry here is a page that exists but cannot be
 * found, which is the cheapest possible visibility bug.
 *
 * Scope limits, stated on purpose:
 *   - Catalog detail slugs (/services/..., /ai-agents/..., /industries/...) are
 *     data-driven, so this script lists them by prefix for manual or agent-side
 *     comparison with the id fields in src/data/. It does not guess them.
 *   - Nothing here proves a page is indexed. That is Search Console's job.
 *
 * Usage: node scripts/check-presence-surface.mjs
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const read = (rel) => readFileSync(resolve(ROOT, rel), "utf8");

/** Extracts the "/path" values of a Record literal such as PAGE_PATHS. */
function staticRoutesFrom(routesSource) {
  const block = routesSource.match(/export const PAGE_PATHS[^=]*=\s*\{([\s\S]*?)\n\};/);
  if (!block) throw new Error("Could not locate PAGE_PATHS in src/routes.ts");
  return [...block[1].matchAll(/["']?([\w-]+)["']?\s*:\s*"([^"]+)"/g)].map(([, key, path]) => ({ key, path }));
}

const sitemapPaths = [...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, raw]) => new URL(raw.trim()).pathname);

const llmsText = read("public/llms.txt");
const llmsPaths = [...llmsText.matchAll(/https:\/\/www\.coreenact\.com([^\s)>\]]*)/g)]
  .map(([, path]) => (path === "" ? "/" : path.split("#")[0]));

const CATALOG_PREFIXES = ["/services", "/solutions", "/industries", "/ai-agents"];
const isCatalog = (path) =>
  CATALOG_PREFIXES.some((prefix) => path !== prefix && path.startsWith(`${prefix}/`));

const routes = staticRoutesFrom(read("src/routes.ts"));
const staticPaths = routes.map((route) => route.path);

const missingFromSitemap = staticPaths.filter((path) => !sitemapPaths.includes(path));
const missingFromLlms = staticPaths.filter((path) => !llmsPaths.includes(path));
const sitemapNotInRoutes = sitemapPaths.filter((path) => !staticPaths.includes(path) && !isCatalog(path));
const catalogInSitemap = sitemapPaths.filter(isCatalog);

const report = [
  `Static routes in src/routes.ts ....... ${staticPaths.length}`,
  `URLs in public/sitemap.xml .......... ${sitemapPaths.length}`,
  `URLs in public/llms.txt ............. ${llmsPaths.length}`,
  "",
  `Static routes absent from sitemap ..... ${missingFromSitemap.length}`,
  ...missingFromSitemap.map((path) => `   - ${path}`),
  `Static routes absent from llms.txt .... ${missingFromLlms.length}`,
  ...missingFromLlms.map((path) => `   - ${path}`),
  `Sitemap URLs matching no known route .. ${sitemapNotInRoutes.length}`,
  ...sitemapNotInRoutes.map((path) => `   - ${path}`),
  "",
  `Catalog detail URLs in sitemap by prefix (compare against id fields in src/data/):`,
  ...CATALOG_PREFIXES.map((prefix) => {
    const slugs = catalogInSitemap.filter((path) => path.startsWith(`${prefix}/`));
    return `   ${prefix}: ${slugs.length}${slugs.length ? ` -> ${slugs.map((s) => s.slice(prefix.length + 1)).join(", ")}` : ""}`;
  }),
];

console.log(report.join("\n"));

const blocking = missingFromSitemap.length + missingFromLlms.length + sitemapNotInRoutes.length;
console.log(`\n${blocking === 0 ? "PASS: static route surface is covered." : `FAIL: ${blocking} coverage issue(s) to fix.`}`);
process.exit(blocking === 0 ? 0 : 1);
