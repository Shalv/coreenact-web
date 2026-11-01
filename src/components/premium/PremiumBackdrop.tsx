import React, { useEffect, useState } from "react";
import { ParticleField } from "./ParticleField";
import { useTheme } from "../../context/ThemeContext";

/**
 * PremiumBackdrop
 * ---------------------------------------------------------------------------
 * The fixed layer every page sits on. It is theme-split on purpose.
 *
 * Light (the default): the canvas is pure white and stays that way. Nothing is
 * painted behind the content - no wash, no aurora, no grid, no particles. Depth
 * in this direction comes entirely from sculpted surfaces and the shadows they
 * cast, which is what makes the cards read as physical objects on a gallery
 * wall instead of panels on a coloured screen.
 *
 * Dark: the original cinematic layer is kept intact - tinted wash, three slow
 * aurora fields, blueprint grid, particle constellation, the particle-sphere
 * video and grain - because in a dark room light is what creates the depth.
 */

const AURORA = [
  {
    className:
      "left-[-12%] top-[-18%] h-[62vh] w-[62vh] bg-blue-500/26 animate-aurora",
  },
  {
    className:
      "right-[-14%] top-[8%] h-[56vh] w-[56vh] bg-sky-400/20 animate-aurora-slow",
  },
  {
    className:
      "left-[28%] bottom-[-24%] h-[58vh] w-[58vh] bg-violet-500/18 animate-float-slow",
  },
];

export const PremiumBackdrop: React.FC = () => {
  const { isDark } = useTheme();
  const [motionAllowed, setMotionAllowed] = useState(true);

  useEffect(() => {
    const allowed =
      typeof window.matchMedia !== "function" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotionAllowed(allowed);
  }, []);

  // Pure white canvas. Kept as a real element so the layer stack in App.tsx
  // does not shift when the theme changes.
  if (!isDark) {
    return <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-white" />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070f]"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b16] via-[#05070f] to-[#0a1120]" />

      {/* Aurora fields */}
      <div className="absolute inset-0 blur-[110px]">
        {AURORA.map((layer) => (
          <div
            key={layer.className}
            className={`absolute rounded-full ${layer.className}`}
          />
        ))}
      </div>

      {/* Blueprint grid, masked so it dissolves before it competes with content */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(37,99,235,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.16) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(120% 90% at 50% 0%, #000 8%, rgba(0,0,0,0.35) 42%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 0%, #000 8%, rgba(0,0,0,0.35) 42%, transparent 78%)",
        }}
      />

      {/* Particle video */}
      {motionAllowed && (
        <video
          className="absolute right-[-10%] top-0 hidden h-[110vh] w-[70vw] object-cover opacity-[0.16] mix-blend-screen lg:block"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          src="/hero-particle-sphere.mp4"
        />
      )}

      {/* Constellation */}
      <div className="absolute inset-0">{motionAllowed ? <ParticleField /> : null}</div>

      {/* Grain, so gradients do not band on large screens */}
      <div className="px-grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      {/* Vignette to keep the eye on the column of content */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_38%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
};

export default PremiumBackdrop;
