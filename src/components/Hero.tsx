import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  RefreshCw,
  Coins,
  FileCheck2,
  Cpu,
  Layers,
} from "lucide-react";
import { TechIcon, CopilotIcon } from "./icons/MicrosoftIcons";
import { AnimatedSphere } from "./AnimatedSphere";

// Cycling action verbs for the hero word animation (ported from Optimus reference)
const ROTATING_WORDS = ["Modernize", "Localize", "Automate", "Scale"];

// Cycling product-focused words for the headline's animated last word
const HEADLINE_ROTATING_WORDS = ["Central"];

// Microsoft certified practice badges (order preserved for the carousel)
const CERTIFIED_PRACTICES = [
  "D365 Business Central",
  "Finance & Operations",
  "Power Platform",
  "Power BI & Fabric",
  "Azure Cloud Hosting",
  "Managed Support 24/7",
];

// Reveals a phrase character-by-character using the shared `animate-char-in` blur-up effect.
// Words stay intact on their own line (no mid-word wrapping) while each letter animates in.
const AnimatedWords: React.FC<{
  text: string;
  startDelay?: number;
  step?: number;
  className?: string;
  brAfter?: boolean;
}> = ({ text, startDelay = 0, step = 30, className, brAfter }) => {
  let charIndex = 0;
  const words = text.split(" ");
  return (
    <>
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((ch, cIdx) => {
              const delay = startDelay + charIndex * step;
              charIndex += 1;
              return (
                <span
                  key={`${ch}-${cIdx}`}
                  className={`inline-block animate-char-in ${className ?? ""}`}
                  style={{ animationDelay: `${delay}ms` }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {" "}
        </React.Fragment>
      ))}
      {brAfter && <br />}
    </>
  );
};

interface HeroProps {
  onOpenCalculator?: () => void;
  onOpenContact: () => void;
}

// Feature pillar cards: staggered blur-up entrance mirrors the headline character reveal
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

export const Hero: React.FC<HeroProps> = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Modulo against the longest rotating list so every array index stays valid.
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <section id="hero" className="relative isolate flex min-h-screen flex-col justify-center pt-32 sm:pt-36 lg:pt-40 pb-20 bg-white dark:bg-[#0b0f19] border-b border-slate-200/80 dark:border-slate-800/80 text-left overflow-hidden">

      {/* 3D Particle Sphere Video Background with orbiting Microsoft service icons */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[440px] w-[440px] -z-10 -translate-y-1/2 sm:h-[560px] sm:w-[560px] lg:h-[820px] lg:w-[820px] xl:h-[900px] xl:w-[900px]">
        {/* Soft radial backdrop aura */}
        <div className="absolute inset-0 bg-radial from-blue-500/8 dark:from-sky-500/12 via-transparent to-transparent pointer-events-none rounded-full blur-2xl" />
        <AnimatedSphere />
      </div>

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Business Central Core Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-12 space-y-7"
          >
            {/* Eyebrow — monospace label with hairline dash (Optimus reference style) */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
              <span className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400">
                The ERP modernization partner
              </span>
            </div>

            {/* Main Headline - Oversized, light-weight editorial style */}
            <div className="space-y-4 max-w-[16em] sm:max-w-[18em] lg:max-w-none">
              <h1 className="font-medium text-slate-900 dark:text-slate-50 tracking-[-0.035em] leading-[1.15]">
                <span className="block text-[clamp(1.9rem,5.6vw,5rem)]">
                  <AnimatedWords text="Orchestrate with" startDelay={0} />
                  <AnimatedWords
                    text="Microsoft"
                    startDelay={990}
                    className="text-[#005a9e] dark:text-sky-400"
                  />
                </span>
                <span className="block text-[clamp(1.9rem,5.6vw,5rem)]">
                  <AnimatedWords
                    text="Dynamics 365"
                    startDelay={1170}
                    className="text-[#005a9e] dark:text-sky-400"
                  />
                  <AnimatedWords text="Business" startDelay={1770} />
                </span>
                {/* Line 3: the animated, underlined product word */}
                <span className="block text-[clamp(1.9rem,5.6vw,5rem)]">
                <span className="relative inline-block text-[#005a9e] dark:text-sky-400">
                  <span key={wordIndex} className="inline-flex">
                    {HEADLINE_ROTATING_WORDS[wordIndex % HEADLINE_ROTATING_WORDS.length].split("").map((char, i) => (
                      <span
                        key={`${wordIndex}-${i}`}
                        className="inline-block animate-char-in"
                        style={{ animationDelay: `${i * 50}ms` }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                  <span className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-[#005a9e]/20 dark:bg-sky-400/25" />
                </span>
                </span>
              </h1>

              {/* Animated word line — per-character reveal cycling through action verbs */}
              {/* <AnimatedWords text={ROTATING_WORDS[wordIndex]} startDelay={1990} className="text-[#005a9e] dark:text-sky-400" /> */}

              {/* Below sm the 420px sphere is wider than the viewport, so it sits
                  behind the whole body copy and the grey text becomes unreadable.
                  A soft scrim gives the paragraph something to sit on; from sm up
                  the graphic is anchored clear of the text column and the panel
                  drops away entirely. */}
              <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed -mx-4 rounded-2xl bg-white/85 px-4 py-4 backdrop-blur-[3px] sm:mx-0 sm:rounded-none sm:bg-transparent sm:p-0 sm:backdrop-blur-none dark:bg-[#0b0f19]/85 sm:dark:bg-transparent">
                Coreenact is a business consulting and digital transformation partner helping mid-market and enterprise organizations translate strategic ambition into operational results. We combine business process redesign, enterprise technology advisory and end-to-end implementation to modernize ERP ecosystems, connect business functions and embed AI-driven automation. From transformation strategy through execution and continuous improvement, we align people, processes, data and technology to build agile operations and deliver measurable business value.
              </p>
            </div>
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
