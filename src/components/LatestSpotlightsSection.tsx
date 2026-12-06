import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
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

function safeExternalUrl(url: string | undefined): string | null {
  const trimmed = (url || "").trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
}

function formatHost(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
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
    cmsSpotlights.domains[0]?.id || "emflo-hrms"
  );

  const spotlightHandlers: Array<() => void> = [
    () => onOpenContact("EMFLO for HRMS Demo"),
    () => onOpenContact("Service Hub Walkthrough"),
    () => onOpenSolution("dynamics-365-business-central"),
  ];

  const domainHandlers: Record<
    string,
    { onPrimary: () => void; onSecondary: () => void }
  > = {
    "emflo-hrms": {
      onPrimary: () => onOpenContact("EMFLO for HRMS Implementation"),
      onSecondary: () => onOpenContact("EMFLO for HRMS Demo"),
    },
    "service-hub": {
      onPrimary: () => onOpenContact("Service Hub Platform Setup"),
      onSecondary: () => onOpenContact("Service Hub Walkthrough"),
    },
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
  const activeDomainHref = safeExternalUrl(activeDomain.href);

  const leadItem = cmsSpotlights.items[0];
  const secondaryItems = cmsSpotlights.items.slice(1, 3);
  const leadHref = leadItem ? safeExternalUrl(leadItem.href) : null;

  return (
    <section
      id="latest-spotlights"
      className="bg-[#f7fafb] py-16 sm:py-24 text-left"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Products & Services Asymmetric Bento Grid */}
        <div>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
                {cmsSpotlights.sectionEyebrow}
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#062536] sm:text-3xl lg:text-4xl [text-wrap:balance]">
                {cmsSpotlights.sectionTitle}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => onSelectPage("solutions")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer whitespace-nowrap"
              >
                <span>Products &amp; BC</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectPage("services")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#515e64] hover:text-[#062536] cursor-pointer whitespace-nowrap"
              >
                <span>All Services</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead Featured Product Tile (Left 6 Cols): EMFLO for HRMS */}
            {leadItem && (
              <article className="lg:col-span-6 group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-[#093c56]/40">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#062536]">
                  <img
                    src={safeAssetUrl(leadItem.imageUrl, spotlightErpImg)}
                    alt={leadItem.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs font-semibold text-[#4e7b0d]">
                        {leadItem.kicker}
                      </p>
                      {leadHref && (
                        <span className="font-mono text-[11px] text-[#4c7284]">
                          {formatHost(leadHref)}
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold leading-snug text-[#062536] group-hover:text-[#093c56] transition-colors">
                      {leadItem.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#515e64]">
                      {leadItem.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    {leadHref ? (
                      <a
                        href={leadHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#093c56] px-4 py-2.5 text-sm font-semibold text-[#f7fafb] transition-colors hover:bg-[#062536]"
                      >
                        <span>{leadItem.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={spotlightHandlers[0]}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer"
                      >
                        <span>{leadItem.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenContact(`${leadItem.title} — Product Demo`)}
                      className="text-xs font-semibold text-[#515e64] hover:text-[#093c56] cursor-pointer"
                    >
                      Request a demo
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Stacked Horizontal Bento Tiles (Right 6 Cols): Service Hub + BC Services */}
            <div className="lg:col-span-6 grid grid-rows-1 sm:grid-rows-2 gap-6">
              {secondaryItems.map((item, idx) => {
                const handlerIdx = idx + 1;
                const itemHref = safeExternalUrl(item.href);
                return (
                  <article
                    key={`${item.title}-${handlerIdx}`}
                    className="group grid grid-cols-1 sm:grid-cols-12 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-[#093c56]/40"
                  >
                    <div className="sm:col-span-5 min-h-[190px] overflow-hidden bg-[#062536]">
                      <img
                        src={safeAssetUrl(item.imageUrl, spotlightErpImg)}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="sm:col-span-7 flex flex-col justify-between p-6">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-mono text-xs font-semibold text-[#4e7b0d]">
                            {item.kicker}
                          </p>
                          {itemHref && (
                            <span className="font-mono text-[11px] text-[#4c7284]">
                              {formatHost(itemHref)}
                            </span>
                          )}
                        </div>
                        <h3 className="font-heading text-lg font-bold leading-snug text-[#062536] group-hover:text-[#093c56] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#515e64]">
                          {item.summary}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        {itemHref ? (
                          <a
                            href={itemHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536]"
                          >
                            <span>{item.ctaLabel}</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={
                              spotlightHandlers[
                                handlerIdx % spotlightHandlers.length
                              ]
                            }
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer"
                          >
                            <span>{item.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenContact(`${item.title} — Walkthrough`)}
                          className="text-xs font-medium text-[#515e64] hover:text-[#093c56] cursor-pointer"
                        >
                          Book walkthrough
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part 2: Tabbed Product & Platform Portfolio Bento */}
        <div className="border-t border-slate-200 pt-16 sm:pt-20">
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
                {cmsSpotlights.portfolioEyebrow}
              </p>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#062536] sm:text-3xl lg:text-4xl [text-wrap:balance]">
                {cmsSpotlights.portfolioTitle}
              </h2>
            </div>

            {/* Segmented Domain Tabs */}
            <div
              role="tablist"
              aria-label="Coreenact product and technology portfolio"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-[#f4f8f8] p-1.5"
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
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none ${
                      isActive
                        ? "bg-[#093c56] text-[#f7fafb]"
                        : "text-[#515e64] hover:text-[#062536]"
                    }`}
                  >
                    {domain.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Domain Bento Showcase */}
          <div
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left Bento Card: Domain Architecture Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-10">
              <div className="space-y-4">
                <div className="font-mono text-xs font-semibold text-[#4e7b0d]">
                  {activeDomain.eyebrow}
                </div>
                <h3 className="font-heading text-2xl font-bold tracking-tight text-[#062536] sm:text-3xl [text-wrap:balance]">
                  {activeDomain.headline}
                </h3>
                <p className="text-sm leading-relaxed text-[#515e64] sm:text-base">
                  {activeDomain.description}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {activeDomain.capabilities.map((cap, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#3c4a51]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4e7b0d]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200 pt-6">
                {activeDomainHref ? (
                  <a
                    href={activeDomainHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#093c56] px-5 py-2.5 text-xs font-semibold text-[#f7fafb] transition-colors hover:bg-[#062536] whitespace-nowrap shrink-0 sm:text-sm"
                  >
                    <span>{activeDomain.primaryCtaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={activeHandlers.onPrimary}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#093c56] px-5 py-2.5 text-xs font-semibold text-[#f7fafb] transition-colors hover:bg-[#062536] cursor-pointer whitespace-nowrap shrink-0 sm:text-sm"
                  >
                    <span>{activeDomain.primaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={activeHandlers.onSecondary}
                  className="text-xs font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer whitespace-nowrap shrink-0 sm:text-sm"
                >
                  {activeDomain.secondaryCtaLabel}
                </button>
              </div>
            </div>

            {/* Right Bento Stack: Visual Tile + Metric Anchor Tile */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative flex-1 min-h-[240px] overflow-hidden rounded-2xl border border-slate-200 bg-[#062536]">
                <img
                  src={safeAssetUrl(activeDomain.imageUrl, spotlightErpImg)}
                  alt={activeDomain.headline}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="rounded-2xl border border-[#093c56] bg-[#062536] p-6 sm:p-7 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a1b6bf]">
                    Measured Impact
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#e1eaeb]">
                    {activeDomain.metricLabel}
                  </p>
                </div>
                <div className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#cce69c] shrink-0">
                  {activeDomain.metricValue}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestSpotlightsSection;
