import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SPRING, useMotionReduced } from "../../lib/motion";

interface CoverflowProps {
  /** One node per card. The carousel owns the geometry, the caller owns the artwork. */
  cards: React.ReactNode[];
  /** Card names, used for the live region, the dots and the position read-out. */
  labels: string[];
  ariaLabel: string;
  /** Shown under the read-out on touch widths, where the gesture is less obvious. */
  swipeHint?: string;
}

interface Geometry {
  /** Card width in pixels. */
  cw: number;
  /** Horizontal distance the first step covers - over cw, so the cards keep a gap. */
  spread: number;
  /** How far each step swings toward the visitor. */
  forward: number;
  /** Rotation per step in degrees. */
  angle: number;
  /** How many cards stay live on either side of the centre. */
  window: number;
}

const readGeometry = (stageWidth: number): Geometry => {
  // A phone stage is barely wider than one card, so the walls have to tuck
  // behind the centre card instead of standing clear of it. Past the tablet
  // break there is room for the gap that makes the deck read as a row.
  const narrow = stageWidth < 640;
  const cw = narrow
    ? Math.round(Math.min(232, stageWidth - 96))
    : stageWidth < 768
      ? 288
      : stageWidth < 1280
        ? 336
        : 360;
  return {
    cw,
    spread: Math.round(cw * (narrow ? 0.78 : 1.08)),
    // Positive, so the neighbours grow instead of receding - that is what turns
    // them into the tall walls at the edges of the stage.
    forward: narrow ? 150 : 215,
    angle: narrow ? 40 : 46,
    window: 2,
  };
};

/**
 * The one place the coverflow shape is defined. `offset` is the card's signed
 * distance from the centre in cards, so a mid-drag frame and a settled frame go
 * through the same maths - that is what stops the gesture from visibly snapping.
 *
 * Rotation is negative per step: a card to the right turns its left edge away
 * and its right edge toward the visitor, so every card faces the centre of the
 * stage. Only the centre card is square on, which is what makes it the one you
 * can actually read.
 */
const slideOf = (offset: number, g: Geometry) => {
  const a = Math.abs(offset);
  const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;
  // The first step moves a full spread; later steps compress, because a wall
  // already at the edge of the stage has nowhere left to go.
  const x = g.spread * (a <= 1 ? a : 1 + (a - 1) * 0.78);
  // Only the first step swings forward. Anything past it falls back into the
  // plane, so a second card reads as depth behind the wall rather than a second
  // wall competing with it - and its paint order then matches its distance.
  const z = g.forward * (a <= 1 ? a : Math.max(0.06, 1 - (a - 1) * 0.94));
  return {
    x: sign * x,
    z,
    rot: -sign * Math.min(a * g.angle, g.angle * 1.28),
    scale: 1,
    opacity: a > g.window + 0.4 ? 0 : 1,
    visibility: a > g.window + 0.45 ? "hidden" : "visible",
    zIndex: 100 - Math.round(a * 10),
  };
};

/** Derives every animated property of one card from the shared position value. */
const useCardMotion = (pos: MotionValue<number>, index: number, geom: Geometry) => {
  const at = useCallback((p: number) => slideOf(index - p, geom), [index, geom]);

  return {
    x: useTransform(pos, (p) => at(p).x),
    z: useTransform(pos, (p) => at(p).z),
    rot: useTransform(pos, (p) => at(p).rot),
    scale: useTransform(pos, (p) => at(p).scale),
    opacity: useTransform(pos, (p) => at(p).opacity),
    visibility: useTransform(pos, (p) => at(p).visibility),
    zIndex: useTransform(pos, (p) => at(p).zIndex),
  };
};

/**
 * One card in the stage. It subscribes to the position value instead of receiving
 * props per frame, so dragging sixty pixels never re-renders React.
 */
const Slide: React.FC<{
  index: number;
  pos: MotionValue<number>;
  geom: Geometry;
  total: number;
  label: string;
  isCenter: boolean;
  onSelect: (index: number) => void;
  children: React.ReactNode;
}> = ({ index, pos, geom, total, label, isCenter, onSelect, children }) => {
  const m = useCardMotion(pos, index, geom);
  const transform = useMotionTemplate`translate(-50%, -50%) translateX(${m.x}px) translateZ(${m.z}px) rotateY(${m.rot}deg) scale(${m.scale})`;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 will-change-transform"
      style={{
        width: geom.cw,
        transform,
        opacity: m.opacity,
        visibility: m.visibility,
        zIndex: m.zIndex,
      }}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${label}`}
    >
      {/* A side card is furniture, not a form: inert keeps its buttons out of the
          tab order while it hangs off to one side, and one transparent control
          underneath it does the bringing-forward. */}
      <div inert={!isCenter || undefined}>{children}</div>
      {!isCenter && (
        <button
          type="button"
          onClick={() => onSelect(index)}
          aria-label={`Bring ${label} to the centre`}
          className="absolute inset-0 rounded-2xl cursor-pointer"
        />
      )}
    </motion.div>
  );
};

/**
 * Coverflow
 * ---------------------------------------------------------------------------
 * 3D cover-flow carousel: the centre card faces the visitor square on, the cards
 * either side hinge away on the Y axis and recede into the depth. Drag, click a
 * side card, arrow keys or the dots all move the same position value, so every
 * route through the set animates identically.
 *
 * The stage measures itself - card width and the live window come from the real
 * column, so the same component works in a narrow mobile column and a 1480px
 * section. Visitors who ask the system for reduced motion get the plain grid.
 */
export const Coverflow: React.FC<CoverflowProps> = ({
  cards,
  labels,
  ariaLabel,
  swipeHint,
}) => {
  const reduced = useMotionReduced();
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, startPos: 0, dragging: false, moved: false });
  const [geom, setGeom] = useState<Geometry>(() => readGeometry(1024));
  const [active, setActive] = useState(0);
  const pos = useMotionValue(0);

  const count = cards.length;

  const goTo = useCallback(
    (next: number) => {
      const target = Math.max(0, Math.min(count - 1, next));
      setActive(target);
      if (reduced) {
        pos.set(target);
        return;
      }
      animate(pos, target, SPRING.soft);
    },
    [count, pos, reduced]
  );

  /* Measure the stage so the geometry follows the real column rather than a guess. */
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const apply = () => setGeom(readGeometry(stage.clientWidth));
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  /* Filter chips can shrink the set under the carousel - never point past the end. */
  useEffect(() => {
    if (active > count - 1) goTo(count - 1);
  }, [active, count, goTo]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || count < 2) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = { startX: event.clientX, startPos: pos.get(), dragging: true, moved: false };
    // Capture the pointer so the drag keeps tracking when the finger or cursor
    // runs past the edge of the stage; the browser releases it on pointerup.
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.dragging) return;
    const dx = event.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < 7) return;
    d.moved = true;
    // A half-card of rubber band at each end, then it stops: the first and last
    // card should feel like an edge, not like an endless reel.
    const raw = d.startPos - dx / geom.spread;
    pos.set(Math.max(-0.5, Math.min(count - 0.5, raw)));
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d.dragging) return;
    d.dragging = false;
    // Only a real drag snaps to a card; a tap must reach the card's own buttons.
    if (d.moved) goTo(Math.round(pos.get()));
  };

  /* A drag that ends over a button must not also fire that button's click. */
  const handleClickCapture = (event: React.MouseEvent) => {
    if (!drag.current.moved) return;
    drag.current.moved = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: count - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
  };

  /* No motion preference: every card in a plain grid, all readable at once. */
  if (reduced) {
    return <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">{cards}</div>;
  }

  const single = count <= 1;

  return (
    <div
      className="relative"
      role="group"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stageRef}
        className="px-coverflow-stage relative overflow-hidden select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
      >
        {cards.map((card, index) => (
          <Slide
            key={index}
            index={index}
            pos={pos}
            geom={geom}
            total={count}
            label={labels[index] ?? `Item ${index + 1}`}
            isCenter={index === active}
            onSelect={goTo}
          >
            {card}
          </Slide>
        ))}

        {!single && (
          <>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Previous module"
              className="absolute left-1 sm:left-3 top-1/2 z-[220] -translate-y-1/2 grid place-items-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-slate-200 dark:border-slate-700 bg-white/92 dark:bg-slate-900/92 text-blue-700 dark:text-sky-300 shadow-md backdrop-blur-xs transition hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === count - 1}
              aria-label="Next module"
              className="absolute right-1 sm:right-3 top-1/2 z-[220] -translate-y-1/2 grid place-items-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-slate-200 dark:border-slate-700 bg-white/92 dark:bg-slate-900/92 text-blue-700 dark:text-sky-300 shadow-md backdrop-blur-xs transition hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </>
        )}
      </div>

      {/* Pagination: position as dots, each one a direct jump, plus the name in view. */}
      {!single && (
        <div className="mt-6 flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-2">
            {cards.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                aria-label={labels[index] ?? `Go to card ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === active
                    ? "w-7 bg-blue-600 dark:bg-sky-400"
                    : "w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600"
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 text-center">
            <span className="font-mono">
              {active + 1}/{count}
            </span>
            <span className="mx-2 text-slate-300 dark:text-slate-600">·</span>
            <span className="text-blue-700 dark:text-sky-300">{labels[active]}</span>
            {swipeHint && (
              <span className="block mt-1 font-medium text-slate-400 dark:text-slate-500 sm:hidden">
                {swipeHint}
              </span>
            )}
          </p>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {`${labels[active] ?? ""} — card ${active + 1} of ${count}`}
      </p>
    </div>
  );
};

export default Coverflow;
