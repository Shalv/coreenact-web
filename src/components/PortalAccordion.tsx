import React, { useState } from "react";
import {
  Briefcase,
  Bot,
  Factory,
  Info,
  BookOpen,
  Mail,
  ChevronRight,
} from "lucide-react";
import { MicrosoftAppBadge } from "./icons/MicrosoftIcons";
import type { PageType } from "../types";
import consultantConsultingImg from "../assets/images/indian_d365_consultant_1790050307568.jpg";
import agenticAiImg from "../assets/images/agentic_ai_orchestration_1790754514111.jpg";
import industryOpsCardImg from "../assets/images/indian_industry_ops_1790050360620.jpg";
import globalConsultingTeamImg from "../assets/images/enterprise_consulting_team_1790047798645.jpg";
import copilotCanvasImg from "../assets/images/copilot_studio_agent_canvas_1790326388757.jpg";
import spotlightErpImg from "../assets/images/spotlight_erp_cloud_1795506833942.jpg";

/**
 * PortalAccordion
 * ---------------------------------------------------------------------------
 * The six quick-portal destinations as one expanding row instead of a grid of
 * equal cards: the open panel takes the width and carries the copy, the rest
 * collapse into strips that keep their title legible by turning it on its side.
 *
 * The behaviour is deliberately asymmetric, because a row you are scanning is
 * not a row you are committing to. Pointer-over or keyboard focus opens a panel
 * - that is free, and it is how the copy gets read at all. A click only travels
 * to the page when the panel is already open, so the same gesture that reveals
 * a strip never drags the visitor off the home page. On touch, where there is no
 * hover, that same rule means the first tap opens and the second goes.
 *
 * One panel is always open. Letting the row close to nothing would leave the
 * section looking like six empty gutters, and the copy would have nowhere to
 * live. The first panel is open on arrival so the fold reads as a caption with
 * an image beside it rather than six competing slivers.
 *
 * Layout, width and the cross-fade between the strip and the detail all live in
 * .px-portal-* in src/index.css rather than in Tailwind utilities, for two
 * reasons: the transition is on flex-grow, which has no utility, and the row is
 * named without "flex" or "gap-" in its class so the site-wide scroll reveal
 * does not pick each panel up as an individual target and fight this motion.
 */

type BadgeApp = React.ComponentProps<typeof MicrosoftAppBadge>["app"];

interface PortalPanel {
  id: string;
  page: PageType;
  /** The line the collapsed strip carries, and the accessible name. */
  title: string;
  /** Small proof caption, shown above the title once the panel is open. */
  caption: string;
  blurb: string;
  cta: string;
  src: string;
  alt: string;
  /** Some subjects read better cropped from the top than centred. */
  topCrop?: boolean;
  badge: BadgeApp;
  Icon: React.ComponentType<{ className?: string }>;
  /** Icon chip fill and the open panel's border. */
  chip: string;
  /**
   * Caption and CTA tint. Always a light variant: this copy sits on the panel's
   * own photograph behind a dark scrim, never on the white card it moved off,
   * so a 600-weight colour would read as smudge rather than type.
   */
  accent: string;
  edge: string;
}

const PORTAL_PANELS: PortalPanel[] = [
  {
    id: "services",
    page: "services",
    title: "Full-Lifecycle Services",
    caption: "D365 & NAV Migrations",
    blurb:
      "Business Central ERP Consulting, NAV cutovers, India GST localization & 24/7 SLAs.",
    cta: "Explore Service Offerings",
    src: consultantConsultingImg,
    alt: "Coreenact Microsoft Dynamics 365 Business Central Practice Consultant",
    topCrop: true,
    badge: "business-central",
    Icon: Briefcase,
    chip: "bg-blue-600",
    accent: "text-blue-300",
    edge: "border-blue-500/60 dark:border-blue-400/50",
  },
  {
    id: "ai-agents",
    page: "ai-agents",
    title: "AI & Agents",
    caption: "Copilot 101 & Studio",
    blurb:
      "Microsoft Copilot 101 guide, Copilot Studio, autonomous ERP agents & Graph grounding.",
    cta: "Explore AI & Agents",
    src: agenticAiImg,
    alt: "Agentic AI, Microsoft Copilot and Autonomous ERP Agents",
    badge: "copilot",
    Icon: Bot,
    chip: "bg-sky-600",
    accent: "text-sky-300",
    edge: "border-sky-500/60 dark:border-sky-400/50",
  },
  {
    id: "industries",
    page: "industries",
    title: "Industry Solutions",
    caption: "Industry Frameworks",
    blurb:
      "Manufacturing, FMCG, Retail, EdCore education ERP, and cold-chain supply.",
    cta: "View Industry Modules",
    src: industryOpsCardImg,
    alt: "Manufacturing and discrete engineering operations with Business Central",
    badge: "power-bi",
    Icon: Factory,
    chip: "bg-emerald-600",
    accent: "text-emerald-300",
    edge: "border-emerald-500/60 dark:border-emerald-400/50",
  },
  {
    id: "about",
    page: "about",
    title: "About Coreenact",
    caption: "15+ Years NAV Mastery",
    blurb:
      "5-phase delivery framework, Microsoft partner competencies, and verified track record.",
    cta: "Our Story & Methodology",
    src: globalConsultingTeamImg,
    alt: "Coreenact Microsoft enterprise consulting team in executive session",
    badge: "partner",
    Icon: Info,
    chip: "bg-purple-600",
    accent: "text-purple-300",
    edge: "border-purple-500/60 dark:border-purple-400/50",
  },
  {
    id: "resources",
    page: "resources",
    title: "Resources & Updates",
    caption: "Release Waves & Docs",
    blurb:
      "Official Microsoft documentation, India GST guides, MB-800 & live release wave roadmaps.",
    cta: "Explore Resources Hub",
    src: copilotCanvasImg,
    alt: "Microsoft Dynamics 365 Business Central Documentation & Release Roadmap",
    badge: "business-central",
    Icon: BookOpen,
    chip: "bg-blue-600",
    accent: "text-blue-300",
    edge: "border-blue-500/60 dark:border-blue-400/50",
  },
  {
    id: "contact",
    page: "contact",
    title: "Contact & Hubs",
    caption: "Haryana & Mississauga",
    blurb:
      "Direct consultation with certified architects. Offices in Haryana & Mississauga.",
    cta: "Reach Advisory Team",
    src: spotlightErpImg,
    alt: "Coreenact Lead Microsoft Solutions Architect & Global Delivery Hub",
    topCrop: true,
    badge: "azure",
    Icon: Mail,
    chip: "bg-amber-600",
    accent: "text-amber-300",
    edge: "border-amber-500/60 dark:border-amber-400/50",
  },
];

interface PortalAccordionProps {
  onSelectPage: (page: PageType) => void;
}

export const PortalAccordion: React.FC<PortalAccordionProps> = ({
  onSelectPage,
}) => {
  const [openId, setOpenId] = useState<string>(PORTAL_PANELS[0].id);

  // Already open means the second click, so it travels. Otherwise the click
  // only moves the caption across, which is what a touch visitor meant.
  const activate = (panel: PortalPanel) => {
    if (panel.id === openId) {
      onSelectPage(panel.page);
      return;
    }
    setOpenId(panel.id);
  };

  return (
    <section id="portals" className="py-12 bg-white dark:bg-[#03131c]">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Explore the Coreenact practice</h2>

        <div className="px-portal-row">
          {PORTAL_PANELS.map((panel) => {
            const open = panel.id === openId;
            const { Icon } = panel;

            return (
              <button
                key={panel.id}
                type="button"
                aria-expanded={open}
                onMouseEnter={() => setOpenId(panel.id)}
                onFocus={() => setOpenId(panel.id)}
                onClick={() => activate(panel)}
                className={`px-portal-panel group rounded-2xl border overflow-hidden text-left ${
                  open
                    ? `is-open shadow-xl ${panel.edge}`
                    : "shadow-sm border-slate-200 dark:border-slate-800 hover:shadow-lg"
                }`}
              >
                <img
                  src={panel.src}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`px-portal-img ${panel.topCrop ? "object-top" : ""}`}
                />
                <span className="px-portal-veil" aria-hidden="true" />

                {/* Collapsed state: the icon chip and the title turned on its
                    side, so a strip is still a labelled strip. */}
                <span className="px-portal-strip" aria-hidden={open}>
                  <span
                    className={`px-portal-chip ${panel.chip} text-white`}
                    aria-hidden="true"
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="px-portal-strip-title">{panel.title}</span>
                </span>

                {/* Open state: badge, caption, title, the one sentence that
                    sells the destination, and where it goes. */}
                <span className="px-portal-detail" aria-hidden={!open}>
                  <span className="absolute top-3 left-3">
                    <MicrosoftAppBadge app={panel.badge} />
                  </span>

                  <span className="px-portal-body">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${panel.accent}`}
                    >
                      {panel.caption}
                    </span>
                    <span className="px-portal-title">
                      {panel.title}
                    </span>
                    <span className="px-portal-blurb">
                      {panel.blurb}
                    </span>
                    <span
                      className={`px-portal-cta ${panel.accent}`}
                      aria-hidden="true"
                    >
                      <span>{panel.cta}</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortalAccordion;
