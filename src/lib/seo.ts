/**
 * Search and answer-engine metadata for the SPA.
 *
 * The app renders every view from one HTML document, so without this module a
 * visitor on /services/nav-migration and a visitor on / see identical
 * description tags, and crawlers plus ChatGPT/Perplexity/Gemini answer engines
 * have nothing but the body text to infer what the page is for. Two things
 * happen here in response:
 *
 *  1. Per-route metadata - title, description, canonical URL and the Open Graph
 *     / Twitter card that social and chat previews actually read. The canonical
 *     matters because overlays push real paths (/addons/<id>, /enquiry) that are
 *     views on a page rather than pages, and those should roll up to their parent.
 *  2. Route-scoped JSON-LD, which is how a page states its entity relationships
 *     (what service, what breadcrumb, what questions it answers) in a form a
 *     machine does not have to guess at.
 *
 * Structured data is injected as a script tag per route rather than baked into
 * index.html, because index.html is served for all ~90 paths and a static graph
 * would assert the same page identity everywhere.
 */

export const SITE_ORIGIN = "https://www.coreenact.com";
export const SITE_NAME = "Coreenact";
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/logo.png`;

const DEFAULT_DESCRIPTION =
  "Microsoft Solutions Partner for Dynamics 365 Business Central: ERP implementation, NAV-to-cloud migration, India GST localization, agentic AI on the Microsoft stack, and 24/7 managed support from hubs in India and Canada.";

interface PageMeta {
  title: string;
  /** Omitted on views whose summary is not known to the caller. */
  description?: string;
  /** The path this view should be found at, used for canonical and previews. */
  path: string;
  image?: string;
  /** "website" for indexable catalog pages; detail pages use it the same way. */
  type?: string;
}

const setMetaContent = (selector: string, attr: "name" | "property", key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const setLinkHref = (rel: string, href: string) => {
  let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
};

/**
 * Writes the document's search, social and answer-engine metadata for one view.
 * Idempotent and cheap: it updates existing tags in place, so navigating back
 * and forth does not accumulate head elements.
 */
export const setPageMeta = ({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: PageMeta): void => {
  const url = `${SITE_ORIGIN}${path === "/" ? "" : path}`;

  document.title = title;
  setMetaContent('meta[name="description"]', "name", "description", description);
  setMetaContent('meta[property="og:title"]', "property", "og:title", title);
  setMetaContent('meta[property="og:description"]', "property", "og:description", description);
  setMetaContent('meta[property="og:type"]', "property", "og:type", type);
  setMetaContent('meta[property="og:url"]', "property", "og:url", url);
  setMetaContent('meta[property="og:image"]', "property", "og:image", image);
  setMetaContent('meta[property="og:site_name"]', "property", "og:site_name", SITE_NAME);
  setMetaContent('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
  setMetaContent('meta[name="twitter:title"]', "name", "twitter:title", title);
  setMetaContent('meta[name="twitter:description"]', "name", "twitter:description", description);
  setMetaContent('meta[name="twitter:image"]', "name", "twitter:image", image);

  setLinkHref("canonical", path === "/" ? `${SITE_ORIGIN}/` : url);
};

/**
 * Keeps the 404 view out of the index. The SPA answers unknown paths with a
 * rendered page, so the robots tag is the only signal that the URL is a miss.
 */
export const setNoIndex = (noIndex: boolean): void => {
  if (noIndex) setMetaContent('meta[name="robots"]', "name", "robots", "noindex,nofollow");
  else document.head.querySelector('meta[name="robots"]')?.remove();
};

/**
 * Replaces the JSON-LD block with the given id, or installs one if it is not
 * there. Keeping the id means a route change swaps the graph instead of stacking
 * another copy of it next to the last one.
 */
export const setStructuredData = (elementId: string, graph: unknown): void => {
  let script = document.getElementById(elementId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = elementId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(graph);
};

/** Removes a route-scoped graph on unmount so a later page cannot inherit it. */
export const clearStructuredData = (elementId: string): void => {
  document.getElementById(elementId)?.remove();
};

/**
 * BreadcrumbList derived from the path segments, since the nav rail and the
 * in-page crumb already describe this hierarchy to humans and it costs nothing
 * to state it for machines as well.
 */
export const breadcrumbGraph = (trail: Array<{ name: string; path: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((entry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: entry.name,
    item: `${SITE_ORIGIN}${entry.path === "/" ? "" : entry.path}`,
  })),
});

export const faqGraph = (faqs: Array<{ question: string; answer: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});
