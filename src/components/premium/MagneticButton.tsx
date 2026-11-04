import React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { SPRING, useMotionReduced } from "../../lib/motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  /** How far the button travels toward the pointer, in pixels. */
  pull?: number;
  tone?: "primary" | "ghost" | "ink";
  type?: "button" | "submit";
  ariaLabel?: string;
}

const TONES: Record<NonNullable<MagneticButtonProps["tone"]>, string> = {
  primary:
    "text-white bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 shadow-[0_18px_40px_-18px_rgba(76, 114, 132,0.85)] hover:shadow-[0_26px_54px_-18px_rgba(76, 114, 132,0.9)]",
  ghost:
    "text-slate-800 dark:text-slate-100 px-glass px-hairline border border-slate-200/80 dark:border-slate-700/60",
  ink: "text-white bg-slate-900 dark:bg-white dark:text-slate-900 border border-slate-700/40 dark:border-slate-200/60",
};

/**
 * MagneticButton
 * ---------------------------------------------------------------------------
 * The face of the button leans toward the cursor before the click resolves,
 * which is the cheapest way to make an action feel physical. Disabled entirely
 * under reduced-motion, where it degrades to a plain hover lift.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className = "",
  pull = 12,
  tone = "primary",
  type = "button",
  ariaLabel,
}) => {
  const reduced = useMotionReduced();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING.snappy);
  const springY = useSpring(y, SPRING.snappy);

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * pull * 2);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * pull);
  };

  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={release}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      aria-label={ariaLabel}
      className={`px-shine group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl font-semibold transition-colors duration-300 cursor-pointer ${TONES[tone]} ${className}`}
    >
      <span className="px-shine-mask" aria-hidden="true" />
      <span className="relative z-[1] inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
};

export default MagneticButton;
