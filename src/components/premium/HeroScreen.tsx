import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { EASE, SPRING, useMotionReduced } from "../../lib/motion";

/**
 * HeroScreen
 * ---------------------------------------------------------------------------
 * The product visual on the right of the hero: one moving picture resting on a
 * pure white canvas, held up by the shadow it casts rather than by a coloured
 * panel behind it. Depth comes from three restrained gestures - an arrival, a
 * pointer-driven tilt and a slower scroll drift.
 *
 * Under reduced motion the clip does not play. The frame loads to its first
 * image and stays there, because a moving picture is a flourish and a still one
 * is not an obstacle.
 */

const VIDEO_SRC = "/assets/hero-visual.mp4";

interface HeroScreenProps {
  /** 0 at the top of the hero, 1 once it has scrolled away. */
  scrollProgress?: MotionValue<number>;
  className?: string;
}

export const HeroScreen: React.FC<HeroScreenProps> = ({
  scrollProgress,
  className = "",
}) => {
  const reduced = useMotionReduced();
  const videoRef = useRef<HTMLVideoElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(pointerX, SPRING.soft);
  const tiltY = useSpring(pointerY, SPRING.soft);
  const rotateY = useTransform(tiltX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(tiltY, [-0.5, 0.5], [4, -4]);

  const zero = useMotionValue(0);
  const progress = scrollProgress ?? zero;
  const depthShift = useTransform(progress, [0, 1], [0, reduced ? 0 : -46]);

  // A paused video only paints its first frame once the data is there, so wait
  // for it rather than leaving an empty box.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !reduced) return;
    const hold = () => {
      video.pause();
      video.currentTime = 0;
    };
    if (video.readyState >= 2) {
      hold();
      return;
    }
    video.addEventListener("loadeddata", hold, { once: true });
    return () => video.removeEventListener("loadeddata", hold);
  }, [reduced]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width - 0.5);
    pointerY.set((event.clientY - box.top) / box.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      role="group"
      aria-label="Coreenact product interface"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className={`relative w-full ${className}`}
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: EASE.premium, delay: reduced ? 0 : 0.45 }}
        style={{
          y: reduced ? undefined : depthShift,
          rotateX: reduced ? 0 : rotateX,
          rotateY: reduced ? 0 : rotateY,
          transformStyle: "preserve-3d",
          perspective: 1400,
        }}
      >
        {/* The container is part of the design: a thin sculpted bezel, no plate
            behind it, nothing that reads as a card holding a card. */}
        <div className="px-sculpt-static rounded-[1.4rem] p-2">
          <video
            ref={videoRef}
            className="block aspect-[4/3] w-full rounded-[1rem] object-cover"
            src={VIDEO_SRC}
            autoPlay={!reduced}
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        </div>
      </motion.div>

      {/* Contact shadow, so the screen sits on the page instead of floating
          above it without cause. */}
      <div
        aria-hidden="true"
        className="mx-auto mt-5 h-5 w-[72%] rounded-[50%] bg-slate-900/10 blur-[16px] dark:bg-black/45"
      />
    </div>
  );
};

export default HeroScreen;
