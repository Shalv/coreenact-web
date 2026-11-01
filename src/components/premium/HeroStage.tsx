import React from "react";
import { HeroFilm } from "./HeroFilm";

/**
 * HeroStage
 * ---------------------------------------------------------------------------
 * The band behind the hero words, and it is now still: the ambient light clip
 * the fold stands on, plus the washes that keep the caption at full contrast
 * over it. The manufacturing drawing, the dust drifting in its beam and the
 * specular pass that crossed them have been taken out - nothing in this layer
 * moves on its own any more, and nothing here takes clicks; the whole band is
 * pointer-transparent so the caption behaves like the text it is.
 *
 * The stage paints no ground of its own colour. The lit white room that
 * PremiumBackdrop holds behind every route is the surface, and the hero's clip
 * (HeroFilm) is laid onto it as a light plate - so the fold is the same space as
 * every other page, only lit harder.
 *
 * The washes were six layers when the drawing needed settling. Without inked
 * machinery on the plate only the ones that do work remain: a flat settle over
 * the clip, the bright plate the headline sits on, the top edge handed to the
 * nav, and the foot handed back to white so the film never ends on a seam that
 * scrolls. Every value comes from the stage palette tokens, so the same layers
 * serve white and dark.
 */

export const HeroStage: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden"
    >
      {/* The ground: one clip of ambient light laid full bleed, kept at 70% so
          the drifting tint of the site backdrop still comes through it. */}
      <HeroFilm />

      <div className="px-scrim-flat absolute inset-0" />
      <div className="px-scrim-plate absolute inset-0" />
      <div className="px-scrim-top absolute inset-x-0 top-0 h-44" />
      <div className="px-scrim-bottom absolute inset-x-0 bottom-0 h-40" />
      <div className="px-scrim-vignette absolute inset-0" />
      <div className="px-scrim-cast absolute inset-0" />

      <div className="px-grain px-stage-grain absolute inset-0" />
    </div>
  );
};

export default HeroStage;
