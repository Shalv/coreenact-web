import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { RefreshCw, Coins, FileCheck2 } from "lucide-react";
import { TechIcon, CopilotIcon } from "./icons/MicrosoftIcons";

/**
 * Hero background media.
 *
 * The particle sphere is a short looping video, not a canvas: it plays behind
 * the headline on a black canvas and the poster frame stands in for it before
 * the first frame decodes (and whenever reduced-motion asks us not to play it).
 * Both files live in /public, so they are served from the site root.
 */
const HERO_VIDEO_SRC = "/hero-sphere.mp4";
const HERO_POSTER_SRC = "/hero-sphere-poster.jpg";

/**
 * How long the stage stays pinned, as a multiple of the viewport. The copy
 * cross-fade is driven by scroll progress across this distance, so a taller
 * track means a slower, calmer swap.
 */
const HERO_TRACK_VH = 250;

// Microsoft certified practice badges (order preserved for the carousel)
const CERTIFIED_PRACTICES = [
  "D365 Business Central",
  "Finance & Operations",
  "Power Platform",
  "Power BI & Fabric",
  "Azure Cloud Hosting",
  "Managed Support 24/7",
];

interface HeroProps {
  onOpenCalculator?: () => void;
  onOpenContact: () => void;
}

// Feature pillar cards: staggered blur-up entrance mirrors the headline reveal
const PILLAR_CARDS: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  iconClass: string;
}[] = [
  {
    icon: <Coins className="w-4 h-4" />,
    title: "Financials & GL",
    desc: "Multi-currency & cash flow",
    iconClass:
      "bg-blue-50 dark:bg-blue-950/60 border-blue-200/60 dark:border-blue-900 text-[#005a9e] dark:text-sky-400",
  },
  {
    icon: <RefreshCw className="w-4 h-4" />,
    title: "NAV to Cloud",
    desc: "C/AL to modern AL code",
    iconClass:
      "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300",
  },
  {
    icon: <FileCheck2 className="w-4 h-4" />,
    title: "India GST & Invoicing",
    desc: "e-Way & TDS automation",
    iconClass:
      "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/60 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400",
  },
  {
    icon: <CopilotIcon className="w-5 h-5" />,
    title: "Copilot in BC",
    desc: "Bank recon & AI insights",
    iconClass:
      "bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200/60 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400",
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Honour reduced-motion: hold the still poster frame and never start the loop.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion) {
      video.pause();
    } else {
      // Some browsers drop the autoplay flag after a pause() in a strict-mode
      // double effect; an explicit play() keeps the loop running.
      video.play().catch(() => {
        /* Autoplay blocked - the poster frame remains, which is fine. */
      });
    }
  }, [prefersReducedMotion]);

  // --- Scroll choreography -------------------------------------------------
  // The stage below is pinned for the length of the track, so scroll progress
  // across it becomes the clock for the copy: the first block holds, then lifts
  // away as the second arrives. Same shape as the Squarespace reference, where
  // the two taglines are fixed-position blocks whose opacity and translate are
  // rewritten from scroll position.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // The first block fades in place rather than lifting away: it sits directly
  // under the headline, so any upward drift would smear it across the type.
  const primaryOpacity = useTransform(scrollYProgress, [0, 0.18, 0.4, 0.5], [1, 1, 0, 0]);
  const secondaryOpacity = useTransform(scrollYProgress, [0.42, 0.64, 1], [0, 1, 1]);
  const secondaryY = useTransform(scrollYProgress, [0.42, 0.64], [44, 0]);
  // The prompt only earns its place while the hero is untouched.
  const promptOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  return (
    <>
      <section id="hero" className="relative isolate w-full bg-black text-white">
        {/* Scroll track. The stage sticks to the top for this distance, which is
            what gives the copy room to cross-fade rather than blink. */}
        <div ref={trackRef} className="relative" style={{ height: `${HERO_TRACK_VH}vh` }}>
          <div className="sticky top-0 isolate flex h-screen items-center justify-center overflow-hidden pt-32 sm:pt-36 lg:pt-40">
            {/* Background: white particle sphere looping on black. The top offset
                matches the stage's pt-*, so the padding band above reads as empty
                black and the sphere sits clear of the top edge. object-cover keeps
                the sphere centred and filling its box at any aspect ratio. */}
            <video
              ref={videoRef}
              className="pointer-events-none absolute inset-x-0 bottom-0 top-32 -z-20 w-full object-cover sm:top-36 lg:top-40"
              poster={HERO_POSTER_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src={HERO_VIDEO_SRC} type="video/mp4" />
            </video>

            {/* Edge vignette: keeps the sphere bright, sinks the corners. */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.5)_72%,rgba(0,0,0,0.88)_100%)]" />

            {/* Centre wash: gives the copy something to sit on without hiding the
                sphere. Without it the subtext fights the densest part of the cloud. */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_66%_48%_at_50%_52%,rgba(0,0,0,0.55),rgba(0,0,0,0)_72%)]" />

            {/* The 36rem cap keeps the copy inside the ~700px particle sphere;
                25px of padding on all sides insets it from the block edges. */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="relative z-10 mx-auto w-full max-w-[36rem] p-[25px] text-center"
            >
              <h1 className="text-balance font-normal leading-[1.12] tracking-[-0.02em] text-[clamp(1.5rem,2.6vw,2.35rem)] [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]">
                Orchestrate your business with
                <br />
                Microsoft Dynamics 365
              </h1>

              {/* Both blocks occupy the same grid cell, so the swap is a fade
                  rather than a reflow and the column height stays put. */}
              <div className="mt-6 grid">
                <motion.div
                  style={prefersReducedMotion ? undefined : { opacity: primaryOpacity }}
                  className="col-start-1 row-start-1"
                >
                  <p className="mx-auto max-w-[34rem] text-balance text-base leading-[1.65] text-white/[0.72] [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]">
                    Microsoft Solutions Partner for Business Applications — ERP
                    modernization, India GST &amp; e&#8209;Invoicing localization,
                    and 24/7 managed support.
                  </p>
                </motion.div>

                <motion.div
                  style={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: secondaryOpacity, y: secondaryY }
                  }
                  className="col-start-1 row-start-1"
                >
                  <p className="mx-auto max-w-[34rem] text-balance text-base leading-[1.65] text-white/[0.72] [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]">
                    Ready to modernize? Talk to our Microsoft Solutions Partner
                    team about your migration.
                  </p>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="inline-flex items-center justify-center rounded-md bg-white px-9 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.18em] text-black transition-colors duration-300 hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      Get Started
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Scroll prompt: bounces, and gets out of the way once you scroll. */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
              className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
            >
              <motion.div style={prefersReducedMotion ? undefined : { opacity: promptOpacity }}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-7 w-7 animate-bounce text-white/60 motion-reduce:animate-none"
                >
                  <path d="M12 4v15" />
                  <path d="M6 13l6 6 6-6" />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Below-the-fold band: pillar cards + certified practices carousel */}
      <section className="relative bg-white dark:bg-[#0b0f19] pb-20 text-left">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-7">
          {/* 4 Specialized Business Central Feature Pillars */}
          <div className="pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
              <span>Core Business Central Modernization Vectors</span>
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PILLAR_CARDS.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.5, delay: 0.55 + i * 0.12, ease: "easeOut" }}
                  className="group p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg hover:shadow-[#005a9e]/10 dark:hover:shadow-sky-400/10 hover:border-[#005a9e]/40 dark:hover:border-sky-400/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110 ${card.iconClass}`}
                  >
                    {card.icon}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{card.title}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{card.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Microsoft Partner Credentials — auto-scrolling carousel */}
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.75, ease: "easeOut" }}
            className="pt-4"
          >
            <div className="text-sm sm:text-base font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              <span className="text-center">Certified Practices</span>
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="group relative w-full overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
              <div className="flex w-max gap-4 animate-marquee group-hover:[animation-play-state:paused]">
                {[...CERTIFIED_PRACTICES, ...CERTIFIED_PRACTICES].map((tech, i) => (
                  <span
                    key={`${tech}-${i}`}
                    aria-hidden={i >= CERTIFIED_PRACTICES.length}
                    className="inline-flex shrink-0 items-center gap-2.5 px-5 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-sm sm:text-base font-semibold border border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-300 hover:border-[#005a9e]/40 dark:hover:border-sky-400/40 hover:text-[#005a9e] dark:hover:text-sky-400"
                  >
                    <TechIcon label={tech} className="w-6 h-6" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
