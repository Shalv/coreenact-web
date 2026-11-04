import React, { memo, useCallback, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";

/* ==========================================================================
   HeroHeading - the fold's headline, in three planes.

   Each line is revealed by a different machine, and the three are stacked in
   depth rather than laid flat on the canvas:

     1. "Elevate Enterprise ERP with" decodes: every glyph holds a random
        character from the machine's own alphabet and resolves to its real one
        left to right, so the sentence arrives as something being read out of a
        stream rather than typed out by hand.
     2. "Dynamics 365 Business Central" is uncovered by a scan wipe with a lit
        bar running ahead of it, and its gradient keeps flowing after the pass.
     3. "with Copilot Agents" is typed in behind a caret that blinks six times
        and stops.

   The depth is a real perspective scene: .px-hero-depth supplies the vanishing
   point, .px-hero-scene is the plane the pointer tilts, and each line rests at
   its own translateZ, so tilting separates them - the brand line sits forward
   of the ink, the tail line sits back. Scrolling hands the whole plane away
   from the reader instead of sliding it up.

   Three things keep it honest:
     - Nothing here changes layout. Perspective and translateZ are composited
       transforms, so the boxes the fold maths in .px-hero-title measures stay
       exactly as they were.
     - The resting state is the correct one, and it is the one a screen reader
       gets: the h1 carries the clean string and the animated lines are hidden
       from the accessibility tree while they scramble.
     - The armed class is only ever added when motion is allowed, and a failsafe
       timer returns the plain heading if the sequence ever stalls, so a broken
       script or an unloaded font cannot leave the fold without a headline.
   ========================================================================= */

const LINE_ONE = "Elevate Enterprise ERP with";
const LINE_TWO = "Dynamics 365 Business Central";
const LINE_THREE = "with Copilot Agents";
const FULL_HEADING = `${LINE_ONE} ${LINE_TWO} ${LINE_THREE}`;

/** The alphabet the unresolved glyphs cycle through - structure, not letters. */
const SCRAMBLE = "01<>/{}[]#$%&*+=?";

/** Where each line rests in depth, in px of translateZ. Positive is toward the
 *  reader, so the brand line stands forward of the ink and the tail line sits
 *  back in the wash under it.
 *
 *  The spread is deliberately small. Perspective scales a line about the scene's
 *  vanishing point, so every line here is also pulled a little toward the centre
 *  of the block - too much depth and the three lines close on each other faster
 *  than they shrink, and the headline overlaps itself at exactly the sizes where
 *  the leading is already tight. These three values cost less pitch than the
 *  margin on .px-hero-line gives back, which is what keeps the brand line's caps
 *  clear of the p in "Enterprise". */
const LINE_Z = [-34, 20, -12];

/** When each line's reveal begins, in seconds after the heading is armed. The
 *  three overlap on purpose: the line above is nearly settled before the next
 *  one starts, so the headline reads as one sentence assembling rather than as
 *  three effects queued in a row. */
const DECODE_AT = 0.18;
const WIPE_AT = 1.05;
const TYPE_AT = 1.95;

/** How long the decode takes to clear the line, before the stagger noise. */
const DECODE_SPAN = 1050;

const L1_WORDS = LINE_ONE.split(" ");
/** Global index of every glyph on line one, so the refs land in one dense
 *  array in reading order instead of leaving holes where the spaces were. */
const L1_INDEX: number[][] = (() => {
  let n = 0;
  return L1_WORDS.map((word) => Array.from(word).map(() => n++));
})();

interface HeroHeadingProps {
  /** Utilities owned by the hero, so the type scale stays in one place. */
  className?: string;
  reduced: boolean;
  /** The hero's own scroll progress, so the plane can recede as the fold leaves. */
  scrollProgress: MotionValue<number>;
}

export const HeroHeading: React.FC<HeroHeadingProps> = ({ className, reduced, scrollProgress }) => {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const glyphRefs = useRef<HTMLSpanElement[]>([]);
  const rafRef = useRef(0);
  const timers = useRef<number[]>([]);
  /** Where the decode has got to, so a resize or a late font never re-covers a
   *  word the reader has already been given back. */
  const phase = useRef<"idle" | "decoding" | "done">("idle");

  // ----------------------------------------------------------------- the tilt
  // The pointer tips the plane; springs keep it heavy enough that the type feels
  // like it has mass rather than tracking the cursor.
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springX = useSpring(tiltX, { stiffness: 52, damping: 18, mass: 0.9 });
  const springY = useSpring(tiltY, { stiffness: 52, damping: 18, mass: 0.9 });

  // Scrolling pulls the plane back and tips it over the top edge, so the fold
  // leaves the reader instead of being dragged off the top of the screen.
  const recedeZ = useTransform(scrollProgress, [0, 1], [0, reduced ? 0 : -130]);
  const recedeTilt = useTransform(scrollProgress, [0, 1], [0, reduced ? 0 : 7]);
  const sceneRotateX = useTransform([springX, recedeTilt], (latest: number[]) => latest[0] + latest[1]);
  const sceneRotateY = springY;

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  /** Put every glyph back the way the markup says, with no stream left on it. */
  const resetGlyphs = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    phase.current = "done";
    glyphRefs.current.forEach((span) => {
      if (!span) return;
      span.textContent = span.dataset.c ?? "";
      span.classList.remove("is-scr");
    });
  }, []);

  /** Freeze one width per glyph so the stream cannot shuffle the line's measure
   *  while it resolves.
   *
   *  Two things here are not obvious. The widths are the authored characters' -
   *  measured with the real letters put back first - because the machine's own
   *  alphabet is all digits, and a # or a % is roughly twice the width of the l
   *  it stands in for: freeze the stream instead and the line is locked wider than
   *  the words, which is how a three-line headline ends up breaking into four.
   *  And the line is lifted out of the scene for the measurement, because a rect
   *  taken inside the perspective returns the line drawn at its resting depth -
   *  about 3% narrow at line one - and freezing that as layout would squeeze the
   *  tracking the finished line is meant to carry. */
  const lockWidths = useCallback(() => {
    const spans = glyphRefs.current;
    const line = spans.find(Boolean)?.closest<HTMLElement>(".px-hero-line");

    spans.forEach((span) => {
      if (!span) return;
      span.style.width = "";
      span.textContent = span.dataset.c ?? "";
      span.classList.remove("is-scr");
    });

    if (line) line.style.transform = "none";
    const widths = spans.map((span) => (span ? span.getBoundingClientRect().width : 0));
    if (line) line.style.transform = "";

    spans.forEach((span, i) => {
      if (span) span.style.width = `${widths[i]}px`;
    });
  }, []);

  /** Cover the frozen boxes with the machine's own characters. Called after the
   *  widths are locked, never before, so the scramble only ever paints inside a
   *  measure that already belongs to the real line. */
  const scramble = useCallback(() => {
    glyphRefs.current.forEach((span) => {
      if (!span) return;
      span.textContent = SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
      span.classList.add("is-scr");
    });
  }, []);

  /** The decode: resolve times spread left to right with a little noise, so the
   *  line clears like a signal locking rather than a curtain being drawn. */
  const runDecode = useCallback(() => {
    const spans = glyphRefs.current.filter(Boolean);
    if (!spans.length) return;
    phase.current = "decoding";
    const start = performance.now();
    const resolveAt = spans.map(
      (_, i) => 160 + (i / spans.length) * DECODE_SPAN + Math.random() * 140,
    );

    const frame = (now: number) => {
      const elapsed = now - start;
      let settled = true;
      spans.forEach((span, i) => {
        if (elapsed >= resolveAt[i]) {
          if (span.textContent !== span.dataset.c) {
            span.textContent = span.dataset.c ?? "";
            span.classList.remove("is-scr");
          }
        } else {
          settled = false;
          span.textContent = SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
          span.classList.add("is-scr");
        }
      });
      if (settled) phase.current = "done";
      else rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);
  }, []);

  /** Hard reveal used by the failsafe. The three lines are put back readable
   *  with important declarations, because a plain inline style is outranked by
   *  both a filled animation and the armed start state, and either would keep the
   *  ink hidden: a background tab can hold the document timeline at zero, and a
   *  machine slow enough to miss the sequence still deserves a headline. */
  const forceReadable = useCallback(() => {
    const h1 = h1Ref.current;
    if (!h1) return;
    const set = (sel: string, prop: string, value: string) => {
      const el = h1.querySelector<HTMLElement>(sel);
      if (el) el.style.setProperty(prop, value, "important");
    };
    resetGlyphs();
    set(".px-hero-decoded", "opacity", "1");
    set(".px-hero-brand", "clip-path", "none");
    set(".px-hero-typed", "clip-path", "none");
    // is-armed is left exactly as it was: it is rendered by React, and an
    // important inline declaration outranks it anyway. is-live is this effect's
    // own class, so adding it here is what lets the two reveals finish on their
    // end states instead of stopping half drawn.
    h1.classList.add("is-live");
  }, [resetGlyphs]);

  useEffect(() => {
    const h1 = h1Ref.current;
    if (!h1 || reduced) return;

    // Whatever happens, the words come back: the failsafe returns the plain
    // heading just after the sequence should have finished.
    timers.current.push(
      window.setTimeout(() => {
        cancelAnimationFrame(rafRef.current);
        forceReadable();
      }, 5200),
    );

    const begin = () => {
      try {
        h1.classList.add("is-live");
        timers.current.push(window.setTimeout(runDecode, DECODE_AT * 1000));
      } catch {
        forceReadable();
      }
    };

    // Wait for the display face, then measure and start. The armed class is on
    // the markup from the first render, so the finished headline never flashes
    // before the machines get going.
    const fonts = document.fonts
      ? Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 1500)),
        ])
      : Promise.resolve();

    let prepRaf = 0;
    fonts.then(() => {
      try {
        // Measure the words, then cover them: the other way round freezes the
        // stream's own width onto the line.
        lockWidths();
        scramble();
      } catch {
        /* the failsafe above still returns the readable heading */
      }
      prepRaf = requestAnimationFrame(begin);
    });

    // The race above gives up after a second and a half. If the display face is
    // still arriving, the frozen measure belongs to the fallback, so it gets
    // taken again when the real one lands.
    const onFontsLanded = () => {
      if (phase.current === "done") return;
      try {
        lockWidths();
        scramble();
      } catch {
        /* same: the failsafe still returns the readable heading */
      }
    };
    document.fonts?.addEventListener("loadingdone", onFontsLanded);

    const onResize = () => {
      // The type scale moves with the viewport, so the frozen widths have to be
      // taken again or the line would keep an old measure at a new size.
      lockWidths();
      if (phase.current !== "done") scramble();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      cancelAnimationFrame(prepRaf);
      clearTimers();
      window.removeEventListener("resize", onResize);
      document.fonts?.removeEventListener("loadingdone", onFontsLanded);
      // Only the class this effect owns goes back. React renders is-armed, and a
      // remount will not rewrite a className it believes it already set - taking
      // that one away is how the heading ends up armed for nothing.
      h1.classList.remove("is-live");
    };
  }, [reduced, lockWidths, scramble, resetGlyphs, runDecode, forceReadable]);

  // ------------------------------------------------------------ pointer tilt
  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      tiltY.set(nx * 3.4);
      tiltX.set(-ny * 2.2);
    };
    const onLeave = () => {
      tiltX.set(0);
      tiltY.set(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      tiltX.set(0);
      tiltY.set(0);
    };
  }, [reduced, tiltX, tiltY]);

  const cssVars = (vars: Record<string, string | number>) => vars as React.CSSProperties;

  return (
    <div className="px-hero-depth">
      <motion.div
        className="px-hero-scene"
        style={{ rotateX: sceneRotateX, rotateY: sceneRotateY, z: recedeZ }}
      >
        <h1
          ref={h1Ref}
          className={`px-hero-h1 px-display px-hero-title font-bold text-slate-900 select-none dark:text-white ${
            reduced ? "" : "is-armed"
          } ${className ?? ""}`}
          aria-label={FULL_HEADING}
        >
          {/* 1. The decoded line. Every glyph is its own fixed-width box so the
                 stream cannot move the line's measure, and the words are kept as
                 nowrap units with the space between them put back by hand. */}
          <span className="px-hero-line px-hero-decoded" style={cssVars({ "--px-hero-z": `${LINE_Z[0]}px` })} aria-hidden="true">
            {L1_WORDS.map((word, wi) => (
              <React.Fragment key={word + wi}>
                <span className="px-hero-word">
                  {Array.from(word).map((char, ci) => (
                    <span
                      className="px-hero-glyph"
                      data-c={char}
                      key={`${word}-${ci}`}
                      ref={(node) => {
                        if (node) glyphRefs.current[L1_INDEX[wi][ci]] = node;
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
                {wi < L1_WORDS.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </span>

          {/* 2. The brand line, uncovered by a scan wipe with the lit bar running
                 in front of the pass, then left flowing under the ink. The bar and
                 the box belong to the wrapper: a child of text-clipped ink is not
                 painted at all. */}
          <span className="px-hero-line" style={cssVars({ "--px-hero-z": `${LINE_Z[1]}px` })} aria-hidden="true">
            <span className="px-hero-brand-box">
              <span className="px-hero-brand" style={cssVars({ "--px-hero-wipe-delay": `${WIPE_AT}s` })}>
                {LINE_TWO}
              </span>
              <span className="px-hero-brand-bar" />
            </span>
          </span>

          {/* 3. The tail line, typed in behind a caret that gives up blinking.
                 The step count is the real character count, so the reveal lands
                 one letter per step whatever the wording turns into later. */}
          <span className="px-hero-line" style={cssVars({ "--px-hero-z": `${LINE_Z[2]}px` })} aria-hidden="true">
            <span
              className="px-hero-typed-box"
              style={cssVars({ "--px-hero-type-delay": `${TYPE_AT}s`, "--px-hero-chars": LINE_THREE.length })}
            >
              <span className="px-hero-typed">{LINE_THREE}</span>
              <span className="px-hero-caret" />
            </span>
          </span>
        </h1>
      </motion.div>
    </div>
  );
};

export default memo(HeroHeading);
