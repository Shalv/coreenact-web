import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { SPRING, useMotionReduced } from "../../lib/motion";

/**
 * CursorGlow
 * ---------------------------------------------------------------------------
 * A soft light that follows the pointer, giving the page a sense of responding
 * to the visitor rather than being looked at. It only mounts on devices with a
 * fine pointer, and never on reduced motion.
 */
export const CursorGlow: React.FC = () => {
  const reduced = useMotionReduced();
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const glowX = useSpring(x, SPRING.gentle);
  const glowY = useSpring(y, SPRING.gentle);

  useEffect(() => {
    if (reduced) return;
    const fine =
      typeof window.matchMedia === "function" && window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (event: PointerEvent) => {
      x.set(event.clientX - 220);
      y.set(event.clientY - 220);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, x, y]);

  if (!enabled || reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: glowX, y: glowY }}
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[440px] w-[440px] rounded-full lg:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(76, 114, 132,0.07),rgba(76, 114, 132,0.045)_42%,transparent_68%)] mix-blend-multiply dark:bg-[radial-gradient(circle,rgba(161, 182, 191,0.13),rgba(76, 114, 132,0.07)_42%,transparent_68%)] dark:opacity-90 dark:mix-blend-screen" />
    </motion.div>
  );
};

export default CursorGlow;
