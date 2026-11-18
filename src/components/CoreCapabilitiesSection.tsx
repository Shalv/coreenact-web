import React from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  Headphones,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { PageType } from "../types";
import erpConsultingImg from "../assets/images/erp_implementation_consulting_1794976148173.jpg";
import erpAuditImg from "../assets/images/erp_audit_diagnostics_1794976148271.jpg";
import cybersecurityImg from "../assets/images/cybersecurity_governance_shield_1794976148943.jpg";
import cloudInfraImg from "../assets/images/cloud_infrastructure_noc_1794976150229.jpg";

interface CoreCapabilitiesSectionProps {
  onOpenService: (serviceId: string) => void;
  onOpenServicesCatalog: () => void;
  onOpenContact: (interest?: string) => void;
  onSelectPage: (page: PageType) => void;
}

interface CapabilityPillar {
  number: string;
  serviceId: string;
  title: string;
  scope: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  spanClass: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const CORE_CAPABILITIES: CapabilityPillar[] = [
  {
    number: "01.",
    serviceId: "erp-consulting",
    title: "ERP Implementation & Consulting",
    scope: "Cloud & Hybrid ERP · Multi-Entity Rollouts · Process Architecture",
    summary:
      "End-to-end ERP design, configuration, data migration, and statutory localization across modern enterprise platforms—from Microsoft Dynamics 365 and legacy ERP transitions to custom cross-system extensions.",
    deliverables: [
      "Target operating model & fit-gap engineering",
      "Clean extension builds & API middleware",
      "Multi-country tax, GST & statutory compliance",
      "Cutover rehearsals & 30-day hypercare support",
    ],
    outcome: "40% faster go-live cycles with unified finance, supply chain, and inventory.",
    spanClass: "lg:col-span-7",
    featured: true,
    image: erpConsultingImg,
    imageAlt: "Solution architects reviewing a multi-entity cloud ERP implementation roadmap",
    Icon: Briefcase,
  },
  {
    number: "02.",
    serviceId: "erp-audit",
    title: "ERP Audit & Health Check",
    scope: "Independent Diagnostics · Code, SQL & Licensing",
    summary:
      "Unbiased technical and functional diagnostics to uncover custom-code bottlenecks, database fragmentation, integration latency, and underutilized software licenses across your existing ERP estate.",
    deliverables: [
      "Custom code & database index performance review",
      "Integration throughput & API latency audit",
      "License utilization & role permission cleanup",
      "Prioritized 30/60/90-day remediation roadmap",
    ],
    outcome: "Average 18% licensing savings and measurable system speed recovery.",
    spanClass: "lg:col-span-5",
    image: erpAuditImg,
    imageAlt: "Enterprise systems diagnostic workstation displaying database and API latency telemetry",
    Icon: ShieldCheck,
  },
  {
    number: "03.",
    serviceId: "security-governance",
    title: "Cybersecurity & Governance",
    scope: "Zero-Trust IAM · Hardening · Regulatory Readiness",
    summary:
      "Comprehensive security engineering across identities, endpoints, networks, and core business applications—preventing unauthorized access, insider fraud, and compliance exposure.",
    deliverables: [
      "Zero-trust identity, MFA & role-based access (RBAC)",
      "Segregation of Duties (SoD) & audit trail controls",
      "Vulnerability assessments & cloud/network hardening",
      "ISO 27001, SOC 2 & GDPR compliance readiness",
    ],
    outcome: "Continuous protection and audit-ready governance across finance and IT.",
    spanClass: "lg:col-span-5",
    image: cybersecurityImg,
    imageAlt: "Enterprise security operations center monitoring zero-trust identity access nodes",
    Icon: Lock,
  },
  {
    number: "04.",
    serviceId: "it-infrastructure",
    title: "IT Infrastructure & Cloud Engineering",
    scope: "Hybrid & Multi-Cloud · Network, Server & 24/7 NOC",
    summary:
      "Resilient compute, storage, and network architecture engineered across Azure, AWS, and on-premise data centers—built for high availability, disaster recovery, and predictable scaling.",
    deliverables: [
      "Hybrid & multi-cloud landing zones (Azure, AWS, on-prem)",
      "Server virtualization, SD-WAN & network segmentation",
      "Automated backup, failover & disaster recovery drills",
      "CI/CD automation & 24/7 NOC infrastructure monitoring",
    ],
    outcome: "99.95% infrastructure availability with tested failover resilience.",
    spanClass: "lg:col-span-7",
    featured: true,
    image: cloudInfraImg,
    imageAlt: "Modern hybrid cloud data center and 24/7 network operations center corridor",
    Icon: Server,
  },
];

interface FocusedPractice {
  title: string;
  detail: string;
  Icon: React.ComponentType<{ className?: string }>;
  action: "service" | "page" | "contact";
  target: string;
}

const FOCUSED_PRACTICES: FocusedPractice[] = [
  {
    title: "24/7 Managed Services",
    detail: "15-minute critical SLA desk covering ERP workloads, servers, patching, and end-user care.",
    Icon: Headphones,
    action: "service",
    target: "managed-services",
  },
  {
    title: "Custom APIs & Integration",
    detail: "Middleware connecting ERP, CRM, WMS, banking gateways, e-commerce, and third-party apps.",
    Icon: Layers,
    action: "contact",
    target: "Custom Integration & API Engineering",
  },
  {
    title: "Data, BI & AI Automation",
    detail: "Cross-platform analytics, AI-OCR document processing, and autonomous operational agents.",
    Icon: Cpu,
    action: "page",
    target: "ai-agents",
  },
  {
    title: "B2B Digital Growth",
    detail: "Technical SEO, generative search visibility, paid media, and closed-loop CRM attribution.",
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
  const handlePracticeClick = (practice: FocusedPractice) => {
    if (practice.action === "service") {
      onOpenService(practice.target);
    } else if (practice.action === "page") {
      onSelectPage(practice.target as PageType);
    } else {
      onOpenContact(practice.target);
    }
  };

  return (
    <section
      id="core-capabilities"
      aria-labelledby="core-capabilities-heading"
      className="relative border-t border-slate-200/80 bg-[#ffffff] py-20 text-left sm:py-24"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Coreenact Capabilities <span className="mx-1.5 text-slate-400">·</span> Multi-Platform Practice
            </p>
            <h2
              id="core-capabilities-heading"
              className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            >
              Enterprise Services Built Beyond a Single Stack
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Alongside our Microsoft Business Applications practice, Coreenact engineers independent ERP audits, enterprise cybersecurity, hybrid IT infrastructure, and 24/7 managed operations across your entire technology estate.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenServicesCatalog}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-blue-600 hover:text-blue-600 cursor-pointer whitespace-nowrap"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Asymmetric 12-Column Capability Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {CORE_CAPABILITIES.map((cap) => {
            const Icon = cap.Icon;
            return (
              <article
                key={cap.serviceId}
                className={`${cap.spanClass} group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#f7fafb] transition-all duration-300 hover:border-blue-600/40 hover:shadow-lg`}
              >
                {/* Card Visual Header */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-900 sm:h-56">
                  <img
                    src={cap.image}
                    alt={cap.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                      <span className="text-[#a5d548]">{cap.number}</span>
                      <span className="hidden sm:inline text-slate-200">{cap.scope}</span>
                    </span>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/95 text-blue-600 shadow-xs">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 sm:left-6 sm:right-6">
                    <h3 className="font-heading text-xl font-bold text-white drop-shadow-sm sm:text-2xl">
                      {cap.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="mb-2 font-mono text-[11px] font-semibold text-slate-500 sm:hidden">
                      {cap.scope}
                    </p>
                    <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {cap.summary}
                    </p>

                    <ul
                      className={`mb-6 grid gap-2.5 ${
                        cap.featured ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {cap.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-200/80 pt-5">
                    <p className="mb-4 text-xs font-medium text-slate-600">
                      <span className="font-semibold text-slate-900">Outcome: </span>
                      {cap.outcome}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenService(cap.serviceId)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore Practice</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenContact(cap.title)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 underline-offset-4 hover:text-blue-600 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <span>Request Scoping</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Focused Service Practices Strip */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Focused Service Delivery
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-slate-900 sm:text-2xl">
                Specialist Practices Supporting Every Stage of Growth
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact("Enterprise Technology & Services Discovery")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer whitespace-nowrap"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {FOCUSED_PRACTICES.map((practice) => {
              const Icon = practice.Icon;
              return (
                <button
                  key={practice.title}
                  type="button"
                  onClick={() => handlePracticeClick(practice)}
                  className="group flex flex-col items-start justify-between gap-3 p-5 text-left transition-colors hover:bg-[#f7fafb] cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-blue-600">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="font-heading text-sm font-bold text-slate-900 group-hover:text-blue-600">
                        {practice.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {practice.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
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
