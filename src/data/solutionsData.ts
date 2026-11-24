import { SolutionItem, CaseStudy } from "../types";

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "d365-fo",
    title: "Microsoft Dynamics 365 Business Central",
    tagline: "Flagship Cloud ERP for Finance, Supply Chain & Operations",
    badge: "Flagship Cloud ERP",
    color: "from-blue-500 to-indigo-600",
    accentGradient: "linear-gradient(135deg, #093c56 0%, #4c7284 100%)",
    iconName: "Layers",
    description:
      "Standardize general ledger, inventory, production scheduling, and multi-entity consolidations on Microsoft Dynamics 365 Business Central—engineered with clean AL extensions for semi-annual cloud upgrades.",
    capabilities: [
      "Multi-company financial consolidation & automated bank reconciliation",
      "Warehouse management with directed putaway, barcode capture & IoT",
      "India GST, NIC IRP e-Invoicing, e-Way bills & TDS/RCM localization",
      "Role-based access controls (RBAC), Segregation of Duties & audit trails",
    ],
    metrics: { label: "Deployment Acceleration", value: "60 Days" },
    microsoftStack: ["Dynamics 365 Business Central", "Azure Cloud", "Power BI", "Entra ID"],
  },
  {
    id: "copilot-agents",
    title: "Microsoft Copilot & Autonomous ERP Agents",
    tagline: "AI Workflow Orchestration Grounded in Business Central",
    badge: "Copilot Studio",
    color: "from-purple-500 to-pink-500",
    accentGradient: "linear-gradient(135deg, #4c7284 0%, #4e7b0d 100%)",
    iconName: "Bot",
    description:
      "Embed Copilot and custom reasoning agents directly inside Business Central, Microsoft Teams, and Outlook—automating three-way invoice matching, vendor dispatch triage, and natural-language ledger queries.",
    capabilities: [
      "Custom Copilot Studio agents grounded in tenant Business Central APIs",
      "AI-OCR extraction for multi-line supplier invoices and bills of lading",
      "Automated anomaly detection and Teams-native purchase approvals",
      "Zero customer data training with Microsoft Purview DLP governance",
    ],
    metrics: { label: "Exception Triage Speed", value: "3.4x" },
    microsoftStack: ["Copilot Studio", "Azure OpenAI", "Business Central", "Microsoft Teams"],
  },
  {
    id: "business-central",
    title: "NAV to Business Central Cloud Migration",
    tagline: "Zero-Downtime C/AL to AL Refactoring & SaaS Cutover",
    badge: "Cloud Modernization",
    color: "from-cyan-500 to-teal-500",
    accentGradient: "linear-gradient(135deg, #829da9 0%, #85c602 100%)",
    iconName: "Briefcase",
    description:
      "Retire aging Dynamics NAV 2009–2018 servers and custom technical debt. Coreenact converts legacy C/AL code into upgrade-safe AL extensions while migrating audited ledgers cleanly into Business Central Cloud.",
    capabilities: [
      "Automated C/AL-to-AL refactoring compliant with AppSource standards",
      "Azure Data Factory historical master & open-ledger migration",
      "Rehearsal mock cutovers eliminating weekend operational disruption",
      "Continuous Microsoft Release Wave readiness with zero rework",
    ],
    metrics: { label: "Typical Cloud Cutover", value: "60 Days" },
    microsoftStack: ["Business Central SaaS", "AL Extensions", "Azure Data Factory", "Entra ID"],
  },
  {
    id: "power-platform",
    title: "Power Platform & BC Add-on Suite",
    tagline: "9 Certified Business Central Modules & Low-Code Automation",
    badge: "Extensibility",
    color: "from-amber-500 to-rose-500",
    accentGradient: "linear-gradient(135deg, #85c602 0%, #829da9 100%)",
    iconName: "Zap",
    description:
      "Eliminate spreadsheet workarounds around Business Central using Coreenact's pre-built AL add-on suite alongside governed Power Apps, Power Automate approvals, and external vendor portals.",
    capabilities: [
      "9 production-tested Business Central extensions for approvals & GST",
      "Mobile warehouse and shop-floor Power Apps with offline sync",
      "Enterprise CoE governance, DLP guardrails & ALM release pipelines",
      "External customer & vendor self-service portals on Power Pages",
    ],
    metrics: { label: "Hours Saved Annually", value: "14,500+" },
    microsoftStack: ["Power Apps", "Power Automate", "Power Pages", "Dataverse"],
  },
  {
    id: "azure-fabric",
    title: "Microsoft Fabric, Azure & Hybrid NOC",
    tagline: "Resilient Infrastructure, OneLake Analytics & 24/7 Operations",
    badge: "Cloud & Infrastructure",
    color: "from-sky-500 to-blue-600",
    accentGradient: "linear-gradient(135deg, #829da9 0%, #4c7284 100%)",
    iconName: "Cloud",
    description:
      "Unify Business Central telemetry with Azure landing zones, OneLake analytics, SD-WAN network segmentation, and 24/7 Level 1–3 NOC monitoring across multi-site environments.",
    capabilities: [
      "Resilient Azure, AWS & hybrid compute landing zones with DR drills",
      "Microsoft Fabric OneLake & Power BI DirectLake executive dashboards",
      "Jet Reports financial modeling native to Business Central charts",
      "24/7 infrastructure & ERP monitoring backed by 15-min critical SLA",
    ],
    metrics: { label: "Infrastructure Uptime", value: "99.95%" },
    microsoftStack: ["Microsoft Fabric", "Azure Cloud", "Power BI", "Jet Reports"],
  },
  {
    id: "crm-customer-insights",
    title: "Dynamics 365 Sales & EdCore Vertical IP",
    tagline: "Connected Revenue Execution & Institutional Campus ERP",
    badge: "Industry & CRM",
    color: "from-emerald-500 to-cyan-600",
    accentGradient: "linear-gradient(135deg, #85c602 0%, #829da9 100%)",
    iconName: "Users",
    description:
      "Connect Dynamics 365 Customer Engagement directly to Business Central billing—or deploy EdCore, Coreenact's complete academic administration, fee, LMS, and campus fleet ERP.",
    capabilities: [
      "Closed-loop quote-to-cash sync between D365 Sales & Business Central",
      "EdCore Admissions, SIS, automated bank fee gateways & LMS",
      "Closed-loop marketing attribution across SEO, ABM & ERP invoicing",
      "Real-time Power BI cohort, margin & pipeline velocity telemetry",
    ],
    metrics: { label: "Pipeline Conversion Lift", value: "+38%" },
    microsoftStack: ["D365 Sales", "Customer Insights", "Business Central", "EdCore"],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "logistics-global",
    client: "Apex Freight Global",
    industry: "Transportation & Global Supply Chain",
    headline: "Multi-Country Cloud ERP Consolidation & Automated Dispatch Across 18 Countries",
    challenge:
      "Legacy on-premise ERP systems created disconnected financial ledgers and manual customs reconciliation across European, Asian, and North American distribution hubs.",
    solution:
      "Coreenact architected a zero-downtime cloud ERP cutover connected to Business Central subsidiary templates, Copilot dispatch agents, and automated Power BI freight margin telemetry.",
    outcome:
      "Cut dispatch latency by 74%, unified inventory visibility across 42 fulfillment warehouses, and delivered full ROI within 11 months.",
    stats: [
      { label: "Cost Savings", value: "$6.8M", color: "text-cyan-400" },
      { label: "Dispatch Speed", value: "+74%", color: "text-emerald-400" },
      { label: "Cutover Downtime", value: "0 hrs", color: "text-purple-400" },
    ],
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    id: "medtech-retail",
    client: "Novacure Medical Systems",
    industry: "Healthcare & Life Sciences",
    headline: "Automating Regulated Service & Inventory Traceability on Dynamics 365",
    challenge:
      "Hospital diagnostic equipment required strict batch traceability and service compliance. Paper-based field workflows caused SLA penalties and delayed audit sign-offs.",
    solution:
      "Deployed Microsoft Dynamics 365 integrated with Business Central spare-parts inventory and Azure IoT telemetry, triggering proactive maintenance before equipment downtime.",
    outcome:
      "Reduced emergency hospital equipment downtime by 52% and achieved 100% electronic audit-trail readiness for regulatory inspections.",
    stats: [
      { label: "Downtime Prevented", value: "52%", color: "text-emerald-400" },
      { label: "First-Time Fix Rate", value: "94.6%", color: "text-cyan-400" },
      { label: "Audit Prep Time", value: "-85%", color: "text-amber-400" },
    ],
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    id: "fintech-enterprise",
    client: "Vanguard Asset Partners",
    industry: "Financial & Multi-Entity Operations",
    headline: "Copilot Studio Autonomous Agents & Business Central Financial Intelligence",
    challenge:
      "Analysts and finance controllers spent 30+ hours weekly reconciling portfolio entities and extracting structured terms from multi-page memorandums into ERP/CRM ledgers.",
    solution:
      "Built tenant-isolated Coreenact Copilot Studio agents backed by Azure OpenAI, Dataverse, and Business Central APIs to extract tables, validate risk controls, and route approvals.",
    outcome:
      "Saved 22 hours per analyst per week, accelerated deal and close reviews by 4.5x, and eliminated manual transcription discrepancies.",
    stats: [
      { label: "Analyst Time Saved", value: "22 hrs/wk", color: "text-purple-400" },
      { label: "Review Velocity", value: "4.5x", color: "text-cyan-400" },
      { label: "Compliance Rate", value: "99.9%", color: "text-blue-400" },
    ],
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
];

export const GLOBAL_OFFICES = [
  {
    city: "Haryana",
    country: "India (Engineering & CoE)",
    address: "123-1st Floor, SRS CORPORATE TOWER, NH-19, Sector 31, Faridabad, Haryana 121003",
    coords: { lat: 28.4447, lng: 77.3119 },
    specialty: "Global ERP Engineering, India GST Localization & Continuous Managed Services",
  },
  {
    city: "Mississauga / Toronto",
    country: "Canada (Americas)",
    address: "4255 Sherwoodtowne Blvd, Ste 300, Mississauga, ON L4Z 1Y5, Canada",
    coords: { lat: 43.5988, lng: -79.6441 },
    specialty: "North America Enterprise Consulting, Cloud Migration & Architecture Advisory",
  },
];
