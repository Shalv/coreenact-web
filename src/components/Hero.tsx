import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface HeroProps {
  onOpenCalculator?: () => void;
  onOpenContact: (interest?: string) => void;
}

/**
 * Modules orbiting the cube. `ox`/`oy` are pixel offsets from the centre of the
 * stage and are only applied from the md breakpoint up (see the .orbit-pill
 * rule in the scoped style block below); below that the same pills wrap into a
 * row underneath the cube, which is the only way six labels stay legible on a
 * phone without overlapping the orbits.
 */
interface OrbitModule {
  id: string;
  label: string;
  detail: string;
  ox: number;
  oy: number;
}

const ORBIT_MODULES: OrbitModule[] = [
  {
    id: "procurement",
    label: "Procurement",
    detail: "Vendor masters, approval workflows, landed cost",
    ox: 0,
    oy: -214,
  },
  {
    id: "sales",
    label: "Sales orders / Billing",
    detail: "Quote to cash, pricing, India e-invoice output",
    ox: 262,
    oy: -104,
  },
  {
    id: "production",
    label: "Production planning",
    detail: "Routing, capacity, MRP runs, shop-floor capture",
    ox: -262,
    oy: -104,
  },
  {
    id: "warehousing",
    label: "Warehousing",
    detail: "Bin-level stock, put-away, cycle counts",
    ox: -262,
    oy: 104,
  },
  {
    id: "gst",
    label: "GST & e-Invoicing",
    detail: "IRN, e-way bill, TDS 194Q, GSTR reconciliation",
    ox: 262,
    oy: 104,
  },
  {
    id: "copilot",
    label: "Copilot agents",
    detail: "Grounded agents over Business Central and Graph",
    ox: 0,
    oy: 214,
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenCalculator, onOpenContact }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Slow auto-cycle through the orbiting modules; hovering a pill holds it.
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setActive((i) => (i + 1) % ORBIT_MODULES.length),
      2600
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = useMemo(() => ORBIT_MODULES[active], [active]);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#050506] text-white"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Canvas: vignette, blue core light and the two lens-flare streaks.   */}
      {/* ------------------------------------------------------------------ */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(37,99,235,0.18),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.05),transparent_42%)]" />
        <div className="hero-streak absolute -right-[18%] -top-[16%] h-[560px] w-[150%] -rotate-[18deg] bg-gradient-to-r from-transparent via-white/[0.11] to-transparent blur-[38px]" />
        <div className="hero-streak-alt absolute -left-[22%] -bottom-[22%] h-[440px] w-[130%] -rotate-[14deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent blur-[46px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35),transparent_28%,transparent_72%,rgba(0,0,0,0.65))]" />
      </div>

      <h1 className="sr-only">
        Coreenact — Microsoft Dynamics 365 Business Central partner for adaptive
        enterprise operations
      </h1>

      {/* ------------------------------------------------------------------ */}
      {/* Corner meta type, as in the reference: brand, practice line,       */}
      {/* statement, region.                                                  */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative z-10 flex items-start justify-between gap-6 px-6 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pt-32">
        <div className="flex items-start gap-10 lg:gap-16">
          <div className="hero-mono text-[11px] font-semibold uppercase tracking-[0.36em] text-white">
            Coreenact
          </div>
          <div className="hero-mono hidden text-[10px] uppercase leading-[1.9] tracking-[0.22em] text-white/55 sm:block">
            Dynamics 365
            <br />
            Business Central practice
          </div>
        </div>
        <p className="hero-mono mr-auto ml-10 hidden max-w-[32ch] text-[10px] uppercase leading-[1.9] tracking-[0.18em] text-white/55 md:block lg:ml-24">
          Coreenact is the Microsoft Dynamics 365 practice for adaptive
          operations — India GST to global rollout.
        </p>
        <div className="hero-mono shrink-0 text-[10px] uppercase tracking-[0.28em] text-white/55">
          Global
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Stage: orbits, cube, module pills                                   */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <div className="relative w-full max-w-[880px]">
          <div className="relative h-[290px] sm:h-[440px] md:h-[560px]">
            {/* Orbits */}
            <svg
              viewBox="0 0 880 560"
              preserveAspectRatio="xMidYMid meet"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <g fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="1">
                <ellipse cx="440" cy="280" rx="392" ry="126" />
                <ellipse
                  cx="440"
                  cy="280"
                  rx="392"
                  ry="126"
                  transform="rotate(60 440 280)"
                />
                <ellipse
                  cx="440"
                  cy="280"
                  rx="392"
                  ry="126"
                  transform="rotate(120 440 280)"
                />
              </g>
              <g
                fill="rgba(255,255,255,0.30)"
                fontSize="9"
                style={{
                  fontFamily:
                    "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
                }}
              >
                <text x="332" y="200">o</text>
                <text x="556" y="212">o</text>
                <text x="252" y="384">d</text>
                <text x="612" y="372">s</text>
                <text x="398" y="470">1</text>
              </g>
            </svg>

            {/* Core light + cube */}
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative grid place-items-center">
                <div className="hero-glow pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.5),transparent_66%)] blur-2xl" />
                <svg
                  viewBox="-100 -100 200 200"
                  className="relative h-[168px] w-[168px] sm:h-[200px] sm:w-[200px] md:h-[220px] md:w-[220px]"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="ceTop" x1="0" y1="0" x2="0.7" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#0a1024" stopOpacity="0.96" />
                    </linearGradient>
                    <linearGradient id="ceLeft" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#0b1a3a" stopOpacity="0.96" />
                    </linearGradient>
                    <linearGradient id="ceRight" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#101a2e" />
                      <stop offset="100%" stopColor="#04060c" />
                    </linearGradient>
                  </defs>
                  <g
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  >
                    <polygon points="0,-72 72,-36 0,0 -72,-36" fill="url(#ceTop)" />
                    <polygon points="-72,-36 0,0 0,72 -72,36" fill="url(#ceLeft)" />
                    <polygon points="0,0 72,-36 72,36 0,72" fill="url(#ceRight)" />
                  </g>
                  {/* Isometric label sitting in the plane of the top face */}
                  <g transform="matrix(0.866,0.5,-0.866,0.5,0,-36)">
                    <text
                      textAnchor="middle"
                      dy="0.35em"
                      fontSize="20"
                      fontWeight="700"
                      letterSpacing="2"
                      fill="rgba(255,255,255,0.94)"
                      style={{
                        fontFamily:
                          "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
                      }}
                    >
                      CE
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Module pills: absolute on the orbits from md up, a wrapped row below */}
          <div className="mt-2 flex flex-wrap justify-center gap-2 md:pointer-events-none md:absolute md:inset-0 md:mt-0">
            {ORBIT_MODULES.map((module, index) => {
              const isActive = index === active;
              return (
                <button
                  key={module.id}
                  type="button"
                  onMouseEnter={() => {
                    setPaused(true);
                    setActive(index);
                  }}
                  onMouseLeave={() => setPaused(false)}
                  onFocus={() => {
                    setPaused(true);
                    setActive(index);
                  }}
                  onBlur={() => setPaused(false)}
                  onClick={() =>
                    onOpenContact(
                      `${module.label} — Dynamics 365 Business Central`
                    )
                  }
                  aria-label={`${module.label}: ${module.detail}`}
                  style={
                    {
                      "--ox": `${module.ox}px`,
                      "--oy": `${module.oy}px`,
                    } as React.CSSProperties
                  }
                  className={`orbit-pill hero-mono inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[10.5px] tracking-[0.06em] backdrop-blur-md transition-all duration-300 sm:text-[11.5px] ${
                    isActive
                      ? "border-transparent bg-[#f4f4f5] text-[#0a0a0a] shadow-[0_0_44px_rgba(59,130,246,0.38)]"
                      : "border-white/15 bg-white/[0.05] text-white/75 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span
                    className={`grid h-[15px] w-[15px] shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                      isActive
                        ? "border-blue-600 bg-blue-600"
                        : "border-white/40 bg-transparent"
                    }`}
                  >
                    <span
                      className={`h-[5px] w-[5px] rounded-full ${
                        isActive ? "bg-white" : "bg-white/45"
                      }`}
                    />
                  </span>
                  <span className="whitespace-nowrap">{module.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Bottom rail: active-module line, calls to action, locations         */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative z-10 flex flex-col items-center gap-5 px-6 pb-7 sm:px-8 md:flex-row md:items-end md:justify-between md:pb-9 lg:px-12">
        <div className="hero-mono order-2 text-[9.5px] uppercase tracking-[0.24em] text-white/35 md:order-1">
          New Delhi NCR
        </div>

        <div className="order-1 flex flex-col items-center gap-5 md:order-2">
          <div className="h-4 overflow-hidden text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="hero-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45"
              >
                {current.label} — {current.detail}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-center gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenContact("General Enterprise Consultation")}
              className="hero-mono w-full cursor-pointer rounded-full bg-[#f4f4f5] px-6 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0a0a0a] transition hover:bg-white sm:w-auto"
            >
              Schedule discovery
            </button>
            {onOpenCalculator && (
              <button
                type="button"
                onClick={onOpenCalculator}
                className="hero-mono w-full cursor-pointer rounded-full border border-white/20 px-6 py-2.5 text-[10.5px] uppercase tracking-[0.16em] text-white/70 transition hover:border-white/45 hover:text-white sm:w-auto"
              >
                Calculate migration ROI
              </button>
            )}
          </div>
        </div>

        <div className="hero-mono order-3 text-[9.5px] uppercase tracking-[0.24em] text-white/35">
          Mississauga · Canada
        </div>
      </div>

      {/* Scoped rules: mono face, orbit positioning, ambient motion */}
      <style>{`
        #hero .hero-mono {
          font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
        }
        @media (min-width: 768px) {
          #hero .orbit-pill {
            position: absolute;
            left: calc(50% + var(--ox, 0px));
            top: calc(50% + var(--oy, 0px));
            transform: translate(-50%, -50%);
            pointer-events: auto;
          }
        }
        @keyframes hero-glow-pulse {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 0.9; }
        }
        #hero .hero-glow { animation: hero-glow-pulse 6.5s ease-in-out infinite; }
        @keyframes hero-streak-drift {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 0.95; }
        }
        #hero .hero-streak { animation: hero-streak-drift 13s ease-in-out infinite; }
        #hero .hero-streak-alt { animation: hero-streak-drift 17s ease-in-out infinite reverse; }
        @media (prefers-reduced-motion: reduce) {
          #hero .hero-glow,
          #hero .hero-streak,
          #hero .hero-streak-alt { animation: none; }
        }
      `}</style>
    </section>
  );
};
