import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { SOLUTION_PILLARS } from "../data/coreenactData";
import { MicrosoftLogo } from "./icons/MicrosoftIcons";
import dynamicsCoreImg from "../assets/images/dynamics_365_core_erp_1790754528919.jpg";
import {
  PILLAR_BANNER_IMAGES,
  SOLUTION_ITEM_IMAGES,
  ITEM_TAGS,
  solutionItemSlug,
} from "../data/solutionsMeta";
import { useSiteContent } from "../context/SiteContentContext";

interface SolutionsGridProps {
  onSelectSolution: (solutionTitle: string) => void;
  onOpenContact: () => void;
  /** Routes to /solutions/:slug for a whole pillar. */
  onOpenPillar?: (id: string) => void;
  /** Routes to /solutions/:slug for one capability item. */
  onOpenItem?: (slug: string) => void;
  excludePillarIds?: string[];
}

export const SolutionsGrid: React.FC<SolutionsGridProps> = ({
  onSelectSolution,
  onOpenContact,
  onOpenPillar,
  onOpenItem,
  excludePillarIds = [],
}) => {
  const { cms } = useSiteContent();
  const [activePillarId, setActivePillarId] = useState<string>("all");

  const mergedPillars = React.useMemo(
    () =>
      SOLUTION_PILLARS.map((pil) => {
        const over = cms.solutions.find((o) => o.id === pil.id);
        return over
          ? {
              ...pil,
              title: over.title || pil.title,
              subtitle: over.subtitle || pil.subtitle,
              badge: over.badge || pil.badge,
              description: over.description || pil.description,
            }
          : pil;
      }),
    [cms.solutions]
  );

  const visiblePillars = mergedPillars.filter(
    (p) => !excludePillarIds.includes(p.id)
  );

  const currentPillars =
    activePillarId === "all"
      ? visiblePillars
      : visiblePillars.filter((p) => p.id === activePillarId);

  return (
    <section
      id="solutions"
      className="py-16 sm:py-24 bg-[#ffffff] dark:bg-slate-950 relative text-left"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 space-y-3">
          <p className="text-xs font-semibold text-[#093c56] dark:text-sky-300 inline-flex items-center gap-2">
            <MicrosoftLogo className="w-3.5 h-3.5" />
            <span>Products &amp; Architecture · Microsoft Dynamics 365 Business Central</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 dark:text-slate-100 tracking-tight font-heading [text-wrap:balance]">
            Business Central &amp; enterprise platforms engineered for scale
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Built around Microsoft Dynamics 365 Business Central, Microsoft Fabric analytics, Copilot Studio agents, and our EdCore institutional ERP.
          </p>
        </div>

        {/* Clean Underline Filter Tabs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-200 dark:border-slate-800 mb-12">
          <button
            type="button"
            onClick={() => setActivePillarId("all")}
            className={`relative pb-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activePillarId === "all"
                ? "text-[#093c56] dark:text-white"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <span>All Solutions + EdCore</span>
            {activePillarId === "all" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#093c56] dark:bg-sky-300"
              />
            )}
          </button>
          {visiblePillars
            .filter((pillar) => pillar.id !== "run-transform")
            .map((pillar) => {
              const isActive = activePillarId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`relative pb-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-[#093c56] dark:text-white"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span>{pillar.title}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#093c56] dark:bg-sky-300"
                    />
                  )}
                </button>
              );
            })}
        </div>

        {/* Clean Pillar Sections */}
        <div className="space-y-16">
          {currentPillars.map((pillar) => {
            const bannerImage =
              PILLAR_BANNER_IMAGES[pillar.id] || PILLAR_BANNER_IMAGES["run-transform"];
            const isFourCards = pillar.items.length === 4;

            return (
              <div
                key={pillar.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#ffffff] dark:bg-slate-900 overflow-hidden"
              >
                {/* Clean Split Pillar Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="p-7 sm:p-10 lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <p className="text-xs font-mono font-medium text-[#093c56] dark:text-sky-300">
                        {pillar.badge}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-heading">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300">
                        {pillar.subtitle}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectSolution(`${pillar.title}: ${pillar.subtitle}`)
                        }
                        className="px-4 py-2.5 rounded-lg bg-[#093c56] hover:bg-[#073146] text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                      >
                        <span>Consult Architect</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      {onOpenPillar && (
                        <button
                          type="button"
                          onClick={() => onOpenPillar(pillar.id)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#093c56] dark:text-sky-300 hover:underline cursor-pointer whitespace-nowrap"
                        >
                          <span>Full {pillar.title} overview</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="min-h-[220px] lg:col-span-5 bg-slate-100 dark:bg-slate-950">
                    <img
                      src={bannerImage}
                      alt={`${pillar.title} enterprise solution`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Clean Capability Item Cards Grid (no badge overlay sandwiches) */}
                <div className="p-6 sm:p-8">
                  <div
                    className={
                      isFourCards
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                        : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    }
                  >
                    {pillar.items.map((item, itemIdx) => {
                      const itemImg =
                        SOLUTION_ITEM_IMAGES[item.name] || dynamicsCoreImg;
                      const tag = ITEM_TAGS[item.name] || pillar.badge;
                      const isEdCore = pillar.id === "edcore-solution";

                      return (
                        <div
                          key={itemIdx}
                          className="rounded-xl bg-[#ffffff] dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between overflow-hidden group text-left"
                        >
                          <div>
                            <div className="h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                              <img
                                src={itemImg}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                                loading="lazy"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            <div className="p-5 space-y-3">
                              <p className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
                                {tag}
                              </p>
                              <h4 className="text-slate-900 dark:text-white font-bold text-base leading-snug font-heading">
                                {item.name}
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                                {item.description}
                              </p>

                              <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                                {item.features.slice(0, 3).map((feat, fIdx) => (
                                  <div
                                    key={fIdx}
                                    className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                                  >
                                    <Check className="w-3.5 h-3.5 text-[#093c56] dark:text-sky-400 shrink-0" />
                                    <span className="truncate">{feat}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-3">
                            {onOpenItem && (
                              <button
                                type="button"
                                onClick={() => onOpenItem(solutionItemSlug(item.name))}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#093c56] dark:text-sky-300 hover:underline cursor-pointer whitespace-nowrap"
                              >
                                <span>Explore module</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                onSelectSolution(`${pillar.title} - ${item.name}`)
                              }
                              className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer whitespace-nowrap"
                            >
                              {isEdCore ? "Discuss EdCore" : "Discuss scope"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Bottom Blueprint Callout */}
        <div className="mt-16 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#03131c] p-8 sm:p-10 text-left flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#093c56] dark:text-sky-300">
              <MicrosoftLogo className="w-3.5 h-3.5" />
              <span>Microsoft Solutions Partner Practice</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white">
              Need a Dynamics 365 Business Central architecture blueprint?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Our solution architects in Haryana and Mississauga conduct technical discovery, assess legacy ERP gaps, and structure an outcome-driven delivery plan.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="px-5 py-3 rounded-lg font-semibold text-sm text-white bg-[#093c56] hover:bg-[#073146] inline-flex items-center gap-2 shrink-0 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Schedule Architecture Review</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
