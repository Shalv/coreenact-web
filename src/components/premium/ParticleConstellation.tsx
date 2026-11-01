import React, { useEffect, useRef } from "react";
import { useMotionReduced } from "../../lib/motion";

/**
 * ParticleConstellation
 * ---------------------------------------------------------------------------
 * Dust that links to other dust as it drifts, and to the pointer when it is
 * close enough to reach it. Everything happens on one canvas: pairs within reach
 * get a hairline whose weight comes from how close they are, so the field reads
 * as one connected structure forming and dissolving rather than as dots.
 *
 * It is dust rather than a screensaver because every mote obeys the same two
 * things as the drawing behind it: gravity and the lamp. A particle falls at its
 * terminal velocity - set by its own size, so the heavy ones arrive first and
 * none of them accelerates into a streak - it is carried sideways by a slow sway
 * that small motes feel more than big ones, and it is lit on the side facing up
 * and left. Nothing in this field random-walks.
 *
 * The loop stops whenever the layer is off-screen or the tab is hidden, and with
 * reduced motion a single still frame is painted instead - the field stays, the
 * movement goes.
 */

interface ParticleConstellationProps {
  className?: string;
  /** Particles per square pixel. Clamped by a floor and a ceiling. */
  density?: number;
  linkDistance?: number;
  pointerDistance?: number;
}

interface Spark {
  x: number;
  y: number;
  /** Velocity carried by the air and the pointer. Gravity is not part of it -
      a falling mote is already at terminal speed, so weight is added where the
      position is advanced instead. */
  vx: number;
  vy: number;
  r: number;
  /** Sway: how far aside the air carries this mote, and how fast it cycles. */
  phase: number;
  omega: number;
  sway: number;
}

/**
 * Terminal velocity in pixels a frame, per unit of radius. In air this still the
 * drag balances weight almost at once, so a mote does not accelerate - it simply
 * falls at the speed its size allows, for as long as it is falling.
 */
const SETTLE_RATE = 0.07;

/** How far aside the air carries a mote over one sway cycle, in pixels, scaled by
    its size: the smaller it is, the more the same air moves it. */
const SWAY_BASE = 5.4;

/**
 * The field is inked from the hero stage palette tokens, so the sparks turn with
 * the theme the way the drawing behind them does. A canvas cannot be handed a
 * var(), so the pair is resolved on mount and again whenever the theme changes.
 */
const FALLBACK_INK = { spark: "148, 197, 253", pointer: "125, 211, 252" };

const readInk = () => {
  if (typeof window === "undefined") return FALLBACK_INK;
  const styles = getComputedStyle(document.documentElement);
  const pick = (token: string, fallback: string) =>
    styles.getPropertyValue(token).trim() || fallback;
  return {
    spark: pick("--px-spark", FALLBACK_INK.spark),
    pointer: pick("--px-spark-pointer", FALLBACK_INK.pointer),
  };
};

export const ParticleConstellation: React.FC<ParticleConstellationProps> = ({
  className = "",
  density = 0.000055,
  linkDistance = 128,
  pointerDistance = 170,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useMotionReduced();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let sparks: Spark[] = [];
    let frame = 0;
    let running = false;
    const pointer = { x: 0, y: 0, live: false };
    let ink = readInk();

    const seed = () => {
      const count = Math.round(Math.min(86, Math.max(26, width * height * density)));
      sparks = Array.from({ length: count }, () => {
        const r = Math.random() * 1.3 + 0.55;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          r,
          // Where each mote is in its own sway, and how slowly that sway turns -
          // ten to fifteen seconds a cycle, so the field is never seen to wiggle.
          phase: Math.random() * Math.PI * 2,
          omega: 0.007 + Math.random() * 0.004,
          sway: SWAY_BASE / r,
        };
      });
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < sparks.length; i += 1) {
        const a = sparks[i];

        for (let j = i + 1; j < sparks.length; j += 1) {
          const b = sparks[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > linkDistance) continue;
          const weight = 1 - dist / linkDistance;
          ctx.strokeStyle = `rgba(${ink.spark}, ${(weight * weight * 0.34).toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        if (pointer.live) {
          const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dist < pointerDistance && dist > 1) {
            const weight = 1 - dist / pointerDistance;
            ctx.strokeStyle = `rgba(${ink.pointer}, ${(weight * weight * 0.5).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
            // A soft pull, so the field leans towards the cursor instead of
            // scattering away from it.
            a.vx += ((pointer.x - a.x) / dist) * weight * 0.006;
            a.vy += ((pointer.y - a.y) / dist) * weight * 0.006;
          }
        }
      }

      for (const s of sparks) {
        // Damping keeps the pointer pull from building into a slingshot.
        s.vx *= 0.992;
        s.vy *= 0.992;
        const drift = 0.16;
        if (s.vx > drift) s.vx = drift;
        if (s.vx < -drift) s.vx = -drift;
        if (s.vy > drift) s.vy = drift;
        if (s.vy < -drift) s.vy = -drift;

        // The step: the air it floats in, the sway of that air, and its own
        // steady fall. Terminal velocity is not an acceleration, so the fall is
        // added as a displacement - the pointer can lean a mote, it cannot make
        // it fall faster or send it drifting off as a streak.
        s.phase += s.omega;
        s.x += s.vx + Math.cos(s.phase) * s.sway * s.omega;
        s.y += s.vy + s.r * SETTLE_RATE;

        if (s.x < -20) s.x = width + 20;
        if (s.x > width + 20) s.x = -20;
        if (s.y < -20) s.y = height + 20;
        // Dust that reached the floor is carried back up by the room's one
        // convection current, so the field never drains and never piles up.
        if (s.y > height + 20) {
          s.y = -20;
          s.x = Math.random() * width;
        }

        // And the light on it. A mote is a body with a lit side, and the lamp in
        // this composition sits up and to the left of everything, so the speck of
        // highlight is offset that way on every single one of them.
        ctx.fillStyle = `rgba(${ink.spark}, 0.36)`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${ink.spark}, 0.78)`;
        ctx.beginPath();
        ctx.arc(s.x - s.r * 0.34, s.y - s.r * 0.34, s.r * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      paint();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.live = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= box.width && pointer.y <= box.height;
    };

    const handlePointerLeave = () => {
      pointer.live = false;
    };

    resize();
    paint();

    // A theme switch changes the ink without changing any geometry, so the field
    // simply repaints from the new tokens.
    const themeWatch = new MutationObserver(() => {
      ink = readInk();
      paint();
    });
    themeWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (reduced) {
      // One still frame is the whole effect.
      const observer = new ResizeObserver(() => {
        resize();
        paint();
      });
      observer.observe(canvas);
      return () => {
        observer.disconnect();
        themeWatch.disconnect();
      };
    }

    const onResize = () => {
      resize();
      paint();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    // Never animate something nobody can currently see.
    const visibility = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0.01 }
    );
    visibility.observe(canvas);

    const onShown = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onShown);

    start();

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", onShown);
      visibility.disconnect();
      themeWatch.disconnect();
    };
  }, [reduced, density, linkDistance, pointerDistance]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
};

export default ParticleConstellation;
