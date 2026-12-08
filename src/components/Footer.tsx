import React, { useState, useEffect } from "react";
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import { COREENACT_CONTACT } from "../data/coreenactData";
import { PageType } from "../types";
import { MicrosoftLogo } from "./icons/MicrosoftIcons";
import { useSiteContent } from "../context/SiteContentContext";
import { safeAssetUrl } from "../data/siteDefaults";

interface FooterProps {
  /** A page name or a catalog detail path such as /services/erp-audit. */
  onNavigate?: (target: PageType | string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { cms } = useSiteContent();
  const [istTime, setIstTime] = useState<string>("");
  const [estTime, setEstTime] = useState<string>("");
  const logoSrc = safeAssetUrl(cms.branding.logoUrl, "/coreenact-logo-transparent.png");
  const phone = cms.contact.phone || COREENACT_CONTACT.phone;
  const phoneRaw = cms.contact.phoneRaw || COREENACT_CONTACT.phoneRaw;
  const email = cms.contact.email || COREENACT_CONTACT.email;
  const whatsappUrl = safeAssetUrl(cms.contact.whatsappUrl, COREENACT_CONTACT.whatsappUrl);

  useEffect(() => {
    const updateClocks = () => {
      try {
        const now = new Date();
        setIstTime(
          now.toLocaleTimeString("en-US", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        );
        setEstTime(
          now.toLocaleTimeString("en-US", {
            timeZone: "America/Toronto",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        );
      } catch {
        setIstTime("IST");
        setEstTime("EST");
      }
    };

    updateClocks();
    const interval = setInterval(updateClocks, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleLink = (page: PageType | string, hash?: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-[#f7fafb] dark:bg-[#03131c] text-left text-slate-600 dark:text-slate-300">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Discovery Row */}
        <div className="py-12 sm:py-14 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-brand)] dark:text-sky-300">
              <MicrosoftLogo className="w-4 h-4 shrink-0" />
              <span>{cms.footer.eyebrow}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-heading [text-wrap:balance]">
              {cms.footer.headline}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {cms.footer.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLink("contact")}
              className="px-5 py-3 rounded-lg bg-[var(--color-brand)] hover:opacity-90 text-white font-semibold text-sm inline-flex items-center gap-2 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <span>{cms.footer.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
              <a
                href={`tel:+91${phoneRaw}`}
                className="inline-flex items-center gap-1.5 font-mono font-medium hover:text-[var(--color-brand)] dark:hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 font-mono font-medium hover:text-[var(--color-brand)] dark:hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{email}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Clean 5-Column Directory */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 border-b border-slate-200 dark:border-slate-800">
          {/* Col 1: Brand & Socials */}
          <div className="space-y-4 lg:col-span-1">
            <div
              onClick={() => handleLink("home")}
              className="inline-flex cursor-pointer items-center dark:bg-white dark:px-2.5 dark:py-1 dark:rounded-lg"
              title={cms.branding.siteTitle}
            >
              <img
                src={logoSrc}
                alt={cms.branding.companyName}
                className="h-8 w-auto object-contain"
              />
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {cms.contact.tagline || "Architecting the intelligent digital core with Microsoft Dynamics 365 Business Central, cloud ERP migrations, and industry add-ons."}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={safeAssetUrl(cms.contact.socials.linkedin, COREENACT_CONTACT.socials.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 hover:text-[#0a66c2] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={safeAssetUrl(cms.contact.socials.x, COREENACT_CONTACT.socials.x)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={safeAssetUrl(cms.contact.socials.instagram, COREENACT_CONTACT.socials.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 hover:text-[#e4405f] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href={safeAssetUrl(cms.contact.socials.youtube, COREENACT_CONTACT.socials.youtube)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 hover:text-[#ff0000] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Products & Business Central */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
              Products &amp; Business Central
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  onClick={() => handleLink("/services/erp-consulting")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Dynamics 365 Business Central
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/services/nav-migration")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Dynamics NAV to BC Cloud Cutover
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/solutions/run-transform")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Dynamics 365 Finance &amp; Supply Chain
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/solutions/data-ai-insights")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Microsoft Fabric &amp; BC Analytics
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("ai-agents")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Copilot Studio &amp; AI Agents
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("solutions", "#addons")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  BC Add-on Suite (9 Modules)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Lifecycle Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
              Lifecycle Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  onClick={() => handleLink("/services/erp-audit")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Business Central Health &amp; Code Audit
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/services/india-localization")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  India GST, TDS &amp; e-Invoicing
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/services/managed-services")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  24/7 Managed Care &amp; SLA Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/solutions/security-governance")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Zero-Trust Security &amp; Entra ID
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/solutions/infrastructure-cloud")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Hybrid Azure Cloud &amp; NOC
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("digital-marketing")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  B2B Digital Growth &amp; GEO
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Industry Blueprints */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
              Industry Blueprints
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  onClick={() => handleLink("/industries/manufacturing")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Manufacturing &amp; Shop Floor
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/industries/distribution")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  FMCG &amp; Wholesale Distribution
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/industries/retail")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Retail &amp; Omnichannel Commerce
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/industries/education")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Higher Education &amp; EdCore LMS
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/industries/professional-services")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Professional Services &amp; Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("/industries/healthcare")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Healthcare &amp; Statutory Labs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Learn & Why Coreenact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
              Learn &amp; Why Coreenact
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  onClick={() => handleLink("resources")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Business Central Release Waves
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("about")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  5-Phase Cutover Methodology
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("case-studies")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Customer Outcomes &amp; Proof
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("about")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Microsoft Solutions Partner CoE
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink("contact")}
                  className="hover:text-[#093c56] dark:hover:text-white transition text-left cursor-pointer"
                >
                  Schedule Architecture Workshop
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Global Hubs & Compliance Line */}
        <div className="py-6 border-b border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 text-[var(--color-brand)] dark:text-sky-300 shrink-0 mt-0.5" />
            <span>
              <strong className="text-slate-800 dark:text-slate-200">India Engineering CoE ({istTime || "IST"}):</strong>{" "}
              {cms.contact.addressIndia || COREENACT_CONTACT.addressIndia}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 text-[var(--color-brand)] dark:text-sky-300 shrink-0 mt-0.5" />
            <span>
              <strong className="text-slate-800 dark:text-slate-200">Canada Practice Hub ({estTime || "EST"}):</strong>{" "}
              {cms.contact.addressCanada || COREENACT_CONTACT.addressCanada}
            </span>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} {cms.footer.copyrightName || "Coreenact Solutions Pvt. Ltd."} All rights reserved.</span>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">·</span>
            <span>{cms.footer.locationTag}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-slate-500 text-xs">
              <button
                onClick={() => handleLink("privacy-policy")}
                className="hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                Privacy &amp; Data
              </button>
              <span>·</span>
              <button
                onClick={() => handleLink("terms-and-conditions")}
                className="hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <span>·</span>
              <button
                onClick={() => handleLink("data-deletion")}
                className="hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                Data Deletion
              </button>
              <span>·</span>
              <button
                onClick={() => handleLink("contact")}
                className="hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                Support SLA
              </button>
              <span>·</span>
              <button
                onClick={() => handleLink("admin")}
                className="hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                Site Admin
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[var(--color-brand)] dark:hover:text-white transition-colors cursor-pointer"
              title="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
