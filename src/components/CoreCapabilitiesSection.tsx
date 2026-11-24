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
      className="relative border-t border-slate-200/80 bg-[#ffffff] py-16 text-left sm:py-24"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[var(--color-brand)]">
              {caps.sectionEyebrow}
            </p>
            <h2
              id="core-capabilities-heading"
              className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]"
            >
              {caps.sectionTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {caps.sectionSubtitle}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenServicesCatalog}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] cursor-pointer whitespace-nowrap"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Asymmetric 12-Column Capability Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {caps.pillars.map((cap, idx) => {
            const isWide = idx === 0 || idx === 3;
            const spanClass = isWide ? "lg:col-span-7" : "lg:col-span-5";
            return (
              <article
                key={`${cap.serviceId}-${idx}`}
                className={`${spanClass} group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-[#ffffff] transition-colors duration-200 hover:border-slate-300`}
              >
                <div className="h-48 w-full overflow-hidden bg-slate-100 sm:h-52">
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
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs text-slate-500">
                      <span className="font-semibold text-[var(--color-brand)]">{cap.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cap.scope}</span>
                    </div>

                    <h3 className="mb-3 font-heading text-xl font-bold text-slate-900 sm:text-2xl">
                      {cap.title}
                    </h3>

                    <p className="mb-5 text-sm leading-relaxed text-slate-600">
                      {cap.summary}
                    </p>

                    <ul
                      className={`mb-6 grid gap-2 ${
                        isWide ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {cap.deliverables.map((item, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-100 pt-5">
                    <p className="mb-4 text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">Outcome: </span>
                      {cap.outcome}
                    </p>
                    <div className="flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onOpenService(cap.serviceId)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore practice</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenContact(cap.title)}
                        className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer whitespace-nowrap"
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

        {/* Focused Service Practices Strip */}
        <div className="mt-14 pt-10">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                {caps.focusedEyebrow}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-slate-900 sm:text-2xl">
                {caps.focusedTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact("Enterprise Technology & Services Discovery")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer whitespace-nowrap"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {caps.focused.map((practice, idx) => {
              const Icon = FOCUSED_ROUTES[idx % FOCUSED_ROUTES.length].Icon;
              return (
                <button
                  key={`${practice.title}-${idx}`}
                  type="button"
                  onClick={() => handlePracticeClick(idx)}
                  className="group flex flex-col items-start justify-between gap-3 p-5 text-left transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[var(--color-brand)]">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="font-heading text-sm font-bold text-slate-900 group-hover:text-[var(--color-brand)]">
                        {practice.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {practice.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-brand)]">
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
