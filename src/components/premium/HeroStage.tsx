import React from "react";
import { HeroFilm } from "./HeroFilm";

/**
 * HeroStage
 * ---------------------------------------------------------------------------
 * The band behind the hero words, and it is now still: the clip the fold stands
 * on, plus the washes that keep the caption at full contrast over it. The
 * manufacturing drawing, the dust drifting in its beam and the specular pass
 * that crossed them have been taken out - nothing in this layer moves on its own
 * any more, and nothing here takes clicks; the whole band is pointer-transparent
 * so the caption behaves like the text it is.
 *
 * This is the one band on the site that is not in the lit white room. The clip
 * is a night field, so the section paints its own ground under it (see
 * .px-hero-dark in src/index.css) and wears the `dark` class, which is what
 * turns the caption over to the dark palette. The site's fixed backdrop is still
 * behind everything, but the film runs near-opaque here, so it stops reading
 * through the fold: the room the hero stands in is the one it carries.
 *
 * The washes were six layers when the drawing needed settling. Without inked
 * machinery on the plate only the ones that do work remain: a flat settle over
 * the clip, the dark plate the headline sits on, the top edge handed to the nav,
 * and the foot, which is left dark so the band ends at the fold line instead of
 * thinning out in the middle of the screen. Every value comes from the stage
 * palette tokens, so the same layers serve white and dark.
 */

export const HeroStage: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden"
    >
      {/* The ground: one clip laid full bleed over the section's own night base,
          near-opaque so the field is what the fold actually stands on. */}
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
