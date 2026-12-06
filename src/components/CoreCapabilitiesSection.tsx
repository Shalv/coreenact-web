import React from "react";
import {
  ArrowRight,
  Check,
  Cpu,
  Headphones,
  Layers,
  TrendingUp,
} from "lucide-react";
import type { PageType } from "../types";
import { useSiteContent } from "../context/SiteContentContext";
import { safeAssetUrl } from "../data/siteDefaults";
import erpConsultingImg from "../assets/images/erp_implementation_consulting_1794976148173.jpg";

interface CoreCapabilitiesSectionProps {
  onOpenService: (serviceId: string) => void;
  onOpenServicesCatalog: () => void;
  onOpenContact: (interest?: string) => void;
  onSelectPage: (page: PageType) => void;
}

const FOCUSED_ROUTES: Array<{
  Icon: React.ComponentType<{ className?: string }>;
  action: "service" | "page" | "contact";
  target: string;
}> = [
  {
    Icon: Headphones,
    action: "service",
    target: "managed-services",
  },
  {
    Icon: Layers,
    action: "contact",
    target: "Custom Integration & API Engineering",
  },
  {
    Icon: Cpu,
    action: "page",
    target: "ai-agents",
  },
  {
    Icon: TrendingUp,
    action: "page",
    target: "digital-marketing",
  },
];

export const CoreCapabilitiesSection: React.FC<CoreCapabilitiesSectionProps> = ({
  onOpenService,
  onOpenServicesCatalog,
  onOpenContact,
  onSelectPage,
}) => {
  const { cms } = useSiteContent();
  const caps = cms.capabilities;

  const handlePracticeClick = (idx: number) => {
    const routeDef = FOCUSED_ROUTES[idx % FOCUSED_ROUTES.length];
    if (routeDef.action === "service") {
      onOpenService(routeDef.target);
    } else if (routeDef.action === "page") {
      onSelectPage(routeDef.target as PageType);
    } else {
      onOpenContact(routeDef.target);
    }
  };

  return (
    <section
      id="core-capabilities"
      aria-labelledby="core-capabilities-heading"
      className="relative border-t border-slate-200 bg-[#ffffff] py-16 text-left sm:py-24"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
              {caps.sectionEyebrow}
            </p>
            <h2
              id="core-capabilities-heading"
              className="font-heading text-3xl font-bold tracking-tight text-[#062536] sm:text-4xl [text-wrap:balance]"
            >
              {caps.sectionTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#515e64] sm:text-base">
              {caps.sectionSubtitle}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenServicesCatalog}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-[#f4f8f8] px-4 py-2.5 text-sm font-semibold text-[#062536] transition-colors hover:border-[#093c56] hover:text-[#093c56] cursor-pointer whitespace-nowrap"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Asymmetric 12-Column Bento Capability Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {caps.pillars.map((cap, idx) => {
            const isWide = idx === 0 || idx === 3;
            const spanClass = isWide ? "lg:col-span-7" : "lg:col-span-5";

            if (isWide) {
              return (
                <article
                  key={`${cap.serviceId}-${idx}`}
                  className={`${spanClass} group grid grid-cols-1 md:grid-cols-12 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-[#f7fafb] transition-colors hover:border-[#093c56]/40`}
                >
                  <div className="md:col-span-5 min-h-[220px] overflow-hidden bg-[#062536]">
                    <img
                      src={safeAssetUrl(cap.imageUrl, erpConsultingImg)}
                      alt={cap.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="md:col-span-7 flex flex-col justify-between p-6 sm:p-8 bg-white">
                    <div>
                      <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[#515e64]">
                        <span className="font-semibold text-[#4e7b0d] tabular-nums">
                          {cap.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{cap.scope}</span>
                      </div>

                      <h3 className="mb-3 font-heading text-xl font-bold text-[#062536] sm:text-2xl">
                        {cap.title}
                      </h3>

                      <p className="mb-5 text-sm leading-relaxed text-[#515e64]">
                        {cap.summary}
                      </p>

                      <ul className="mb-6 grid grid-cols-1 gap-2">
                        {cap.deliverables.map((item, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2 text-sm text-[#3c4a51]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4e7b0d]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-slate-200 pt-5">
                      <p className="mb-4 text-xs text-[#515e64]">
                        <span className="font-semibold text-[#062536]">
                          Outcome:{" "}
                        </span>
                        {cap.outcome}
                      </p>
                      <div className="flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => onOpenService(cap.serviceId)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer whitespace-nowrap"
                        >
                          <span>Explore practice</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenContact(cap.title)}
                          className="text-xs font-medium text-[#515e64] hover:text-[#062536] cursor-pointer whitespace-nowrap"
                        >
                          Request scoping
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={`${cap.serviceId}-${idx}`}
                className={`${spanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f8f8] transition-colors hover:border-[#093c56]/40`}
              >
                <div className="h-48 w-full overflow-hidden bg-[#062536]">
                  <img
                    src={safeAssetUrl(cap.imageUrl, erpConsultingImg)}
                    alt={cap.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[#515e64]">
                      <span className="font-semibold text-[#4e7b0d] tabular-nums">
                        {cap.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cap.scope}</span>
                    </div>

                    <h3 className="mb-3 font-heading text-xl font-bold text-[#062536] sm:text-2xl">
                      {cap.title}
                    </h3>

                    <p className="mb-5 text-sm leading-relaxed text-[#515e64]">
                      {cap.summary}
                    </p>

                    <ul className="mb-6 grid grid-cols-1 gap-2">
                      {cap.deliverables.map((item, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2 text-sm text-[#3c4a51]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4e7b0d]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-200 pt-5">
                    <p className="mb-4 text-xs text-[#515e64]">
                      <span className="font-semibold text-[#062536]">
                        Outcome:{" "}
                      </span>
                      {cap.outcome}
                    </p>
                    <div className="flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onOpenService(cap.serviceId)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore practice</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenContact(cap.title)}
                        className="text-xs font-medium text-[#515e64] hover:text-[#062536] cursor-pointer whitespace-nowrap"
                      >
                        Request scoping
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Focused Service Practices Bento Strip */}
        <div className="mt-14 pt-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
                {caps.focusedEyebrow}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-[#062536] sm:text-2xl">
                {caps.focusedTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenContact("Enterprise Technology & Services Discovery")
              }
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer whitespace-nowrap"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#f4f8f8] grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 overflow-hidden">
            {caps.focused.map((practice, idx) => {
              const Icon = FOCUSED_ROUTES[idx % FOCUSED_ROUTES.length].Icon;
              return (
                <button
                  key={`${practice.title}-${idx}`}
                  type="button"
                  onClick={() => handlePracticeClick(idx)}
                  className="group flex flex-col items-start justify-between gap-4 p-6 text-left transition-colors hover:bg-white cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e1eaeb] text-[#093c56]">
                        <Icon className="h-4 w-4 shrink-0" />
                      </span>
                      <span className="font-heading text-sm font-bold text-[#062536] group-hover:text-[#093c56]">
                        {practice.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#515e64]">
                      {practice.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#093c56]">
                    <span>Learn more</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreCapabilitiesSection;
