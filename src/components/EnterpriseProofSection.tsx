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

  return (
    <section
      aria-labelledby="enterprise-proof-heading"
      className="border-t border-slate-200/80 bg-[#ffffff] py-16 sm:py-24 text-left"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Band 1: Quantified Impact Strip */}
        <div>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[var(--color-brand)]">
                {proof.sectionEyebrow}
              </p>
              <h2
                id="enterprise-proof-heading"
                className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl [text-wrap:balance]"
              >
                {proof.sectionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectPage("case-studies")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore customer stories</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 bg-[#ffffff] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {proof.benchmarks.map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="p-6 sm:p-7">
                <div className="font-heading font-mono tabular-nums text-3xl font-bold text-[var(--color-brand)]">
                  {item.value}
                </div>
                <div className="mt-2 text-sm font-bold text-slate-900">
                  {item.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Band 2: Featured Customer Outcomes */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {proof.caseStudies.map((study) => (
            <article
              key={study.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#ffffff] p-6 sm:p-7 transition-colors hover:border-slate-300"
            >
              <div className="space-y-3">
                <div className="text-xs font-medium text-slate-500">
                  {study.client} · {study.industry}
                </div>
                <h3 className="font-heading text-lg font-bold leading-snug text-slate-900">
                  {study.headline}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {study.outcome}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
                <div className="grid grid-cols-3 gap-3">
                  {study.stats.map((stat, sIdx) => (
                    <div key={`${stat.label}-${sIdx}`}>
                      <div className="font-mono tabular-nums text-base font-bold text-[var(--color-brand)]">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPage("case-studies")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer"
                >
                  <span>Read case study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Band 3: Technical Briefings */}
        <div className="pt-4">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                {proof.briefingsEyebrow}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-slate-900 sm:text-2xl">
                {proof.briefingsTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact("Executive Architecture Briefing")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request a custom briefing</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            {proof.briefings.map((brief, idx) => (
              <div
                key={`${brief.title}-${idx}`}
                className="flex flex-col justify-between gap-5 py-6 md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[var(--color-brand)]">
                    {brief.category}
                  </div>
                  <h4 className="font-heading text-base font-bold leading-snug text-slate-900">
                    {brief.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {brief.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={briefingActions[idx % briefingActions.length]}
                  className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer"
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
