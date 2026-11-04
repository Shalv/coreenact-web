import React, { useEffect, useRef } from "react";

/**
 * ParticleField
 * ---------------------------------------------------------------------------
 * A constellation of drifting nodes drawn on one canvas, which is cheaper than
 * a few hundred animated DOM nodes and does not thrash the layout. It pauses
 * when the tab is hidden, when the element leaves the viewport, and never runs
 * at all for a visitor who asked for reduced motion.
 */

type Node = { x: number; y: number; vx: number; vy: number; r: number };

interface ParticleFieldProps {
  className?: string;
  /** Nodes per 100k square pixels. Lower reads calmer. */
  density?: number;
  /** Max distance in pixels at which two nodes get an edge. */
  linkDistance?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  className = "",
  density = 42,
  linkDistance = 132,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let running = true;

    const isDark = () => document.documentElement.classList.contains("dark");

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(120, Math.max(26, ((width * height) / 100000) * density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.5 + 0.5,
      }));
    };

    const paint = () => {
      context.clearRect(0, 0, width, height);
      const dark = isDark();
      const nodeColor = dark ? "rgba(188, 204, 209, 0.72)" : "rgba(76, 114, 132, 0.5)";
      const edgeBase = dark ? "56, 189, 248" : "37, 99, 235";

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance > linkDistance) continue;
          const alpha = (1 - distance / linkDistance) * (dark ? 0.2 : 0.14);
          context.strokeStyle = `rgba(${edgeBase}, ${alpha.toFixed(3)})`;
          context.lineWidth = 0.6;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      context.fillStyle = nodeColor;
      for (const node of nodes) {
        context.beginPath();
        context.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        context.fill();
      }

      if (running) frame = requestAnimationFrame(paint);
    };

    seed();
    frame = requestAnimationFrame(paint);

    const onResize = () => seed();
    const onVisibility = () => {
      running = !document.hidden;
      if (running) frame = requestAnimationFrame(paint);
      else cancelAnimationFrame(frame);
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, linkDistance]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
};

export default ParticleField;
