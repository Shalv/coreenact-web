import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  Cpu,
  Coins,
  RefreshCw,
  FileCheck2,
  Sliders,
  Search,
  Bot,
  Code2,
  ShieldCheck,
  TrendingUp,
  Terminal,
  Wand2,
  LayoutGrid,
  Move,
  BarChart3,
  Database,
  Zap,
  ChevronRight,
  Copy,
  Check,
  CheckCheck,
  HelpCircle,
  Play,
} from "lucide-react";
import { TechIcon, CopilotIcon } from "./icons/MicrosoftIcons";
import { AnimatedSphere } from "./AnimatedSphere";

interface HeroProps {
  onOpenCalculator?: () => void;
  onOpenContact: (interest?: string) => void;
}

// Certified Practices ticker items
const CERTIFIED_PRACTICES = [
  "D365 Business Central",
  "Finance & Operations",
  "Power Platform",
  "Power BI & Fabric",
  "Azure Cloud Hosting",
  "Managed Support 24/7",
  "Copilot Studio",
];

// Interactive Blueprint Scenarios for the "Better results, by design" AI Builder
interface BlueprintScenario {
  id: string;
  badge: string;
  title: string;
  prompt: string;
  description: string;
  stats: { label: string; value: string; change: string }[];
  steps: { title: string; desc: string; icon: string }[];
  alCodeSnippet: string;
  irnStatus: { hash: string; status: string; syncTime: string };
  copilotResponse: string;
}

const BLUEPRINT_SCENARIOS: BlueprintScenario[] = [
  {
    id: "nav-migration",
    badge: "Cloud Cutovers",
    title: "Dynamics NAV to Business Central SaaS",
    prompt: "Migrate legacy Dynamics NAV 2016 C/AL codebase to Business Central Cloud with zero data loss.",
    description: "Automated C/AL to modern AL code refactoring with historical ledger preservation, automated table mapping, and zero-downtime cutover scripts.",
    stats: [
      { label: "Cutover Time", value: "60 Days", change: "-55% vs manual" },
      { label: "Data Integrity", value: "100%", change: "Validated schemas" },
      { label: "Custom Objects Migrated", value: "480+", change: "C/AL to AL" },
    ],
    steps: [
      { title: "Automated Code Analysis", desc: "Scan custom C/AL objects & resolve breaking schema changes.", icon: "scan" },
      { title: "AL Extension Packaging", desc: "Refactor business logic into clean modular Per-Tenant Extensions (PTE).", icon: "code" },
      { title: "Cloud Sandbox Testing", desc: "Verify ledger balances, postings, and permissions in BC SaaS.", icon: "cloud" },
      { title: "Zero-Downtime Cutover", desc: "Weekend automated data pump with delta sync & go-live sign-off.", icon: "check" },
    ],
    alCodeSnippet: `// Modern Business Central Per-Tenant Extension
codeunit 50110 "Coreenact NAV Migration Bridge"
{
    Access = Internal;
    
    trigger OnRun()
    begin
        ProcessLegacyLedgerStaging();
        SynchronizeGeneralJournalEntries();
    end;

    local procedure ProcessLegacyLedgerStaging()
    var
        LegacyEntry: Record "Legacy NAV Staging Entry";
    begin
        // Automated schema transform from NAV C/AL to AL
        LegacyEntry.SetRange(Status, LegacyEntry.Status::Pending);
        if LegacyEntry.FindSet() then
            repeat
                PostToBusinessCentralSaaS(LegacyEntry);
            until LegacyEntry.Next() = 0;
    end;
}`,
    irnStatus: {
      hash: "8e9f2a0b1c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f",
      status: "Schema Matched & Verified",
      syncTime: "12ms via Data Gateway",
    },
    copilotResponse: "All 480 custom NAV objects analyzed. 412 refactored automatically into AL extensions, 68 mapped to native BC SaaS features. Historical ledger balances verified against trial balance.",
  },
  {
    id: "india-gst",
    badge: "Statutory Compliance",
    title: "India GST, e-Invoicing & e-Way Automation",
    prompt: "Integrate direct GSTN API with real-time IRN QR code generation and automated e-Way bill sync inside Business Central.",
    description: "Certified India localization for Business Central. Real-time IRP gateway connection for instantaneous IRN, signed QR codes on tax invoices, and multi-state GST filing.",
    stats: [
      { label: "IRN Generation", value: "< 1.2s", change: "Direct NIC API" },
      { label: "Compliance Rate", value: "99.98%", change: "Zero rejection" },
      { label: "e-Way Bills Automated", value: "10,000+", change: "Monthly sync" },
    ],
    steps: [
      { title: "Invoice Posting Trigger", desc: "Tax invoice posted in Business Central activates GST payload validation.", icon: "trigger" },
      { title: "IRP Gateway Cryptographic Sync", desc: "Encrypted JSON sent to NIC Portal; returns 64-char IRN & signed QR code.", icon: "key" },
      { title: "Automated Tax Ledger Split", desc: "CGST, SGST, IGST, and RCM accounts reconciled with zero manual entries.", icon: "table" },
      { title: "e-Way Bill Generation", desc: "Part-A & Part-B transporter slips synced in real-time.", icon: "truck" },
    ],
    alCodeSnippet: `// India GST e-Invoice IRN Dispatch Extension
pageextension 50120 "Coreenact Sales Inv GST Ext" extends "Posted Sales Invoice"
{
    actions
    {
        addafter(Print)
        {
            action(GenerateIRN)
            {
                ApplicationArea = All;
                Caption = 'Generate GSTN IRN & e-Way';
                Image = ElectronicDoc;
                
                trigger OnAction()
                var
                    GSTEngine: Codeunit "Coreenact GST Portal Mgt";
                begin
                    GSTEngine.TransmitToIRPPortal(Rec);
                    Message('IRN Generated: %1', Rec."GST IRN Hash");
                end;
            }
        }
    }
}`,
    irnStatus: {
      hash: "f4a1c9e8d7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0",
      status: "NIC IRP Server: Connected (Active)",
      syncTime: "840ms Latency (Real-Time)",
    },
    copilotResponse: "Sales Invoice posted. Payload transmitted to NIC Portal. Received signed QR code and 64-character IRN hash. CGST (9%) and SGST (9%) ledgers matched.",
  },
  {
    id: "copilot-agent",
    badge: "Autonomous Agents",
    title: "Autonomous Copilot Studio ERP Agent",
    prompt: "Deploy a Copilot Studio agent to automate bank reconciliations, vendor invoice approvals, and inventory alerts.",
    description: "Ground an autonomous agent on your enterprise Business Central tenant. The agent monitors transaction flows, detects variances, and executes approved workflows via Microsoft Graph.",
    stats: [
      { label: "Reconciliation Speed", value: "10x", change: "Auto-cleared" },
      { label: "Variance Detection", value: "99.4%", change: "Anomaly AI" },
      { label: "Manual Effort Saved", value: "24 hrs/wk", change: "Per finance lead" },
    ],
    steps: [
      { title: "Continuous Event Listener", desc: "Agent listens to Business Central webhooks for unposted entries & bank feeds.", icon: "bot" },
      { title: "Semantic Knowledge Grounding", desc: "Evaluates rules against company approval matrices & vendor agreements.", icon: "brain" },
      { title: "Draft Settlement & Approval", desc: "Prepares reconciliation journal with confidence score & variance explanation.", icon: "check" },
      { title: "1-Click Financial Post", desc: "Authorized finance controller approves with single click in Teams or BC.", icon: "zap" },
    ],
    alCodeSnippet: `// Microsoft Copilot Studio Autonomous Action Binding
codeunit 50130 "Copilot Bank Recon Orchestrator"
{
    [EventSubscriber(ObjectType::Table, Database::"Bank Acc. Reconciliation", 'OnAfterInsertEvent', '', false, false)]
    local procedure GroundAgentOnBankRecon(var Rec: Record "Bank Acc. Reconciliation")
    var
        CopilotBridge: Codeunit "Coreenact Agent AI Service";
    begin
        // Transmit statement rows to Azure OpenAI / Copilot Studio reasoning loop
        CopilotBridge.SynthesizeReconciliationMatches(Rec);
    end;
}`,
    irnStatus: {
      hash: "copilot-studio-live-agent-session-node-7712",
      status: "Autonomous Reasoning Loop: Active",
      syncTime: "Teams & Outlook Multiplexed",
    },
    copilotResponse: "I identified 142 bank statement lines matching open vendor invoices. 3 lines had a ₹12.50 foreign exchange variance within tolerance. Ready for 1-click posting.",
  },
  {
    id: "edcore-erp",
    badge: "Proprietary Solution",
    title: "EdCore Education ERP on Dynamics 365",
    prompt: "Configure EdCore for multi-campus university with automated fee scheduling, student lifecycle, and RFID tracking.",
    description: "Purpose-built higher education solution built natively on Business Central. Handles multi-tier fee structures, student admissions, online fee portals, and academic audits.",
    stats: [
      { label: "Campuses Connected", value: "12+", change: "Unified GL" },
      { label: "Fee Collection", value: "100%", change: "Auto-reconciled" },
      { label: "Students Managed", value: "45,000+", change: "Single tenant" },
    ],
    steps: [
      { title: "Student Admission Intake", desc: "Application portal creates candidate record & automated student ledger.", icon: "user" },
      { title: "Dynamic Fee Matrix Engine", desc: "Calculates semester fees, scholarships, installments & transport charges.", icon: "calc" },
      { title: "Online Payment Gateway", desc: "Instant UPI, netbanking & card settlements posted directly to GL accounts.", icon: "card" },
      { title: "Statutory & Academic Audit", desc: "Automated UGC, AICTE & NAAC compliance reporting at button press.", icon: "book" },
    ],
    alCodeSnippet: `// EdCore Education ERP Native Module
tableextension 50140 "EdCore Student Ledger Ext" extends "Customer"
{
    fields
    {
        field(50100; "Campus Code"; Code[20]) { TableRelation = "EdCore Campus"; }
        field(50101; "Enrollment No."; Code[30]) { }
        field(50102; "Semester Fee Balance"; Decimal) { }
        field(50103; "Scholarship Discount %"; Decimal) { }
    }
}`,
    irnStatus: {
      hash: "edcore-campus-ledger-unified-node-99",
      status: "12 Campuses Synchronized",
      syncTime: "Real-time automated clearing",
    },
    copilotResponse: "EdCore semester billing completed for 6,400 students across 4 campuses. ₹14.2 Crore fees invoiced with automated installment reminders sent via WhatsApp.",
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenCalculator, onOpenContact }) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("nav-migration");
  const [activeTab, setActiveTab] = useState<"topology" | "copilot" | "statutory" | "code">("topology");
  const [isGenerating, setIsGenerating] = useState(false);
  const [customPrompt, setCustomPrompt] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeDraggableWidgets, setActiveDraggableWidgets] = useState<string[]>([
    "gl-revenue",
    "gst-irn",
    "inventory",
    "copilot-alert",
  ]);
  const [chatInput, setChatInput] = useState("Show unposted vendor invoices > ₹5 Lakh");
  const [chatResponse, setChatResponse] = useState<string | null>(
    "Found 3 unposted invoices totaling ₹18,40,000 for Apex Logistics. 2 have matching POs ready to post."
  );

  const selectedScenario =
    BLUEPRINT_SCENARIOS.find((s) => s.id === selectedScenarioId) || BLUEPRINT_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setIsGenerating(true);
    setSelectedScenarioId(id);
    setTimeout(() => {
      setIsGenerating(false);
    }, 450);
  };

  const handleSimulateCustomGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    setIsGenerating(true);
    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#0078D4", "#005a9e", "#38bdf8", "#60a5fa"],
      });
    } catch {}
    setTimeout(() => {
      setIsGenerating(false);
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedScenario.alCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const scrollToBlueprint = () => {
    const el = document.getElementById("blueprint-ai");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleWidget = (id: string) => {
    setActiveDraggableWidgets((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      {/* =========================================================================
          HERO MAIN SECTION: Recreated with Squarespace Design Intelligence styling
          ========================================================================= */}
      <section
        id="hero"
        className="relative isolate flex min-h-[92vh] flex-col justify-center pt-28 sm:pt-32 lg:pt-36 pb-16 bg-white dark:bg-[#0b0f19] border-b border-slate-200/80 dark:border-slate-800/80 text-left overflow-hidden"
      >
        {/* Background 3D Particle Sphere Video & Orbiting Badges */}
        <div className="pointer-events-none absolute right-0 top-1/2 h-[460px] w-[460px] -z-10 -translate-y-1/2 sm:h-[580px] sm:w-[580px] lg:h-[820px] lg:w-[820px] xl:h-[900px] xl:w-[900px]">
          <div className="absolute inset-0 bg-radial from-blue-500/10 dark:from-sky-500/15 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />
          <AnimatedSphere />
        </div>

        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-12 space-y-7"
            >
              {/* 1. The Welcome Eyebrow (Squarespace Clarkson serif aesthetic) */}
              <div className="flex items-center gap-3">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-sky-400"></span>
                </span>
                <span className="font-serif italic text-sm sm:text-base text-slate-500 dark:text-slate-400 tracking-wide">
                  Welcome to the future of enterprise design
                </span>
                <span className="h-px w-10 bg-slate-300 dark:bg-slate-700 hidden sm:inline-block" />
              </div>

              {/* 2. The Signature Brand Mark */}
              <div className="space-y-3">
                <div className="overflow-hidden">
                  <h1 className="text-slate-900 dark:text-slate-50 select-none">
                    {/* Clean, beautifully spaced DESIGN INTELLIGENCE */}
                    <span className="block font-mono text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0.12em] sm:tracking-[0.16em] font-light uppercase transition-all duration-300">
                      <span className="text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                        DESIGN
                      </span>{" "}
                      <span className="text-blue-600 dark:text-sky-400 font-medium">
                        INTELLIGENCE
                      </span>
                    </span>

                    {/* Editorial Subtitle */}
                    <span className="block mt-2 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                      By Coreenact
                    </span>
                  </h1>
                </div>

                {/* Main Value Proposition Headline */}
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                  <span className="block">Elevate Enterprise ERP with</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 dark:from-sky-400 dark:via-blue-400 dark:to-indigo-300">
                    Microsoft Dynamics 365
                  </span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 dark:from-sky-400 dark:via-blue-400 dark:to-indigo-300">
                    & Copilot
                  </span>
                </h2>
              </div>

              {/* 3. Dual Tagline Grid (Exact structure of Squarespace Design Intelligence hero) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 max-w-4xl">
                {/* Primary Tagline Block */}
                <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 backdrop-blur-sm space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-sky-300 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI for Elevated Design</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                    At Coreenact, Design Intelligence is built upon the belief that AI should unlock human expertise and operational velocity, not replace it.
                  </p>
                </div>

                {/* Secondary Tagline Block */}
                <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 backdrop-blur-sm space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>20 Years Microsoft Practice</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    We combine two decades of enterprise solution architecture with modern generative AI agents and Business Central cloud migrations to help businesses scale.
                  </p>
                </div>
              </div>

              {/* 4. Action Buttons Bar */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  onClick={() => onOpenContact("Dynamics 365 Business Central Consultation")}
                  className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-600/25 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={scrollToBlueprint}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-base border border-slate-200 dark:border-slate-700 transition cursor-pointer"
                >
                  <Wand2 className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                  <span>Explore Blueprint AI Studio</span>
                </button>

                {onOpenCalculator && (
                  <button
                    onClick={onOpenCalculator}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 transition cursor-pointer px-3 py-2"
                  >
                    <span>Calculate Migration ROI</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          Microsoft Solutions Partner • Certified Practices Marquee Ticker
          ========================================================================= */}
      <section className="relative bg-white dark:bg-[#0b0f19] py-9 border-b border-slate-200/80 dark:border-slate-800 text-left">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-3">
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            <span className="text-center font-mono">Microsoft Solutions Partner • Certified Practices</span>
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          </div>

          <div className="group relative w-full overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <div className="flex w-max gap-4 animate-marquee group-hover:[animation-play-state:paused]">
              {[...CERTIFIED_PRACTICES, ...CERTIFIED_PRACTICES].map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  aria-hidden={i >= CERTIFIED_PRACTICES.length}
                  className="inline-flex shrink-0 items-center gap-2.5 px-5 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-sm font-semibold border border-slate-200 dark:border-slate-700 shadow-xs transition-colors duration-300 hover:border-[#005a9e]/40 dark:hover:border-sky-400/40 hover:text-[#005a9e] dark:hover:text-sky-400"
                >
                  <TechIcon label={tech} className="w-5 h-5" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 1: "Better results, by design" — Interactive Blueprint AI Studio
          (Direct recreation of Squarespace Design Intelligence Blueprint AI section)
          ========================================================================= */}
      <section
        id="blueprint-ai"
        className="relative bg-slate-50 dark:bg-[#070b14] py-20 border-b border-slate-200/80 dark:border-slate-800 text-left overflow-hidden"
      >
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
              <Wand2 className="w-3.5 h-3.5" />
              <span>Blueprint AI Architecture Engine</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Better results, by design
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              AI should help you stand out, not blend in. Tell our solution engine about your business, legacy footprint, or operational friction and get a personalized enterprise blueprint with schema mappings, data pipelines, and statutory localization already in place.
            </p>
          </div>

          {/* Interactive Blueprint AI Studio Canvas */}
          <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-xl overflow-hidden backdrop-blur-md">
            {/* Top Interactive Prompt Bar */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Sparkles className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                  <span>Choose or Simulate an Enterprise Blueprint Scenario:</span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>AI Studio: Ready</span>
                </div>
              </div>

              {/* Scenario Preset Chips */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {BLUEPRINT_SCENARIOS.map((scenario) => {
                  const isSelected = scenario.id === selectedScenarioId;
                  return (
                    <button
                      key={scenario.id}
                      onClick={() => handleSelectScenario(scenario.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                        isSelected
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-2 ring-blue-600/20"
                          : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:text-blue-600 dark:hover:text-sky-400"
                      }`}
                    >
                      <span>{scenario.title}</span>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>

              {/* Custom Prompt Input */}
              <form onSubmit={handleSimulateCustomGenerate} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Or type custom prompt: e.g. 'Automate Shopify orders into Business Central GL with GST'..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center gap-2 transition cursor-pointer disabled:opacity-50"
                >
                  <Wand2 className="w-4 h-4" />
                  <span>{isGenerating ? "Synthesizing..." : "Generate"}</span>
                </button>
              </form>
            </div>

            {/* Blueprint Simulator Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Scenario Headline & Stats Row */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-sky-400" />
                    <span>{selectedScenario.badge}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {selectedScenario.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                    {selectedScenario.description}
                  </p>
                </div>

                {/* Live Key Metrics */}
                <div className="grid grid-cols-3 gap-3 shrink-0">
                  {selectedScenario.stats.map((stat, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-center"
                    >
                      <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-mono">
                        {stat.value}
                      </div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                        {stat.label}
                      </div>
                      <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {stat.change}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Tabs Header */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <button
                    onClick={() => setActiveTab("topology")}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
                      activeTab === "topology"
                        ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-sky-400 shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                    <span>Architecture Topology</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("copilot")}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
                      activeTab === "copilot"
                        ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-sky-400 shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Bot className="w-4 h-4" />
                    <span>Copilot Studio Agent</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("statutory")}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
                      activeTab === "statutory"
                        ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-sky-400 shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <FileCheck2 className="w-4 h-4" />
                    <span>India GST & e-Invoicing</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("code")}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
                      activeTab === "code"
                        ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-sky-400 shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Code2 className="w-4 h-4" />
                    <span>AL Extension Code</span>
                  </button>
                </div>

                <button
                  onClick={() => onOpenContact(`Blueprint: ${selectedScenario.title}`)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer"
                >
                  <span>Build with Solution Architect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Tab Contents */}
              <div className="relative min-h-[300px] rounded-2xl bg-slate-50/70 dark:bg-slate-950/70 border border-slate-200/70 dark:border-slate-800 p-6">
                {/* 1. Topology Tab */}
                {activeTab === "topology" && (
                  <div className="space-y-6">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                      <span>End-to-End Execution Sequence:</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {selectedScenario.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2 relative group hover:border-blue-400 dark:hover:border-sky-400 transition"
                        >
                          <div className="flex items-center justify-between">
                            <span className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-sky-400 flex items-center justify-center font-mono text-xs font-bold">
                              0{idx + 1}
                            </span>
                            <span className="text-emerald-500">
                              <CheckCircle2 className="w-4 h-4" />
                            </span>
                          </div>
                          <div className="font-bold text-sm text-slate-900 dark:text-slate-100">
                            {step.title}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Telemetry pipeline bar */}
                    <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 text-blue-800 dark:text-sky-300 font-semibold">
                        <Zap className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                        <span>Coreenact Continuous Integration & Data Pipeline Active</span>
                      </div>
                      <div className="font-mono text-slate-600 dark:text-slate-300">
                        Target: Microsoft Dynamics 365 Business Central Cloud v25.x
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Copilot Tab */}
                {activeTab === "copilot" && (
                  <div className="space-y-4 max-w-2xl mx-auto">
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center">
                            <CopilotIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900 dark:text-white">
                              Copilot Studio Reasoning Agent
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              Grounding: Dynamics 365 Tenant + General Ledger
                            </div>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
                          99.4% Confidence
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-xs font-mono text-slate-700 dark:text-slate-300">
                        <span className="text-blue-600 dark:text-sky-400 font-bold">Prompt:</span>{" "}
                        "{selectedScenario.prompt}"
                      </div>

                      <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/50 dark:border-blue-900/50 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                        <p>{selectedScenario.copilotResponse}</p>
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                          onClick={() => onOpenContact("Copilot Studio ERP Agent Integration")}
                          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
                        >
                          Execute via Microsoft Graph →
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Statutory Tab */}
                {activeTab === "statutory" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          GSTN IRP Cryptographic Hash
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200 break-all select-all">
                          {selectedScenario.irnStatus.hash}
                        </div>
                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                            <CheckCheck className="w-4 h-4" />
                            {selectedScenario.irnStatus.status}
                          </span>
                          <span className="font-mono text-slate-500">{selectedScenario.irnStatus.syncTime}</span>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Statutory Localization Vectors
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                            <span className="text-slate-700 dark:text-slate-300 font-medium">e-Way Bill Part A & Part B Generation</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Automated</span>
                          </div>
                          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                            <span className="text-slate-700 dark:text-slate-300 font-medium">TDS Section 194Q & TCS 206C(1H)</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Compliant</span>
                          </div>
                          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                            <span className="text-slate-700 dark:text-slate-300 font-medium">B2B, B2C, SEZ & Export Tax Invoices</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Real-time QR</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Code Tab */}
                {activeTab === "code" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        Generated modern AL source code (Ready to deploy)
                      </span>
                      <button
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 text-xs font-semibold transition cursor-pointer"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCode ? "Copied" : "Copy Code"}</span>
                      </button>
                    </div>

                    <pre className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
                      <code>{selectedScenario.alCodeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Hero;
