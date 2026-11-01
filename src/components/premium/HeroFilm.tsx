import React, { useEffect, useRef } from "react";
import { useMotionReduced } from "../../lib/motion";

/**
 * HeroFilm
 * ---------------------------------------------------------------------------
 * The ground the fold stands on: one continuous clip of ambient light, laid full
 * bleed behind the process drawing and pushed so slowly that the loop is never
 * found. It is treated as a light plate rather than as footage - no subject, no
 * faces, nothing that competes with a headline - and it is not opaque, so the
 * tint the site backdrop is drifting underneath keeps coming through it.
 *
 * Three manners, because a background clip is a bill the visitor pays:
 *   - reduced motion  : holds on its first frame, which is a still glow anyway
 *   - off screen      : paused, so nothing is decoded once the fold has left
 *   - no JavaScript    : never plays at all (autoPlay is set by React)
 */

const FILM_SRC = "/assets/hero-ambient.mp4";

export const HeroFilm: React.FC = () => {
  const reduced = useMotionReduced();
  const videoRef = useRef<HTMLVideoElement>(null);

  // A paused clip only paints its first frame once the data is there, so wait
  // for it instead of leaving the stage empty.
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

  // Never keep decoding something nobody can currently see.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* Blocked by the browser's autoplay policy - the still frame stays. */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Oversized past the push, so the slow zoom never exposes an edge. The
          move lives here and not on the video itself: the element below carries
          no transform of its own to fight with. */}
      <div className={reduced ? "absolute -inset-[7%]" : "px-film-push absolute -inset-[7%]"}>
        <video
          ref={videoRef}
          className="px-film block h-full w-full object-cover"
          src={FILM_SRC}
          autoPlay={!reduced}
          loop
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
        />
      </div>
    </div>
  );
};

export default HeroFilm;
