import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "motion/react";
import {
  Phone,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PageType } from "../types";
import { COREENACT_CONTACT } from "../data/coreenactData";
import { MicrosoftLogo } from "./icons/MicrosoftIcons";
import { AddonItem } from "../data/addonsData";
import { MagneticButton } from "./premium/MagneticButton";
import { EASE, SPRING, useMotionReduced } from "../lib/motion";

interface NavbarProps {
  activePage?: PageType;
  onSelectPage?: (page: PageType, sectionId?: string) => void;
  onOpenContact: (initialInterest?: string) => void;
  onNavigate?: (sectionId: string) => void;
  onSelectAddon?: (addon: AddonItem) => void;
  onOpenChat?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage = "home",
  onSelectPage,
  onOpenContact,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduced = useMotionReduced();

  const handlePageClick = (page: PageType, sectionId?: string) => {
    if (typeof onSelectPage === "function") {
      onSelectPage(page, sectionId);
    } else if (typeof onNavigate === "function") {
      onNavigate(page);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: Array<{ id: PageType; label: string; shortLabel?: string }> = [
    { id: "home", label: "Home" },
    { id: "solutions", label: "Solutions" },
    { id: "services", label: "Services" },
    { id: "ai-agents", label: "AI & Agents", shortLabel: "AI Agents" },
    { id: "industries", label: "Industries" },
    { id: "about", label: "About Us", shortLabel: "About" },
    { id: "case-studies", label: "Case Studies" },
    { id: "resources", label: "Resources" },
    { id: "contact", label: "Contact" },
  ];

  // The drawer opens as a column of links rather than a slab: the panel grows,
  // then each link slides into place. Reduced motion keeps the geometry and
  // drops the travel.
  const drawer: Variants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: reduced ? 0 : 0.42,
        ease: EASE.glide,
        when: "beforeChildren",
        staggerChildren: reduced ? 0 : 0.04,
        delayChildren: reduced ? 0 : 0.06,
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: { duration: reduced ? 0 : 0.26, ease: EASE.exit },
    },
  };

  const drawerItem: Variants = {
    hidden: { opacity: reduced ? 1 : 0, x: reduced ? 0 : -14 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: reduced ? 0 : 0.34, ease: EASE.premium },
    },
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Bar - folds away so the navigation can own the viewport */}
      <motion.div
        initial={false}
        animate={{
          height: isScrolled ? 0 : "auto",
          opacity: isScrolled ? 0 : 1,
        }}
        transition={{ duration: reduced ? 0 : 0.45, ease: EASE.glide }}
        className={`overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-white dark:bg-[#070b16]/70 ${
          isScrolled ? "pointer-events-none" : ""
        }`}
      >
        <div className="max-w-[1480px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-1.5 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
            <span className="flex items-center gap-1.5 text-blue-700 dark:text-sky-400 font-bold whitespace-nowrap shrink-0">
              <MicrosoftLogo className="w-3.5 h-3.5 shrink-0" />
              <span>
                <span className="hidden sm:inline">Official </span>Microsoft Solutions Partner
              </span>
            </span>
            <span className="text-slate-400 dark:text-slate-700 hidden lg:inline">•</span>
            <span className="hidden lg:inline whitespace-nowrap">
              Enterprise Inquiries:{" "}
              <a
                href={`mailto:${COREENACT_CONTACT.email}`}
                className="text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-sky-400 font-mono font-bold transition whitespace-nowrap"
              >
                {COREENACT_CONTACT.email}
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
            <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-semibold text-[11px] text-violet-700 dark:text-violet-300 px-glass px-hairline whitespace-nowrap shrink-0">
              <Sparkles className="w-3 h-3 animate-float" />
              <span>AI &amp; Agents live</span>
            </span>
            <a
              href={`tel:+91${COREENACT_CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-1 text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-sky-400 font-mono font-bold transition whitespace-nowrap"
              title="Call Coreenact"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
              <span>{COREENACT_CONTACT.phone}</span>
            </a>
            <span className="text-slate-400 dark:text-slate-700 hidden sm:inline">•</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-700 dark:text-slate-300 font-medium whitespace-nowrap shrink-0">
              <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
              <span>Haryana &amp; Mississauga</span>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Main Navigation Bar. At rest it is just type on the white canvas. As
          soon as the visitor scrolls it condenses into a floating liquid-glass
          pill - the same element, morphing, so the transition reads as one
          object changing state rather than two bars swapping. */}
      <div
        className={`mx-auto max-w-[1480px] w-full px-2 sm:px-4 lg:px-6 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled ? "py-2" : "py-0"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 w-full border transition-[height,background-color,box-shadow,border-color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? "h-14 px-glass px-hairline rounded-full border-white/70 dark:border-slate-700/50 px-3 sm:px-4"
              : "h-16 sm:h-[4.5rem] rounded-full border-transparent bg-transparent px-4 sm:px-6 lg:px-8"
          }`}
        >
          {/* Official Attached Logo */}
          <motion.div
            role="link"
            tabIndex={0}
            aria-label="Coreenact home"
            whileHover={reduced ? undefined : { scale: 1.02 }}
            whileTap={reduced ? undefined : { scale: 0.98 }}
            transition={SPRING.snappy}
            onClick={() => handlePageClick("home")}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handlePageClick("home");
              }
            }}
            title="Coreenact - Microsoft Dynamics 365 Business Central Partner"
            className="flex items-center gap-2.5 cursor-pointer group shrink-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
          >
            <div className="flex items-center transition group-hover:opacity-90 dark:bg-white dark:px-2.5 dark:py-1 dark:rounded-lg dark:shadow-2xs shrink-0">
              <img
                src="/coreenact-logo-transparent.png"
                alt="Coreenact Solutions"
                className="h-8 sm:h-9 xl:h-10 w-auto object-contain shrink-0"
              />
            </div>
            {/* Official Attached Microsoft Solutions Partner Logo. It rides along
                where there is room for it: the small screens that show it are the
                ones with no links pill, and from 1536 the pill is wide enough to
                sit beside the full lockup. Between those widths the pill and the
                consultation button need the space. */}
            <div className="hidden sm:flex lg:hidden 2xl:flex items-center border-l border-slate-200 dark:border-slate-800 pl-2.5 sm:pl-3 shrink-0">
              <div className="flex items-center dark:bg-white dark:px-2.5 dark:py-1 dark:rounded-lg dark:shadow-2xs">
                <img
                  src="/Microsoft-Solutions-Partner.png"
                  alt="Microsoft Solutions Partner"
                  className="h-6 sm:h-7 xl:h-8 w-auto object-contain shrink-0"
                />
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation Links - one pill that travels with the current page.
              It starts at xl and is never allowed to shrink: at 1024 and 1280 a
              shrinkable pill with non-shrinking labels squeezed the labels out of
              its own box and laid "Contact" under the consultation button. Below
              xl the same links live in the drawer. */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 px-glass px-hairline p-1 rounded-full shadow-2xs shrink-0">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handlePageClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-2 2xl:px-3 py-1.5 rounded-full text-xs xl:text-[13px] font-semibold transition-colors duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-slate-700 hover:text-blue-700 dark:text-slate-200 dark:hover:text-sky-400"
                  }`}
                >
                  {isActive ? (
                    reduced ? (
                      <span className="absolute inset-0 rounded-full bg-blue-600" />
                    ) : (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={SPRING.snappy}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_10px_26px_-12px_rgba(37,99,235,0.85)]"
                      />
                    )
                  ) : null}
                  <span className="relative z-[1] hidden 2xl:inline whitespace-nowrap">{item.label}</span>
                  <span className="relative z-[1] 2xl:hidden whitespace-nowrap">{item.shortLabel || item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action CTA: Book Consultation */}
          <div className="hidden lg:flex items-center justify-end shrink-0">
            <MagneticButton
              tone="primary"
              pull={6}
              onClick={() => onOpenContact()}
              className="px-4 xl:px-5 py-2 rounded-xl font-bold text-xs xl:text-[13px] text-white whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0 opacity-80" />
              <span className="whitespace-nowrap">Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </MagneticButton>
          </div>

          {/* Mobile/Tablet Menu Control. Open until the links pill has room, which
              is where the drawer hands over. */}
          <div className="flex xl:hidden items-center shrink-0">
            <motion.button
              whileTap={reduced ? undefined : { scale: 0.92 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-xl px-glass px-hairline text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileMenuOpen ? "close" : "open"}
                  initial={reduced ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduced ? undefined : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE.glide }}
                  className="block"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer - links arrive as a cascade rather than a block */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={drawer}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="xl:hidden overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-white/92 dark:bg-[#070b16]/92 backdrop-blur-2xl px-5 text-left shadow-[0_30px_70px_-40px_rgba(15,23,42,0.65)] max-h-[calc(100vh-6rem)]"
          >
            <div className="py-5 space-y-3">
              <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-16rem)]">
                {navItems.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      variants={drawerItem}
                      onClick={() => handlePageClick(item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between cursor-pointer transition-colors duration-300 ${
                        isActive
                          ? "text-white bg-gradient-to-r from-blue-600/95 to-indigo-600/90 shadow-[0_14px_30px_-18px_rgba(37,99,235,0.9)] font-bold"
                          : "text-slate-800 dark:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-900/70"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-400"}`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <MagneticButton
                  tone="primary"
                  pull={0}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full py-2.5 rounded-xl font-bold text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 opacity-80" />
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>

                <div className="pt-1">
                  <a
                    href={`tel:+91${COREENACT_CONTACT.phoneRaw}`}
                    className="w-full py-2 px-3 rounded-xl px-glass px-hairline text-slate-800 dark:text-slate-200 font-mono font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
                    <span>{COREENACT_CONTACT.phone}</span>
                  </a>
                </div>

                <div className="pt-2 flex flex-col items-center justify-center gap-1.5 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center dark:bg-white dark:px-2.5 dark:py-1 dark:rounded-lg">
                    <img
                      src="/Microsoft-Solutions-Partner.png"
                      alt="Microsoft Solutions Partner"
                      className="h-6 w-auto object-contain"
                    />
                  </div>
                  <div className="text-[11px] text-slate-500 text-center">
                    Offices: Haryana, India • Mississauga, Canada
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
