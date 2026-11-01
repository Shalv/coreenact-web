import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, useMotionReduced } from "../../lib/motion";

interface PageTransitionProps {
  /** Changing this value is what triggers the transition: pass the route key. */
  routeKey: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * PageTransition
 * ---------------------------------------------------------------------------
 * Routes here swap content rather than reload, so without a transition the
 * interface just blinks into a new page. The view eases out, a light curtain
 * sweeps across, and the next view eases in from underneath it - three
 * properties (opacity, y, blur) and one sweep, which stays cheap.
 */
export const PageTransition: React.FC<PageTransitionProps> = ({
  routeKey,
  children,
  className = "",
}) => {
  const reduced = useMotionReduced();

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={routeKey}
          className={className}
          initial={
            reduced ? false : { opacity: 0, y: 22, filter: "blur(10px)" }
          }
          animate={
            reduced ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          exit={reduced ? undefined : { opacity: 0, y: -14, filter: "blur(8px)", transition: { duration: 0.24 } }}
          transition={{ duration: 0.45, ease: EASE.premium }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {!reduced && (
        <AnimatePresence initial={false}>
          <motion.div
            key={`curtain-${routeKey}`}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[65]"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE.glide }}
          >
            <div className="h-full w-full bg-gradient-to-r from-transparent via-blue-500/12 to-transparent" />
          </motion.div>
        </AnimatePresence>
      )}
    </>
  );
};

export default PageTransition;
