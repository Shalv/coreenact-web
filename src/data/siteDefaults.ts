import { ABOUT_COREENACT, COREENACT_CONTACT, SERVICES_CATALOG, SOLUTION_PILLARS } from "./coreenactData";
import { CASE_STUDIES } from "./solutionsData";
import heroEnterpriseCoreImg from "../assets/images/hero_enterprise_core_1795506832726.jpg";
import heroArchitecturalStudioImg from "../assets/images/hero_architectural_studio_1795509423451.jpg";
import heroTechArchitectureImg from "../assets/images/hero_tech_architecture_1795509587923.jpg";
import heroErpManufacturingIsometricImg from "../assets/images/hero_erp_manufacturing_isometric_1795511174656.jpg";
import heroErpCloudIsometricImg from "../assets/images/hero_erp_cloud_isometric_1795511007290.jpg";
import heroErpConsultingImg from "../assets/images/hero_erp_consulting_1795510258469.jpg";
import capErpRolloutImg from "../assets/images/capability_erp_rollout_1795510260185.jpg";
import capErpAuditImg from "../assets/images/capability_erp_audit_1795510260254.jpg";
import capSecurityRbacImg from "../assets/images/capability_security_rbac_1795510260626.jpg";
import capCloudOpsImg from "../assets/images/capability_cloud_ops_1795510259815.jpg";
import spotlightErpImg from "../assets/images/spotlight_erp_cloud_1795506833942.jpg";
import spotlightAiImg from "../assets/images/spotlight_ai_automation_1795506834430.jpg";
import spotlightEdcoreImg from "../assets/images/spotlight_edcore_campus_1795506833684.jpg";
import erpConsultingImg from "../assets/images/erp_implementation_consulting_1794976148173.jpg";
import erpAuditImg from "../assets/images/erp_audit_diagnostics_1794976148271.jpg";
import cybersecurityImg from "../assets/images/cybersecurity_governance_shield_1794976148943.jpg";
import cloudInfraImg from "../assets/images/cloud_infrastructure_noc_1794976150229.jpg";
import agenticAiImg from "../assets/images/agentic_ai_orchestration_1790754514111.jpg";
import dynamicsCoreImg from "../assets/images/dynamics_365_core_erp_1790754528919.jpg";
import industryOpsImg from "../assets/images/indian_industry_ops_1790050360620.jpg";

export interface CmsBranding {
  companyName: string;
  siteTitle: string;
  siteDescription: string;
  logoUrl: string;
  partnerLogoUrl: string;
  showPartnerLogo: boolean;
  primaryColor: string;
  accentColor: string;
  headerCtaLabel: string;
  showAddonsFab: boolean;
}

export interface CmsHero {
  eyebrow: string;
  headline: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroImageUrl: string;
  stats: Array<{ value: string; label: string }>;
  quickTasks: Array<{ label: string; detail: string }>;
}

export interface CmsSpotlightItem {
  kicker: string;
  title: string;
  summary: string;
  ctaLabel: string;
  imageUrl: string;
  href?: string;
}

export interface CmsPortfolioDomain {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  capabilities: string[];
  metricValue: string;
  metricLabel: string;
  imageUrl: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  href?: string;
}

export interface CmsSpotlights {
  sectionEyebrow: string;
  sectionTitle: string;
  portfolioEyebrow: string;
  portfolioTitle: string;
  items: CmsSpotlightItem[];
  domains: CmsPortfolioDomain[];
}

export interface CmsCapabilityPillar {
  number: string;
  serviceId: string;
  title: string;
  scope: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  imageUrl: string;
}

export interface CmsCapabilities {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  focusedEyebrow: string;
  focusedTitle: string;
  pillars: CmsCapabilityPillar[];
  focused: Array<{ title: string; detail: string }>;
}

export interface CmsProof {
  sectionEyebrow: string;
  sectionTitle: string;
  briefingsEyebrow: string;
  briefingsTitle: string;
  benchmarks: Array<{ value: string; label: string; detail: string }>;
  caseStudies: Array<{
    id: string;
    client: string;
    industry: string;
    headline: string;
    challenge: string;
    solution: string;
    outcome: string;
    stats: Array<{ label: string; value: string; color: string }>;
    badgeColor: string;
  }>;
  briefings: Array<{
    category: string;
    title: string;
    summary: string;
    cta: string;
  }>;
}

export interface CmsAbout {
  headline: string;
  mission: string;
  story: string;
  pillars: Array<{ title: string; description: string }>;
}

export interface CmsServiceOverride {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
}

export interface CmsSolutionOverride {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
}

export interface CmsContact {
  email: string;
  phone: string;
  phoneRaw: string;
  whatsappUrl: string;
  addressIndia: string;
  addressCanada: string;
  tagline: string;
  socials: {
    linkedin: string;
    x: string;
    instagram: string;
    youtube: string;
  };
}

export interface CmsFooter {
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  copyrightName: string;
  locationTag: string;
}

export interface SiteCmsPayload {
  branding: CmsBranding;
  hero: CmsHero;
  spotlights: CmsSpotlights;
  capabilities: CmsCapabilities;
  proof: CmsProof;
  about: CmsAbout;
  services: CmsServiceOverride[];
  solutions: CmsSolutionOverride[];
  contact: CmsContact;
  footer: CmsFooter;
}

export const PRESET_IMAGES: Array<{ label: string; url: string }> = [
  { label: "Manufacturing & Cloud ERP 3D", url: heroErpManufacturingIsometricImg },
  { label: "Cloud & ERP Architecture 3D", url: heroErpCloudIsometricImg },
  { label: "ERP Consulting Executive Session", url: heroErpConsultingImg },
  { label: "Multi-Entity ERP Rollout Workshop", url: capErpRolloutImg },
  { label: "ERP Code & Ledger Audit", url: capErpAuditImg },
  { label: "Security & RBAC Governance Briefing", url: capSecurityRbacImg },
  { label: "Cloud Operations Engineering Floor", url: capCloudOpsImg },
  { label: "Dynamics 365 Core Operations", url: dynamicsCoreImg },
  { label: "Industry Manufacturing Operations", url: industryOpsImg },
  { label: "Precision Cloud Infrastructure", url: heroTechArchitectureImg },
  { label: "Architectural Engineering Studio", url: heroArchitecturalStudioImg },
  { label: "Enterprise Core Operations", url: heroEnterpriseCoreImg },
  { label: "Dynamics 365 ERP Blueprint", url: spotlightErpImg },
  { label: "Copilot & AI Automation", url: spotlightAiImg },
  { label: "EdCore Campus Platform", url: spotlightEdcoreImg },
  { label: "ERP Implementation Consulting", url: erpConsultingImg },
  { label: "ERP Audit Diagnostics", url: erpAuditImg },
  { label: "Cybersecurity & Governance", url: cybersecurityImg },
  { label: "Hybrid Cloud NOC", url: cloudInfraImg },
  { label: "Agentic AI Orchestration", url: agenticAiImg },
];

export const safeAssetUrl = (value: string | undefined, fallback = ""): string => {
  const trimmed = (value || "").trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:image/")
  ) {
    return trimmed;
  }
  return fallback;
};

export const safeHexColor = (value: string | undefined, fallback: string): string => {
  const trimmed = (value || "").trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed : fallback;
};

export const DEFAULT_SITE_CMS: SiteCmsPayload = {
  branding: {
    companyName: "Coreenact",
    siteTitle: "Coreenact - Microsoft Dynamics 365 Business Central Partner",
    siteDescription:
      "Enterprise Microsoft Solutions Partner specializing in Microsoft Dynamics 365 Business Central implementations, NAV to Cloud migrations, India GST localization, and 24/7 managed support.",
    logoUrl: "/coreenact-logo-transparent.png",
    partnerLogoUrl: "/Microsoft-Solutions-Partner.png",
    showPartnerLogo: true,
    primaryColor: "#093c56",
    accentColor: "#85c602",
    headerCtaLabel: "Schedule Review",
    showAddonsFab: true,
  },
  hero: {
    eyebrow: "Microsoft Solutions Partner · Dynamics 365 Business Central",
    headline: "Microsoft Dynamics 365 Business Central, engineered for scale",
    subtitle:
      "Unify cloud ERP financials, India GST compliance, Copilot agents, zero-trust governance, and hybrid IT operations—delivered from India and Canada.",
    primaryCtaLabel: "Schedule BC Architecture Review",
    secondaryCtaLabel: "Explore products & services",
    heroImageUrl: heroErpManufacturingIsometricImg,
    stats: [
      { value: "12+", label: "Years NAV & D365" },
      { value: "60 Days", label: "Cloud cutover" },
      { value: "24/7", label: "15-min critical SLA" },
    ],
    quickTasks: [
      { label: "BC Add-on Suite", detail: "9 certified AL modules" },
      { label: "NAV to BC Cutover", detail: "60-day cloud migration" },
      { label: "Copilot & AI Agents", detail: "Business Central automation" },
      { label: "India GST & e-Invoice", detail: "NIC IRP & TDS compliance" },
      { label: "BC Health Audit", detail: "Code, SQL & license check" },
      { label: "Customer Outcomes", detail: "Verified vertical results" },
    ],
  },
  spotlights: {
    sectionEyebrow: "Products & Services",
    sectionTitle: "Coreenact platforms & Business Central services built for scale",
    portfolioEyebrow: "Product & Service Portfolio",
    portfolioTitle: "Proprietary platforms and Microsoft ERP engineering under one roof",
    items: [
      {
        kicker: "HRMS Product · EMFLO",
        title: "EMFLO for HRMS — Payroll, Attendance & Workforce Operations",
        summary:
          "Automate employee onboarding, Indian statutory payroll (PF, ESIC, PT, TDS), biometric attendance, leave approvals, and self-service workflows on one modern HRMS.",
        ctaLabel: "Explore EMFLO HRMS",
        imageUrl: capErpRolloutImg,
        href: "https://hremflo.coreenact.com/landing",
      },
      {
        kicker: "Service Platform · Service Hub",
        title: "Service Hub — Ticket Routing, SLAs & Field Operations",
        summary:
          "Unify customer support queues, multi-tier SLA escalations, technician dispatch, asset tracking, and automated resolution workflows inside one hub.",
        ctaLabel: "Open Service Hub",
        imageUrl: capCloudOpsImg,
        href: "https://servicehub.coreenact.com/",
      },
      {
        kicker: "Cloud ERP · Business Central Services",
        title: "Dynamics 365 Business Central Implementations & Migrations",
        summary:
          "Execute 60-day NAV-to-BC cloud cutovers, clean AL extensibility, India GST & e-Invoicing compliance, and 24/7 managed support.",
        ctaLabel: "Explore BC Services",
        imageUrl: spotlightErpImg,
      },
    ],
    domains: [
      {
        id: "emflo-hrms",
        tabLabel: "EMFLO for HRMS",
        eyebrow: "01 · Coreenact HRMS Product",
        headline: "Complete workforce, payroll, and statutory HR management",
        description:
          "Built by Coreenact for growing enterprises, EMFLO unifies core HR records, shift scheduling, automated Indian payroll runs, and employee self-service.",
        capabilities: [
          "Automated salary structures, arrears, TDS, PF, ESIC, and PT compliance",
          "Biometric & geo-tagged attendance, shift rosters, and multi-level leave flows",
          "Employee self-service portal for payslips, tax declarations, and reimbursements",
        ],
        metricValue: "100%",
        metricLabel: "Payroll & statutory calculation accuracy",
        imageUrl: capErpRolloutImg,
        primaryCtaLabel: "Visit EMFLO HRMS",
        secondaryCtaLabel: "Book EMFLO Demo",
        href: "https://hremflo.coreenact.com/landing",
      },
      {
        id: "service-hub",
        tabLabel: "Service Hub",
        eyebrow: "02 · Coreenact Service Management",
        headline: "Orchestrate every support ticket, SLA, and field visit",
        description:
          "Service Hub gives operations and support teams complete visibility across incident intake, contract SLAs, technician dispatch, and asset history.",
        capabilities: [
          "Omnichannel ticket intake with automated priority routing and SLA timers",
          "Field service scheduling, job sheets, spare-parts tracking, and sign-offs",
          "Customer portal for real-time ticket status, approvals, and feedback",
        ],
        metricValue: "3x",
        metricLabel: "Faster ticket triage and SLA resolution",
        imageUrl: capCloudOpsImg,
        primaryCtaLabel: "Launch Service Hub",
        secondaryCtaLabel: "Request Service Hub Walkthrough",
        href: "https://servicehub.coreenact.com/",
      },
      {
        id: "cloud-erp",
        tabLabel: "Business Central & Cloud ERP",
        eyebrow: "03 · Core Business Applications",
        headline: "Single-instance financial clarity across every subsidiary",
        description:
          "Deploy Microsoft Dynamics 365 Business Central and Finance & Operations using a structured 5-phase framework with clean AL extensibility.",
        capabilities: [
          "90-day turnkey Business Central deployments and 60-day NAV cutovers",
          "Native India GST, NIC IRP e-Invoicing, e-Way bills, and TDS/RCM",
          "Zero base-application modifications so monthly updates land cleanly",
        ],
        metricValue: "40%",
        metricLabel: "Faster multi-entity go-live cycle",
        imageUrl: erpConsultingImg,
        primaryCtaLabel: "View Business Central Services",
        secondaryCtaLabel: "Schedule Migration Scoping",
      },
      {
        id: "ai-copilot",
        tabLabel: "AI & Copilot Agents",
        eyebrow: "04 · Intelligent Automation",
        headline: "Reasoning agents inside your Business Central queues",
        description:
          "Connect Microsoft Copilot Studio, Azure OpenAI, and Power Automate to live Business Central tables with human approval on financial postings.",
        capabilities: [
          "AI-OCR extraction for multi-line vendor bills and shipping documents",
          "Natural-language querying over inventory, cash flow, and open orders",
          "Tenant-isolated Entra ID permissions and complete audit telemetry",
        ],
        metricValue: "3.4x",
        metricLabel: "Faster invoice-to-pay throughput",
        imageUrl: dynamicsCoreImg,
        primaryCtaLabel: "Explore AI & Copilot",
        secondaryCtaLabel: "Design a Copilot Pilot",
      },
      {
        id: "security-audit",
        tabLabel: "Security & ERP Audits",
        eyebrow: "05 · Governance & Diagnostics",
        headline: "Diagnose bottlenecks and close RBAC gaps before audit day",
        description:
          "Independent audits examine AL/C/AL custom code, SQL indexing, API latency, Segregation of Duties, and license utilization.",
        capabilities: [
          "30/60/90-day remediation roadmap for slow queries and locking",
          "Zero-trust Entra ID conditional access, MFA, and RBAC matrices",
          "License right-sizing across Essential, Premium, and Team seats",
        ],
        metricValue: "18%",
        metricLabel: "Average annual licensing savings",
        imageUrl: erpAuditImg,
        primaryCtaLabel: "Explore ERP Health Audits",
        secondaryCtaLabel: "Request Security Review",
      },
      {
        id: "cloud-noc",
        tabLabel: "Hybrid Cloud & 24/7 NOC",
        eyebrow: "06 · Infrastructure & Managed Care",
        headline: "Always-on infrastructure engineered for mission-critical uptime",
        description:
          "Resilient Azure and hybrid landing zones, SD-WAN segmentation, disaster recovery drills, and 24/7 Level 1–3 Business Central support.",
        capabilities: [
          "Azure, AWS, and on-premise server virtualization with failover drills",
          "Continuous database tuning, automated backups, and patch orchestration",
          "15-minute critical incident SLA across India and North America",
        ],
        metricValue: "99.95%",
        metricLabel: "Verified production availability",
        imageUrl: cloudInfraImg,
        primaryCtaLabel: "Explore Managed Services",
        secondaryCtaLabel: "Review SLA Coverage",
      },
      {
        id: "industry-ip",
        tabLabel: "Industry Blueprints & EdCore",
        eyebrow: "07 · Vertical Accelerators",
        headline: "Configured Business Central blueprints for regulated sectors",
        description:
          "Production templates tailored for discrete manufacturing, cold-chain pharma, wholesale distribution, and Coreenact's EdCore ERP.",
        capabilities: [
          "EdCore Education ERP: admissions, fees, LMS, RFID, and GPS fleet",
          "Manufacturing BOM routing, shop-floor scheduling, and scrap control",
          "Pharma batch traceability, expiry governance, and multi-warehouse flow",
        ],
        metricValue: "9+",
        metricLabel: "Industry vertical blueprints & add-ons",
        imageUrl: industryOpsImg,
        primaryCtaLabel: "Browse All Industries",
        secondaryCtaLabel: "Discuss Vertical Scope",
      },
    ],
  },
  capabilities: {
    sectionEyebrow: "Lifecycle Services · Business Central & Infrastructure",
    sectionTitle:
      "Architecture, implementation, and 24/7 operations across your Microsoft stack",
    sectionSubtitle:
      "From turnkey Business Central rollouts and independent code audits to zero-trust security and hybrid cloud operations.",
    focusedEyebrow: "Focused Service Delivery",
    focusedTitle: "Specialist practices supporting every stage of growth",
    pillars: [
      {
        number: "01",
        serviceId: "erp-consulting",
        title: "Business Central & Core ERP Delivery",
        scope: "Dynamics 365 Business Central · NAV Cutovers · India GST",
        summary:
          "End-to-end Dynamics 365 Business Central design, AL extension engineering, legacy NAV-to-Cloud cutovers, and multi-entity localization.",
        deliverables: [
          "Target operating model & Business Central fit-gap blueprint",
          "Upgrade-safe AL extensions & API middleware",
          "Native India GST, NIC IRP e-Invoicing & multi-country tax",
        ],
        outcome: "40% faster go-live cycles with unified finance and supply chain.",
        imageUrl: capErpRolloutImg,
      },
      {
        number: "02",
        serviceId: "erp-audit",
        title: "ERP Audit & Health Check",
        scope: "Diagnostics · Code, SQL & Licensing",
        summary:
          "Independent technical diagnostics uncovering custom-code bottlenecks, database fragmentation, and underutilized licenses.",
        deliverables: [
          "AL / C/AL custom code & SQL index performance review",
          "API throughput & job-queue latency inspection",
          "Essential / Premium license & RBAC cleanup",
        ],
        outcome: "Average 18% licensing savings and measurable system speed recovery.",
        imageUrl: capErpAuditImg,
      },
      {
        number: "03",
        serviceId: "security-governance",
        title: "Cybersecurity & Governance",
        scope: "Zero-Trust IAM · SoD · Compliance",
        summary:
          "Security engineering across Microsoft Entra ID identities, endpoints, networks, and Business Central permission sets.",
        deliverables: [
          "Zero-trust identity, MFA & role-based access (RBAC)",
          "Segregation of Duties (SoD) & ledger audit trails",
          "ISO 27001, SOC 2 & GDPR compliance readiness",
        ],
        outcome: "Audit-ready governance across finance and IT operations.",
        imageUrl: capSecurityRbacImg,
      },
      {
        number: "04",
        serviceId: "it-infrastructure",
        title: "IT Infrastructure & Hybrid Cloud NOC",
        scope: "Azure Landing Zones · SD-WAN & 24/7 NOC",
        summary:
          "Resilient compute, storage, and network architecture engineered across Azure, AWS, and on-premise data centers for predictable scaling.",
        deliverables: [
          "Hybrid & multi-cloud landing zones (Azure, AWS, on-prem)",
          "Automated backup, failover & disaster recovery drills",
          "CI/CD automation & 24/7 NOC infrastructure monitoring",
        ],
        outcome: "99.95% infrastructure availability with tested failover resilience.",
        imageUrl: capCloudOpsImg,
      },
    ],
    focused: [
      {
        title: "24/7 Managed Services",
        detail: "15-minute critical SLA desk covering Business Central and infrastructure.",
      },
      {
        title: "Custom AL & API Integration",
        detail: "Middleware linking Business Central, CRM, WMS, and banking gateways.",
      },
      {
        title: "Copilot, Fabric & BI",
        detail: "Microsoft Fabric OneLake analytics, AI-OCR, and Copilot Studio agents.",
      },
      {
        title: "B2B Digital Growth",
        detail: "Technical SEO, generative answer-engine visibility, and attribution.",
      },
    ],
  },
  proof: {
    sectionEyebrow: "Customer Impact · Business Central & Cloud Outcomes",
    sectionTitle:
      "Powering Dynamics 365 Business Central operations across India and North America",
    briefingsEyebrow: "Technical Briefings & Advisories",
    briefingsTitle: "Guidance for IT leaders, controllers, and operations teams",
    benchmarks: [
      {
        value: "60 Days",
        label: "Dynamics NAV to Cloud SaaS cutover",
        detail: "Automated C/AL to AL refactoring with preserved ledger history.",
      },
      {
        value: "18%",
        label: "Average ERP licensing savings",
        detail: "Uncovered via seat utilization, permission, and database audits.",
      },
      {
        value: "15 Min",
        label: "Critical incident SLA response",
        detail: "24/7 Level 1–3 engineering desks in Haryana and Mississauga.",
      },
      {
        value: "99.95%",
        label: "Cloud & network availability",
        detail: "Azure landing zones, SD-WAN segmentation, and DR drills.",
      },
    ],
    caseStudies: CASE_STUDIES.map((cs) => ({
      id: cs.id,
      client: cs.client,
      industry: cs.industry,
      headline: cs.headline,
      challenge: cs.challenge,
      solution: cs.solution,
      outcome: cs.outcome,
      stats: cs.stats.map((s) => ({ ...s })),
      badgeColor: cs.badgeColor,
    })),
    briefings: [
      {
        category: "Release Waves · Documentation",
        title: "Dynamics 365 Business Central 2026 Wave Readiness & AL Governance",
        summary:
          "How event-driven AL extensions protect your ERP during semi-annual Microsoft cloud upgrades.",
        cta: "Read release briefings",
      },
      {
        category: "Statutory Compliance · India",
        title: "NIC IRP e-Invoicing, e-Way Bills, and Multi-State GST Automation",
        summary:
          "Eliminate portal exports by automating IRN generation, QR signing, and TDS reconciliation on posting.",
        cta: "Explore India localization",
      },
      {
        category: "Visibility · Generative Search",
        title: "Structuring Enterprise Documentation for AI Answer Engine Citation",
        summary:
          "Audit your technical pages, schema graphs, and conversion paths for ChatGPT, Copilot, and Gemini.",
        cta: "Run visibility audit",
      },
    ],
  },
  about: {
    headline: ABOUT_COREENACT.headline,
    mission: ABOUT_COREENACT.mission,
    story: ABOUT_COREENACT.story,
    pillars: ABOUT_COREENACT.pillars.map((p) => ({ ...p })),
  },
  services: SERVICES_CATALOG.map((s) => ({
    id: s.id,
    title: s.title,
    subtitle: s.subtitle,
    badge: s.badge,
    description: s.description,
  })),
  solutions: SOLUTION_PILLARS.map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    badge: p.badge,
    description: p.description,
  })),
  contact: {
    email: COREENACT_CONTACT.email,
    phone: COREENACT_CONTACT.phone,
    phoneRaw: COREENACT_CONTACT.phoneRaw,
    whatsappUrl: COREENACT_CONTACT.whatsappUrl,
    addressIndia: COREENACT_CONTACT.addressIndia,
    addressCanada: COREENACT_CONTACT.addressCanada,
    tagline: COREENACT_CONTACT.tagline,
    socials: { ...COREENACT_CONTACT.socials },
  },
  footer: {
    eyebrow: "Microsoft Solutions Partner · Dynamics 365 Business Central",
    headline:
      "Architect your Microsoft Dynamics 365 Business Central core with Coreenact",
    description:
      "Connect with our certified solution architects in Haryana and Mississauga for structured discovery, NAV-to-BC migration audits, and TCO modeling.",
    ctaLabel: "Schedule Architecture Discovery",
    copyrightName: "Coreenact Solutions Pvt. Ltd.",
    locationTag: "Microsoft Solutions Partner · ISO 27001 & SOC 2 Aligned",
  },
};
