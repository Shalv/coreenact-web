import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Bot,
  Database,
  Layers,
  LineChart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EASE, SPRING, useMotionReduced } from "../../lib/motion";

/**
 * HeroVisual
 * ---------------------------------------------------------------------------
 * The right half of the hero: an illustrative Coreenact product surface built
 * out of real interface fragments rather than a stock screenshot. Panels float
 * at different depths above the white canvas, each with its own cast shadow,
 * so the composition reads as objects arranged in a room.
 *
 * Motion is deliberately layered:
 *   - entrance  : panels assemble from their offsets, back to front
 *   - ambient   : every panel drifts on its own slow curve and phase
 *   - pointer   : the stage tilts in 3D and layers parallax against each other
 *   - scroll    : foreground and background separate as the fold leaves view
 *
 * Every layer is a transform on a wrapper that owns nothing else, which is why
 * the CSS drift classes sit on inner elements - two writers on one transform
 * would cancel each other out.
 */

interface HeroVisualProps {
  /** Hero scroll progress, 0 at the top of the fold and 1 when it has left. */
  scrollProgress?: MotionValue<number>;
  className?: string;
}

/** Window chrome used by every panel, so the set reads as one product. */
const PanelChrome: React.FC<{ label: string; tone?: "glass" | "sculpt" }> = ({
  label,
  tone = "sculpt",
}) => (
  <div className="flex items-center gap-2 border-b border-slate-900/[0.06] px-4 py-2.5">
    <span className="flex gap-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
    </span>
    <span
      className={`ml-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
        tone === "glass" ? "text-slate-600" : "text-slate-500"
      }`}
    >
      {label}
    </span>
  </div>
);

const MODULE_ROWS = [
  { name: "General Ledger", note: "Posted", icon: Database },
  { name: "Sales & Receivables", note: "Synced", icon: Layers },
  { name: "Inventory", note: "Tracked", icon: Activity },
  { name: "GST Localization", note: "Compliant", icon: ShieldCheck },
];

export const HeroVisual: React.FC<HeroVisualProps> = ({ scrollProgress, className = "" }) => {
  const reduced = useMotionReduced();
  const stageRef = useRef<HTMLDivElement>(null);

  // Pointer tilt. Normalised to -0.5 → 0.5 so the curves below stay readable.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(px, SPRING.soft);
  const tiltY = useSpring(py, SPRING.soft);
  const rotateY = useTransform(tiltX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(tiltY, [-0.5, 0.5], [6, -6]);

  // Scroll depth: foreground lifts away faster than the panel behind it. When
  // the stage is used somewhere without hero scroll wiring, the fallback keeps
  // every layer still.
  const zero = useMotionValue(0);
  const progress = scrollProgress ?? zero;
  const shiftBack = useTransform(progress, [0, 1], [0, reduced ? 0 : 70]);
  const shiftMid = useTransform(progress, [0, 1], [0, reduced ? 0 : -26]);
  const shiftFront = useTransform(progress, [0, 1], [0, reduced ? 0 : -68]);

  const handlePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    px.set(0);
    py.set(0);
  };

  // Panels arrive back-to-front, each one settling from its own direction.
  const assembly = (dx: number, dy: number, rotate = 0) =>
    reduced
      ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
      : {
          hidden: { opacity: 0, x: dx, y: dy, scale: 0.94, rotate },
          visible: {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotate: 0,
            transition: { duration: 0.9, ease: EASE.premium },
          },
        };

  const parent = reduced
    ? { hidden: {}, visible: {} }
    : { hidden: {}, visible: { transition: { staggerChildren: 0.16, delayChildren: 0.35 } } };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      className={`relative mx-auto w-full max-w-[640px] select-none ${className}`}
      role="group"
      aria-label="Illustrative Coreenact product interface"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={parent}
        style={
          reduced
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1400 }
        }
        className="relative aspect-[9/10] w-full sm:aspect-[9/8]"
      >
        {/* Drawn connectors between the floating panels */}
        <motion.svg
          viewBox="0 0 400 440"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ y: shiftBack, opacity: reduced ? 0.55 : 0.9 }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4c7284" stopOpacity="0.5" />
              <stop offset="55%" stopColor="#4c7284" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#a1b6bf" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#heroLine)" strokeWidth="1.25" strokeLinecap="round">
            <path
              className={reduced ? undefined : "px-draw"}
              style={{ ["--len" as string]: 260, animationDelay: "0.9s" }}
              d="M62 128 C 118 96, 150 208, 208 186"
            />
            <path
              className={reduced ? undefined : "px-draw"}
              style={{ ["--len" as string]: 300, animationDelay: "1.15s" }}
              d="M338 96 C 300 160, 246 150, 214 214"
            />
            <path
              className={reduced ? undefined : "px-draw"}
              style={{ ["--len" as string]: 280, animationDelay: "1.4s" }}
              d="M96 372 C 132 318, 190 322, 232 288"
            />
          </g>
          <g fill="#4c7284">
            {[
              [62, 128],
              [338, 96],
              [96, 372],
            ].map(([cx, cy]) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="2.6"
                className={reduced ? undefined : "animate-pulse-ring"}
                opacity="0.75"
              />
            ))}
          </g>
        </motion.svg>

        {/* Back layer - the main product panel */}
        <motion.div
          variants={assembly(-26, 34, -2)}
          style={{ y: shiftBack, transformStyle: "preserve-3d" }}
          className="absolute inset-x-[8%] top-[16%] z-10"
        >
          <div className={reduced ? undefined : "px-drift-3"}>
            <div className="px-sculpt-static overflow-hidden rounded-[1.35rem]">
              <PanelChrome label="Business Central · Financial Management" />
              <div className="space-y-4 px-4 py-4">
                {/* Trend line draws itself in */}
                <div className="rounded-2xl bg-slate-50 px-3.5 pb-2 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      <LineChart className="h-3 w-3 text-blue-600" />
                      Ledger activity
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500 shadow-[0_0_0_1px_rgba(3, 19, 28,0.05)]">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-blue-500/70" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-600" />
                      </span>
                      Live
                    </span>
                  </div>
                  <svg viewBox="0 0 320 72" className="mt-2 h-16 w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4c7284" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#4c7284" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 58 L36 50 L72 54 L108 40 L144 44 L180 28 L216 32 L252 18 L288 22 L320 8 L320 72 L0 72 Z"
                      fill="url(#heroArea)"
                    />
                    <path
                      d="M0 58 L36 50 L72 54 L108 40 L144 44 L180 28 L216 32 L252 18 L288 22 L320 8"
                      fill="none"
                      stroke="#4c7284"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      className={reduced ? undefined : "px-draw"}
                      style={{ ["--len" as string]: 420, animationDelay: "1.05s", animationDuration: "2.2s" }}
                    />
                  </svg>
                </div>

                {/* Module list */}
                <ul className="space-y-1.5">
                  {MODULE_ROWS.map((row) => (
                    <li
                      key={row.name}
                      className="flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors duration-300 hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                          <row.icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[12.5px] font-medium text-slate-700">{row.name}</span>
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                        <BadgeCheck className="h-3 w-3 text-emerald-500" />
                        {row.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mid layer - migration rail, top left */}
        <motion.div
          variants={assembly(-70, -18, -4)}
          style={{ y: shiftMid, transformStyle: "preserve-3d" }}
          className="absolute left-0 top-[4%] z-20 w-[52%] min-w-[190px]"
        >
          <div className={reduced ? undefined : "px-drift-1"}>
            <div className="px-glass px-hairline rounded-2xl border">
              <div className="px-4 pb-3.5 pt-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                  NAV → BC SaaS
                </p>
                <p className="mt-1.5 text-[12px] font-semibold leading-tight text-slate-800">
                  Cutover in flight
                </p>
                <div className="mt-3 flex items-center gap-1.5">
                  {["Analyze", "Refactor", "Verify", "Go-live"].map((phase, i) => (
                    <span key={phase} className="flex flex-1 flex-col gap-1.5">
                      <span
                        className={`h-1 rounded-full ${
                          i < 3 ? "bg-gradient-to-r from-blue-500 to-sky-400" : "bg-slate-300/80"
                        }`}
                      />
                      <span className="font-mono text-[9px] uppercase tracking-[0.04em] text-slate-500">
                        {phase}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mid layer - statutory chip, top right */}
        <motion.div
          variants={assembly(70, -10, 4)}
          style={{ y: shiftFront, transformStyle: "preserve-3d" }}
          className="absolute right-0 top-[10%] z-30 w-[42%] min-w-[168px]"
        >
          <div className={reduced ? undefined : "px-drift-2"}>
            <div className="px-sculpt rounded-2xl px-3.5 py-3">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                <ShieldCheck className="h-3 w-3 text-emerald-500" />
                GST IRN
              </p>
              <p className="mt-1.5 text-[12px] font-semibold text-slate-800">
                Issued &amp; signed
              </p>
              <p className="mt-1 truncate font-mono text-[10px] text-slate-400">
                f4a1c9e8d7b6a5f4…
              </p>
            </div>
          </div>
        </motion.div>

        {/* Front layer - agent bubble, bottom left */}
        <motion.div
          variants={assembly(-46, 60, -3)}
          style={{ y: shiftFront, transformStyle: "preserve-3d" }}
          className="absolute bottom-[3%] left-[3%] z-40 w-[60%] min-w-[228px]"
        >
          <div className={reduced ? undefined : "px-drift-1"}>
            <div className="px-sculpt rounded-[1.25rem] rounded-bl-sm px-4 py-3">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-blue-700">
                <Bot className="h-3 w-3" />
                Copilot agent
              </p>
              <p className="mt-1.5 text-[12.5px] leading-snug text-slate-700">
                Found 3 unposted invoices totaling ₹18,40,000 for Apex Logistics. 2 have matching
                POs ready to post.
              </p>
              <button
                type="button"
                className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white transition-transform duration-300 hover:-translate-y-0.5"
                tabIndex={-1}
                aria-hidden="true"
              >
                Review
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Front layer - inventory alert, bottom right */}
        <motion.div
          variants={assembly(56, 52, 3)}
          style={{ y: shiftMid, transformStyle: "preserve-3d" }}
          className="absolute bottom-[12%] right-[1%] z-30 w-[38%] min-w-[150px]"
        >
          <div className={reduced ? undefined : "px-drift-3"}>
            <div className="px-glass px-hairline rounded-2xl border px-3.5 py-3">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                <Sparkles className="h-3 w-3 text-violet-500" />
                Reorder signal
              </p>
              <p className="mt-1.5 text-[12px] font-semibold leading-tight text-slate-800">
                Safety stock breached
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Contact shadow on the canvas, so the stack is sitting on something */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[14%] bottom-[1%] -z-10 h-10 rounded-[50%] bg-[radial-gradient(closest-side,rgba(3, 19, 28,0.16),transparent_72%)] blur-xl"
      />
    </div>
  );
};

export default HeroVisual;
