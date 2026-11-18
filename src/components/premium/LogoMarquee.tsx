import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

/**
 * LogoMarquee (Enterprise Platforms & Certified Delivery)
 * ---------------------------------------------------------------------------
 * Architectural platform matrix showcasing the Microsoft Cloud stack and
 * Coreenact's proprietary enterprise IP. Replaces the generic ticker with an
 * interactive, filterable grid and live delivery scope inspector.
 *
 * Every mark is rendered in its published brand colours — never grayscaled,
 * tinted, or dimmed.
 */

type PlatformCategory = "all" | "business-apps" | "ai-cloud" | "coreenact-ip";

interface PlatformMark {
  id: string;
  index: string;
  name: string;
  role: string;
  category: Exclude<PlatformCategory, "all">;
  categoryLabel: string;
  src: string;
  alt: string;
  scopeSummary: string;
  deliverables: [string, string, string];
}

const PLATFORMS: PlatformMark[] = [
  {
    id: "business-central",
    index: "01",
    name: "Dynamics 365 Business Central",
    role: "Cloud ERP Core & Multi-Entity Finance",
    category: "business-apps",
    categoryLabel: "Business Applications",
    src: "/logos/dynamics-365-business-central.png",
    alt: "Dynamics 365 Business Central",
    scopeSummary:
      "Full-lifecycle implementations, legacy NAV-to-cloud C/AL-to-AL migrations, and statutory India GST localization engineered for zero-disruption upgrades.",
    deliverables: [
      "5-phase structured rollout & fit-gap engineering",
      "Native GST, e-Invoicing (IRN) & e-Way Bill automation",
      "Update-safe AL extensions with 24/7 SLA care",
    ],
  },
  {
    id: "dynamics-365",
    index: "02",
    name: "Microsoft Dynamics 365",
    role: "Finance, Supply Chain & Customer Engagement",
    category: "business-apps",
    categoryLabel: "Business Applications",
    src: "/logos/microsoft-dynamics-365.png",
    alt: "Microsoft Dynamics 365",
    scopeSummary:
      "Unified enterprise resource planning and omnichannel CRM connecting global subsidiaries, intercompany consolidation, and automated service desks.",
    deliverables: [
      "Multi-currency & intercompany consolidation templates",
      "Connected sales, field service & warehouse workflows",
      "Role-based Segregation of Duties (SoD) governance",
    ],
  },
  {
    id: "copilot",
    index: "03",
    name: "Microsoft Copilot",
    role: "Embedded Generative ERP Assistance",
    category: "ai-cloud",
    categoryLabel: "AI & Cloud",
    src: "/logos/microsoft-copilot.svg",
    alt: "Microsoft Copilot",
    scopeSummary:
      "Production enablement of Microsoft Copilot across Business Central and Microsoft 365 with strict Entra ID permission boundaries.",
    deliverables: [
      "Natural-language financial & inventory querying",
      "Automated bank reconciliation & PO matching",
      "Tenant-scoped data governance & DLP policies",
    ],
  },
  {
    id: "copilot-studio",
    index: "04",
    name: "Copilot Studio Agents",
    role: "Autonomous Multi-Step Workflows",
    category: "ai-cloud",
    categoryLabel: "AI & Cloud",
    src: "/logos/copilot-studio-agent.webp",
    alt: "Copilot Studio agents",
    scopeSummary:
      "Custom reasoning agents grounded on live ERP records, SharePoint knowledge bases, and Teams approval loops to eliminate manual triage.",
    deliverables: [
      "Vendor dispatch, invoice exception & claims agents",
      "Authenticated Graph & Business Central connectors",
      "Human-in-the-loop audit trails & telemetry",
    ],
  },
  {
    id: "power-platform",
    index: "05",
    name: "Microsoft Power Platform",
    role: "Low-Code Apps & Cloud Automation",
    category: "business-apps",
    categoryLabel: "Business Applications",
    src: "/logos/microsoft-power-platform.webp",
    alt: "Microsoft Power Platform",
    scopeSummary:
      "Rapid enterprise workflow automation and frontline mobile apps extending core ERP processes without modifying base application code.",
    deliverables: [
      "Power Apps mobile warehouse & shop-floor tools",
      "Power Automate multi-tier Teams approval flows",
      "Managed Center of Excellence (CoE) governance",
    ],
  },
  {
    id: "power-bi",
    index: "06",
    name: "Microsoft Power BI",
    role: "Executive Analytics & Board Telemetry",
    category: "ai-cloud",
    categoryLabel: "AI & Cloud",
    src: "/logos/microsoft-power-bi.png",
    alt: "Microsoft Power BI",
    scopeSummary:
      "Live financial, cash-flow, and supply-chain semantic models embedded directly inside Business Central role centers and Microsoft Teams.",
    deliverables: [
      "DirectLake & incremental refresh data models",
      "Executive P&L, working capital & inventory packs",
      "Row-level security aligned with ERP dimensions",
    ],
  },
  {
    id: "azure",
    index: "07",
    name: "Microsoft Azure",
    role: "Hybrid Cloud, Integration & Security",
    category: "ai-cloud",
    categoryLabel: "AI & Cloud",
    src: "/logos/microsoft-azure.png",
    alt: "Microsoft Azure",
    scopeSummary:
      "Resilient cloud landing zones, API Management gateways, Azure Data Factory ETL pipelines, and zero-trust identity protection.",
    deliverables: [
      "High-availability landing zones & DR failover drills",
      "Azure API Management & Service Bus middleware",
      "Microsoft Entra ID conditional access & hardening",
    ],
  },
  {
    id: "sql-server",
    index: "08",
    name: "Microsoft SQL Server",
    role: "Database Tuning & Legacy ETL",
    category: "ai-cloud",
    categoryLabel: "AI & Cloud",
    src: "/logos/microsoft-sql-server.svg",
    alt: "Microsoft SQL Server",
    scopeSummary:
      "Deep SQL diagnostics, index defragmentation, and clean historical ledger extraction for on-premise ERP health checks and cloud cutovers.",
    deliverables: [
      "Query plan & index fragmentation remediation",
      "Historical GL & subledger cleansing pipelines",
      "Zero-downtime staging & cutover validation",
    ],
  },
  {
    id: "loop",
    index: "09",
    name: "Microsoft Loop",
    role: "Collaborative Workspaces & Live ERP Sync",
    category: "business-apps",
    categoryLabel: "Business Applications",
    src: "/logos/microsoft-loop.png",
    alt: "Microsoft Loop",
    scopeSummary:
      "Collaborative project workspaces linking live Business Central customer, vendor, and order cards directly inside Microsoft 365 threads.",
    deliverables: [
      "Adaptive Cards synced with live ERP records",
      "Cross-department deal & project review hubs",
      "Zero context-switching across Teams & Outlook",
    ],
  },
  {
    id: "coreenact-educate",
    index: "10",
    name: "Coreenact Educate (EdCore)",
    role: "Education ERP & Institutional LMS",
    category: "coreenact-ip",
    categoryLabel: "Coreenact IP",
    src: "/logos/coreenact-educate.png",
    alt: "Coreenact Educate",
    scopeSummary:
      "Proprietary K-12, college, and university group platform built natively on Business Central—unifying admissions, fees, academics, and campus ops.",
    deliverables: [
      "Automated fee billing & payment gateway reconciliation",
      "Conflict-free timetables, exams & gradebooks",
      "Biometric/RFID attendance & GPS fleet tracking",
    ],
  },
  {
    id: "coreenact-payroll",
    index: "11",
    name: "Coreenact Payroll",
    role: "Statutory Payroll & Compliance Engine",
    category: "coreenact-ip",
    categoryLabel: "Coreenact IP",
    src: "/logos/coreenact-payroll.png",
    alt: "Coreenact Payroll",
    scopeSummary:
      "Integrated multi-location payroll, PF/ESI/PT statutory compliance, and direct general ledger journal posting inside Business Central.",
    deliverables: [
      "Automated TDS, PF, ESI & statutory filings",
      "Dimension-tagged payroll GL allocation",
      "Employee self-service payslips & tax declarations",
    ],
  },
  {
    id: "coreenact-360",
    index: "12",
    name: "Coreenact 360",
    role: "Unified Operations & Governance Suite",
    category: "coreenact-ip",
    categoryLabel: "Coreenact IP",
    src: "/logos/coreenact-360.png",
    alt: "Coreenact 360",
    scopeSummary:
      "Pre-engineered industry accelerators, automated audit diagnostics, and multi-channel connectors designed to compress ERP delivery timelines.",
    deliverables: [
      "Pre-configured manufacturing & distribution templates",
      "Automated health check & telemetry scorecards",
      "E-commerce, WMS & banking gateway adapters",
    ],
  },
];

const CATEGORIES: Array<{ id: PlatformCategory; label: string }> = [
  { id: "all", label: "All Platforms" },
  { id: "business-apps", label: "Business Apps" },
  { id: "ai-cloud", label: "AI & Cloud" },
  { id: "coreenact-ip", label: "Coreenact IP" },
];

export const LogoMarquee: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(PLATFORMS[0].id);

  const visiblePlatforms =
    activeCategory === "all"
      ? PLATFORMS
      : PLATFORMS.filter((item) => item.category === activeCategory);

  const selectedPlatform =
    visiblePlatforms.find((item) => item.id === selectedId) || visiblePlatforms[0];

  const handleCategoryChange = (category: PlatformCategory) => {
    setActiveCategory(category);
    const nextList =
      category === "all"
        ? PLATFORMS
        : PLATFORMS.filter((item) => item.category === category);
    if (!nextList.some((item) => item.id === selectedId) && nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      aria-labelledby="certified-platforms-heading"
      className="relative border-t border-slate-200/80 bg-[#ffffff] py-16 sm:py-20 text-left"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Header & Interactive Filter Controls */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600">
              <span>Enterprise platforms</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>Certified delivery</span>
            </div>
            <h2
              id="certified-platforms-heading"
              className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl [text-wrap:balance]"
            >
              Certified Across the Microsoft Stack &amp; Coreenact IP
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Production-tested delivery across Microsoft Business Applications, Azure cloud services, and Coreenact&apos;s proprietary extensions. Select any platform to inspect certified scope.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter certified platforms by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-200 bg-[#f7fafb] p-1 lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-Divided Architectural Platform Matrix */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200/80 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePlatforms.map((platform) => {
            const isSelected = selectedPlatform.id === platform.id;
            return (
              <button
                key={platform.id}
                type="button"
                onClick={() => setSelectedId(platform.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col justify-between p-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                  isSelected
                    ? "bg-[#f7fafb]"
                    : "bg-white hover:bg-[#f7fafb]/70"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 items-center">
                      <img
                        src={platform.src}
                        alt={platform.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="max-h-9 max-w-[96px] object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="font-mono tabular-nums text-xs font-medium text-slate-400">
                      {platform.index}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {platform.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {platform.role}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    {platform.categoryLabel}
                  </span>
                  <span
                    className={`text-xs font-semibold transition-colors ${
                      isSelected
                        ? "text-blue-600"
                        : "text-slate-400 group-hover:text-slate-700"
                    }`}
                  >
                    {isSelected ? "Active scope" : "View scope"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Platform Delivery Scope Strip */}
        {selectedPlatform && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-[#f7fafb] p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4 sm:items-center">
                <div className="flex h-12 w-14 shrink-0 items-center justify-center">
                  <img
                    src={selectedPlatform.src}
                    alt={selectedPlatform.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-10 max-w-full object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-medium text-blue-600">
                      {selectedPlatform.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedPlatform.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedPlatform.role}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 sm:text-xl">
                    {selectedPlatform.name}
                  </h3>
                </div>
              </div>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                {selectedPlatform.scopeSummary}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-5 md:grid-cols-3">
              {selectedPlatform.deliverables.map((deliverable) => (
                <div
                  key={deliverable}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{deliverable}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LogoMarquee;
