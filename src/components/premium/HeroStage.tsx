import React from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { ParticleConstellation } from "./ParticleConstellation";
import { ManufacturingProcess } from "./ManufacturingProcess";
import { useMotionReduced } from "../../lib/motion";

/**
 * HeroStage
 * ---------------------------------------------------------------------------
 * The band behind the hero words: a manufacturing ERP process drawing that is
 * quietly running - work travelling along the wires between planning, materials,
 * the shop floor and the ledger - with a thin field of sparks over it and a
 * scrim under the type. Nothing here takes clicks; the layer is
 * pointer-transparent so the caption behaves like the text it is.
 *
 * The stage has no background of its own. Whatever is behind the rest of the
 * site - the aurora, blueprint grid and sphere of PremiumBackdrop in the dark
 * theme, the plain white canvas in the light one - is what the drawing runs on,
 * so the hero is the same space as every other route rather than a room apart.
 *
 * The drawing breathes with the scroll rather than on its own timer: it travels
 * a little slower than the copy and widens a little as it goes, which is what
 * puts distance between the words and the plant behind them. Under reduced
 * motion it holds still and nothing travels, but the drawing stays complete.
 */

interface HeroStageProps {
  /** 0 at the top of the hero, 1 once it has scrolled away. */
  scrollProgress?: MotionValue<number>;
}

export const HeroStage: React.FC<HeroStageProps> = ({ scrollProgress }) => {
  const reduced = useMotionReduced();

  const zero = useMotionValue(0);
  const progress = scrollProgress ?? zero;
  const mediaY = useTransform(progress, [0, 1], [0, reduced ? 0 : 72]);
  const mediaScale = useTransform(progress, [0, 1], [1.02, reduced ? 1.02 : 1.09]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden"
    >
      {/* Oversized by a little more than the travel, so the parallax never
          exposes an edge. */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-x-0 -inset-y-16 will-change-transform"
      >
        <ManufacturingProcess className="absolute inset-0" />
      </motion.div>

      {/* Washes. These no longer establish a surface - the backdrop behind the
          whole site already does that - so they only settle the inked drawing and
          protect the caption column. The plate over the words is the strong one;
          the flat wash is thin enough that the aurora keeps reading through. Every
          value comes from the stage palette tokens, so the same five layers serve
          white and dark themes. */}
      <div className="px-scrim-flat absolute inset-0" />
      <div className="px-scrim-plate absolute inset-0" />
      <div className="px-scrim-top absolute inset-x-0 top-0 h-44" />
      <div className="px-scrim-vignette absolute inset-0" />
      <div className="px-scrim-cast absolute inset-0" />

      {/* Held back a little, because the backdrop's own particle field is now
          visible in this band too and two full-strength fields would compete. */}
      <ParticleConstellation density={0.000028} className="absolute inset-0 opacity-35" />

      <div className="px-grain px-stage-grain absolute inset-0" />
    </div>
  );
};

export default HeroStage;
