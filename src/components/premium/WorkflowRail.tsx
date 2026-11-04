import React from "react";
import { motion, type Variants } from "motion/react";
import {
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Calculator,
  Cloud,
  CreditCard,
  FileCheck2,
  Fingerprint,
  KeyRound,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Table2,
  Truck,
  UserRound,
  Zap,
  Code2,
  Bot,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { EASE, useMotionReduced } from "../../lib/motion";

/**
 * WorkflowRail
 * ---------------------------------------------------------------------------
 * The execution sequence in the Blueprint studio, drawn rather than listed. Each
 * step extends a connector towards the next one as it arrives, so the line and
 * the nodes come in as a single ordered gesture and the diagram explains the
 * order of work instead of merely naming it.
 *
 * Changing scenario re-keys the rail, which replays the draw - the diagram
 * reads as a live pipeline responding to the prompt rather than a static image.
 */

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  scan: ScanLine,
  code: Code2,
  cloud: Cloud,
  check: CheckCircle2,
  trigger: Zap,
  key: KeyRound,
  table: Table2,
  truck: Truck,
  bot: Bot,
  brain: BrainCircuit,
  zap: Zap,
  user: UserRound,
  calc: Calculator,
  card: CreditCard,
  book: BookOpen,
  shield: ShieldCheck,
  irn: Fingerprint,
  sign: FileCheck2,
  ai: Sparkles,
};

interface WorkflowRailProps {
  steps: { title: string; desc: string; icon: string }[];
  /** Replay the draw when this changes. */
  runKey?: string;
}

export const WorkflowRail: React.FC<WorkflowRailProps> = ({ steps, runKey }) => {
  const reduced = useMotionReduced();

  const rail: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
      };

  const node: Variants = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 14, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: EASE.premium },
        },
      };

  /**
   * One connector per gap, measured off its own node rather than off the grid,
   * so it always ends exactly where the next node begins. Each segment starts
   * drawing just after the node it leaves, which is what makes the line read as
   * a sequence instead of a rule that happens to sit behind the list.
   */
  const segmentDelay = (idx: number) => 0.3 + idx * 0.14;

  const segmentH: (idx: number) => Variants = (idx) =>
    reduced
      ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
      : {
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { duration: 0.5, ease: EASE.glide, delay: segmentDelay(idx) },
          },
        };

  const segmentV: (idx: number) => Variants = (idx) =>
    reduced
      ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
      : {
          hidden: { scaleY: 0 },
          visible: {
            scaleY: 1,
            transition: { duration: 0.5, ease: EASE.glide, delay: segmentDelay(idx) },
          },
        };

  return (
    <div key={runKey} className="relative">
      {/* Track: one connector per gap, drawn by the node it leaves from. */}

      <motion.ol
        variants={rail}
        initial="hidden"
        animate="visible"
        className="m-0 list-none p-0 relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5"
      >
        {steps.map((step, idx) => {
          const Icon = STEP_ICONS[step.icon] ?? Layers;
          return (
            <motion.li
              key={idx}
              variants={node}
              className="list-none relative flex lg:block items-start gap-3.5 h-full"
            >
              {/* Node sitting on the rail */}
              <span className="relative z-[1] flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-slate-200 font-mono text-[11px] font-bold text-blue-700 shadow-[0_2px_8px_-2px_rgba(3, 19, 28,0.25)]">
                0{idx + 1}
              </span>

              {/* The gap to the next node: a static hairline with the coloured
                  line drawing over it. Ends where the next circle starts, so
                  nothing runs past the last step. Hidden at two columns, where
                  a line would cross a column instead of a node. */}
              {idx < steps.length - 1 && (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute left-[1.75rem] top-[0.875rem] hidden h-px w-[calc(100%-0.5rem)] bg-slate-200 lg:block"
                  />
                  <motion.span
                    aria-hidden="true"
                    variants={segmentH(idx)}
                    className="absolute left-[1.75rem] top-[0.875rem] hidden h-px w-[calc(100%-0.5rem)] origin-left bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 lg:block"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-[0.875rem] top-[1.75rem] block h-[calc(100%-0.75rem)] w-px bg-slate-200 sm:hidden"
                  />
                  <motion.span
                    aria-hidden="true"
                    variants={segmentV(idx)}
                    className="absolute left-[0.875rem] top-[1.75rem] block h-[calc(100%-0.75rem)] w-px origin-top bg-gradient-to-b from-blue-600 via-indigo-500 to-sky-400 sm:hidden"
                  />
                </>
              )}

              <div className="px-sculpt group flex-1 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-blue-600 dark:text-sky-400 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-110">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-emerald-500 opacity-70 transition-opacity duration-500 group-hover:opacity-100">
                    <BadgeCheck className="w-4 h-4" />
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-snug">
                  {step.title}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.li>
          );
        })}
      </motion.ol>
    </div>
  );
};

export default WorkflowRail;
