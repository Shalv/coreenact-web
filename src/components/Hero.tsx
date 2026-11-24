import React, { useState } from "react";
import {
  ArrowRight,
  Bot,
  BookOpen,
  FileCheck2,
  Layers,
  ShieldCheck,
  Award,
  ChevronRight,
} from "lucide-react";
import type { PageType } from "../types";
import heroErpManufacturingIsometricImg from "../assets/images/hero_erp_manufacturing_isometric_1795511174656.jpg";
import { useSiteContent } from "../context/SiteContentContext";
import { safeAssetUrl } from "../data/siteDefaults";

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
  const heroImgSrc = safeAssetUrl(hero.heroImageUrl, heroErpManufacturingIsometricImg);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const heroImgFailed = failedSrc === heroImgSrc;

  const scrollToSolutions = () => {
    document.getElementById("latest-spotlights")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const quickTaskRoutes: Array<{
    Icon: React.ComponentType<{ className?: string }>;
    onClick: () => void;
  }> = [
    {
      Icon: Layers,
      onClick: () => (onOpenAddons ? onOpenAddons() : scrollToSolutions()),
    },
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
        onOpenService
          ? onOpenService("erp-audit")
          : onOpenContact("ERP Audit & Health Check"),
    },
    {
      Icon: Award,
      onClick: () =>
        onSelectPage
          ? onSelectPage("case-studies")
          : onOpenContact("Enterprise Case Studies"),
    },
  ];

  const quickTasks = hero.quickTasks.map((qt, idx) => {
    const routeDef = quickTaskRoutes[idx % quickTaskRoutes.length];
    return {
      label: qt.label,
      detail: qt.detail,
      Icon: routeDef.Icon,
      onClick: routeDef.onClick,
    };
  });

  return (
    <section id="hero" className="relative pt-16 text-left">
      {/* Clean Enterprise Split Hero Stage */}
      <div className="relative overflow-hidden bg-[#03131c] text-white">
        <div aria-hidden="true" className="px-hero-ambient pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1480px]">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left Proposition Column */}
            <div className="relative z-10 flex flex-col justify-between px-4 py-14 sm:px-6 sm:py-16 lg:col-span-6 lg:px-8 lg:py-20">
              <div className="space-y-6">
                <p className="text-xs font-semibold tracking-wide text-[#a1b6bf] sm:text-[13px]">
                  {hero.eyebrow}
                </p>

                <h1 className="font-heading text-[clamp(2.25rem,3.9vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white [text-wrap:balance]">
                  {hero.headline}
                </h1>

                <p className="max-w-xl text-base leading-[1.65] text-[#d3dee1] sm:text-[17px]">
                  {hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenContact(
                        hero.primaryCtaLabel ||
                          "Microsoft Dynamics 365 Business Central Architecture Review"
                      )
                    }
                    className="group inline-flex items-center gap-2.5 rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-sm font-bold text-[#03131c] transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#03131c]"
                  >
                    <span>{hero.primaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToSolutions}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#e1eaeb] underline-offset-4 transition-colors duration-150 hover:text-white hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{hero.secondaryCtaLabel}</span>
                    <ChevronRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              {/* Clean Tabular Proof Strip */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/15 pt-6">
                {hero.stats.map((stat, idx) => (
                  <div key={`${stat.label}-${idx}`}>
                    <div className="font-heading tabular-nums text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-[#a1b6bf]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Enterprise Manufacturing & Cloud ERP 3D Visualization */}
            <div className="relative flex items-center justify-center px-2 pb-10 sm:px-6 lg:col-span-6 lg:px-0 lg:py-8 lg:pr-4">
              <div className="px-hero-merge-x relative aspect-video w-full max-w-[780px]">
                {!heroImgFailed ? (
                  <img
                    key={heroImgSrc}
                    src={heroImgSrc}
                    alt={hero.headline}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedSrc(heroImgSrc)}
                    className="px-hero-merge-y h-full w-full object-contain object-center"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#093c56] via-[#062536] to-[#03131c]" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Clean Quick-Navigation Rail */}
      <div
        aria-label="Quick navigation tasks"
        className="border-b border-slate-200/80 bg-[#f7fafb]"
      >
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-slate-200/80 sm:grid-cols-3 sm:divide-x lg:grid-cols-6 lg:divide-y-0">
            {quickTasks.map((task, idx) => {
              const Icon = task.Icon;
              return (
                <button
                  key={`${task.label}-${idx}`}
                  type="button"
                  onClick={task.onClick}
                  className="group flex flex-col items-start justify-between gap-2.5 px-4 py-4 text-left transition-colors duration-150 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand)]"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-brand)]/80 transition-colors duration-150 group-hover:text-[var(--color-brand)]" />
                    <ChevronRight className="h-3.5 w-3.5 text-slate-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-brand)]" />
                  </div>
                  <div className="w-full min-w-0">
                    <div className="truncate text-[13px] font-semibold text-slate-900 transition-colors duration-150 group-hover:text-[var(--color-brand)]">
                      {task.label}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-slate-500">
                      {task.detail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
