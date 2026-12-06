import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Bot,
  Compass,
  FileCheck2,
  Gauge,
  Layers,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { PageType } from "../types";
import { useSiteContent } from "../context/SiteContentContext";
import { safeAssetUrl } from "../data/siteDefaults";
import heroErpManufacturingIsometricImg from "../assets/images/hero_erp_manufacturing_isometric_1795511174656.jpg";

interface HeroProps {
  onOpenCalculator?: () => void;
  onOpenContact: (interest?: string) => void;
  onSelectPage?: (page: PageType, sectionId?: string) => void;
  onOpenService?: (serviceId: string) => void;
  onOpenAddons?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenContact,
  onSelectPage,
  onOpenService,
  onOpenAddons,
}) => {
  const { cms } = useSiteContent();
  const hero = cms.hero;

  const scrollToSolutions = () =>
    document.getElementById("latest-spotlights")?.scrollIntoView({ behavior: "smooth" });

  const quickTaskRoutes = [
    { Icon: Layers, onClick: () => (onOpenAddons ? onOpenAddons() : scrollToSolutions()) },
    {
      Icon: BookOpen,
      onClick: () =>
        onOpenService
          ? onOpenService("nav-migration")
          : onOpenContact("NAV to Business Central Cloud Migration"),
    },
    {
      Icon: Bot,
      onClick: () =>
        onSelectPage
          ? onSelectPage("ai-agents")
          : onOpenContact("Microsoft Copilot & Autonomous Agents"),
    },
    {
      Icon: FileCheck2,
      onClick: () =>
        onOpenService
          ? onOpenService("india-localization")
          : onOpenContact("India GST & e-Invoicing Localization"),
    },
    {
      Icon: ShieldCheck,
      onClick: () =>
        onOpenService ? onOpenService("erp-audit") : onOpenContact("ERP Audit & Health Check"),
    },
    {
      Icon: Award,
      onClick: () =>
        onSelectPage ? onSelectPage("case-studies") : onOpenContact("Enterprise Case Studies"),
    },
  ];

  const quickTasks = (hero.quickTasks || []).map((qt, idx) => ({
    ...qt,
    ...quickTaskRoutes[idx % quickTaskRoutes.length],
  }));

  const steps = [
    {
      n: "01",
      Icon: Compass,
      title: "Discover & align",
      body: "Map your operating model, multi-entity financials, and reporting outcomes before configuring software.",
    },
    {
      n: "02",
      Icon: Network,
      title: "Connect the enterprise",
      body: "Unify Dynamics 365 Business Central, CRM, India GST workflows, and Azure data pipelines into one core.",
    },
    {
      n: "03",
      Icon: BadgeCheck,
      title: "Modernise with control",
      body: "Execute upgrade-safe AL extensions, validated data migrations, and zero-trust Entra ID governance.",
    },
    {
      n: "04",
      Icon: Gauge,
      title: "Optimise continuously",
      body: "Operate with 24/7 managed NOC support, Copilot workflow automation, and quarterly performance reviews.",
    },
  ];

  const heroStats = (hero.stats || []).slice(0, 3);

  return (
    <section id="hero" className="bg-[#f7fafb] pt-24 sm:pt-28 text-left">
      {/* Main Architectural Split + Bento Visual Showcase */}
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Headline & Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
                {hero.eyebrow || "Microsoft Solutions Partner · Dynamics 365 Business Central"}
              </p>

              <h1 className="mt-4 font-heading text-[clamp(2.25rem,3.9vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#062536] [text-wrap:balance]">
                {hero.headline || "Microsoft Dynamics 365 Business Central, engineered for scale"}
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#3c4a51]">
                {hero.subtitle ||
                  "Unify cloud ERP financials, India GST compliance, Copilot agents, zero-trust governance, and hybrid IT operations—delivered from India and Canada."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact(hero.primaryCtaLabel || "Schedule BC Architecture Review")
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#093c56] px-6 py-3.5 text-sm font-semibold text-[#f7fafb] transition-colors hover:bg-[#062536] cursor-pointer whitespace-nowrap"
                >
                  <span>{hero.primaryCtaLabel || "Schedule BC Architecture Review"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToSolutions}
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#093c56] hover:text-[#062536] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {hero.secondaryCtaLabel && hero.secondaryCtaLabel !== "Explore portfolio"
                      ? hero.secondaryCtaLabel
                      : "Explore products & services"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#515e64]">
              <span>Strategy to execution</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>Clean AL extensibility</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>India &amp; Canada delivery</span>
            </div>
          </div>

          {/* Right Column: Asymmetric Bento Visual Showcase */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {/* Top Wide Featured Media Bento Tile */}
            <div className="sm:col-span-2 relative overflow-hidden rounded-2xl border border-slate-200 bg-[#062536] min-h-[260px] sm:min-h-[300px] flex flex-col justify-end group">
              <img
                src={safeAssetUrl(hero.heroImageUrl, heroErpManufacturingIsometricImg)}
                alt="Microsoft Dynamics 365 Business Central enterprise architecture"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#03131c]/90 via-[#03131c]/40 to-transparent"
              />
              <div className="relative z-10 p-6 sm:p-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#cce69c]">
                  Dynamics 365 Business Central · Azure · Copilot
                </p>
                <p className="mt-1.5 max-w-lg text-sm sm:text-base font-medium text-[#f7fafb] leading-snug">
                  Single-instance multi-entity financials, India GST compliance, and governed cloud operations.
                </p>
              </div>
            </div>

            {/* Bottom-Left Bento Capability Tile */}
            <button
              type="button"
              onClick={() =>
                onOpenService
                  ? onOpenService("erp-consulting")
                  : onOpenContact("Business Central Core Architecture")
              }
              className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 text-left flex flex-col justify-between gap-5 transition-colors hover:border-[#093c56]/40 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#e1eaeb] text-[#093c56]">
                  <Layers className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#4c7284] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-[#062536]">
                  Business Central Core
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#515e64]">
                  AL extensions, multi-entity consolidation, India GST &amp; NIC e-Invoicing.
                </p>
              </div>
            </button>

            {/* Bottom-Right Contrast Navy Bento Tile */}
            <button
              type="button"
              onClick={() =>
                onSelectPage
                  ? onSelectPage("ai-agents")
                  : onOpenContact("Copilot & Voice AI Agents")
              }
              className="group rounded-2xl border border-[#093c56] bg-[#062536] p-5 sm:p-6 text-left flex flex-col justify-between gap-5 transition-colors hover:bg-[#093c56] cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#85c602]/15 text-[#cce69c]">
                  <Bot className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#a1b6bf] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-[#f7fafb]">
                  Copilot &amp; Voice AI
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#a1b6bf]">
                  Autonomous AP/AR workflows and multilingual voice agents connected to ERP.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* 4-Column KPI Strip directly below the Hero Split */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-[#f4f8f8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
          {heroStats.map((stat, idx) => (
            <div key={`${stat.label}-${idx}`} className="px-6 py-5 flex flex-col justify-center">
              <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#093c56]">
                {stat.value}
              </span>
              <span className="mt-1 text-xs font-medium text-[#515e64]">{stat.label}</span>
            </div>
          ))}
          <div className="px-6 py-5 flex flex-col justify-center">
            <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#093c56]">
              2 Hubs
            </span>
            <span className="mt-1 text-xs font-medium text-[#515e64]">
              India &amp; Canada delivery coverage
            </span>
          </div>
        </div>

        {/* 6-Column Quick Capability Bento Rail */}
        <nav
          aria-label="Explore Coreenact capabilities"
          className="mt-4 rounded-2xl border border-slate-200 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden"
        >
          {quickTasks.map((task, idx) => {
            const Icon = task.Icon;
            return (
              <button
                key={`${task.label}-${idx}`}
                type="button"
                onClick={task.onClick}
                className="group flex items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-[#f4f8f8] cursor-pointer min-w-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e1eaeb] text-[#093c56]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-[#062536] group-hover:text-[#093c56]">
                      {task.label}
                    </div>
                    <div className="truncate text-[11px] text-[#515e64]">{task.detail}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#4c7284] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            );
          })}
        </nav>
      </div>

      {/* 4-Step Delivery Framework Band */}
      <div className="border-y border-slate-200 bg-[#f4f8f8] py-14 sm:py-20">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
                The Transformation Framework
              </p>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#062536] [text-wrap:balance]">
                One connected foundation. A smarter way to operate.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#515e64]">
              Digital transformation is more than replacing software. We connect processes, platforms,
              and governed automation around the way your business runs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {steps.map(({ n, Icon, title, body }) => (
              <article
                key={n}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#4e7b0d]">
                    {n}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e1eaeb] text-[#093c56]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="font-heading text-base font-bold text-[#062536]">{title}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#515e64]">{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
