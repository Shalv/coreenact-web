import { useEffect, type RefObject } from "react";

/**
 * Scroll reveal, applied to content the components never opted in.
 * ---------------------------------------------------------------------------
 * Rather than wrap every section of a 10k-line component tree in an animated
 * container, this marks the blocks that start below the fold and reveals them
 * as they enter the viewport. Two details matter:
 *
 *  - Anything already on screen at mount is left completely alone. No hidden
 *    first paint, no flash, and a crawler or a no-JS reader sees the content.
 *  - Lazy route chunks keep mounting after this effect runs, so new nodes are
 *    picked up by a mutation observer instead of requiring every page to call
 *    the hook itself.
 *
 * The visual state lives in .px-reveal / .px-in in src/index.css.
 */

const BLOCK_SELECTOR = "section";
const ITEM_SELECTOR = "[class*='grid'] > *, [class*='flex'][class*='gap-'] > [class*='rounded']";
const MAX_TARGETS = 900;

const prefersReduced = (): boolean =>
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const useScrollReveal = (containerRef: RefObject<HTMLElement | null>): void => {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReduced() || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("px-in");
          observer.unobserve(entry.target);
        }
      },
      // Reveal slightly before the block lands so the motion reads as arrival,
      // not as content popping in under the visitor's eyes.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.02 },
    );

    const isCard = (el: HTMLElement): boolean =>
      el.matches("button, a, [class*='cursor-pointer']") &&
      el.matches("[class*='rounded']");

    const canSpotlight = (el: HTMLElement): boolean => {
      // Only interactive cards earn the pointer glow. When a card is already
      // positioned it can take the layered glow pseudo-element; a static one
      // gets the sheen instead, because making it relative would silently
      // re-parent every absolutely positioned child inside it. Cards that
      // paint their own gradient take the sheen either way - the pseudo and the
      // gradient would fight for background-image.
      if (!isCard(el)) return false;
      if (el.classList.contains("px-spot") || el.classList.contains("px-sheen")) return true;
      const position = window.getComputedStyle(el).position;
      const paintsGradient = el.matches("[class*='bg-gradient']");
      const wants =
        !paintsGradient && (position !== "static" ? "px-spot" : "px-sheen");
      if (wants) el.classList.add(wants);
      return true;
    };

    // What this instance has already evaluated. It is held here rather than as a
    // class left on the DOM, because the effect runs twice under StrictMode: the
    // cleanup between the two runs disconnects the observer, so a node that kept
    // a marker from the first run would be skipped by the second and stranded on
    // an observer that no longer exists.
    const evaluated = new WeakSet<HTMLElement>();

    const scan = () => {
      const candidates = [
        ...root.querySelectorAll<HTMLElement>(BLOCK_SELECTOR),
        ...root.querySelectorAll<HTMLElement>(ITEM_SELECTOR),
      ];

      let count = 0;
      for (const el of candidates) {
        if (count >= MAX_TARGETS) break;
        // Already waiting on a reveal: hand it to this observer. Observing a
        // target it is already watching is a no-op, so this only costs anything
        // after a remount, which is exactly when it is needed.
        if (el.classList.contains("px-reveal") && !el.classList.contains("px-in")) {
          observer.observe(el);
          continue;
        }
        if (evaluated.has(el)) continue;
        evaluated.add(el);
        if (canSpotlight(el)) el.classList.add("px-spot");
        if (el.classList.contains("px-in")) continue;
        // Already visible: leave it exactly as it is.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
        // Skip anything invisible by design so the reveal does not fight it.
        if (el.getAttribute("aria-hidden") === "true") continue;

        el.classList.add("px-reveal");
        observer.observe(el);
        count += 1;
      }
    };

    scan();

    // Route changes and lazy chunks add whole subtrees after mount.
    let queued = 0;
    const mutations = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    });
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      if (queued) cancelAnimationFrame(queued);
    };
  }, [containerRef]);
};

/**
 * Pointer-following spotlight for interactive cards.
 * ---------------------------------------------------------------------------
 * One delegated listener serves every card that carries the .px-spot class, so
 * the effect costs a listener and a rAF rather than a component per card. It is
 * bound to the window rather than a container so footer cards track too.
 */
export const usePointerSpotlight = (): void => {
  useEffect(() => {
    if (prefersReduced()) return;

    let frame = 0;
    let pending: { el: HTMLElement; x: number; y: number } | null = null;

    const flush = () => {
      frame = 0;
      if (!pending) return;
      const rect = pending.el.getBoundingClientRect();
      pending.el.style.setProperty("--px", `${pending.x - rect.left}px`);
      pending.el.style.setProperty("--py", `${pending.y - rect.top}px`);
      pending = null;
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const card = target?.closest<HTMLElement>(".px-spot, .px-sheen");
      if (!card) return;
      pending = { el: card, x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
};
