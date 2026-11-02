import { PageType } from "../types";
import {
  COREENACT_CONTACT,
  INDUSTRIES_CATALOG,
  SERVICES_CATALOG,
  SOLUTION_PILLARS,
} from "../data/coreenactData";
import { CASE_STUDIES } from "../data/solutionsData";
import { RESOURCE_SHELVES } from "../data/resourceShelves";

/**
 * What the navigation offers, and what happens when an offer is taken.
 *
 * Every row here resolves to something that already exists: a catalog detail
 * page, a section anchor with a real id in the DOM, or an enquiry preset the
 * contact form already understands. Nothing is listed to decorate the panel,
 * because a dropdown item that leads nowhere costs the visitor more than a
 * missing one.
 *
 * The labels are read from the catalogs rather than retyped. A pillar renamed
 * in data core appears in the menu on the next render, so the navigation cannot
 * drift from the page it points at. Everything imported above is already in the
 * entry bundle (App.tsx pulls in the same modules), so drawing these menus adds
 * no fetch before first paint - the lazy resources catalogue is deliberately
 * represented here by resourceShelves.ts, which is only its names.
 */
export type NavAction =
  | { kind: "page"; page: PageType; sectionId?: string }
  | { kind: "solution"; id: string }
  | { kind: "service"; id: string }
  | { kind: "industry"; id: string }
  /** Opens one engagement on the case-studies page rather than the whole band. */
  | { kind: "case"; id: string }
  /** Opens the enquiry form with an interest the form already lists. */
  | { kind: "enquiry"; interest?: string }
  /** A real href - tel: and mailto:, so the number is never retyped by hand. */
  | { kind: "href"; href: string };

export interface NavLeaf {
  label: string;
  /** Secondary line: the item's own badge or subject, never invented copy. */
  hint?: string;
  action: NavAction;
}

export interface NavMenu {
  /** Two columns once a menu has enough rows that one would run down the page. */
  columns: 1 | 2;
  links: NavLeaf[];
}

const goto = (page: PageType, sectionId?: string): NavAction => ({
  kind: "page",
  page,
  sectionId,
});

/** The bands on the landing page, in the order they appear on screen. */
const homeMenu = (): NavMenu => ({
  columns: 1,
  links: [
    { label: "Overview", action: goto("home", "hero") },
    { label: "Enterprise Solutions", hint: "Intelligent digital core", action: goto("home", "solutions") },
    { label: "Technology Stack", hint: "Architecture showcase", action: goto("home", "tech-stack") },
    { label: "Global Delivery Centers", hint: "Faridabad & Mississauga", action: goto("home", "maps") },
    { label: "Schedule a Discovery Session", action: goto("home", "schedule-a-session") },
  ],
});

/** The six pillars, plus the add-on suite band that now lives on this page. */
const solutionsMenu = (): NavMenu => ({
  columns: 2,
  links: [
    ...SOLUTION_PILLARS.map((pillar) => ({
      label: pillar.title,
      hint: pillar.badge,
      action: { kind: "solution" as const, id: pillar.id },
    })),
    {
      label: "Business Central Add-on Suite",
      hint: "9 extensions",
      action: goto("solutions", "addons"),
    },
  ],
});

const servicesMenu = (): NavMenu => ({
  columns: 2,
  links: SERVICES_CATALOG.map((service) => ({
    label: service.title,
    hint: service.badge,
    action: { kind: "service" as const, id: service.id },
  })),
});

const industriesMenu = (): NavMenu => ({
  columns: 2,
  links: INDUSTRIES_CATALOG.map((industry) => ({
    label: industry.name,
    action: { kind: "industry" as const, id: industry.id },
  })),
});

/** Sections of the AI & Agents page, named as the page names them. */
const aiAgentsMenu = (): NavMenu => ({
  columns: 2,
  links: [
    { label: "What is a Copilot?", hint: "Definition & foundation", action: goto("ai-agents", "what-is-copilot") },
    { label: "Topic Explorer", hint: "Capability breakdown", action: goto("ai-agents", "topic-explorer") },
    { label: "Business Benefits", hint: "Efficiency & performance", action: goto("ai-agents", "business-benefits") },
    { label: "Digital Presence Agents", hint: "Agents we run ourselves", action: goto("ai-agents", "digital-presence-agents") },
    { label: "Related Stories", hint: "Copilot 101 hub", action: goto("ai-agents", "related-stories") },
    { label: "Security & Trust", hint: "Zero model training", action: goto("ai-agents", "security-trust") },
    { label: "FAQs", hint: "Compatibility & deployment", action: goto("ai-agents", "faqs") },
  ],
});

const aboutMenu = (): NavMenu => ({
  columns: 1,
  links: [
    { label: "The Coreenact Foundation", action: goto("about", "about-foundation") },
    { label: "5-Phase Delivery Framework", action: goto("about", "about-methodology") },
    { label: "Practice Leaders & Architects", action: goto("about", "about-leadership") },
    { label: "Global Delivery Footprint", action: goto("about", "about-offices") },
    // The band keeps its own id, so the row lands on the stories rather than on
    // the top of a long page.
    {
      label: "Industry Vertical Success Stories",
      hint: "Enterprise case studies",
      action: goto("about", "case-studies"),
    },
  ],
});

const caseStudiesMenu = (): NavMenu => ({
  columns: 1,
  links: [
    { label: "All Engagements", action: goto("case-studies") },
    // Named by vertical, the same way the band itself names them. The client
    // field stays in the data because the engagement cards still carry it, but
    // no company name is offered up in the navigation.
    ...CASE_STUDIES.map((study) => ({
      label: study.industry,
      action: { kind: "case" as const, id: study.id },
    })),
  ],
});

/** One row per shelf; the catalogue behind each shelf stays in its lazy chunk. */
const resourcesMenu = (): NavMenu => ({
  columns: 2,
  links: RESOURCE_SHELVES.map((shelf) => ({
    label: shelf.title,
    action: goto("resources", `resource-${shelf.id}`),
  })),
});

const contactMenu = (): NavMenu => ({
  columns: 1,
  links: [
    { label: "Project Enquiry", action: goto("contact") },
    { label: "ROI & Licensing Estimator", action: goto("contact", "calculator") },
    { label: "Offices & Directions", action: goto("contact", "office-directions-map") },
    { label: "Book a Consultation", action: { kind: "enquiry" } as NavAction },
    {
      label: "ERP Roadmap Review",
      action: {
        kind: "enquiry",
        interest: "Business Central Implementation & Roadmap Review",
      },
    },
    {
      label: `Call ${COREENACT_CONTACT.phone}`,
      action: { kind: "href", href: `tel:+91${COREENACT_CONTACT.phoneRaw}` },
    },
    {
      label: `Email ${COREENACT_CONTACT.email}`,
      action: { kind: "href", href: `mailto:${COREENACT_CONTACT.email}` },
    },
  ],
});

/**
 * Keyed by the nav item's own page id. A page with nothing further to offer is
 * absent, and the navbar renders that item as a plain link.
 */
export const NAV_MENUS: Partial<Record<PageType, () => NavMenu>> = {
  home: homeMenu,
  solutions: solutionsMenu,
  services: servicesMenu,
  "ai-agents": aiAgentsMenu,
  industries: industriesMenu,
  about: aboutMenu,
  "case-studies": caseStudiesMenu,
  resources: resourcesMenu,
  contact: contactMenu,
};

export const navMenuFor = (page: PageType): NavMenu | null => {
  const build = NAV_MENUS[page];
  return build ? build() : null;
};
