import React from "react";
import { ArrowRight } from "lucide-react";
import type { PageType } from "../types";
import { useSiteContent } from "../context/SiteContentContext";

interface EnterpriseProofSectionProps {
  onSelectPage: (page: PageType) => void;
  onOpenService: (serviceId: string) => void;
  onOpenContact: (interest?: string) => void;
}

export const EnterpriseProofSection: React.FC<EnterpriseProofSectionProps> = ({
  onSelectPage,
  onOpenService,
  onOpenContact,
}) => {
  const { cms } = useSiteContent();
  const proof = cms.proof;

  const briefingActions: Array<() => void> = [
    () => onSelectPage("resources"),
    () => onOpenService("india-localization"),
    () => onSelectPage("digital-marketing"),
  ];

  const leadStudy = proof.caseStudies[0];
  const secondaryStudies = proof.caseStudies.slice(1, 3);

  return (
    <section
      aria-labelledby="enterprise-proof-heading"
      className="border-t border-slate-200 bg-[#f7fafb] py-16 sm:py-24 text-left"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Band 1: Quantified Impact Bento Bar */}
        <div>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
                {proof.sectionEyebrow}
              </p>
              <h2
                id="enterprise-proof-heading"
                className="font-heading text-2xl font-bold tracking-tight text-[#062536] sm:text-3xl lg:text-4xl [text-wrap:balance]"
              >
                {proof.sectionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectPage("case-studies")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore customer stories</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0 overflow-hidden">
            {proof.benchmarks.map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="p-6 sm:p-7">
                <div className="font-mono tabular-nums text-3xl font-bold text-[#093c56]">
                  {item.value}
                </div>
                <div className="mt-2 text-sm font-bold text-[#062536]">
                  {item.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#515e64]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Band 2: Asymmetric Bento Case Study Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Lead Dark Anchor Outcome Tile (Left 6 Cols) */}
          {leadStudy && (
            <article className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#093c56] bg-[#062536] p-7 sm:p-9 text-[#f7fafb]">
              <div className="space-y-4">
                <div className="font-mono text-xs font-medium text-[#a1b6bf]">
                  {leadStudy.client} · {leadStudy.industry}
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold leading-snug text-[#f7fafb] [text-wrap:balance]">
                  {leadStudy.headline}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#d3dee1]">
                  {leadStudy.outcome}
                </p>
              </div>

              <div className="mt-8 space-y-6 border-t border-white/15 pt-6">
                <div className="grid grid-cols-3 gap-4">
                  {leadStudy.stats.map((stat, sIdx) => (
                    <div key={`${stat.label}-${sIdx}`}>
                      <div className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#cce69c]">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[11px] text-[#a1b6bf]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPage("case-studies")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#cce69c] hover:text-white cursor-pointer"
                >
                  <span>Read case study</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          )}

          {/* Stacked Complementary Outcome Tiles (Right 6 Cols) */}
          <div className="lg:col-span-6 grid grid-rows-1 sm:grid-rows-2 gap-6">
            {secondaryStudies.map((study) => (
              <article
                key={study.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 transition-colors hover:border-[#093c56]/40"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                  <div className="sm:col-span-7 space-y-2.5">
                    <div className="font-mono text-xs font-medium text-[#4c7284]">
                      {study.client} · {study.industry}
                    </div>
                    <h3 className="font-heading text-lg font-bold leading-snug text-[#062536]">
                      {study.headline}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#515e64]">
                      {study.outcome}
                    </p>
                  </div>

                  <div className="sm:col-span-5 grid grid-cols-3 sm:grid-cols-1 gap-3 border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-5">
                    {study.stats.map((stat, sIdx) => (
                      <div key={`${stat.label}-${sIdx}`}>
                        <div className="font-mono tabular-nums text-base font-bold text-[#093c56]">
                          {stat.value}
                        </div>
                        <div className="text-[11px] text-[#515e64]">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectPage("case-studies")}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Band 3: Technical Briefings Bento Row */}
        <div className="pt-2">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
                {proof.briefingsEyebrow}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-[#062536] sm:text-2xl">
                {proof.briefingsTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact("Executive Architecture Briefing")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request a custom briefing</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 overflow-hidden">
            {proof.briefings.map((brief, idx) => (
              <div
                key={`${brief.title}-${idx}`}
                className="flex flex-col justify-between gap-5 p-6 sm:p-7"
              >
                <div className="space-y-2">
                  <div className="font-mono text-xs font-semibold text-[#4e7b0d]">
                    {brief.category}
                  </div>
                  <h4 className="font-heading text-base font-bold leading-snug text-[#062536]">
                    {brief.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#515e64]">
                    {brief.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={briefingActions[idx % briefingActions.length]}
                  className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer"
                >
                  <span>{brief.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseProofSection;
