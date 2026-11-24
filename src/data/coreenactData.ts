import { ServiceItem, IndustryItem } from "../types";
import spotlightErpImg from "../assets/images/spotlight_erp_cloud_1795506833942.jpg";
import erpAuditImg from "../assets/images/erp_audit_diagnostics_1794976148271.jpg";
import heroEnterpriseCoreImg from "../assets/images/hero_enterprise_core_1795506832726.jpg";
import cybersecurityImg from "../assets/images/cybersecurity_governance_shield_1794976148943.jpg";
import enterpriseTeamImg from "../assets/images/enterprise_consulting_team_1790047798645.jpg";
import indianConsultantImg from "../assets/images/indian_d365_consultant_1790050307568.jpg";
import heroConsultantImg from "../assets/images/hero_d365_consultant_1790047784633.jpg";
import capCloudOpsImg from "../assets/images/capability_cloud_ops_1795510259815.jpg";
import aiProductivityImg from "../assets/images/ai_productivity_copilot_1790754545049.jpg";

export const COREENACT_CONTACT = {
  email: "info@coreenact.com",
  phone: "+91 84487 96169",
  phoneRaw: "8448796169",
  whatsappUrl: "https://wa.me/918448796169",
  phoneCanada: "",
  addressIndia: "123-1st Floor, SRS CORPORATE TOWER, NH-19, Sector 31, Faridabad, Haryana 121003",
  addressCanada: "4255 Sherwoodtowne Blvd, Ste 300, Mississauga, ON L4Z 1Y5, Canada",
  consultationUrl: "https://coreenact.com",
  tagline: "Converting Enterprise Complexity into an Intelligent Core",
  socials: {
    linkedin: "https://www.linkedin.com/company/coreenact-solutions",
    x: "https://x.com/coreenact40183",
    instagram: "https://www.instagram.com/coreenact",
    youtube: "https://www.youtube.com/@CoreenactSolutions",
  },
  offices: [
    {
      id: "india",
      region: "India Headquarters",
      city: "Haryana",
      country: "India",
      address: "123-1st Floor, SRS CORPORATE TOWER, NH-19, Sector 31, Faridabad, Haryana 121003",
      landmark: "SRS Corporate Tower, NH-19, Sector 31, Faridabad",
      email: "info@coreenact.com",
      phone: "+91 84487 96169",
      whatsappUrl: "https://wa.me/918448796169",
      coords: { lat: 28.4447, lng: 77.3119 },
      badge: "Delivery & Engineering CoE",
      timing: "Mon - Sat: 9:00 AM - 7:00 PM IST",
    },
    {
      id: "canada",
      region: "North America Office",
      city: "Mississauga",
      country: "Canada",
      address: "4255 Sherwoodtowne Blvd, Ste 300, Mississauga, ON L4Z 1Y5, Canada",
      landmark: "Sherwoodtowne Business Corridor, Greater Toronto Area",
      email: "info@coreenact.com",
      phone: "",
      whatsappUrl: "",
      coords: { lat: 43.5988, lng: -79.6441 },
      badge: "Americas Consulting Hub",
      timing: "Mon - Fri: 9:00 AM - 6:00 PM EST",
    },
  ],
  deliveryHighlights: [
    {
      title: "Global ERP Engineering CoE",
      location: "Haryana, India",
      focus: "End-to-End AL Extension Engineering, India GST Localization & 24/7 Managed Services",
    },
    {
      title: "North America Consulting Hub",
      location: "Mississauga, Canada",
      focus: "Enterprise Business Central Architecture, Cloud Migrations & Strategic Advisory",
    },
  ],
};

export const SOLUTION_PILLARS = [
  {
    id: "run-transform",
    title: "Business Central & Core ERP",
    subtitle: "Microsoft Dynamics 365 Business Central, F&O & Customer Engagement",
    badge: "Cloud ERP Core",
    color: "from-blue-600 to-indigo-600",
    textColor: "text-blue-400",
    borderColor: "border-blue-500/30",
    bgLight: "bg-blue-500/10",
    description:
      "Standardize finance, inventory, manufacturing, and customer operations on Microsoft Dynamics 365 Business Central—built with upgrade-safe AL extensions, automated approvals, and real-time Microsoft 365 integration.",
    items: [
      {
        name: "Dynamics 365 Business Central",
        description: "Flagship all-in-one cloud ERP unifying general ledger, multi-location inventory, manufacturing BOMs, and job costing.",
        features: ["Financial Consolidation", "Manufacturing & Supply Chain", "Project Job Costing", "Clean AL Extensibility"],
      },
      {
        name: "Dynamics 365 Finance & Operations",
        description: "Multi-country enterprise ERP architecture for high-volume manufacturing, global asset tracking, and automated SOX controls.",
        features: ["Automated General Ledger", "Global Asset Management", "Warehouse IoT & Robotics", "Multi-Entity Governance"],
      },
      {
        name: "Dynamics 365 CRM",
        description: "Connected sales and service pipelines syncing quotes, contracts, and billing records directly into Business Central.",
        features: ["Lead-to-Quote Sync", "Omnichannel Service Desk", "Account Intelligence", "Outlook & Teams Sync"],
      },
      {
        name: "AI Agent in ERP",
        description: "Reasoning agents built inside Business Central to automate bank reconciliation, exception routing, and vendor approvals.",
        features: ["Autonomous Bank Recs", "Ledger Anomaly Detection", "PO Approval Routing", "Natural-Language ERP Queries"],
      },
      {
        name: "AI-OCR Document Recognition",
        description: "Deep-learning OCR pipelines extracting line items from vendor invoices, bills of lading, and receipts directly into Business Central.",
        features: ["Line-Item Extraction", "3-Way Invoice Matching", "Multi-Language Processing", "Automated ERP Posting"],
      },
      {
        name: "Power Apps & Power Automate",
        description: "Low-code workflow automation linking shop-floor, warehouse, and executive approval queues directly to Dynamics 365.",
        features: ["Mobile Warehouse Apps", "Teams Approval Flows", "Unattended RPA Bots", "Governed Data Connectors"],
      },
    ],
  },
  {
    id: "data-ai-insights",
    title: "Data, Fabric & Analytics",
    subtitle: "Microsoft Fabric, Power BI & Jet Reports for Business Central",
    badge: "Intelligence",
    color: "from-purple-600 to-pink-600",
    textColor: "text-purple-400",
    borderColor: "border-purple-500/30",
    bgLight: "bg-purple-500/10",
    description:
      "Unify Business Central ledgers, supply chain telemetry, and operational databases inside Microsoft Fabric OneLake and Power BI for instant boardroom visibility.",
    items: [
      {
        name: "Power BI Executive Dashboards",
        description: "Role-based visual telemetry embedded natively inside Business Central workspaces and Microsoft Teams.",
        features: ["Real-Time Cash Flow", "Inventory Turn Telemetry", "Consolidated Margin Views", "Executive Drilldowns"],
      },
      {
        name: "Jet Reports for Business Central",
        description: "Fast, Excel-native financial statement reporting mapped directly to Business Central dimensions and G/L accounts.",
        features: ["Statutory Statement Modeling", "Multi-Entity P&L & Balance Sheet", "Scheduled Distribution", "Zero-Middleware Queries"],
      },
      {
        name: "Microsoft Fabric & OneLake",
        description: "Unified enterprise lakehouse architecture consolidating Business Central, CRM, and operational telemetry at scale.",
        features: ["OneLake Unified Storage", "DirectLake High-Speed Queries", "Predictive Forecasting", "Purview Data Governance"],
      },
      {
        name: "Data & AI Advisory",
        description: "Structured architecture assessments to establish semantic models, data lineage, and measurable AI roadmaps.",
        features: ["Data Readiness Audits", "Semantic Model Architecture", "ROI Prioritization", "Executive Governance Plans"],
      },
    ],
  },
  {
    id: "scale-localize",
    title: "Global Scale & Localization",
    subtitle: "NAV-to-Cloud Migrations, Multi-Entity Templates & India GST",
    badge: "Scale & Compliance",
    color: "from-emerald-600 to-teal-600",
    textColor: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    bgLight: "bg-emerald-500/10",
    description:
      "Expand Business Central across international subsidiaries and retire aging Dynamics NAV systems with automated C/AL-to-AL refactoring and native India statutory compliance.",
    items: [
      {
        name: "Global ERP Rollouts",
        description: "Governed multi-country Business Central templates standardizing charts of accounts, workflows, and intercompany eliminations.",
        features: ["Core Subsidiary Template", "Phased Country Cutovers", "Multi-Currency Consolidation", "Follow-the-Sun Support"],
      },
      {
        name: "India Localization & Statutory Compliance",
        description: "Native Business Central localization automating GST, NIC IRP e-Invoicing, e-Way bills, TDS, TCS, and statutory audit trails.",
        features: ["Automated GSTIN Validation", "Direct NIC e-Invoice APIs", "Real-Time e-Way Bills", "Statutory Audit Readiness"],
      },
      {
        name: "NAV to Cloud Migration",
        description: "60-day modernization blueprint converting Dynamics NAV (2009–2018) C/AL logic and ledgers cleanly into Business Central SaaS.",
        features: ["C/AL to AL Refactoring", "Ledger Cleanse & Migration", "Zero Workday Disruption", "Release Wave Readiness"],
      },
    ],
  },
  {
    id: "secure-govern",
    title: "Security, Audits & Managed Care",
    subtitle: "Zero-Trust RBAC, ERP Health Diagnostics & 24/7 SLA Operations",
    badge: "Trust & Resilience",
    color: "from-amber-600 to-orange-600",
    textColor: "text-amber-400",
    borderColor: "border-amber-500/30",
    bgLight: "bg-amber-500/10",
    description:
      "Harden your Business Central, Azure, and hybrid infrastructure estate with zero-trust Entra ID identity controls, independent diagnostics, and 15-minute critical SLA coverage.",
    items: [
      {
        name: "Security & Role Governance (RBAC)",
        description: "Granular Business Central permission sets, Segregation of Duties (SoD) controls, and Microsoft Entra ID conditional access.",
        features: ["Role-Based Access Control", "Segregation of Duties Matrices", "Conditional Access & MFA", "Immutable Audit Logs"],
      },
      {
        name: "ERP Audit & Health Check",
        description: "Independent diagnostics inspecting AL/C/AL technical debt, SQL query latency, integration errors, and seat utilization.",
        features: ["Code & Extension Diagnostics", "Bottleneck Remediation", "License Right-Sizing", "30/60/90-Day Action Plan"],
      },
      {
        name: "24/7 Managed Services & Support",
        description: "Round-the-clock SLA engineering desks ensuring uptime, sandbox validation before Microsoft Release Waves, and continuous tuning.",
        features: ["Tier 1–3 Engineering Desk", "15-Min Critical Incident SLA", "Release Wave Validation", "Dedicated Solution Architect"],
      },
    ],
  },
  {
    id: "ai-productivity",
    title: "Copilot & Agentic Workflows",
    subtitle: "Microsoft Copilot in Business Central & Copilot Studio Agents",
    badge: "Copilot Studio",
    color: "from-cyan-600 to-blue-600",
    textColor: "text-cyan-400",
    borderColor: "border-cyan-500/30",
    bgLight: "bg-cyan-500/10",
    description:
      "Deploy Microsoft Copilot and custom multi-agent systems grounded in Business Central and Microsoft Graph—accelerating reconciliation, order triage, and executive decisions.",
    items: [
      {
        name: "Microsoft Copilot for Business Central",
        description: "Native Copilot capabilities for natural-language inventory lookups, bank matching suggestions, and sales line generation.",
        features: ["Natural-Language ERP Search", "Bank Statement Matching", "AI Item Descriptions", "Quote & Order Drafting"],
      },
      {
        name: "Custom Agentic AI Solutions",
        description: "Specialized Copilot Studio and Azure OpenAI agents orchestrating procurement, vendor dispatches, and exception triage.",
        features: ["Vendor Dispatch Agents", "Contract Risk Review", "Claims Triage Automation", "Cross-System API Sync"],
      },
      {
        name: "Digital Transformation Advisory",
        description: "Architecture and TCO planning aligning Business Central modernization with AI readiness and operational KPIs.",
        features: ["Process Bottleneck Mapping", "INR / USD TCO Modeling", "Change Governance", "Measurable Value Tracking"],
      },
    ],
  },
  {
    id: "edcore-solution",
    title: "EdCore — Education ERP & LMS",
    subtitle: "Institutional Campus ERP Built on Microsoft Dynamics 365",
    badge: "Industry IP",
    color: "from-rose-600 to-red-600",
    textColor: "text-rose-400",
    borderColor: "border-rose-500/30",
    bgLight: "bg-rose-500/10",
    description:
      "Coreenact's flagship institutional ERP running on Microsoft Dynamics 365, unifying student admissions, automated fee accounting, conflict-free timetables, LMS, and campus fleet telemetry.",
    items: [
      {
        name: "Student Lifecycle & Admissions",
        description: "From applicant inquiry and paperless enrollment to graduation and alumni management.",
        features: ["Online Admission Portals", "Document Verification AI", "Merit & Quota Allocations", "Alumni Engagement Registry"],
      },
      {
        name: "Automated Fee & Financial Accounting",
        description: "Complex fee structures, installments, scholarship reconciliations, and direct bank payment gateway links.",
        features: ["Dynamic Fee Calculation", "Automated SMS/Email Reminders", "Direct Bank Payment Gateways", "Defaulter & Audit Reports"],
      },
      {
        name: "Academic Planning & Timetable Engine",
        description: "Intelligent scheduling for classrooms, labs, faculty allocations, and automated exam hall ticket generation.",
        features: ["Conflict-Free Timetable Generator", "Faculty Workload Balancing", "Attendance & Biometric Sync", "Gradebook & Report Cards"],
      },
      {
        name: "Integrated LMS & Student Portal",
        description: "Self-service mobile and web portals for students, parents, and teachers with assignments and attendance.",
        features: ["Parent Mobile Application", "Assignment & Quiz Submission", "Lecture Notes & Video Repository", "Microsoft Teams Classroom Integration"],
      },
    ],
  },
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: "erp-consulting",
    image: heroConsultantImg,
    title: "Business Central Implementation & Advisory",
    subtitle: "Turnkey Microsoft Dynamics 365 Business Central & F&O Architecture",
    badge: "Advise & Deploy",
    iconName: "Briefcase",
    color: "from-cyan-500 to-blue-600",
    description:
      "Design, configure, and deploy Microsoft Dynamics 365 Business Central with predictable milestones, clean AL extensibility, and zero-disruption cutovers.",
    phases: [
      "Phase 1: Discovery, Process Mapping & Fit-Gap Blueprint",
      "Phase 2: Business Central Solution Architecture & AL Extension Spec",
      "Phase 3: Agile Configuration, Integrations & Statutory Setup",
      "Phase 4: User Acceptance Testing (UAT) & Role-Based Enablement",
      "Phase 5: Weekend Cutover, Go-Live & 30-Day Hypercare",
    ],
    deliverables: [
      "Target Operating Model & Process Design Documents (PDD)",
      "Configured Microsoft Dynamics 365 Business Central Cloud Tenant",
      "Validated Master & Opening Ledger Migration Pipelines",
      "Role-Based Enablement Kits & Administrator Runbooks",
      "30-Day On-Site and Remote Hypercare Coverage",
    ],
    benefits: [
      "40% faster deployment with pre-validated industry blueprints",
      "Upgrade-safe AL extensions preserving automatic Microsoft Release Waves",
      "Real-time visibility into inventory turns, job margins, and cash flow",
    ],
  },
  {
    id: "nav-migration",
    image: spotlightErpImg,
    title: "NAV to Business Central Cloud Migration",
    subtitle: "De-risk legacy Dynamics NAV modernization into Business Central SaaS",
    badge: "Cloud Cutover",
    iconName: "CloudLightning",
    color: "from-purple-500 to-indigo-600",
    description:
      "Retire aging Dynamics NAV 2009–2018 servers and custom C/AL technical debt. We refactor customizations into clean AL extensions and cut over ledgers to Business Central Cloud in 60 days.",
    phases: [
      "Codebase Audit: Separating obsolete C/AL mods from standard BC capabilities",
      "C/AL-to-AL Refactoring & Event-Driven Extension Packaging",
      "Data Cleanse, Extraction & Azure Staging Pipelines",
      "Rehearsal Mock Cutovers & Balance Verification",
      "Weekend Production Cutover with Zero Workday Disruption",
    ],
    deliverables: [
      "Migration Feasibility & Technical Debt Assessment",
      "Refactored AL Extensions Compliant with Microsoft AppSource Rules",
      "Reconciled Historical Master Data & Opening Financial Ledgers",
      "Microsoft Entra ID SSO & Cloud Security Baseline",
    ],
    benefits: [
      "Automatic bi-annual Microsoft feature updates without upgrade projects",
      "Eliminate on-premise SQL server maintenance and hosting overhead",
      "Modern browser, Teams, Outlook, and mobile access anywhere",
    ],
  },
  {
    id: "erp-audit",
    image: erpAuditImg,
    title: "ERP Audit & Health Check",
    subtitle: "Independent Diagnostics Across Code, SQL Latency & Seat Utilization",
    badge: "Optimize & Recover",
    iconName: "ShieldCheck",
    color: "from-amber-500 to-rose-600",
    description:
      "Independent architectural diagnostics for slow, over-customized, or under-adopted Dynamics NAV and Business Central environments—uncovering technical debt, locking issues, and license waste.",
    phases: [
      "AL / C/AL Extension Review & Database Index Diagnostics",
      "Core Finance, Warehouse & Manufacturing Process Interviews",
      "API Throughput, Job Queue & Integration Latency Inspection",
      "Essential / Premium Seat Utilization & RBAC Audit",
      "Executive Readout with Prioritized 30/60/90-Day Remediation Plan",
    ],
    deliverables: [
      "Executive ERP Health Assessment & Priority Matrix",
      "Database Query & Table-Locking Optimization Plan",
      "Extension Refactoring Recommendations for Upgrade Safety",
      "License Right-Sizing Model (Average 18% Annual Savings)",
    ],
    benefits: [
      "Immediate page-load and batch-posting latency improvement",
      "Close Segregation of Duties (SoD) and audit exposure gaps",
      "Objective engineering evidence before committing to rework or migration",
    ],
  },
  {
    id: "global-rollouts",
    image: heroEnterpriseCoreImg,
    title: "Global Multi-Entity Business Central Rollouts",
    subtitle: "Standardized International Core Templates & Intercompany Consolidation",
    badge: "Global Scale",
    iconName: "Globe2",
    color: "from-blue-500 to-cyan-500",
    description:
      "Standardize Microsoft Dynamics 365 Business Central across international subsidiaries using a governed global chart of accounts, intercompany workflows, and local statutory tax packs.",
    phases: [
      "Global Core Template Design (CoA, Dimensions, Workflows, Power BI)",
      "Country-by-Country Statutory & Tax Gap Analysis",
      "Sequential Regional Deployment Waves",
      "Automated Intercompany Clearing & Multi-Currency Elimination",
      "Follow-the-Sun Support Handover Between India & Canada Desks",
    ],
    deliverables: [
      "Governed Multi-Country Business Central Template",
      "Automated Intercompany & FX Revaluation Configuration",
      "Group Consolidation & Executive Reporting Packs",
      "Country-Specific Tax & E-Invoicing Localization Packs",
    ],
    benefits: [
      "Unified financial truth across North America, EMEA, and APAC entities",
      "Compressed group month-end financial close timelines",
      "Consistent governance without stalling regional commercial speed",
    ],
  },
  {
    id: "india-localization",
    image: indianConsultantImg,
    title: "India Localization & Statutory Compliance",
    subtitle: "Automated GST, NIC IRP e-Invoicing, e-Way Bills & TDS/RCM in Business Central",
    badge: "India Statutory",
    iconName: "FileCheck",
    color: "from-emerald-500 to-teal-600",
    description:
      "Operate cleanly under Indian tax mandates inside Microsoft Dynamics 365 Business Central and F&O—automating IRN generation, QR signing, e-Way bills, and GSTR reconciliations.",
    phases: [
      "Statutory Mapping: GST, TDS, TCS, RCM, HSN/SAC & e-Invoicing",
      "Native Business Central India Localization Configuration",
      "Direct NIC IRP e-Invoice & e-Way Bill API Integration",
      "Automated GSTR-1, GSTR-2B & GSTR-3B Reconciliation Workflows",
      "Audit Trail Validation & Statutory Sign-Off",
    ],
    deliverables: [
      "One-Click IRN & Signed QR Generation on Invoice Posting",
      "Automated e-Way Bill Generation with Transporter Capture",
      "TDS/TCS Deduction & Form 16/26Q Reporting Pack",
      "Vendor GSTIN Validation & ITC Reconciliation Utilities",
    ],
    benefits: [
      "Zero manual government portal uploads or spreadsheet exports",
      "Prevent input tax credit (ITC) leakage with live GSTIN checks",
      "Audit-ready digital tax ledgers aligned with Indian regulations",
    ],
  },
  {
    id: "security-governance",
    image: cybersecurityImg,
    title: "Zero-Trust Security & ERP Governance",
    subtitle: "Entra ID Identity, Segregation of Duties (SoD) & Compliance Controls",
    badge: "Cyber Resilience",
    iconName: "Lock",
    color: "from-rose-500 to-orange-500",
    description:
      "Protect Business Central financial records, cloud workloads, and user identities with zero-trust Entra ID policies, granular RBAC permission sets, and continuous compliance telemetry.",
    phases: [
      "Identity, Privileged Access & Endpoint Exposure Assessment",
      "Segregation of Duties (SoD) Conflict Matrix Engineering",
      "Microsoft Entra ID Conditional Access & MFA Enforcement",
      "Microsoft Purview Sensitivity Labels & Audit Log Automation",
      "Quarterly Access Reviews & Continuous Compliance Monitoring",
    ],
    deliverables: [
      "Enterprise RBAC & Segregation of Duties (SoD) Policy Matrix",
      "Least-Privilege Business Central Permission Sets",
      "Automated Change Logs on Vendor, Bank & Ledger Tables",
      "ISO 27001, SOC 2 & Regulatory Readiness Assessment",
    ],
    benefits: [
      "Prevent unauthorized bank, vendor, and ledger modifications",
      "Frictionless enterprise single sign-on via Microsoft Entra ID",
      "Clear audit evidence for statutory and external IT examiners",
    ],
  },
  {
    id: "managed-services",
    image: enterpriseTeamImg,
    title: "24/7 Managed Services & Support",
    subtitle: "15-Minute Critical SLA Operations & Release Wave Governance",
    badge: "Managed Care",
    iconName: "Headphones",
    color: "from-indigo-500 to-purple-600",
    description:
      "Keep Business Central, integrations, and cloud workloads continuously reliable with 24/7 Level 1–3 engineering desks, pre-release sandbox testing, and architectural evolution.",
    phases: [
      "System Baseline Capture & Knowledge Transition",
      "SLA Activation with 15-Minute Critical Incident Response",
      "Proactive Telemetry, Job Queue Monitoring & Ticket Resolution",
      "Semi-Annual Microsoft Release Wave Sandbox Regression Testing",
      "Monthly Executive Service & Enhancement Reviews",
    ],
    deliverables: [
      "Named Solution Architect & Dedicated Service Delivery Lead",
      "Enterprise SLA Portal with Real-Time Incident Tracking",
      "Pre-Upgrade Sandbox Validation Before Microsoft Wave Rollouts",
      "Monthly Stability, Throughput & Enhancement Briefings",
    ],
    benefits: [
      "99.95% operational availability with deterministic escalation paths",
      "Stay current on every Microsoft Business Central release safely",
      "Predictable operating cost vs. building multi-discipline in-house teams",
    ],
  },
  {
    id: "it-infrastructure",
    image: capCloudOpsImg,
    title: "IT Infrastructure & Hybrid Cloud NOC",
    subtitle: "Azure Landing Zones, Network Segmentation & 24/7 NOC Operations",
    badge: "Cloud Infrastructure",
    iconName: "Server",
    color: "from-slate-700 to-blue-700",
    description:
      "Architect and operate high-availability compute, storage, and secure networking across Azure, AWS, and on-premise sites—engineered for resilient ERP performance and disaster recovery.",
    phases: [
      "Infrastructure Topology, Capacity & Latency Discovery",
      "Azure, AWS & Hybrid Landing Zone Architecture",
      "SD-WAN Segmentation, Virtualization & Identity Hardening",
      "Automated Backup, Failover & BCDR Disaster Recovery Drills",
      "24/7 NOC Telemetry, Automated Patching & Incident Care",
    ],
    deliverables: [
      "Resilient Hybrid / Multi-Cloud Architecture Blueprint",
      "Zero-Downtime Server & Storage Cutover Runbooks",
      "Tested Business Continuity & Disaster Recovery Playbooks",
      "24/7 Infrastructure Health Monitoring & Patch Compliance",
    ],
    benefits: [
      "99.95% verified infrastructure uptime with rehearsed failover",
      "Eliminate over-provisioned cloud spend via right-sized compute",
      "Single-pane security and operational visibility across every hub",
    ],
  },
  {
    id: "digital-marketing",
    image: aiProductivityImg,
    title: "B2B Digital Growth & Generative Search",
    subtitle: "Technical SEO, GEO Answer-Engine Optimization & D365 Attribution",
    badge: "Revenue Growth",
    iconName: "TrendingUp",
    color: "from-blue-600 to-indigo-600",
    description:
      "Turn technical authority into measurable enterprise pipeline through SEO, Generative Engine Optimization (GEO), LinkedIn ABM, and closed-loop Dynamics 365 revenue attribution.",
    phases: [
      "Phase 1: 120-Point Technical SEO, Schema & Competitor Audit",
      "Phase 2: ICP Positioning, Commercial Intent & Ad Architecture",
      "Phase 3: Google Search, LinkedIn ABM & Core Web Vitals Execution",
      "Phase 4: CRM & Dynamics 365 Closed-Loop Attribution Integration",
      "Phase 5: Conversion Optimization & Power BI Revenue Telemetry",
    ],
    deliverables: [
      "B2B Qualified Pipeline (MQL/SQL) Acquisition Engine",
      "Technical SEO & Generative Answer-Engine (GEO) Blueprint",
      "Google Ads & LinkedIn Executive ABM Campaign Architecture",
      "Dynamics 365 Customer Insights & Lead Routing Automation",
      "Executive Power BI Revenue & CAC Attribution Dashboards",
    ],
    benefits: [
      "Average +310% organic traffic expansion within 12 months",
      "Verified 4.8x average ROAS across targeted B2B campaigns",
      "Full revenue traceability from initial search click to posted ERP invoice",
    ],
  },
];

export const INDUSTRIES_CATALOG: IndustryItem[] = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    tagline: "Discrete & Process Manufacturing, Shop Floor & Supply Chain",
    iconName: "Factory",
    color: "from-blue-500 to-indigo-600",
    challenges: [
      "Disconnected shop floor machines causing inaccurate production counts",
      "Difficulty managing multi-level Bill of Materials (BOM) revisions",
      "Unpredictable raw material lead times and inventory stockouts",
      "Lack of real-time machine capacity and labor cost tracking",
    ],
    solutions: [
      "Business Central discrete & process manufacturing modules with automated MRP",
      "IoT sensor integration feeding live production line status directly to ERP",
      "Dynamic routing schedules and automated machine maintenance triggers",
      "Integrated quality control check gates across raw materials and finished goods",
    ],
    d365Features: [
      "Multi-level Bill of Materials (BOM) & Version Control",
      "Material Requirements Planning (MRP) & Capacity Planning",
      "Shop Floor Execution via Mobile Barcode Terminals",
      "Subcontracting & Outside Processing Management",
    ],
    resultMetric: { label: "Production Throughput Increase", value: "+34%" },
  },
  {
    id: "fmcg",
    name: "FMCG (Fast-Moving Consumer Goods)",
    tagline: "High-Volume Distribution, Batch/Lot Expiry & Trade Schemes",
    iconName: "ShoppingBag",
    color: "from-emerald-500 to-teal-600",
    challenges: [
      "Stock spoilage due to lack of FEFO (First-Expired, First-Out) picking",
      "Complex distributor trade discounts, rebates, and secondary billing",
      "High volume of daily delivery orders with tight dispatch SLAs",
      "Fragmented visibility across regional warehouses and super-stockists",
    ],
    solutions: [
      "Automated FEFO warehouse dispatch algorithms preventing product obsolescence",
      "Configurable trade promotion management calculating discounts automatically",
      "Real-time distributor portal built on Power Pages with inventory sync",
      "AI-driven demand forecasting reducing surplus safety stock",
    ],
    d365Features: [
      "Batch, Lot & Serial Tracking with Expiry Date Enforcements",
      "Distributor Trade Rebates & Promotional Pricing Engines",
      "Automated Dispatch Planning with Route Optimization",
      "Multi-Location Inventory Balancing & Transfer Orders",
    ],
    resultMetric: { label: "Inventory Expiry Waste Cut", value: "-68%" },
  },
  {
    id: "retail",
    name: "Retail & E-Commerce",
    tagline: "Omnichannel POS, Inventory Synchronization & Unified Commerce",
    iconName: "Store",
    color: "from-purple-500 to-pink-600",
    challenges: [
      "Inventory mismatches between physical retail stores and online channels",
      "Slow point-of-sale checkout speeds during peak festive rush hours",
      "Difficulty processing returns and omnichannel gift cards across channels",
      "Fragmented customer data preventing personalized loyalty promotions",
    ],
    solutions: [
      "Unified cloud inventory engine syncing physical POS, Shopify, Amazon, and Magento",
      "Offline-resilient Cloud POS with one-tap payment processing",
      "Centralized customer profile engine linking loyalty points across store and web",
      "Automated order routing to the nearest fulfillment center to reduce shipping costs",
    ],
    d365Features: [
      "Cloud Point-of-Sale (POS) with Hardware Integration",
      "Shopify & Magento Bi-Directional Connectors",
      "Unified Gift Card, Loyalty & Customer Rewards",
      "Omnichannel Buy-Online-Pick-Up-In-Store (BOPIS)",
    ],
    resultMetric: { label: "Checkout & Fulfillment Speed", value: "+45%" },
  },
  {
    id: "education",
    name: "Education & EdCore",
    tagline: "K-12, Higher Ed & University Lifecycle Management",
    iconName: "GraduationCap",
    color: "from-rose-500 to-red-600",
    challenges: [
      "Manual paper-based admission inquiries and lost student documents",
      "Tedious student fee collection, defaulter tracking, and manual receipts",
      "Complex faculty timetable scheduling and classroom clash resolution",
      "Disconnected learning systems requiring multiple logins for students & parents",
    ],
    solutions: [
      "Coreenact's EdCore platform unifying admissions, LMS, exams, and financials",
      "Online fee collection gateway with auto-receipting and SMS payment links",
      "AI timetable algorithm creating conflict-free faculty and room schedules",
      "Mobile parent portal providing live attendance, grades, and fee history",
    ],
    d365Features: [
      "EdCore Comprehensive Student Information System (SIS)",
      "Automated Installment Fee Management & Payment Gateway",
      "Conflict-Free Timetable & Exam Seating Engine",
      "Microsoft Teams for Education & LMS Integration",
    ],
    resultMetric: { label: "Fee Collection Efficiency", value: "+82%" },
  },
  {
    id: "professional-services",
    name: "Professional Services",
    tagline: "Consulting, IT Services, Legal & Engineering Project Accounting",
    iconName: "Briefcase",
    color: "from-indigo-500 to-blue-600",
    challenges: [
      "Unbilled billable hours lost to cumbersome manual timesheets",
      "Project budget overruns discovered weeks after project completion",
      "Suboptimal resource utilization and bench cost management",
      "Delayed client invoicing due to slow milestone sign-off processes",
    ],
    solutions: [
      "Integrated Job Costing and Resource Scheduling inside Business Central",
      "Mobile timesheet & expense logging with camera receipt OCR scanning",
      "Real-time project WIP (Work in Progress), milestone billing, and profitability analytics",
      "Resource allocation heatmap identifying underutilized talent",
    ],
    d365Features: [
      "Project Job Costing & Milestone Billing Automation",
      "Mobile Time & Expense Capture with Optical Character Recognition",
      "Resource Capacity Planning & Utilization Heatmaps",
      "Revenue Recognition compliant with ASC 606 / IFRS 15",
    ],
    resultMetric: { label: "Billable Utilization Gain", value: "+21%" },
  },
  {
    id: "construction",
    name: "Construction & Infrastructure",
    tagline: "Job Costing, Subcontractor Management & Material Logistics",
    iconName: "HardHat",
    color: "from-amber-500 to-yellow-600",
    challenges: [
      "Material theft and unrecorded deliveries at remote construction jobsites",
      "Subcontractor billing disputes and missing compliance/insurance waivers",
      "Inability to track actual project costs against initial contractor bids",
      "Complex progress billing (AIA G702/G703) requiring manual paperwork",
    ],
    solutions: [
      "Comprehensive job budgeting tracking committed costs, purchase orders, and actuals",
      "Mobile site receipt app capturing geotagged proof of material delivery",
      "Subcontractor management module tracking retention, insurance, and lien waivers",
      "Automated percentage-of-completion progress billing generation",
    ],
    d365Features: [
      "AIA Format Progress Billing & Retention Tracking",
      "Subcontractor Agreement & Compliance Management",
      "Heavy Equipment Maintenance & Utilization Scheduling",
      "Jobsite Mobile Material Requisition & Inspection Apps",
    ],
    resultMetric: { label: "Budget Overrun Prevention", value: "95%" },
  },
  {
    id: "maritime-logistics",
    name: "Maritime & Logistics",
    tagline: "Freight Forwarding, Fleet Maintenance & Container Tracking",
    iconName: "Ship",
    color: "from-cyan-500 to-blue-600",
    challenges: [
      "Demurrage and detention fees caused by delayed customs paperwork",
      "Lack of real-time vessel and container location tracking across ports",
      "High vessel maintenance costs and unexpected port downtime",
      "Multi-currency freight rate calculations prone to calculation errors",
    ],
    solutions: [
      "Direct carrier EDI integrations providing real-time container milestone tracking",
      "Automated demurrage alerts tracking container dwell times at terminals",
      "Preventive vessel maintenance logs tracking engine hours and spare parts",
      "Multi-currency freight billing engine calculating landed costs automatically",
    ],
    d365Features: [
      "Container & Vessel Milestone Tracking via Logistics APIs",
      "Landed Cost Engine factoring customs, tariffs & demurrage",
      "Fleet Preventive Maintenance & Spare Parts Inventory",
      "Multi-Currency Automated Rate Sheets & Invoice Factoring",
    ],
    resultMetric: { label: "Demurrage Penalty Reduction", value: "-75%" },
  },
  {
    id: "healthcare",
    name: "Healthcare & Life Sciences",
    tagline: "Pharma Distribution, Medical Devices & FDA Compliance",
    iconName: "Stethoscope",
    color: "from-teal-500 to-emerald-600",
    challenges: [
      "Strict regulatory audits requiring electronic signatures (21 CFR Part 11)",
      "Cold chain temperature violations resulting in quarantined inventory",
      "Complicated hospital consignment stock management and reconciliation",
      "High costs associated with paper batch production records",
    ],
    solutions: [
      "Validated Dynamics 365 environment with electronic signature workflows",
      "IoT temperature sensor integration logging cold chain telemetry in real time",
      "Hospital consignment inventory module updating usage automatically via barcode",
      "End-to-end forward and backward recall traceability in under 60 seconds",
    ],
    d365Features: [
      "Electronic Signatures & Audit Trails compliant with FDA 21 CFR Part 11",
      "Cold Chain IoT Telemetry Logging & Breach Alerts",
      "Hospital Consignment Inventory & Auto-Replenishment",
      "Forward/Backward Recall Traceability Engine",
    ],
    resultMetric: { label: "Audit Preparation Time", value: "-85%" },
  },
  {
    id: "distribution",
    name: "Distribution & Wholesale",
    tagline: "Advanced Warehousing, Cross-Docking & Supplier Rebates",
    iconName: "Truck",
    color: "from-blue-600 to-sky-500",
    challenges: [
      "Inefficient warehouse travel paths causing slow order pick speeds",
      "Errors in complex vendor volume rebate calculations and claims",
      "High returns processing costs due to mispicked orders",
      "Inability to commit accurate delivery dates (ATP) to customers",
    ],
    solutions: [
      "Directed putaway and wave picking algorithms optimizing warehouse routes",
      "Automated vendor rebate tracking recording earned incentives on every PO",
      "Barcode scanning validation achieving 99.8% pick accuracy",
      "Capable-to-Promise (CTP) engine providing real-time delivery commitments",
    ],
    d365Features: [
      "Wave, Batch & Zone Directed Warehouse Picking",
      "Vendor Rebate & Incentive Claim Management",
      "Available-to-Promise (ATP) & Capable-to-Promise (CTP) Calculation",
      "Cross-Docking & Container Consolidation Planning",
    ],
    resultMetric: { label: "Warehouse Pick Accuracy", value: "99.8%" },
  },
];

export const ABOUT_COREENACT = {
  headline: "Engineering Resilient Microsoft Dynamics 365 Business Central Foundations",
  mission:
    "Coreenact replaces fragmented ERP silos and manual spreadsheets with a unified, AI-ready Microsoft Dynamics 365 Business Central architecture—delivered with transparent engineering, statutory compliance, and 24/7 operational accountability.",
  story:
    "Founded by enterprise solution architects with 12+ years of Dynamics NAV and Business Central mastery, Coreenact bridges strategic operations with disciplined software engineering. Across our Engineering Center of Excellence in Haryana and our North America hub in Mississauga, we deliver turnkey Business Central implementations, zero-disruption cloud cutovers, EdCore institutional systems, and hybrid cloud infrastructure built to run cleanly for the long term.",
  pillars: [
    {
      title: "Independent Architectural Rigor",
      description:
        "Every recommendation starts with system diagnostics, TCO modeling, and operational fit—never license quotas or unnecessary custom code.",
    },
    {
      title: "Microsoft-Native AL Engineering",
      description:
        "As an accredited Microsoft Solutions Partner, we build pure event-driven AL extensions inside standard frameworks so bi-annual Release Waves land without breakage.",
    },
    {
      title: "Deterministic 5-Phase Delivery",
      description:
        "Disciplined discovery, agile sprint configuration, rehearsal mock cutovers, and weekend go-lives keep schedules predictable and budgets intact.",
    },
    {
      title: "AI & Security Built Into the Core",
      description:
        "From day one, we configure zero-trust Entra ID RBAC, Segregation of Duties, Microsoft Fabric telemetry, and Copilot Studio automation.",
    },
  ],
  methodology: [
    {
      id: "discovery-blueprint",
      phase: "Discovery & Target Operating Model",
      description:
        "Process workshops map ledger structure, supply chain bottlenecks, statutory tax mandates, and fit-gap criteria into a signed Target Operating Model.",
    },
    {
      id: "architecture-design",
      phase: "Business Central & Extension Architecture",
      description:
        "Certified solution architects finalize multi-entity charts of accounts, RBAC matrices, API integration contracts, and upgrade-safe AL specs.",
    },
    {
      id: "agile-configuration",
      phase: "Agile Configuration & Sprint Builds",
      description:
        "In focused two-week sprints, engineers configure Business Central, package AL extensions, build Power Automate approvals, and wire Copilot agents.",
    },
    {
      id: "data-migration",
      phase: "Mock Cutovers & Validation Testing",
      description:
        "Multi-stage mock migrations verify opening trial balances, historical ledgers, and statutory GST/tax filings through structured UAT.",
    },
    {
      id: "cutover-evolution",
      phase: "Zero-Disruption Go-Live & 24/7 Care",
      description:
        "Weekend production cutovers transition directly into 30-day hypercare and 15-minute SLA managed support across India and North America.",
    },
  ],
};
