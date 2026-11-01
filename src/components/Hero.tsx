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

  // Nothing is moving behind the words any more, so the fold's depth comes from
  // the words themselves: as the hero scrolls away the copy travels up and dims
  // a little, which is what keeps it from reading as a banner being pushed off
  // the top of the screen.
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const copyShift = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -40]);
  const copyFade = useTransform(scrollYProgress, [0, 0.9], [1, reduced ? 1 : 0.42]);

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
   * Entrance for a single line of display type: it rises out of its own mask
   * rather than fading in the air, so the words are uncovered instead of
   * dissolved - the line arrives the way a printed sheet is pulled up off a
   * platen. The mask lives on .px-hero-line and carries room for the descender
   * below the line's box, so the travel has to clear that as well: 118% of the
   * line's own height puts the whole glyph under the cut at the start and none
   * of it at the end.
   */
  const lineIn = (delay: number) =>
    reduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: "118%" },
          animate: { opacity: 1, y: "0%" },
          transition: { duration: 1.15, ease: EASE.premium, delay },
        };

  /**
   * Entrance for a paragraph: no mask to rise through, so it dissolves up into
   * place on the beat after the line above it.
   */
  const fadeIn = (delay: number) =>
    reduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 9, filter: "blur(7px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1.35, ease: EASE.premium, delay },
        };

  /**
   * A hairline that draws itself out from the edge nearest the type it frames,
   * used by the category label's rules and the proof strip's divider.
   */
  const drawIn = (delay: number, origin: "left" | "right" | "center") => ({
    initial: reduced ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 },
    animate: { opacity: 1, scaleX: 1 },
    transition: reduced ? { duration: 0 } : { duration: 1.1, ease: EASE.premium, delay },
    style: { transformOrigin: origin },
  });

  // The fold's only way down is the copy's own run sheet: the scroll cue and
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
          space with every other route but is lit harder. Nothing is drawn on it -
          the caption takes the whole width of the site and carries the movement
          itself, one gesture, one screen.
          ========================================================================= */}
      <section
        id="hero"
        ref={heroRef}
        className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden pt-28 pb-6 text-left sm:pt-32 lg:pt-32"
      >
        <HeroStage />

        {/* The fold's container is wider than the rest of the site on purpose:
            every other route stops at 1480px, the hero is given 1760px so the
            headline can be sized off the screen rather than off a column. The
            gutter keeps the type off the edge of the viewport at any width. */}
        <div className="relative z-[1] mx-auto w-full max-w-[1760px] px-4 sm:px-6 lg:px-8">
          {/* The headline is set against the hero container rather than a
              narrower column inside it, so the measure is the container's measure
              and the size scales with it - see .px-hero-title in src/index.css,
              which bounds that size on two axes at once: the measure, and the
              height the fold can still hold. The description keeps its own
              shorter measure, because a sentence of body type stretched across
              1700px is not readable at all. */}
          <div className="mx-auto w-full">
            {/* The stack's rhythm is a flex gap rather than space-y margins, so the
               short-viewport rule in src/index.css can tighten it without reaching
               for a utility selector it cannot override. Same measure, same
               centred column. */}
            <motion.div
              style={reduced ? undefined : { y: copyShift, opacity: copyFade }}
              className="px-hero-copy flex flex-col gap-6 text-center sm:gap-8"
            >
              {/* 1. Technology category label - a caption held between two rules
                     that draw outward from it, so the line arrives as a stamp being
                     set rather than as text appearing. On white it is mono, wide
                     tracking, a saturated blue at reduced weight so it never
                     competes with the headline above the fold's real subject. */}
              <motion.div
                {...riseIn(0.12)}
                className="flex items-center justify-center gap-3 pt-4"
              >
                <motion.span
                  {...drawIn(0.2, "right")}
                  className="h-px w-8 bg-gradient-to-r from-transparent to-blue-600/35 sm:w-12 dark:to-sky-300/70"
                />
                <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-blue-900/70 dark:text-sky-100/75">
                  Design Intelligence
                  <span className="mx-2 text-slate-400 dark:text-white/45">/</span>
                  By Coreenact
                </span>
                <motion.span
                  {...drawIn(0.2, "left")}
                  className="h-px w-8 bg-gradient-to-l from-transparent to-blue-600/35 sm:w-12 dark:to-sky-300/70"
                />
              </motion.div>

              {/* 2. Oversized headline, set the width of the site. Each authored line
                     rises out of its own mask one beat after the last, then holds
                     still - movement for the entrance only, never while reading.
                     The line breaks are set so the measure never runs past the
                     container and the phrase lands in three shapes instead of a
                     wrap. On white the display face carries real weight and tight
                     tracking - ink on paper needs neither glow nor letter-spacing
                     to hold together.
                     The size scale lives in .px-hero-title rather than in Tailwind
                     steps, because it is bounded on two axes at once: how wide the
                     container is, and how tall the viewport is. A line sized off
                     width alone would push the scroll cue under the fold, so the
                     fold gets the last say. */}
              <h1 className="px-display px-hero-title text-slate-900 dark:text-white font-bold select-none">
                <span className="px-hero-line">
                  <motion.span {...lineIn(0.3)} className="block">
                    Elevate Enterprise ERP with
                    <br />
                  </motion.span>
                </span>
                <span className="px-hero-line">
                  <motion.span
                    {...lineIn(0.46)}
                    className="px-hero-accent block bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent"
                  >
                    Microsoft Dynamics 365
                  </motion.span>
                </span>
                <span className="px-hero-line">
                  <motion.span {...lineIn(0.62)} className="block text-slate-700 dark:text-slate-100">
                    &amp; Copilot
                  </motion.span>
                </span>
              </h1>

              {/* 3. The business description, as plain type on the canvas - no card
                     holding it, because the drawing behind already carries weight.
                     The two paragraphs fade in on their own beats and stay set a
                     step lighter than the headline, so the fold has a tonal fade
                     from statement to explanation. */}
              <div className="mx-auto max-w-2xl space-y-3">
                <motion.p
                  {...fadeIn(0.9)}
                  className="text-base font-medium leading-relaxed text-slate-700 sm:text-[1.05rem] dark:text-slate-100"
                >
                  At Coreenact, Design Intelligence is built upon the belief that AI should unlock
                  human expertise and operational velocity, not replace it.
                </motion.p>
                <motion.p
                  {...fadeIn(1.05)}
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

              {/* 5. Proof strip, spread across the same measure as the headline.
                    The divider draws outward from its own centre and each figure
                    rises one beat after the last, so the band lands as three
                    separate claims rather than a row appearing at once. Every
                    figure here is one the site already claims elsewhere: the
                    practice age, the add-on module count and the support
                    coverage. Nothing is estimated. */}
              <div className="relative w-full pt-6">
                <motion.span
                  {...drawIn(1.4, "center")}
                  className="absolute inset-x-0 top-0 h-px bg-slate-200 dark:bg-white/12"
                />
                <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:justify-between">
                  <motion.div {...riseIn(1.5)} className="flex items-baseline gap-2">
                    <CountUp
                      value={20}
                      suffix="+"
                      className="px-display px-figures text-3xl font-bold text-slate-900 dark:text-white"
                    />
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500 sm:text-xs dark:text-slate-300">
                      Years Microsoft practice
                    </span>
                  </motion.div>
                  <motion.div {...riseIn(1.62)} className="flex items-baseline gap-2">
                    <CountUp
                      value={9}
                      className="px-display px-figures text-3xl font-bold text-slate-900 dark:text-white"
                    />
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500 sm:text-xs dark:text-slate-300">
                      Business Central modules
                    </span>
                  </motion.div>
                  <motion.div {...riseIn(1.74)} className="flex items-baseline gap-2">
                    <span className="px-display px-figures text-3xl font-bold text-slate-900 dark:text-white">24/7</span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500 sm:text-xs dark:text-slate-300">
                      Managed support
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll cue sits in the flow rather than pinned to the section edge, so
              it is part of the fold's height instead of floating under it. That
              makes it the first thing a tall headline pushes off screen, which is
              why the short-viewport block in src/index.css buys it back from the
              hero's padding and this cue's own margin. */}
          <motion.a
            href="#solutions"
            onClick={(event) => {
              event.preventDefault();
              scrollToSolutions();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: reduced ? 0 : 1.9 }}
            className="px-scroll-cue group mt-8 flex items-center justify-center gap-3 text-slate-500 transition-colors hover:text-slate-900 sm:mt-12 dark:text-slate-300 dark:hover:text-white"
            aria-label="Scroll to the solutions and add-ons section"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] transition-colors group-hover:text-blue-700 dark:group-hover:text-white">
              Scroll
            </span>
            {/* The only loop left in the fold, and it earns its place: a pulse
                travelling down the rule is the one thing here that points at the
                rest of the page rather than at itself. Under reduced motion the
                keyframe rests at its end state, which is nothing but the rule. */}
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
