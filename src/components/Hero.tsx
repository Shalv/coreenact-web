import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronRight, Layers } from "lucide-react";
import { MagneticButton } from "./premium/MagneticButton";
import { HeroStage } from "./premium/HeroStage";
import { CountUp } from "./premium/CountUp";
import { EASE, useMotionReduced } from "../lib/motion";

interface HeroProps {
  onOpenCalculator?: () => void;
  onOpenContact: (interest?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCalculator, onOpenContact }) => {
  const reduced = useMotionReduced();

  // Depth for the hero: the stage behind the words travels more slowly than the
  // words themselves, so the fold reads as a space with layers rather than a
  // flat banner being pushed off screen.
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const copyShift = useTransform(scrollYProgress, [0, 1], [0, -42]);

  /**
   * Entrance for the copy column. Sequence: label, headline, description,
   * buttons, proof - each one waiting on the last so the fold assembles rather
   * than appearing. Under reduced motion every block is simply present.
   */
  const riseIn = (delay: number) =>
    reduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 18, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1.05, ease: EASE.premium, delay },
        };

  /**
   * Entrance for a single line of display type. Shorter travel and a softer
   * dissolve than the blocks around it, because the unit here is the line - the
   * sentence arrives as one statement with a rhythm inside it, rather than as
   * words flipping out of a mask.
   */
  const lineIn = (delay: number) =>
    reduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 9, filter: "blur(7px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1.35, ease: EASE.premium, delay },
        };

  // The fold's only way down is the drawing's own run sheet: the scroll cue and
  // the secondary action both hand the visitor to the solutions grid.
  const scrollToSolutions = () => {
    document.getElementById("solutions")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <>
      {/* =========================================================================
          HERO: a full-bleed stage. The ground is one continuous clip of ambient
          light laid over the site's own fixed backdrop, so the fold shares one
          space with every other route but is lit harder. The manufacturing
          process drawing runs on it, sparks drift over the drawing, and the
          caption sits centred - one gesture, one screen.
          ========================================================================= */}
      <section
        id="hero"
        ref={heroRef}
        className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden pt-28 pb-10 text-left sm:pt-32 lg:pt-40"
      >
        <HeroStage scrollProgress={scrollYProgress} />

        <div className="relative z-[1] mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <motion.div style={reduced ? undefined : { y: copyShift }} className="space-y-6 sm:space-y-8 text-center">
              {/* 1. Technology category label - a caption held between two rules.
                     On white it is set as an engineering stamp: mono, wide tracking,
                     a saturated blue at reduced weight so it never competes. */}
              <motion.div
                {...riseIn(0.12)}
                className="flex items-center justify-center gap-3"
              >
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-blue-600/35 sm:w-12 dark:to-sky-300/70" />
                <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-blue-900/70 dark:text-sky-100/75">
                  Design Intelligence
                  <span className="mx-2 text-slate-400 dark:text-white/45">/</span>
                  By Coreenact
                </span>
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-blue-600/35 sm:w-12 dark:to-sky-300/70" />
              </motion.div>

              {/* 2. Oversized headline. Each authored line dissolves up into place
                     one beat after the last, then holds still - movement for the
                     entrance only, never while reading. The line breaks are set so
                     the measure never runs past the column and the phrase lands in
                     three shapes instead of a wrap. On white the display face
                     carries real weight and tight tracking - ink on paper needs
                     neither glow nor letter-spacing to hold together. */}
              <h1 className="px-display text-slate-900 dark:text-white text-[1.5rem] font-bold sm:text-[2.45rem] lg:text-[3.15rem] 2xl:text-[3.5rem] select-none">
                <motion.span {...lineIn(0.3)} className="block">
                  Elevate Enterprise ERP with
                </motion.span>
                <motion.span
                  {...lineIn(0.5)}
                  className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent"
                >
                  Microsoft Dynamics 365
                </motion.span>
                <motion.span {...lineIn(0.7)} className="block text-slate-700 dark:text-slate-100">
                  &amp; Copilot
                </motion.span>
              </h1>

              {/* 3. The business description, as plain type on the canvas - no card
                     holding it, because the drawing behind already carries weight.
                     The two paragraphs fade in on their own beats and stay set a
                     step lighter than the headline, so the fold has a tonal fade
                     from statement to explanation. */}
              <div className="mx-auto max-w-2xl space-y-3">
                <motion.p
                  {...lineIn(0.9)}
                  className="text-base font-medium leading-relaxed text-slate-700 sm:text-[1.05rem] dark:text-slate-100"
                >
                  At Coreenact, Design Intelligence is built upon the belief that AI should unlock
                  human expertise and operational velocity, not replace it.
                </motion.p>
                <motion.p
                  {...lineIn(1.05)}
                  className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
                >
                  We combine two decades of enterprise solution architecture with modern
                  generative AI agents and Business Central cloud migrations to help businesses
                  scale.
                </motion.p>
              </div>

              {/* 4. Actions: one raised object, two lines of text */}
              <motion.div
                {...riseIn(1.25)}
                className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 pt-1"
              >
                <MagneticButton
                  tone="primary"
                  pull={7}
                  onClick={() => onOpenContact("Dynamics 365 Business Central Consultation")}
                  className="px-8 py-4 text-base"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </MagneticButton>

                <button
                  onClick={scrollToSolutions}
                  className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-slate-700 transition-colors hover:text-blue-700 cursor-pointer dark:text-slate-200 dark:hover:text-white"
                >
                  <Layers className="w-4 h-4 text-blue-600 dark:text-sky-300" />
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-current">
                    Explore Solutions &amp; Add-ons
                  </span>
                </button>

                {onOpenCalculator && (
                  <button
                    onClick={onOpenCalculator}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-blue-700 cursor-pointer dark:text-slate-300 dark:hover:text-white"
                  >
                    <span>Calculate Migration ROI</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </motion.div>

              {/* 5. Proof strip. Every figure here is one the site already
                    claims elsewhere: the practice age, the add-on module count
                    and the support coverage. Nothing is estimated. */}
              <motion.div
                {...riseIn(1.45)}
                className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-slate-200 pt-6 dark:border-white/12"
              >
                <div className="flex items-baseline gap-2">
                  <CountUp
                    value={20}
                    suffix="+"
                    className="px-display px-figures text-3xl font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500 sm:text-xs dark:text-slate-300">
                    Years Microsoft practice
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <CountUp
                    value={9}
                    className="px-display px-figures text-3xl font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500 sm:text-xs dark:text-slate-300">
                    Business Central modules
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="px-display px-figures text-3xl font-bold text-slate-900 dark:text-white">24/7</span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500 sm:text-xs dark:text-slate-300">
                    Managed support
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll cue sits in the flow rather than pinned to the section edge,
              so it can never fall below the fold on shorter viewports. */}
          <motion.a
            href="#solutions"
            onClick={(event) => {
              event.preventDefault();
              scrollToSolutions();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: reduced ? 0 : 1.75 }}
            className="group mt-8 flex items-center justify-center gap-3 text-slate-500 transition-colors hover:text-slate-900 sm:mt-12 dark:text-slate-300 dark:hover:text-white"
            aria-label="Scroll to the solutions and add-ons section"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] transition-colors group-hover:text-blue-700 dark:group-hover:text-white">
              Scroll
            </span>
            <span className="relative h-px w-24 overflow-hidden bg-gradient-to-r from-slate-300 to-transparent sm:w-32 dark:from-white/30">
              <span className="animate-scroll-cue-h absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-transparent via-blue-600 to-indigo-500 dark:via-sky-300 dark:to-blue-400" />
            </span>
          </motion.a>
        </div>
      </section>
    </>
  );
};

export default Hero;
