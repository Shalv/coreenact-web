import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "motion/react";
import {
  Phone,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { PageType } from "../types";
import { COREENACT_CONTACT } from "../data/coreenactData";
import { AddonItem } from "../data/addonsData";
import { EASE, useMotionReduced } from "../lib/motion";
import { navMenuFor, type NavAction, type NavLeaf, type NavMenu } from "../lib/navMenus";
import { industryPath, servicePath, solutionPath } from "../routes";
import { useSiteContent } from "../context/SiteContentContext";
import { safeAssetUrl } from "../data/siteDefaults";

interface NavbarProps {
  activePage?: PageType;
  onSelectPage?: (page: PageType, sectionId?: string) => void;
  onOpenContact: (initialInterest?: string) => void;
  onNavigate?: (sectionId: string) => void;
  onSelectAddon?: (addon: AddonItem) => void;
  onOpenChat?: () => void;
  /** Runs one row from a dropdown. App owns routing, so it decides what each means. */
  onNavAction?: (action: NavAction) => void;
}

const navItems: Array<{ id: PageType; label: string; shortLabel?: string }> = [
  { id: "home", label: "Home" },
  { id: "solutions", label: "Products & BC", shortLabel: "Products" },
  { id: "services", label: "Services" },
  { id: "ai-agents", label: "AI & Copilot", shortLabel: "Copilot" },
  { id: "industries", label: "Industries" },
  { id: "about", label: "Why Coreenact", shortLabel: "Why Us" },
  { id: "case-studies", label: "Customers" },
  { id: "resources", label: "Learn" },
  { id: "contact", label: "Contact" },
];

const MenuLinkRow: React.FC<{ leaf: NavLeaf; onPick: (action: NavAction) => void }> = ({
  leaf,
  onPick,
}) => {
  const href = leaf.action.kind === "href" ? leaf.action.href : undefined;
  const className =
    "flex flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left cursor-pointer outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-blue-500/60 hover:bg-slate-50 dark:hover:bg-slate-800/70";
  const body = (
    <>
      <span className="text-[13px] leading-snug font-medium text-slate-900 dark:text-slate-100">
        {leaf.label}
      </span>
      {leaf.hint ? (
        <span className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
          {leaf.hint}
        </span>
      ) : null}
    </>
  );

  return href ? (
    <a href={href} className={className} onClick={() => onPick(leaf.action)}>
      {body}
    </a>
  ) : (
    <button type="button" className={className} onClick={() => onPick(leaf.action)}>
      {body}
    </button>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  activePage = "home",
  onSelectPage,
  onOpenContact,
  onNavigate,
  onNavAction,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduced = useMotionReduced();
  const { cms } = useSiteContent();
  const logoSrc = safeAssetUrl(cms.branding.logoUrl, "/coreenact-logo-transparent.png");
  const partnerLogoSrc = safeAssetUrl(
    cms.branding.partnerLogoUrl,
    "/Microsoft-Solutions-Partner.png"
  );

  const handlePageClick = (page: PageType, sectionId?: string) => {
    if (typeof onSelectPage === "function") {
      onSelectPage(page, sectionId);
    } else if (typeof onNavigate === "function") {
      onNavigate(page);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [openMenu, setOpenMenu] = useState<PageType | null>(null);
  const [openAccordion, setOpenAccordion] = useState<PageType | null>(null);
  const closeTimer = useRef<number | null>(null);

  const holdMenu = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const releaseMenu = () => {
    holdMenu();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  useEffect(() => holdMenu, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [activePage]);

  const runAction = (action: NavAction) => {
    setOpenMenu(null);
    setOpenAccordion(null);
    setMobileMenuOpen(false);
    if (onNavAction) {
      onNavAction(action);
      return;
    }
    if (action.kind === "page") {
      handlePageClick(action.page, action.sectionId);
      return;
    }
    if (action.kind === "enquiry") {
      onOpenContact(action.interest);
      return;
    }
    if (action.kind === "href") {
      window.location.href = action.href;
      return;
    }
    if (typeof onNavigate !== "function") return;
    if (action.kind === "solution") onNavigate(solutionPath(action.id));
    else if (action.kind === "service") onNavigate(servicePath(action.id));
    else if (action.kind === "industry") onNavigate(industryPath(action.id));
    else onNavigate("case-studies");
  };

  const panelSizeClass = (menu: NavMenu) =>
    `${menu.columns === 2 ? "w-[36rem]" : "w-[17rem]"} max-w-[calc(100vw-2.5rem)]`;

  const panelGridClass = (menu: NavMenu) =>
    `grid gap-0.5 ${menu.columns === 2 ? "grid-cols-2" : "grid-cols-1"}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const drawer: Variants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: reduced ? 0 : 0.3,
        ease: EASE.glide,
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: { duration: reduced ? 0 : 0.2, ease: EASE.exit },
    },
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${
        isScrolled
          ? "border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#03131c]/95"
          : "border-slate-200/60 bg-white/95 backdrop-blur-sm dark:border-slate-800/60 dark:bg-[#03131c]/95"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1480px] w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <div
          role="link"
          tabIndex={0}
          aria-label={`${cms.branding.companyName} home`}
          onClick={() => handlePageClick("home")}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              handlePageClick("home");
            }
          }}
          title={cms.branding.siteTitle}
          className="flex items-center gap-3 cursor-pointer group shrink-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        >
          <div className="flex items-center dark:bg-white dark:px-2 dark:py-0.5 dark:rounded-md shrink-0">
            <img
              src={logoSrc}
              alt={cms.branding.companyName}
              className="h-7 sm:h-8 w-auto object-contain shrink-0"
            />
          </div>
          {cms.branding.showPartnerLogo && partnerLogoSrc && (
            <div className="hidden 2xl:flex items-center border-l border-slate-200 dark:border-slate-800 pl-3 shrink-0">
              <div className="flex items-center dark:bg-white dark:px-2 dark:py-0.5 dark:rounded-md">
                <img
                  src={partnerLogoSrc}
                  alt="Microsoft Solutions Partner"
                  className="h-6 w-auto object-contain shrink-0"
                />
              </div>
            </div>
          )}
        </div>

        {/* Clean Single-Row Text Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1 2xl:gap-2 shrink-0">
          {navItems.map((item, index) => {
            const isActive = activePage === item.id;
            const menu = navMenuFor(item.id);
            const isOpen = openMenu === item.id;
            const opensRight = index < Math.ceil(navItems.length / 2);
            return (
              <div
                key={item.id}
                className="relative shrink-0"
                onMouseEnter={() => {
                  holdMenu();
                  if (menu) setOpenMenu(item.id);
                }}
                onMouseLeave={releaseMenu}
                onFocus={() => {
                  holdMenu();
                  if (menu) setOpenMenu(item.id);
                }}
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(event.relatedTarget as Node | null)
                  ) {
                    releaseMenu();
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && isOpen) setOpenMenu(null);
                }}
              >
                <button
                  onClick={() => handlePageClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  aria-haspopup={menu ? "true" : undefined}
                  aria-expanded={menu ? isOpen : undefined}
                  aria-controls={menu ? `nav-menu-${item.id}` : undefined}
                  className={`relative px-2.5 py-2 text-[13px] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1 ${
                    isActive
                      ? "font-semibold text-[var(--color-brand)] dark:text-white"
                      : "font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  <span className="hidden 2xl:inline whitespace-nowrap">{item.label}</span>
                  <span className="2xl:hidden whitespace-nowrap">{item.shortLabel || item.label}</span>
                  {menu ? (
                    <ChevronDown
                      className={`w-3 h-3 shrink-0 opacity-50 transition-transform duration-200 ${
                        isOpen ? "rotate-180 opacity-90" : ""
                      }`}
                    />
                  ) : null}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-[var(--color-brand)] dark:bg-sky-300"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {menu && isOpen && (
                    <motion.div
                      initial={reduced ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0 : 0.16, ease: EASE.glide }}
                      id={`nav-menu-${item.id}`}
                      role="group"
                      aria-label={`${item.label} sections`}
                      onMouseEnter={holdMenu}
                      onMouseLeave={releaseMenu}
                      className={`absolute top-full z-50 pt-2 ${
                        opensRight ? "left-0" : "right-0"
                      }`}
                    >
                      <div
                        className={`${panelSizeClass(
                          menu
                        )} rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 shadow-sm`}
                      >
                        <div className={panelGridClass(menu)}>
                          {menu.links.map((leaf) => (
                            <MenuLinkRow key={leaf.label} leaf={leaf} onPick={runAction} />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Quiet Header Action */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenContact("Architecture Discovery")}
            className="rounded-lg bg-[var(--color-brand)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
          >
            {cms.branding.headerCtaLabel || "Schedule Review"}
          </button>
        </div>

        {/* Mobile Menu Control */}
        <div className="flex xl:hidden items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              if (mobileMenuOpen) setOpenAccordion(null);
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={drawer}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="xl:hidden overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#03131c] px-5 text-left max-h-[calc(100vh-4rem)]"
          >
            <div className="py-4 space-y-3">
              <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-14rem)]">
                {navItems.map((item) => {
                  const isActive = activePage === item.id;
                  const menu = navMenuFor(item.id);
                  const isExpanded = openAccordion === item.id;
                  return (
                    <div key={item.id}>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handlePageClick(item.id)}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex-1 min-w-0 text-left px-3.5 py-2.5 rounded-lg text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                            isActive
                              ? "bg-slate-100 text-[#093c56] dark:bg-slate-800 dark:text-white font-semibold"
                              : "font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        </button>

                        {menu ? (
                          <button
                            type="button"
                            onClick={() =>
                              setOpenAccordion(isExpanded ? null : item.id)
                            }
                            aria-expanded={isExpanded}
                            aria-controls={`nav-drawer-${item.id}`}
                            aria-label={`${isExpanded ? "Hide" : "Show"} ${item.label} sections`}
                            className="p-2.5 rounded-lg shrink-0 cursor-pointer text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        ) : null}
                      </div>

                      <AnimatePresence initial={false}>
                        {menu && isExpanded && (
                          <motion.div
                            key="sections"
                            id={`nav-drawer-${item.id}`}
                            initial={reduced ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={reduced ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: reduced ? 0 : 0.2, ease: EASE.glide }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 pl-3 pr-1 pt-1 pb-2 space-y-0.5 border-l border-slate-200 dark:border-slate-800">
                              {menu.links.map((leaf) => (
                                <MenuLinkRow
                                  key={leaf.label}
                                  leaf={leaf}
                                  onPick={runAction}
                                />
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full py-2.5 px-4 rounded-lg bg-[var(--color-brand)] hover:opacity-90 text-white font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-opacity"
                >
                  <span>{cms.branding.headerCtaLabel || "Schedule Architecture Review"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <a
                    href={`tel:+91${cms.contact.phoneRaw || COREENACT_CONTACT.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-mono font-medium text-slate-700 dark:text-slate-300"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--color-brand)] dark:text-sky-400" />
                    <span>{cms.contact.phone || COREENACT_CONTACT.phone}</span>
                  </a>
                  <span>Haryana · Mississauga</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
