import React from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { ParticleConstellation } from "./ParticleConstellation";
import { ManufacturingProcess } from "./ManufacturingProcess";
import { HeroFilm } from "./HeroFilm";
import { useMotionReduced } from "../../lib/motion";

/**
 * HeroStage
 * ---------------------------------------------------------------------------
 * The band behind the hero words: a manufacturing ERP process drawing that is
 * quietly running - work travelling along the wires between planning, materials,
 * the shop floor and the ledger - with dust drifting in the light over it and a
 * scrim under the type. Nothing here takes clicks; the layer is
 * pointer-transparent so the caption behaves like the text it is.
 *
 * The stage paints no ground of its own colour. The lit white room that
 * PremiumBackdrop holds behind every route is the surface, and the hero's clip
 * (HeroFilm) is laid onto it as a light plate - so the fold is the same space as
 * every other page, only lit harder. Four gestures belong to the fold alone: the
 * film, the process drawing, a specular light pass that crosses it, and the dust
 * that gathers in its margins.
 *
 * Motion comes in two speeds. The drawing breathes on its own - a slow Ken Burns
 * that keeps the stage alive while the visitor reads - and separates from the
 * copy as the fold scrolls away, travelling a little slower than the words and
 * widening a little as it goes, which is what puts distance between the caption
 * and the plant behind it. Under reduced motion both stop, the light pass is
 * never mounted, and the drawing stays complete.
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
      {/* The ground: one clip of ambient light laid full bleed, pushed slowly and
          kept at 70% so the drifting tint of the site backdrop still comes
          through it. */}
      <HeroFilm />

      {/* Oversized by a little more than the travel, so the parallax never
          exposes an edge. The scroll transform is written here, so the idle
          breathing has to live on the element inside it - a CSS transform and a
          motion transform on one element would cancel each other out. */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-x-0 -inset-y-16 will-change-transform"
      >
        <div className={reduced ? "absolute inset-0" : "px-ken-burns absolute inset-0"}>
          <ManufacturingProcess className="absolute inset-0" />
        </div>
      </motion.div>

      {/* The light pass. One long specular band crosses the whole fold every
          nineteen seconds and spends most of that cycle off stage, so it reads
          as a lamp being moved past glass rather than as a looping animation.
          It sits under the washes on purpose: the plate over the caption column
          keeps the words at their full contrast while it travels. */}
      {!reduced && (
        <div className="px-sweep absolute inset-y-[-20%] left-0 w-[44%]" />
      )}

      {/* Washes. These no longer establish a surface - the lit room the backdrop
          paints is the surface - so they only settle the inked drawing and
          protect the caption column. They were five layers of white over white,
          which flattened the drawing without adding depth; now they are thin
          enough that the light keeps reading through. Every value comes from the
          stage palette tokens, so the same five layers serve white and dark. */}
      <div className="px-scrim-flat absolute inset-0" />
      <div className="px-scrim-plate absolute inset-0" />
      <div className="px-scrim-top absolute inset-x-0 top-0 h-44" />
      {/* The foot of the fold, handed back to white. The clip is a lit surface
          and the section underneath paints pure white, so without this the film
          would end on a horizontal seam that scrolls. */}
      <div className="px-scrim-bottom absolute inset-x-0 bottom-0 h-40" />
      <div className="px-scrim-vignette absolute inset-0" />
      <div className="px-scrim-cast absolute inset-0" />

      {/* Dust in the beam. Masked to the flanks so the motes gather around the
          caption instead of drifting across it, and lifted back to a full
          presence now that nothing whitewashes the stage any more. */}
      <div className="absolute inset-0 [mask-image:radial-gradient(74%_58%_at_50%_46%,transparent_34%,rgba(0,0,0,0.55)_66%,black_100%)] [-webkit-mask-image:radial-gradient(74%_58%_at_50%_46%,transparent_34%,rgba(0,0,0,0.55)_66%,black_100%)]">
        <ParticleConstellation density={0.000024} className="absolute inset-0 opacity-60" />
      </div>

      <div className="px-grain px-stage-grain absolute inset-0" />
    </div>
  );
};

export default HeroStage;
