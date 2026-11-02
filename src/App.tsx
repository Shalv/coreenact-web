import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SolutionsGrid } from "./components/SolutionsGrid";
import { CaseStudies } from "./components/CaseStudies";
import { GlobalHubs } from "./components/GlobalHubs";
import { TechStackShowcase } from "./components/TechStackShowcase";
import { Footer } from "./components/Footer";
import { DiscoveryCtaBand } from "./components/DiscoveryCtaBand";
import { ContactModal } from "./components/ContactModal";
import { AddonsSuiteSection } from "./components/AddonsSuiteSection";
import { AddonDetailModal } from "./components/AddonDetailModal";
import { AddonsDrawer } from "./components/AddonsDrawer";
import { AddonItem, ADDONS_LIST } from "./data/addonsData";
import { PageType } from "./types";
import {
  Route,
  ADDONS_PATH,
  NOT_FOUND_TITLE,
  PAGE_DESCRIPTIONS,
  PAGE_TITLES,
  addonPath,
  aiTopicPath,
  enquiryPath,
  industryPath,
  initialPageFromLocation,
  isCatalogPath,
  isPageName,
  pageForRoute,
  pagePath,
  routeFromLocation,
  routeKey,
  servicePath,
  solutionPath,
} from "./routes";
import { NotFoundPage } from "./components/NotFoundPage";
import { setPageMeta, setNoIndex } from "./lib/seo";
import type { NavAction } from "./lib/navMenus";
import { PremiumBackdrop } from "./components/premium/PremiumBackdrop";
import { ScrollProgress } from "./components/premium/ScrollProgress";
import { CursorGlow } from "./components/premium/CursorGlow";
import { PageTransition } from "./components/premium/PageTransition";
import { LogoMarquee } from "./components/premium/LogoMarquee";
import { usePointerSpotlight, useScrollReveal } from "./lib/useScrollReveal";
import { installRevealFailsafe } from "./lib/revealFailsafe";
import {
  ArrowLeft,
  Briefcase,
  Factory,
  Info,
  Mail,
  ChevronRight,
  Layers,
  TrendingUp,
  Sparkles,
  BookOpen,
} from "lucide-react";
import {
  COREENACT_CONTACT,
  INDUSTRIES_CATALOG,
  SERVICES_CATALOG,
  SOLUTION_PILLARS,
} from "./data/coreenactData";
import { findSolutionItem, SOLUTION_ITEMS } from "./data/solutionsMeta";
import { MicrosoftAppBadge } from "./components/icons/MicrosoftIcons";
import consultantConsultingImg from "./assets/images/indian_d365_consultant_1790050307568.jpg";
import industryOpsCardImg from "./assets/images/indian_industry_ops_1790050360620.jpg";
import globalConsultingTeamImg from "./assets/images/enterprise_consulting_team_1790047798645.jpg";
import agenticAiImg from "./assets/images/agentic_ai_orchestration_1790754514111.jpg";

/*
 * Route-level chunks. Now that the address decides what renders, everything that
 * is not the landing view is fetched on demand instead of being parsed before
 * first paint: the sub-pages, the ROI calculator and the two chat surfaces
 * (which pull in react-markdown) all leave the initial bundle. Components above
 * the fold on home stay eager so the hero never waits on a second request.
 */
const ServicesPage = lazy(() =>
  import("./components/ServicesPage").then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import("./components/ServiceDetailPage").then((m) => ({ default: m.ServiceDetailPage }))
);
const SolutionDetailPage = lazy(() =>
  import("./components/SolutionDetailPage").then((m) => ({ default: m.SolutionDetailPage }))
);
const SolutionItemDetailPage = lazy(() =>
  import("./components/SolutionItemDetailPage").then((m) => ({
    default: m.SolutionItemDetailPage,
  }))
);
const IndustryDetailPage = lazy(() =>
  import("./components/IndustryDetailPage").then((m) => ({ default: m.IndustryDetailPage }))
);
const CopilotTopicPage = lazy(() =>
  import("./components/CopilotTopicPage").then((m) => ({ default: m.CopilotTopicPage }))
);
const IndustriesPage = lazy(() =>
  import("./components/IndustriesPage").then((m) => ({ default: m.IndustriesPage }))
);
const AboutPage = lazy(() =>
  import("./components/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import("./components/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import("./components/PrivacyPolicyPage").then((m) => ({
    default: m.PrivacyPolicyPage,
  }))
);
const RoiCalculator = lazy(() =>
  import("./components/RoiCalculator").then((m) => ({ default: m.RoiCalculator }))
);
const AiAgentsPage = lazy(() =>
  import("./components/AiAgentsPage").then((m) => ({ default: m.AiAgentsPage }))
);
const ResourcesPage = lazy(() =>
  import("./components/ResourcesPage").then((m) => ({ default: m.ResourcesPage }))
);
const DigitalMarketingSection = lazy(() =>
  import("./components/DigitalMarketingSection").then((m) => ({
    default: m.DigitalMarketingSection,
  }))
);
const WhatsAppLiveChatWidget = lazy(() =>
  import("./components/WhatsAppLiveChatWidget").then((m) => ({
    default: m.WhatsAppLiveChatWidget,
  }))
);
const ConsultantReplyPortal = lazy(() =>
  import("./components/ConsultantReplyPortal").then((m) => ({
    default: m.ConsultantReplyPortal,
  }))
);

/**
 * Reserves roughly the height of a page while its chunk arrives. Lighthouse
 * measured CLS at 0 on this site; a zero-height fallback would turn that into a
 * jump, so the placeholder is sized rather than empty.
 */
const PageSkeleton = () => (
  <div
    className="flex min-h-[70vh] items-center justify-center"
    role="status"
    aria-live="polite"
    aria-label="Loading page"
  >
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 dark:border-slate-800 dark:border-t-sky-400" />
  </div>
);

export default function App() {
  // The URL is the single source of truth for what is on screen. route is parsed
  // from window.location on boot, so a deep link or a refresh renders exactly what
  // the address asks for. pageBehind keeps the underlying page visible while an
  // overlay route (/addons/:id, /enquiry) sits on top of it.
  const [route, setRoute] = useState<Route>(() => routeFromLocation());
  const [pageBehind, setPageBehind] = useState<PageType>(initialPageFromLocation);
  const [historyStack, setHistoryStack] = useState<PageType[]>(() => {
    const page = initialPageFromLocation();
    return page === "home" ? ["home"] : ["home", page];
  });
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);
  const [replySessionId, setReplySessionId] = useState<string | null>(null);
  const [contactInterest, setContactInterest] = useState<string>("Dynamics 365 Business Central");
  /**
   * Which engagement the navigation asked the case-studies band to show. The
   * sequence number makes each ask a distinct object, so asking for the same
   * client twice still moves the selector back even after the visitor changed
   * it by hand in between.
   */
  const [caseFocus, setCaseFocus] = useState<{ id: string; seq: number } | null>(null);
  const caseSeq = useRef(0);
  const lastScrolledPath = useRef<string | null>(routeKey(route));
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  // Motion is applied from the shell rather than from each page: everything
  // below the fold is revealed as it arrives, and hovered cards get a
  // pointer-tracked glow. Both are no-ops under reduced motion.
  useScrollReveal(mainRef);
  useScrollReveal(footerRef);
  usePointerSpotlight();

  // A scroll reveal only lands if the observer gets to report back. It does not
  // in a backgrounded tab, a print pass or a saved snapshot, so anything still
  // holding its entrance at that point is released rather than left blank.
  useEffect(() => {
    installRevealFailsafe();
  }, []);

  // Everything below is derived from the route rather than stored alongside it,
  // so no view can ever disagree with the address bar.
  const currentPage: PageType = pageForRoute(route) ?? pageBehind;
  const selectedAddon =
    route.kind === "addon"
      ? ADDONS_LIST.find((addon) => addon.id === route.id) ?? null
      : null;
  // Catalog detail routes look their record up here. A slug the catalog does not
  // have is a genuine not-found page rather than a page rendered from nothing.
  const selectedService =
    route.kind === "service"
      ? SERVICES_CATALOG.find((service) => service.id === route.id) ?? null
      : null;
  const selectedPillar =
    route.kind === "solution"
      ? SOLUTION_PILLARS.find((pillar) => pillar.id === route.id) ?? null
      : null;
  // /solutions/:slug carries two families: a pillar, or one capability item that
  // is not a pillar. Only the second lookup runs once the first has missed.
  const selectedItemEntry =
    route.kind === "solution" && !selectedPillar ? findSolutionItem(route.id) : null;
  const selectedIndustry =
    route.kind === "industry"
      ? INDUSTRIES_CATALOG.find((industry) => industry.id === route.id) ?? null
      : null;
  const detailTitle =
    selectedService?.title ??
    selectedPillar?.title ??
    selectedItemEntry?.item.name ??
    selectedIndustry?.name ??
    null;
  // The same record that names the detail page also supplies its meta
  // description, so a shared link previews with the practice's own summary
  // rather than the site-wide tagline.
  const detailDescription =
    selectedService?.description ??
    selectedPillar?.description ??
    selectedItemEntry?.item.description ??
    selectedIndustry?.tagline ??
    null;
  const isAddonDetailOpen = selectedAddon !== null;
  const isAddonsDrawerOpen = route.kind === "addons";
  const isContactOpen = route.kind === "enquiry";
  const isNotFound =
    route.kind === "unknown" ||
    (route.kind === "addon" && !selectedAddon) ||
    (route.kind === "service" && !selectedService) ||
    (route.kind === "solution" && !selectedPillar && !selectedItemEntry) ||
    (route.kind === "industry" && !selectedIndustry);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const session = params.get("replySession") || params.get("reply");
      if (session) {
        setReplySessionId(session);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener("gmp-quota-exceeded", handleQuotaExceeded);
    return () => window.removeEventListener("gmp-quota-exceeded", handleQuotaExceeded);
  }, []);

  // Back and forward now walk real paths, so popstate only has to re-read the
  // address and let the derived state fall out of it.
  useEffect(() => {
    const handlePopState = () => applyRoute(routeFromLocation());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (isNotFound) {
      document.title = NOT_FOUND_TITLE;
      // A miss should not be indexed, and the tag has to be lifted the moment a
      // real page renders in the same document.
      setPageMeta({ title: NOT_FOUND_TITLE, path: "/", description: "This page does not exist on coreenact.com." });
      setNoIndex(true);
      return;
    }
    setNoIndex(false);
    // The AI topic page titles itself: its catalogue stays out of this bundle, so
    // App cannot name the record and must not overwrite what the page set.
    if (route.kind === "aiTopic") return;
    // A practice page carries its own name so a shared link reads correctly in a
    // tab, instead of every detail page claiming to be "Services".
    const title = detailTitle ? `${detailTitle} | Coreenact` : PAGE_TITLES[currentPage];
    setPageMeta({
      title,
      description: detailDescription ?? PAGE_DESCRIPTIONS[currentPage],
      // Overlays (/addons/<id>, /enquiry) are views on a page rather than pages,
      // so their metadata rolls up to the page underneath them.
      path: routeKey(route) ?? pagePath(currentPage),
    });
    // Keyed on the route rather than the page so two detail pages of the same
    // catalog still re-title when only the slug changed.
  }, [currentPage, detailTitle, detailDescription, isNotFound, route]);

  /**
   * /services/digital-marketing names a practice that already owns a full page.
   * pageForRoute renders that page straight away; this only canonicalises the
   * address so the URL bar matches what is on screen.
   */
  useEffect(() => {
    if (route.kind !== "redirect") return;
    try {
      window.history.replaceState({ page: pageForRoute(route) }, "", route.to);
    } catch {}
  }, [route]);

  /** Adopt a route as view state, keeping the in-app trail for the breadcrumb. */
  const applyRoute = (next: Route) => {
    setRoute(next);
    const page = pageForRoute(next);
    if (!page) return;
    setPageBehind(page);
    setHistoryStack((prev) => {
      if (prev[prev.length - 1] === page) return prev;
      const idx = prev.lastIndexOf(page);
      return idx !== -1 ? prev.slice(0, idx + 1) : [...prev, page];
    });
    // Detail pages are documents of their own, so each one opens at the top; the
    // scroll itself happens in the effect below, once the new document exists.
  };

  /**
   * A page change has to land the visitor at the top of the page they asked for.
   * Doing this inside applyRoute cannot work: every page is lazy, so at that
   * instant the browser is still looking at the page being navigated away from,
   * and a smooth scroll started there animates against the old document's height.
   * A footer link into a long page therefore stalled hundreds of pixels down
   * (measured at scrollY 8868 of 9288 on /privacy-policy). Running after the
   * commit, with an instant jump, measures against the right document.
   */
  useEffect(() => {
    const key = routeKey(route);
    if (!key || lastScrolledPath.current === key) return;
    lastScrolledPath.current = key;
    window.scrollTo(0, 0);
  }, [route]);

  const pushRoute = (url: string, state: Record<string, unknown>) => {
    try {
      window.history.pushState(state, "", url);
    } catch {}
    applyRoute(routeFromLocation());
  };

  const replaceRoute = (url: string, state: Record<string, unknown>) => {
    try {
      window.history.replaceState(state, "", url);
    } catch {}
    applyRoute(routeFromLocation());
  };

  const scrollToSection = (sectionId: string): boolean => {
    const el = document.getElementById(sectionId);
    if (!el) return false;
    const yOffset = -100;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
    return true;
  };

  const formatPageTitle = (page: PageType): string => {
    switch (page) {
      case "home":
        return "Home";
      case "solutions":
        return "Solutions";
      case "services":
        return "Services";
      case "ai-agents":
        return "AI & Agents";
      case "digital-marketing":
        return "Digital Marketing";
      case "industries":
        return "Industries";
      case "about":
        return "About Us";
      case "case-studies":
        return "Case Studies";
      case "resources":
        return "Resources";
      case "contact":
        return "Contact Us";
      default:
        return (page as string).replace("-", " ");
    }
  };

  const handleOpenContact = (interest?: string) => {
    if (interest) {
      setContactInterest(interest);
    }
    pushRoute(enquiryPath(interest), { overlay: "enquiry" });
  };

  /**
   * Opening an overlay pushes a history entry, so closing pops it and the URL
   * falls back to the page underneath. Arriving at an overlay path directly has
   * nothing underneath in history, so rewrite the address instead of leaving the
   * site behind.
   */
  const closeOverlay = () => {
    if (window.history.state?.overlay) {
      window.history.back();
    } else {
      replaceRoute(pagePath(pageBehind), { page: pageBehind });
    }
  };

  const handleSelectAddon = (addon: AddonItem) => {
    pushRoute(addonPath(addon.id), { overlay: "addon" });
  };

  const openAddonsDrawer = () => {
    pushRoute(ADDONS_PATH, { overlay: "addons" });
  };

  /** Catalog detail pages are real pages, so they are pushed, not overlaid. */
  const handleOpenService = (id: string) => {
    pushRoute(servicePath(id), { page: "services" });
  };

  const handleOpenSolution = (id: string) => {
    pushRoute(solutionPath(id), { page: "solutions" });
  };

  /** Capability items live in the same namespace as their pillar. */
  const handleOpenSolutionItem = (slug: string) => {
    pushRoute(solutionPath(slug), { page: "solutions" });
  };

  const handleOpenIndustry = (id: string) => {
    pushRoute(industryPath(id), { page: "industries" });
  };

  const handleOpenTopic = (id: string) => {
    pushRoute(aiTopicPath(id), { page: "ai-agents" });
  };

  const handleSelectPage = (page: PageType, sectionId?: string) => {
    // Leaving the page drops any engagement the navigation had asked to show, so
    // the band does not reopen on a client the visitor was never looking for.
    setCaseFocus(null);
    if (page === currentPage && route.kind === "page") {
      if (sectionId) {
        setTimeout(() => {
          scrollToSection(sectionId);
        }, 50);
      }
      return;
    }
    // applyRoute owns the scroll-to-top whenever the page actually changes.
    pushRoute(pagePath(page), { page });
    if (sectionId) {
      /* The target only exists once the new page has mounted, and a lazy page is
         not mounted at all until its chunk arrives - on a first visit that takes
         longer than any fixed delay can guess. So ask for the element until it
         shows up, then stop: the visitor is already on the right page, and yanking
         the scroll somewhere else two seconds later would be worse than a missed
         anchor. */
      const deadline = Date.now() + 2500;
      const attempt = () => {
        if (scrollToSection(sectionId)) return;
        if (Date.now() >= deadline) return;
        window.setTimeout(attempt, 120);
      };
      window.setTimeout(attempt, 60);
    }
  };

  const handleGoBack = () => {
    if (historyStack.length > 1) {
      const newStack = [...historyStack];
      newStack.pop(); // Remove current page
      const prevPage = newStack[newStack.length - 1] || "home";
      setHistoryStack(newStack);
      replaceRoute(pagePath(prevPage), { page: prevPage });
    } else {
      handleSelectPage("home");
    }
  };

  const previousPage: PageType =
    historyStack.length > 1 ? historyStack[historyStack.length - 2] : "home";

  const handleNavigate = (target: string) => {
    // A catalog detail path is a page of its own, not an anchor to scroll to.
    if (isCatalogPath(target)) {
      pushRoute(target, { page: currentPage });
      return;
    }

    // Anything that names a route is a page change.
    if (isPageName(target)) {
      handleSelectPage(target);
      return;
    }

    // If target is calculator or estimator, navigate to contact page #calculator
    if (target === "calculator" || target === "estimator" || target === "#estimator") {
      handleSelectPage("contact", "calculator");
      return;
    }

    // Otherwise it is a section id that lives on the home page.
    if (currentPage !== "home") {
      handleSelectPage("home");
      setTimeout(() => {
        scrollToSection(target);
      }, 100);
    } else {
      scrollToSection(target);
    }
  };

  /**
   * One row taken from a navigation dropdown. Every case here reuses a handler
   * the app already had, which is what makes the menus safe to add: a row cannot
   * promise a destination the site does not have, because it is the same call the
   * page itself would make.
   */
  const handleNavAction = (action: NavAction) => {
    switch (action.kind) {
      case "page":
        handleSelectPage(action.page, action.sectionId);
        break;
      case "solution":
        handleOpenSolution(action.id);
        break;
      case "service":
        handleOpenService(action.id);
        break;
      case "industry":
        handleOpenIndustry(action.id);
        break;
      case "case": {
        caseSeq.current += 1;
        const request = { id: action.id, seq: caseSeq.current };
        if (currentPage === "case-studies") {
          // The band is already in the document: move its selector and take the
          // visitor down to it.
          setCaseFocus(request);
          setTimeout(() => scrollToSection("case-studies"), 50);
        } else {
          // handleSelectPage clears the focus first, so this write has to come
          // after it to survive the commit.
          handleSelectPage("case-studies");
          setCaseFocus(request);
        }
        break;
      }
      case "enquiry":
        handleOpenContact(action.interest);
        break;
      case "href":
        window.location.href = action.href;
        break;
    }
  };

  const handleGroundLocation = (cityName: string) => {
    if (currentPage === "home") {
      const el = document.getElementById("maps");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    if (currentPage === "contact") {
      const el = document.getElementById("office-directions-map");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    handleSelectPage("contact", "office-directions-map");
  };

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      {/* One animated space behind every route, instead of decoration repeated
          per section. Sits at -z-10 with the root surface made transparent. */}
      <PremiumBackdrop />
      <ScrollProgress />
      <CursorGlow />

      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{" "}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{" "}
            for instructions to update your account.
          </span>
        </div>
      )}
      {/* Top Navigation Header */}
      <Navbar
        activePage={currentPage}
        onSelectPage={handleSelectPage}
        onOpenContact={handleOpenContact}
        onNavigate={handleNavigate}
        onSelectAddon={handleSelectAddon}
        onNavAction={handleNavAction}
      />

      {/* Page Breadcrumb / Bar for Subpages */}
      {currentPage !== "home" && (
        <div className="pt-48 sm:pt-40 pb-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
            <div className="flex items-center gap-2.5 sm:gap-3 text-slate-500 dark:text-slate-400 min-w-0">
              <button
                onClick={handleGoBack}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-sky-400 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 font-semibold transition-all shadow-2xs cursor-pointer shrink-0"
                title={previousPage ? `Back to ${formatPageTitle(previousPage)}` : "Go back"}
                aria-label={previousPage ? `Back to ${formatPageTitle(previousPage)}` : "Go back"}
              >
                <ArrowLeft className="w-4 h-4 text-blue-600 dark:text-sky-400 group-hover:-translate-x-0.5 transition-transform shrink-0" />
                <span>Back</span>
                {previousPage && previousPage !== "home" && (
                  <span className="hidden sm:inline text-xs font-normal text-slate-400 dark:text-slate-500">
                    to {formatPageTitle(previousPage)}
                  </span>
                )}
              </button>

              <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>

              <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <button
                  onClick={() => handleSelectPage("home")}
                  className="hover:text-blue-600 dark:hover:text-sky-400 font-medium cursor-pointer transition"
                >
                  Home
                </button>
                {previousPage && previousPage !== "home" && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />
                    <button
                      onClick={() => handleSelectPage(previousPage)}
                      className="hover:text-blue-600 dark:hover:text-sky-400 font-medium cursor-pointer transition"
                    >
                      {formatPageTitle(previousPage)}
                    </button>
                  </>
                )}
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />
                {detailTitle ? (
                  // The catalog becomes a crumb you can click back out of.
                  <button
                    onClick={() => handleSelectPage(currentPage)}
                    className="hover:text-blue-600 dark:hover:text-sky-400 font-medium cursor-pointer transition"
                  >
                    {formatPageTitle(currentPage)}
                  </button>
                ) : (
                  <span className="text-blue-700 dark:text-sky-400 font-bold capitalize font-mono text-sm truncate">
                    {formatPageTitle(currentPage)}
                  </span>
                )}
                {selectedItemEntry && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />
                    <button
                      onClick={() => handleOpenSolution(selectedItemEntry.pillar.id)}
                      className="hover:text-blue-600 dark:hover:text-sky-400 font-medium cursor-pointer transition"
                    >
                      {selectedItemEntry.pillar.title}
                    </button>
                  </>
                )}
                {detailTitle && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />
                    <span className="text-blue-700 dark:text-sky-400 font-bold font-mono text-sm truncate">
                      {detailTitle}
                    </span>
                  </>
                )}
              </div>

              <span className="sm:hidden text-blue-700 dark:text-sky-400 font-bold capitalize font-mono text-xs truncate">
                {detailTitle ?? formatPageTitle(currentPage)}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-3.5 shrink-0">
              <button
                onClick={() => handleOpenContact()}
                className="hidden sm:inline text-sm text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 font-medium cursor-pointer"
              >
                Book D365 Consultation
              </button>
              <button
                onClick={() => handleSelectPage("contact")}
                className="px-3.5 sm:px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition cursor-pointer whitespace-nowrap"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic View Switcher */}
      <main ref={mainRef} className="relative z-[1] flex-grow">
      <PageTransition routeKey={routeKey(route) ?? currentPage}>
      <Suspense fallback={<PageSkeleton />}>
        {/* An address that matches no route replaces the page instead of
            stacking on top of it, so a stale link never shows home content
            underneath a not-found message. */}
        {isNotFound ? (
          <NotFoundPage pathname={window.location.pathname} onNavigate={handleSelectPage} />
        ) : (
          <>
        {currentPage === "home" && (
          <>
            {/* 1. Hero Section */}
            <Hero
              onOpenCalculator={() => handleNavigate("calculator")}
              onOpenContact={() => handleOpenContact()}
            />

            {/* Logo wall. It lands after the Blueprint studio section, so it
                reads as evidence following the demo rather than a second ticker
                stacked on the certified-practices belt inside the hero. */}
            <LogoMarquee />

            {/* Quick Portal Cards mirroring Coreenact main navigation */}
            <div className="py-12 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0b0f19]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
                {/* 1. Services Catalog Card */}
                <div
                  onClick={() => handleSelectPage("services")}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300 cursor-pointer group text-left overflow-hidden flex flex-col h-full"
                >
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
                    <img
                      src={consultantConsultingImg}
                      alt="Coreenact Microsoft Dynamics 365 Business Central Practice Consultant"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <MicrosoftAppBadge app="business-central" />
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-bold">
                      <span>D365 & NAV Migrations</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 shadow-sm">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition">
                        Full-Lifecycle Services
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Business Central ERP Consulting, NAV cutovers, India GST localization & 24/7 SLAs.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-bold text-blue-600 dark:text-sky-400">
                      <span>Explore Service Offerings</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </div>
                  </div>
                </div>

                {/* AI & Autonomous Agents Card */}
                <div
                  onClick={() => handleSelectPage("ai-agents")}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:border-sky-500/50 dark:hover:border-sky-500/50 transition-all duration-300 cursor-pointer group text-left overflow-hidden flex flex-col h-full"
                >
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
                    <img
                      src={agenticAiImg}
                      alt="Agentic AI, Microsoft Copilot and Autonomous ERP Agents"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <MicrosoftAppBadge app="copilot" />
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-bold">
                      <span>Copilot 101 & Studio</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center mb-3 shadow-sm">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
                        AI & Agents
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Microsoft Copilot 101 guide, Copilot Studio, autonomous ERP agents & Graph grounding.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-bold text-sky-600 dark:text-sky-400">
                      <span>Explore AI & Agents</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </div>
                  </div>
                </div>

                {/* 2. Industry Blueprints Card */}
                <div
                  onClick={() => handleSelectPage("industries")}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group text-left overflow-hidden flex flex-col h-full"
                >
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
                    <img
                      src={industryOpsCardImg}
                      alt="Manufacturing and discrete engineering operations with Business Central"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <MicrosoftAppBadge app="power-bi" />
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-bold">
                      <span>Industry Frameworks</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3 shadow-sm">
                        <Factory className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                        Industry Solutions
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Manufacturing, FMCG, Retail, EdCore education ERP, and cold-chain supply.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <span>View Industry Modules</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </div>
                  </div>
                </div>

                {/* 3. About Coreenact Card */}
                <div
                  onClick={() => handleSelectPage("about")}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-all duration-300 cursor-pointer group text-left overflow-hidden flex flex-col h-full"
                >
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
                    <img
                      src={globalConsultingTeamImg}
                      alt="Coreenact Microsoft enterprise consulting team in executive session"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <MicrosoftAppBadge app="partner" />
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-bold">
                      <span>15+ Years NAV Mastery</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-3 shadow-sm">
                        <Info className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                        About Coreenact
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        5-phase delivery framework, Microsoft partner competencies, and verified track record.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-bold text-purple-600 dark:text-purple-400">
                      <span>Our Story & Methodology</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </div>
                  </div>
                </div>

                {/* 4. Resources & Release Wave Roadmap Card */}
                <div
                  onClick={() => handleSelectPage("resources")}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300 cursor-pointer group text-left overflow-hidden flex flex-col h-full"
                >
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
                      alt="Microsoft Dynamics 365 Business Central Documentation & Release Roadmap"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <MicrosoftAppBadge app="business-central" />
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-bold">
                      <span>Release Waves & Docs</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 shadow-sm">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition">
                        Resources & Updates
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Official Microsoft documentation, India GST guides, MB-800 & live release wave roadmaps.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-bold text-blue-600 dark:text-sky-400">
                      <span>Explore Resources Hub</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </div>
                  </div>
                </div>

                {/* 5. Contact & Hubs Card */}
                <div
                  onClick={() => handleSelectPage("contact")}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:border-amber-500/50 dark:hover:border-amber-500/50 transition-all duration-300 cursor-pointer group text-left overflow-hidden flex flex-col h-full"
                >
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                      alt="Coreenact Lead Microsoft Solutions Architect & Global Delivery Hub"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <MicrosoftAppBadge app="azure" />
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-bold">
                      <span>Haryana & Mississauga</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-3 shadow-sm">
                        <Mail className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                        Contact & Hubs
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Direct consultation with certified architects. Offices in Haryana & Mississauga.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-bold text-amber-600 dark:text-amber-400">
                      <span>Reach Advisory Team</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Enterprise Solutions & EdCore */}
            <SolutionsGrid
              onSelectSolution={() => handleOpenContact()}
              onOpenContact={() => handleOpenContact()}
              onOpenPillar={handleOpenSolution}
              onOpenItem={handleOpenSolutionItem}
              excludePillarIds={["scale-localize", "secure-govern"]}
            />

            {/* 3b. Interactive Real Microsoft Technology Stack Showcase */}
            <TechStackShowcase onOpenContact={() => handleOpenContact()} />

            {/* 7. Global Hubs & Delivery Centers */}
            <GlobalHubs
              onGroundLocation={handleGroundLocation}
              onOpenContact={() => handleOpenContact()}
            />

            {/* 8. Discovery call band - the last conversion point before the footer */}
            <DiscoveryCtaBand onOpenContact={handleOpenContact} />
          </>
        )}

        {currentPage === "digital-marketing" && (
          <div className="pt-8">
            <DigitalMarketingSection
              isStandalonePage={true}
              onBack={handleGoBack}
              onBackHome={handleGoBack}
              onOpenContact={handleOpenContact}
              onOpenTopic={handleOpenTopic}
            />
          </div>
        )}

        {currentPage === "ai-agents" && route.kind === "page" && (
          <div className="pt-4">
            <AiAgentsPage
              onOpenContact={handleOpenContact}
              onOpenTopic={handleOpenTopic}
              onOpenDigitalMarketing={() => handleSelectPage("digital-marketing")}
            />
          </div>
        )}

        {route.kind === "aiTopic" && (
          <CopilotTopicPage
            topicId={route.id}
            onOpenContact={handleOpenContact}
            onBack={() => handleSelectPage("ai-agents")}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {/* The catalog list only renders for its own address; a detail slug
            replaces it rather than stacking underneath it. */}
        {currentPage === "services" && route.kind === "page" && (
          <ServicesPage
            onOpenContact={() => handleOpenContact()}
            onNavigateDigitalMarketing={() => handleSelectPage("digital-marketing")}
            onOpenService={handleOpenService}
          />
        )}

        {selectedService && (
          <ServiceDetailPage
            service={selectedService}
            siblings={SERVICES_CATALOG.filter((svc) => svc.id !== selectedService.id)}
            onOpenContact={handleOpenContact}
            onBack={() => handleSelectPage("services")}
            onOpenService={handleOpenService}
          />
        )}

        {currentPage === "industries" && route.kind === "page" && (
          <IndustriesPage
            onOpenContact={() => handleOpenContact()}
            onOpenIndustry={handleOpenIndustry}
          />
        )}

        {selectedIndustry && (
          <IndustryDetailPage
            industry={selectedIndustry}
            siblings={INDUSTRIES_CATALOG.filter(
              (other) => other.id !== selectedIndustry.id
            )}
            onOpenContact={handleOpenContact}
            onBack={() => handleSelectPage("industries")}
            onOpenIndustry={handleOpenIndustry}
          />
        )}

        {currentPage === "resources" && (
          <ResourcesPage
            onOpenContact={handleOpenContact}
            onNavigateTab={handleNavigate}
          />
        )}

        {currentPage === "about" && (
          <>
            <AboutPage
              onOpenContact={() => handleOpenContact()}
              onGroundLocation={handleGroundLocation}
            />

            {/* The engagements moved off the landing page and in here, where they
                answer the question the page raises: who has actually been through
                this delivery framework. The standalone /case-studies route still
                renders the same band for the footer and for saved links. */}
            <CaseStudies onOpenContact={() => handleOpenContact()} />
          </>
        )}

        {currentPage === "privacy-policy" && (
          <PrivacyPolicyPage onOpenContact={() => handleOpenContact()} />
        )}

        {currentPage === "contact" && (
          <>
            <ContactPage
              onGroundLocation={handleGroundLocation}
            />
            <RoiCalculator
              onOpenContact={(interest) =>
                handleOpenContact(interest || "Dynamics 365 Business Central Licensing & ROI")
              }
            />
          </>
        )}

        {currentPage === "solutions" && route.kind === "page" && (
          <div className="pt-8">
            <SolutionsGrid
              onSelectSolution={() => handleOpenContact()}
              onOpenContact={() => handleOpenContact()}
              onOpenPillar={handleOpenSolution}
              onOpenItem={handleOpenSolutionItem}
            />

            {/* The add-on suite lives here rather than on the landing page: it is
                a list of products, and the pillar grid above is what gives it a
                frame. Reachable from the Solutions dropdown and the footer as
                /solutions, addons. */}
            <AddonsSuiteSection
              onSelectAddon={handleSelectAddon}
              onOpenConsultation={(addonName) => handleOpenContact(addonName)}
            />
          </div>
        )}

        {selectedPillar && (
          <SolutionDetailPage
            pillar={selectedPillar}
            siblings={SOLUTION_PILLARS.filter((other) => other.id !== selectedPillar.id)}
            onOpenContact={handleOpenContact}
            onBack={() => handleSelectPage("solutions")}
            onOpenSolution={handleOpenSolution}
            onOpenItem={handleOpenSolutionItem}
          />
        )}

        {selectedItemEntry && (
          <SolutionItemDetailPage
            entry={selectedItemEntry}
            siblings={SOLUTION_ITEMS.filter(
              (other) =>
                other.pillar.id === selectedItemEntry.pillar.id &&
                other.slug !== selectedItemEntry.slug
            )}
            onOpenContact={handleOpenContact}
            onOpenPillar={handleOpenSolution}
            onOpenItem={handleOpenSolutionItem}
          />
        )}

        {currentPage === "case-studies" && (
          <div className="pt-8 pb-16">
            <CaseStudies
              onOpenContact={() => handleOpenContact()}
              focusRequest={caseFocus}
            />
          </div>
        )}
          </>
        )}
      </Suspense>
      </PageTransition>
      </main>

      {/* Footer reveal belt. The footer sits outside main, so it gets its own
          scan root - otherwise its columns would arrive as a block while every
          section above them staggered. */}
      <div ref={footerRef}>
        <Footer
          onNavigate={handleNavigate}
        />
      </div>

      {/* Floating Action Button for Add-on Suite */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={openAddonsDrawer}
          className="p-3 sm:px-4 sm:py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 shadow-md transition-all duration-150 flex items-center gap-3 cursor-pointer border border-slate-700/50 dark:border-slate-200"
          title="Explore Microsoft Dynamics 365 Business Central Add-ons"
        >
          <div className="w-7 h-7 rounded-lg bg-[#005a9e] text-white flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="font-bold text-xs leading-tight flex items-center gap-1.5">
              <span>BC Add-on Suite</span>
              <span className="text-[10px] bg-[#005a9e]/20 text-[#005a9e] dark:bg-blue-100 dark:text-blue-800 px-1.5 py-0.5 rounded font-mono font-medium">
                9 Modules
              </span>
            </div>
            <div className="text-[10px] text-slate-400 dark:text-slate-600 font-mono mt-0.5 leading-none">
              Dynamics 365 BC Extensions
            </div>
          </div>
        </button>
      </div>

      {/* WhatsApp Real-Time Live Chat with Consultant (+91 84487 96169) */}
      {/* Empty fallback on purpose: the launcher is position:fixed, so nothing
          shifts when it arrives a moment later. */}
      <Suspense fallback={null}>
        <WhatsAppLiveChatWidget
          consultantPhone="918448796169"
          displayPhone="+91 84487 96169"
        />
      </Suspense>

      {/* Add-on Detailed Modal */}
      <AddonDetailModal
        addon={selectedAddon}
        isOpen={isAddonDetailOpen}
        onClose={closeOverlay}
        onOpenConsultation={(addonName) => handleOpenContact(addonName)}
      />

      {/* Add-ons Sliding Drawer */}
      <AddonsDrawer
        isOpen={isAddonsDrawerOpen}
        onClose={closeOverlay}
        onSelectAddon={handleSelectAddon}
        onOpenConsultation={handleOpenContact}
      />

      {/* Contact & Architecture Discovery Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={closeOverlay}
        initialInterest={
          route.kind === "enquiry" && route.interest ? route.interest : contactInterest
        }
      />

      {/* One-Tap Consultant Live Reply Portal from WhatsApp link */}
      {replySessionId && (
        <Suspense fallback={null}>
          <ConsultantReplyPortal
            sessionId={replySessionId}
            onClose={() => {
              setReplySessionId(null);
              try {
                const url = new URL(window.location.href);
                url.searchParams.delete("replySession");
                url.searchParams.delete("reply");
                window.history.replaceState({}, "", url.pathname);
              } catch {}
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
