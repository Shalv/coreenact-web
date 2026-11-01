import React, { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { EASE, useMotionReduced } from "../../lib/motion";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

/**
 * CountUp
 * ---------------------------------------------------------------------------
 * Rolls a number into place the first time it enters view. It only ever renders
 * a figure that was passed in: nothing here derives or estimates a value, so
 * the component cannot become a way of putting an invented metric on the page.
 */
export const CountUp: React.FC<CountUpProps> = ({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.4,
  className = "",
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useMotionReduced();
  const [display, setDisplay] = useState(reduced ? value : 0);
  // Fallback for the case where the observer never reports back - a tab opened
  // in the background, a snapshot render. A figure frozen at zero is worse than
  // a figure that simply arrives.
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) setForced(true);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  const visible = inView || forced;

  useEffect(() => {
    if (!visible || reduced) return;
    // A backgrounded tab is handed no animation frames, so the roll would sit
    // mid-flight with nothing driving it. There the figure simply arrives.
    if (document.hidden) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE.glide,
      onUpdate: (latest) => setDisplay(latest),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [visible, reduced, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export default CountUp;
