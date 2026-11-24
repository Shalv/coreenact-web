import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { PageType } from "../types";
import { useSiteContent } from "../context/SiteContentContext";
import { safeAssetUrl } from "../data/siteDefaults";
import spotlightErpImg from "../assets/images/spotlight_erp_cloud_1795506833942.jpg";

interface LatestSpotlightsSectionProps {
  onSelectPage: (page: PageType) => void;
  onOpenService: (serviceId: string) => void;
  onOpenSolution: (solutionId: string) => void;
  onOpenContact: (interest?: string) => void;
}

export const LatestSpotlightsSection: React.FC<LatestSpotlightsSectionProps> = ({
  onSelectPage,
  onOpenService,
  onOpenSolution,
  onOpenContact,
}) => {
  const { cms } = useSiteContent();
  const { spotlights: cmsSpotlights } = cms;
  const [activeTabId, setActiveTabId] = useState<string>(
    cmsSpotlights.domains[0]?.id || "cloud-erp"
  );

  const spotlightHandlers: Array<() => void> = [
    () => onOpenSolution("dynamics-365-business-central"),
    () => onSelectPage("ai-agents"),
    () => onOpenSolution("edcore-solution"),
  ];

  const domainHandlers: Record<
    string,
    { onPrimary: () => void; onSecondary: () => void }
  > = {
    "cloud-erp": {
      onPrimary: () => onOpenService("erp-consulting"),
      onSecondary: () => onOpenContact("NAV to Business Central Cloud Migration"),
    },
    "ai-copilot": {
      onPrimary: () => onSelectPage("ai-agents"),
      onSecondary: () => onOpenContact("Copilot Studio Autonomous Agents"),
    },
    "security-audit": {
      onPrimary: () => onOpenService("erp-audit"),
      onSecondary: () => onOpenContact("ERP Audit & Cybersecurity Governance"),
    },
    "cloud-noc": {
      onPrimary: () => onOpenService("managed-services"),
      onSecondary: () => onOpenContact("Hybrid Cloud & 24/7 Managed Services"),
    },
    "industry-ip": {
      onPrimary: () => onSelectPage("industries"),
      onSecondary: () => onOpenContact("Industry Vertical Blueprint & EdCore"),
    },
  };

  const activeDomain =
    cmsSpotlights.domains.find((d) => d.id === activeTabId) ||
    cmsSpotlights.domains[0];
  const activeHandlers = domainHandlers[activeDomain.id] || {
    onPrimary: () => onSelectPage("solutions"),
    onSecondary: () => onOpenContact(activeDomain.headline),
  };

  return (
    <section
      id="latest-spotlights"
      className="bg-[#ffffff] py-16 sm:py-24 text-left"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Part 1: 3-Up Editorial Spotlight */}
        <div>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[var(--color-brand)]">
                {cmsSpotlights.sectionEyebrow}
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl [text-wrap:balance]">
                {cmsSpotlights.sectionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectPage("solutions")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Products &amp; BC</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {cmsSpotlights.items.map((item, idx) => (
              <article
                key={`${item.title}-${idx}`}
                className="group flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100">
                    <img
                      src={safeAssetUrl(item.imageUrl, spotlightErpImg)}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 space-y-2">
                    <p className="text-xs font-medium text-slate-500">
                      {item.kicker}
                    </p>
                    <h3 className="font-heading text-lg font-bold leading-snug text-slate-900 group-hover:text-[var(--color-brand)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={
                      spotlightHandlers[idx % spotlightHandlers.length]
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2: Underline-Tabbed Technology Portfolio */}
        <div className="border-t border-slate-200/80 pt-16 sm:pt-20">
          <div className="mb-8 max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-[var(--color-brand)]">
              {cmsSpotlights.portfolioEyebrow}
            </p>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl [text-wrap:balance]">
              {cmsSpotlights.portfolioTitle}
            </h2>
          </div>

          {/* Clean Underline Tabs */}
          <div
            role="tablist"
            aria-label="Coreenact technology portfolio domains"
            className="mb-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-slate-200"
          >
            {cmsSpotlights.domains.map((domain) => {
              const isActive = domain.id === activeDomain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(domain.id)}
                  className={`relative pb-3 text-xs font-semibold transition-colors sm:text-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none ${
                    isActive
                      ? "text-[var(--color-brand)]"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <span>{domain.tabLabel}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--color-brand)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Domain Showcase Panel */}
          <div
            role="tabpanel"
            className="overflow-hidden rounded-xl border border-slate-200/80 bg-[#ffffff]"
          >
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div className="space-y-4">
                  <div className="text-xs font-mono font-medium text-slate-500">
                    {activeDomain.eyebrow}
                  </div>
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
                    {activeDomain.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {activeDomain.description}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {activeDomain.capabilities.map((cap, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-6 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading font-mono tabular-nums text-3xl font-bold text-[var(--color-brand)]">
                      {activeDomain.metricValue}
                    </span>
                    <span className="max-w-[220px] text-xs leading-snug text-slate-500">
                      {activeDomain.metricLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={activeHandlers.onPrimary}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-brand)] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0 sm:text-sm"
                    >
                      <span>{activeDomain.primaryCtaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={activeHandlers.onSecondary}
                      className="text-xs font-semibold text-slate-600 hover:text-[var(--color-brand)] cursor-pointer whitespace-nowrap shrink-0 sm:text-sm"
                    >
                      {activeDomain.secondaryCtaLabel}
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[260px] bg-slate-100 lg:col-span-5">
                <img
                  src={safeAssetUrl(activeDomain.imageUrl, spotlightErpImg)}
                  alt={activeDomain.headline}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestSpotlightsSection;
