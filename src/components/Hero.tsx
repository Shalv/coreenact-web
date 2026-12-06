import React from "react";
import { ArrowRight, ArrowUpRight, Bot, BookOpen, FileCheck2, Layers, ShieldCheck, Award, Workflow, BadgeCheck, Gauge, Compass, Activity, Database, Cloud, Sparkles, Network, Terminal, CheckCircle2 } from "lucide-react";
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
    { n: "01", Icon: Compass, title: "Discover & align", body: "Understand the operating model, data landscape and business outcomes that matter." },
    { n: "02", Icon: Network, title: "Connect the enterprise", body: "Unify ERP, CRM, people, platforms and information through a coherent digital architecture." },
    { n: "03", Icon: BadgeCheck, title: "Modernise with control", body: "Migrate, integrate and automate with governed delivery and measurable checkpoints." },
    { n: "04", Icon: Gauge, title: "Optimise continuously", body: "Use AI, analytics and managed services to improve performance as the business evolves." },
  ];

  return (
    <section id="hero" className="cx-home-hero cx-datacore-hero text-left">
      <div className="cx-hero-stage">
        <div className="cx-hero-image" aria-hidden="true" />
        <div className="cx-hero-grain" aria-hidden="true" />
        <div className="cx-hero-inner">
          <div className="cx-hero-copy">
            <p className="cx-eyebrow"><span /> DIGITAL TRANSFORMATION · MICROSOFT BUSINESS APPLICATIONS</p>
            <h1>{hero.headline || "Transform complexity into connected business."}</h1>
            <p className="cx-hero-lede">{hero.subtitle || "Coreenact connects your enterprise systems, data and people with Dynamics 365, AI and intelligent automation — turning fragmented operations into one adaptive digital business."}</p>
            <div className="cx-hero-actions">
              <button type="button" className="cx-button-primary" onClick={() => onOpenContact(hero.primaryCtaLabel || "Digital Transformation Consultation")}>
                {hero.primaryCtaLabel || "Start your transformation"} <ArrowUpRight size={17} />
              </button>
              <button type="button" className="cx-button-quiet" onClick={scrollToSolutions}>
                {hero.secondaryCtaLabel || "Explore our capabilities"} <ArrowRight size={16} />
              </button>
            </div>
            <div className="cx-hero-trust">
              <span>STRATEGY TO EXECUTION</span><i />
              <span>CONNECTED SYSTEMS</span><i />
              <span>INTELLIGENCE AT SCALE</span>
            </div>
          </div>
          <div className="cx-hero-visual">
            <div className="cx-dc-window">
              <div className="cx-dc-window-bar">
                <div className="cx-dc-dots"><i/><i/><i/></div>
                <span>COREENACT / TRANSFORMATION LAYER</span>
                <span className="cx-dc-live"><b/> LIVE ARCHITECTURE</span>
              </div>
              <div className="cx-dc-workspace">
                <div className="cx-dc-sidebar">
                  <span className="cx-dc-side-label">PLATFORM</span>
                  <span className="active"><Layers size={14}/> Enterprise core</span>
                  <span><Database size={14}/> Data fabric</span>
                  <span><Workflow size={14}/> Automation</span>
                  <span><Sparkles size={14}/> Intelligence</span>
                  <span><Activity size={14}/> Insights</span>
                  <div className="cx-dc-side-status"><b/> SYSTEMS CONNECTED <strong>98.6%</strong></div>
                </div>
                <div className="cx-dc-main">
                  <div className="cx-dc-main-head"><div><small>ENTERPRISE OVERVIEW / 001</small><strong>Your business, connected.</strong></div><span>● ALL SYSTEMS OPERATIONAL</span></div>
                  <div className="cx-dc-flow">
                    <div className="cx-dc-source"><span><Database size={15}/></span><b>BUSINESS DATA</b><small>One trusted foundation</small></div>
                    <div className="cx-dc-connect"><i/><i/><i/></div>
                    <div className="cx-dc-hub"><span><Network size={21}/></span><b>DIGITAL CORE</b><small>Dynamics 365</small></div>
                    <div className="cx-dc-connect"><i/><i/><i/></div>
                    <div className="cx-dc-output"><span><Cloud size={15}/></span><b>CONNECTED APPS</b><small>Teams · CRM · ERP</small></div>
                  </div>
                  <div className="cx-dc-modules">
                    <div><Layers size={15}/><span><b>Business Central</b><small>Finance & operations</small></span><CheckCircle2 size={13}/></div>
                    <div><Bot size={15}/><span><b>AI & Copilot</b><small>Intelligent decisions</small></span><CheckCircle2 size={13}/></div>
                    <div><Workflow size={15}/><span><b>Power Platform</b><small>Apps & automation</small></span><CheckCircle2 size={13}/></div>
                  </div>
                  <div className="cx-dc-terminal"><span><Terminal size={12}/> TRANSFORMATION STATUS</span><code><b>✓</b> Data connected&nbsp;&nbsp; <b>✓</b> Workflows automated&nbsp;&nbsp; <b>✓</b> Insights enabled</code></div>
                </div>
              </div>
              <div className="cx-dc-window-foot"><span>COREENACT DIGITAL FRAMEWORK</span><span>INTEGRATE <i/> AUTOMATE <i/> INTELLIGENCE <i/> SCALE</span></div>
            </div>
          </div>
        </div>
        <div className="cx-hero-bottom">
          {(hero.stats || []).slice(0, 3).map((stat, idx) => (
            <div className="cx-stat" key={stat.label + idx}><strong>{stat.value}</strong><span>{stat.label}</span></div>
          ))}
          <div className="cx-stat cx-stat-note"><strong>One connected enterprise.</strong><span>From strategy and modernisation to continuous improvement.</span></div>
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

      <div className="cx-process-section cx-dc-process">
        <div className="cx-process-heading">
          <div><p className="cx-eyebrow cx-eyebrow-dark"><span /> THE TRANSFORMATION FRAMEWORK</p><h2>One connected foundation.<br/>A smarter way to operate.</h2></div>
          <p>Digital transformation is more than replacing software. We connect processes, platforms and intelligence around the way your business needs to work.</p>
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
