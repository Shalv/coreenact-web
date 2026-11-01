import React from "react";
import { motion, type HTMLMotionProps, type TargetAndTransition } from "motion/react";
import { EASE, VARIANTS, type RevealPreset } from "../../lib/motion";

interface RevealProps extends HTMLMotionProps<"div"> {
  /** Entrance preset from the shared motion vocabulary. */
  preset?: RevealPreset;
  /** Seconds to wait before the entrance starts. */
  delay?: number;
  /** Distance multiplier applied to the preset's own offset. */
  distance?: number;
  /** Replay every time the block enters the viewport instead of once. */
  repeat?: boolean;
}

/**
 * Reveal
 * ---------------------------------------------------------------------------
 * In-view entrance for the blocks that want to arrive with intent. Content
 * that is already on screen at mount should use <Reveal mountOnLoad /> styles
 * through the component's own initial/animate pair instead - see Hero.
 */
export const Reveal: React.FC<RevealProps> = ({
  preset = "blur",
  delay = 0,
  distance = 1,
  repeat = false,
  children,
  style,
  ...rest
}) => {
  const base = VARIANTS[preset];
  const initial: TargetAndTransition = { ...base.initial };
  const animate: TargetAndTransition = { ...base.animate };

  // distance scales the preset's own offset so a section can arrive from
  // further away without a new variant per case.
  const offsets = initial as Record<string, unknown>;
  for (const axis of ["x", "y"] as const) {
    const value = offsets[axis];
    if (typeof value === "number") offsets[axis] = value * distance;
  }

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: !repeat, margin: "-6% 0px -6% 0px" }}
      transition={{ duration: 0.8, ease: EASE.premium, delay }}
      style={style}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

/** Words that rise out of a mask, line by line. */
export const RevealWords: React.FC<{
  text: string;
  className?: string;
  wordClassName?: string;
  startDelay?: number;
  step?: number;
}> = ({ text, className, wordClassName, startDelay = 0, step = 0.055 }) => (
  <span className={className} aria-label={text}>
    {text.split(" ").map((word, index) => (
      <span key={`${word}-${index}`} className={`px-word ${wordClassName ?? ""}`} aria-hidden="true">
        <span style={{ animationDelay: `${startDelay + index * step}s` }}>{word}&nbsp;</span>
      </span>
    ))}
  </span>
);

export default Reveal;
