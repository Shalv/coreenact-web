import React, { useEffect, useState } from "react";
import { ParticleField } from "./ParticleField";
import { useTheme } from "../../context/ThemeContext";

/**
 * PremiumBackdrop
 * ---------------------------------------------------------------------------
 * The fixed layer every page sits on. It is theme-split on purpose.
 *
 * Light (the default): the canvas stays white, but it is no longer empty. One
 * soft beam sits where the eye lands and three fields of tinted light drift
 * through the room on cycles of 46 to 74 seconds. No alpha in this direction is
 * above a sixth, so the surface still reads as paper - it is paper with a light
 * on it, which is what gives the sculpted cards something to be lit by and
 * something to cast a shadow against.
 *
 * Dark: the original cinematic layer is kept intact - tinted wash, three slow
 * aurora fields, blueprint grid, particle constellation and grain - because in a
 * dark room light is what creates the depth. The one background video the site
 * used to run here is gone; the only footage on the site is the hero's light
 * plate, which HeroFilm lays onto the fold.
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

  // The lit white room. Kept as a real element so the layer stack in App.tsx
  // does not shift when the theme changes, and fixed so the light stays put
  // while the page moves through it.
  if (!isDark) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
      >
        <div className="px-beam absolute inset-0" />
        <div className="absolute inset-0">
          <div className="px-aura px-aura-a left-[-18%] top-[-22%] h-[72vh] w-[72vh]" />
          <div className="px-aura px-aura-b right-[-16%] top-[4%] h-[60vh] w-[60vh]" />
          <div className="px-aura px-aura-c left-[26%] bottom-[-26%] h-[64vh] w-[64vh]" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#03131c]"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#03131c] via-[#03131c] to-[#03131c]" />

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
            "linear-gradient(to right, rgba(76, 114, 132,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(76, 114, 132,0.16) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(120% 90% at 50% 0%, #03131c 8%, rgba(3, 19, 28,0.35) 42%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 0%, #03131c 8%, rgba(3, 19, 28,0.35) 42%, transparent 78%)",
        }}
      />

      {/* Constellation */}
      <div className="absolute inset-0">{motionAllowed ? <ParticleField /> : null}</div>

      {/* Grain, so gradients do not band on large screens */}
      <div className="px-grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      {/* Vignette to keep the eye on the column of content */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_38%,rgba(3, 19, 28,0.55)_100%)]" />
    </div>
  );
};

export default PremiumBackdrop;
