import React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { EASE, useMotionReduced } from "../../lib/motion";

/**
 * ScrollProgress
 * ---------------------------------------------------------------------------
 * A hairline at the very top that reports how far into the page you are. It is
 * fixed and 2px tall, so it never costs layout, and it collapses to nothing
 * under reduced motion, where a moving bar is the least useful feedback.
 */
export const ScrollProgress: React.FC = () => {
  const reduced = useMotionReduced();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-violet-500 shadow-[0_0_14px_rgba(161, 182, 191,0.55)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE.premium }}
    />
  );
};

export default ScrollProgress;
