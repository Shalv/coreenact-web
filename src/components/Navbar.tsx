import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "motion/react";
import {
  Phone,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { PageType } from "../types";
import { COREENACT_CONTACT } from "../data/coreenactData";
import { MicrosoftLogo } from "./icons/MicrosoftIcons";
import { AddonItem } from "../data/addonsData";
import { MagneticButton } from "./premium/MagneticButton";
import { EASE, SPRING, useMotionReduced } from "../lib/motion";
import { navMenuFor, type NavAction, type NavLeaf, type NavMenu } from "../lib/navMenus";
import { industryPath, servicePath, solutionPath } from "../routes";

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
  { id: "solutions", label: "Solutions" },
  { id: "services", label: "Services" },
  { id: "ai-agents", label: "AI & Agents", shortLabel: "AI Agents" },
  { id: "industries", label: "Industries" },
  { id: "about", label: "About Us", shortLabel: "About" },
  { id: "case-studies", label: "Case Studies" },
  { id: "resources", label: "Resources" },
  { id: "contact", label: "Contact" },
];

/**
 * One row inside a dropdown.
 *
 * Defined at module scope on purpose: a component declared inside Navbar would
 * be a new component type on every render, so React would unmount and remount
 * every row - and the keyboard focus a visitor just tabbed into would be lost
 * the moment anything else on the page re-rendered.
 */
const MenuLinkRow: React.FC<{ leaf: NavLeaf; onPick: (action: NavAction) => void }> = ({
  leaf,
  onPick,
}) => {
  const href = leaf.action.kind === "href" ? leaf.action.href : undefined;
  const className =
    "flex flex-col items-start gap-0.5 rounded-xl px-3 py-2 text-left cursor-pointer outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-blue-500/60 hover:bg-slate-100/90 dark:hover:bg-slate-800/70";
  const body = (
    <>
      <span className="text-[13px] leading-snug font-semibold text-slate-800 dark:text-slate-100">
        {leaf.label}
      </span>
      {leaf.hint ? (
        <span className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
          {leaf.hint}
        </span>
      ) : null}
    </>
  );

  // tel: and mailto: rows stay real anchors, so the browser and screen readers
  // get the actual destination instead of a button that pretends to be one.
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

  const handlePageClick = (page: PageType, sectionId?: string) => {
    if (typeof onSelectPage === "function") {
      onSelectPage(page, sectionId);
    } else if (typeof onNavigate === "function") {
      onNavigate(page);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* --- Dropdown menus ------------------------------------------------------
     A row in these panels is a real destination: a catalog page, a section that
     exists in the DOM, or an enquiry the form already understands. Panels open
     on hover and on keyboard focus, and a short close delay lets the pointer
     cross the gap between the button and the panel without the menu vanishing
     under it. Escape closes and leaves focus on the button that opened it. */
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

  // A new page means the pointer may still be parked over the item that opened
  // the panel, so the panel must not survive the navigation it caused.
  useEffect(() => {
    setOpenMenu(null);
  }, [activePage]);

  const runAction = (action: NavAction) => {
    setOpenMenu(null);
    setOpenAccordion(null);
    // The drawer covers the whole viewport on a phone, so taking a row out of it
    // means the visitor is done with the drawer.
    setMobileMenuOpen(false);
    if (onNavAction) {
      onNavAction(action);
      return;
    }
    // Without the host wired up, fall back to the props that do exist. App's
    // navigate handler already understands catalog detail paths, so the same
    // rows still land on the same pages instead of quietly doing nothing.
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

  /* A panel is only two columns wide when the menu has enough rows that one
     column would reach further down the page than the header can hold. The
     width is capped against the viewport so a narrow laptop never gets a panel
     it has to scroll sideways to read. */
  const panelSizeClass = (menu: NavMenu) =>
    `${menu.columns === 2 ? "w-[37rem]" : "w-[17.5rem]"} max-w-[calc(100vw-2.5rem)]`;

  const panelGridClass = (menu: NavMenu) =>
    `grid gap-0.5 ${menu.columns === 2 ? "grid-cols-2" : "grid-cols-1"}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  /* The homepage fold is the one band on the site that stands on a dark ground,
     and at rest the header sits directly over it. Rather than give the bar a
     fourth palette, it wears the `dark` class while it is there: every surface
     in it - the utility strip, the logo chips, the frosted links pill, the drawer -
     already carries the dark rules the design system defines, and the class is
     what switches them on. Scrolling past 20px takes the class off, because by
     then the bar has condensed into a frosted pill over white body copy and the
     fold is behind it. */
  const darkFold = activePage === "home" && !isScrolled;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${darkFold ? "dark" : ""}`}>
      {/* Top Utility Bar - folds away so the navigation can own the viewport */}
      <motion.div
        initial={false}
        animate={{
          height: isScrolled ? 0 : "auto",
          opacity: isScrolled ? 0 : 1,
        }}
        transition={{ duration: reduced ? 0 : 0.45, ease: EASE.glide }}
        className={`overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-white dark:bg-[#03131c]/70 ${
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
          soon as the visitor scrolls it condenses into a floating frosted pill -
          the same element, morphing, so the transition reads as one object
          changing state rather than two bars swapping. Frost rather than the
          lighter glass on purpose: at that moment the bar is over body copy and
          imagery, and it is the one surface that has to hold the nav labels and
          the logo at contrast while the page moves underneath it.

          The gutter is the one every section on every route already uses, and
          the bar itself carries no padding at rest, so the logo, the links and
          the live-chat button stand on the same left and right edges as the
          headline and the bands below. When the pill forms it keeps its own
          inside padding - a rounded bar cannot have type sitting on its curve -
          and that inset is what animates as the bar condenses. */}
      <div
        className={`mx-auto max-w-[1480px] w-full px-4 sm:px-6 lg:px-8 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled ? "py-2" : "py-0"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 w-full transition-[height,background-color,box-shadow,border-color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? "h-14 border px-frost px-hairline rounded-full border-white/70 dark:border-slate-700/50 px-3 sm:px-4"
              : "h-16 sm:h-[4.5rem] rounded-full px-0"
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
                sit beside the full lockup. Between those widths the links pill
                needs the space. */}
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
              its own box and laid "Contact" past the right-hand edge of the bar. Below
              xl the same links live in the drawer.
              Each label also opens a panel of what is inside that page. The panel
              belongs to its own item and hangs to whichever side has room, so the
              pill keeps its shape while the items at either end of the bar cannot
              push a wide panel off the screen. The rail itself is frosted rather
              than plain glass - it is the one object that is always over moving
              content, so it gets the heavier veil, the wider blur and an edge that
              keeps its rounded shape against whatever sits behind it. */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 px-frost px-hairline p-1 rounded-full shrink-0">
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
                    className={`relative px-1.5 2xl:px-3 py-1.5 rounded-full text-xs xl:text-[13px] font-semibold transition-colors duration-300 cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-0.5 ${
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
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_10px_26px_-12px_rgba(76, 114, 132,0.85)]"
                        />
                      )
                    ) : null}
                    <span className="relative z-[1] hidden 2xl:inline whitespace-nowrap">{item.label}</span>
                    <span className="relative z-[1] 2xl:hidden whitespace-nowrap">{item.shortLabel || item.label}</span>
                    {menu ? (
                      <ChevronDown
                        className={`relative z-[1] w-2.5 h-2.5 shrink-0 opacity-60 transition-transform duration-300 ${
                          isOpen ? "rotate-180 opacity-100" : ""
                        }`}
                      />
                    ) : null}
                  </button>

                  <AnimatePresence>
                    {menu && isOpen && (
                      <motion.div
                        initial={reduced ? false : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: reduced ? 0 : 0.22, ease: EASE.glide }}
                        id={`nav-menu-${item.id}`}
                        role="group"
                        aria-label={`${item.label} sections`}
                        onMouseEnter={holdMenu}
                        onMouseLeave={releaseMenu}
                        className={`absolute top-full z-50 pt-3 ${
                          opensRight ? "left-0" : "right-0"
                        }`}
                      >
                        {/* A solid card, not a fifth glass surface. The panel lays
                            itself over body copy, so a translucent, blurred sheet
                            would let the words underneath show through and leave
                            each label sitting against whatever happened to be
                            behind the page it opened on. */}
                        <div
                          className={`${panelSizeClass(
                            menu
                          )} rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 shadow-[0_26px_54px_-30px_rgba(3, 19, 28,0.38)]`}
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

          {/* The header carries navigation only. The enquiry itself stays
              reachable from here through the Contact menu's "Book a
              Consultation" row, which opens the same form, and the drawer keeps
              its own button for the small screens. */}

          {/* Mobile/Tablet Menu Control. Open until the links pill has room, which
              is where the drawer hands over. */}
          <div className="flex xl:hidden items-center shrink-0">
            <motion.button
              whileTap={reduced ? undefined : { scale: 0.92 }}
              onClick={() => {
                // Folding the drawer away also folds the accordions inside it, so
                // reopening it starts from the list of pages rather than from a
                // panel the visitor left open last time.
                if (mobileMenuOpen) setOpenAccordion(null);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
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
            className="xl:hidden overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-white/92 dark:bg-[#03131c]/92 backdrop-blur-2xl px-5 text-left shadow-[0_30px_70px_-40px_rgba(3, 19, 28,0.65)] max-h-[calc(100vh-6rem)]"
          >
            <div className="py-5 space-y-3">
              <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-16rem)]">
                {navItems.map((item) => {
                  const isActive = activePage === item.id;
                  const menu = navMenuFor(item.id);
                  const isExpanded = openAccordion === item.id;
                  return (
                    <div key={item.id}>
                      <div className="flex items-center gap-1">
                        <motion.button
                          variants={drawerItem}
                          onClick={() => handlePageClick(item.id)}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex-1 min-w-0 text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors duration-300 ${
                            isActive
                              ? "text-white bg-gradient-to-r from-blue-600/95 to-indigo-600/90 shadow-[0_14px_30px_-18px_rgba(76, 114, 132,0.9)] font-bold"
                              : "text-slate-800 dark:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-900/70"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActive ? "text-white" : "text-slate-400"
                            }`}
                          />
                        </motion.button>

                        {/* A phone has no hover, so the section list gets its own
                            control beside the page link instead of replacing it:
                            tapping the name still goes to the page itself. */}
                        {menu ? (
                          <motion.button
                            variants={drawerItem}
                            onClick={() =>
                              setOpenAccordion(isExpanded ? null : item.id)
                            }
                            aria-expanded={isExpanded}
                            aria-controls={`nav-drawer-${item.id}`}
                            aria-label={`${isExpanded ? "Hide" : "Show"} ${item.label} sections`}
                            className={`p-2.5 rounded-xl shrink-0 cursor-pointer transition-colors duration-300 ${
                              isExpanded
                                ? "bg-slate-200/80 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                                : "bg-slate-100/70 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-300 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </motion.button>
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
                            transition={{ duration: reduced ? 0 : 0.28, ease: EASE.glide }}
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
