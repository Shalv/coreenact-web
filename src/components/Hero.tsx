import React from "react";
import { ArrowRight, ArrowUpRight, Bot, BookOpen, FileCheck2, Layers, ShieldCheck, Award, ChevronRight, Workflow, BadgeCheck, Gauge, Compass } from "lucide-react";
import type { PageType } from "../types";
import { useSiteContent } from "../context/SiteContentContext";

interface HeroProps {
  onOpenCalculator?: () => void;
  onOpenContact: (interest?: string) => void;
  onSelectPage?: (page: PageType, sectionId?: string) => void;
  onOpenService?: (serviceId: string) => void;
  onOpenAddons?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onSelectPage, onOpenService, onOpenAddons }) => {
  const { cms } = useSiteContent();
  const hero = cms.hero;
  const scrollToSolutions = () => document.getElementById("latest-spotlights")?.scrollIntoView({ behavior: "smooth" });
  const quickTaskRoutes = [
    { Icon: Layers, onClick: () => onOpenAddons ? onOpenAddons() : scrollToSolutions() },
    { Icon: BookOpen, onClick: () => onOpenService ? onOpenService("nav-migration") : onOpenContact("NAV to Business Central Cloud Migration") },
    { Icon: Bot, onClick: () => onSelectPage ? onSelectPage("ai-agents") : onOpenContact("Microsoft Copilot & Autonomous Agents") },
    { Icon: FileCheck2, onClick: () => onOpenService ? onOpenService("india-localization") : onOpenContact("India GST & e-Invoicing Localization") },
    { Icon: ShieldCheck, onClick: () => onOpenService ? onOpenService("erp-audit") : onOpenContact("ERP Audit & Health Check") },
    { Icon: Award, onClick: () => onSelectPage ? onSelectPage("case-studies") : onOpenContact("Enterprise Case Studies") },
  ];
  const quickTasks = (hero.quickTasks || []).map((qt, idx) => ({ ...qt, ...quickTaskRoutes[idx % quickTaskRoutes.length] }));
  const steps = [
    { n: "01", Icon: Compass, title: "Understand the operation", body: "We map business processes, constraints and the outcomes your teams need from the technology." },
    { n: "02", Icon: Workflow, title: "Architect the right solution", body: "A clear delivery blueprint connects Business Central, data, integrations and automation." },
    { n: "03", Icon: BadgeCheck, title: "Implement with control", body: "Structured delivery, governed migration and role-based validation keep execution predictable." },
    { n: "04", Icon: Gauge, title: "Improve continuously", body: "Managed support, adoption and optimisation keep your digital core working as the business evolves." },
  ];

  return (
    <section id="hero" className="cx-home-hero text-left">
      <div className="cx-hero-stage">
        <div className="cx-hero-image" aria-hidden="true" />
        <div className="cx-hero-grain" aria-hidden="true" />
        <div className="cx-hero-inner">
          <div className="cx-hero-copy">
            <p className="cx-eyebrow"><span /> {hero.eyebrow || "MICROSOFT BUSINESS APPLICATIONS · ENTERPRISE TRANSFORMATION"}</p>
            <h1>{hero.headline || "Make your business systems work as one."}</h1>
            <p className="cx-hero-lede">{hero.subtitle || "We help ambitious organisations modernise operations with Microsoft Dynamics 365, intelligent automation and dependable managed services."}</p>
            <div className="cx-hero-actions">
              <button type="button" className="cx-button-primary" onClick={() => onOpenContact(hero.primaryCtaLabel || "Microsoft Dynamics 365 Business Central Architecture Review")}>
                {hero.primaryCtaLabel || "Talk to an ERP expert"} <ArrowUpRight size={17} />
              </button>
              <button type="button" className="cx-button-quiet" onClick={scrollToSolutions}>
                {hero.secondaryCtaLabel || "Explore our capabilities"} <ArrowRight size={16} />
              </button>
            </div>
            <div className="cx-hero-trust">
              <span>BUILT AROUND YOUR BUSINESS</span><i />
              <span>MICROSOFT TECHNOLOGY</span><i />
              <span>ACCOUNTABLE DELIVERY</span>
            </div>
          </div>
          <div className="cx-hero-visual">
            <div className="cx-visual-frame">
              <div className="cx-visual-kicker">THE CONNECTED ENTERPRISE</div>
              <div className="cx-orbit cx-orbit-one" /><div className="cx-orbit cx-orbit-two" />
              <div className="cx-core-node"><span>CORE</span><strong>ERP</strong><small>ONE DIGITAL CORE</small></div>
              <div className="cx-node cx-node-one"><Layers size={18}/><span>Business Central</span></div>
              <div className="cx-node cx-node-two"><Bot size={18}/><span>AI & Copilot</span></div>
              <div className="cx-node cx-node-three"><Workflow size={18}/><span>Power Platform</span></div>
              <div className="cx-node cx-node-four"><ShieldCheck size={18}/><span>Managed Services</span></div>
              <div className="cx-visual-foot"><span>01 — INTEGRATE</span><span>02 — AUTOMATE</span><span>03 — SCALE</span></div>
            </div>
          </div>
        </div>
        <div className="cx-hero-bottom">
          {(hero.stats || []).slice(0, 3).map((stat, idx) => (
            <div className="cx-stat" key={stat.label + idx}><strong>{stat.value}</strong><span>{stat.label}</span></div>
          ))}
          <div className="cx-stat cx-stat-note"><strong>One partner.</strong><span>From strategy to ongoing optimisation.</span></div>
        </div>
      </div>

      <div className="cx-quick-rail" aria-label="Explore Coreenact capabilities">
        {quickTasks.map((task, idx) => {
          const Icon = task.Icon;
          return <button key={task.label + idx} type="button" onClick={task.onClick}>
            <span className="cx-quick-icon"><Icon size={18}/></span>
            <span className="cx-quick-copy"><strong>{task.label}</strong><small>{task.detail}</small></span>
            <ArrowUpRight size={16} className="cx-quick-arrow"/>
          </button>;
        })}
      </div>

      <div className="cx-process-section">
        <div className="cx-process-heading">
          <div><p className="cx-eyebrow cx-eyebrow-dark"><span /> HOW WE DELIVER</p><h2>From business challenge<br/>to measurable change.</h2></div>
          <p>Technology transformation should feel deliberate, connected and accountable. Our delivery model brings the right expertise together at every step.</p>
        </div>
        <div className="cx-process-grid">
          {steps.map(({ n, Icon, title, body }) => <article className="cx-process-card" key={n}>
            <div className="cx-process-top"><span>{n}</span><Icon size={20}/></div>
            <h3>{title}</h3><p>{body}</p><div className="cx-process-line"><span/></div>
          </article>)}
        </div>
      </div>
    </section>
  );
};

export default Hero;
