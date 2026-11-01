---
name: digital-presence-launch
description: End-to-end workflow for shipping a new Coreenact content asset or service page so it is published, metadata-complete, sitemap and llms.txt listed, and promoted across search, social and answer engines. Use when the user asks to launch, publish, promote or grow visibility for a page, article, case study, solution, service or agent on coreenact.com, or mentions digital presence, SEO, GEO, distribution or lead flow for this site.
---

# Digital Presence Launch

Take one asset from "it exists in the code" to "it is findable, quotable and promoted", using the four project subagents in `.qoder/agents/` as specialists and this file as the sequence.

## Progress checklist

```
- [ ] 1. Scope the asset and its single commercial intent
- [ ] 2. Draft or audit the substance  (seo-content-drafter / presence-site-auditor)
- [ ] 3. Wire the page surface         (geo-page-optimizer)
- [ ] 4. Verify coverage                (scripts/check-presence-surface.mjs + typecheck + build)
- [ ] 5. Produce the promotion set      (social-copy-adapter)
- [ ] 6. Hand off approvals
```

## Step 1: Scope

Name the asset, its target buyer question, and the one URL that owns the commercial intent. If two pages already answer the same question, the task is consolidation, not creation - say so before writing anything.

## Step 2: Substance

- New article, resource entry, whitepaper section or agent description: delegate to `seo-content-drafter`.
- Existing page or a whole-site health question: delegate to `presence-site-auditor` (read-only) and act on its findings.

Accept a draft only if every factual claim carries a source and the unsourced sentences were cut rather than padded.

## Step 3: Page surface

Delegate to `geo-page-optimizer`. The asset is not done until it has all of:

| Surface | Where it lives |
|---|---|
| Route and title | `src/routes.ts` (`PAGE_PATHS`, `PAGE_TITLES`, `PAGE_DESCRIPTIONS`) |
| Per-route meta, canonical, Open Graph | `src/lib/seo.ts` via `setPageMeta` |
| Structured data | `setStructuredData` with `breadcrumbGraph` / `faqGraph`; static graphs in `index.html` |
| Catalog record | the matching `src/data/*.ts` file |
| Crawler coverage | `public/sitemap.xml` with a truthful `lastmod` |
| Answer-engine coverage | `public/llms.txt` |

## Step 4: Verify

Run both and report the real output, never an assumed pass:

```bash
node scripts/check-presence-surface.mjs
./node_modules/.bin/tsc --noEmit
```

`npx tsc` resolves a different package here, so use the local binary. The checker exits non-zero when a route is missing from either crawler surface, and prints catalog slugs by prefix to compare against the `id` fields in `src/data/`.

## Step 5: Promotion set

Delegate the approved page to `social-copy-adapter` for LinkedIn, X, newsletter and short-form variants with UTM-tagged links. External agent deployments (Copilot Studio and similar) are defined in `agents/manifest.json` with a paste-ready prompt per agent in `agents/prompts/`.

## Step 6: Hand off

List what needs a human decision and who owns it: editorial approval, publishing, and any factual gap the repository cannot answer, such as a live ranking, a traffic figure or a client reference.

## Standing constraints

- Never invent a metric, ranking, citation count, price, client name or certification. Name the tool that would measure it instead.
- Nothing publishes autonomously. Drafts, metadata and reports only; a human merges and posts.
- Contact details, addresses and partner status come from `src/data/coreenactData.ts` and nowhere else. If another file disagrees, that is a finding to raise, not a value to copy.
- Never edit legal or pricing copy as a side effect of an SEO change.
