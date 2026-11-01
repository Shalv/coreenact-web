/**
 * Reveal failsafe.
 * ---------------------------------------------------------------------------
 * Scroll reveals hide content until an IntersectionObserver says otherwise, and
 * that callback never arrives when the document is printed, saved as a
 * snapshot, or rendered while the tab is backgrounded. Anything still waiting
 * to be revealed at that point gets shown exactly as it is, because a page that
 * moves is a nicety and a page with blank holes in it is a defect.
 */
export const installRevealFailsafe = (): void => {
  if (typeof document === "undefined") return;

  const revealAll = () => {
    document
      .querySelectorAll<HTMLElement>(".px-reveal:not(.px-in)")
      .forEach((el) => el.classList.add("px-in"));
  };

  // Returning to a backgrounded tab: reveal only what the visitor can already
  // see, since the observer missed those callbacks. Anything still below the
  // fold keeps its entrance, which is the point of it.
  const revealInView = () => {
    document
      .querySelectorAll<HTMLElement>(".px-reveal:not(.px-in)")
      .forEach((el) => {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) el.classList.add("px-in");
      });
  };

  // Masked headline words ride a CSS keyframe. Print and snapshot renders can
  // capture them before their delay elapses, which would put an empty heading on
  // the page, so they are dropped straight into their end state instead.
  const settleWords = () => {
    document
      .querySelectorAll<HTMLElement>(".px-word > span")
      .forEach((el) => {
        el.style.animation = "none";
        el.style.opacity = "1";
        el.style.transform = "none";
      });
  };

  window.addEventListener("beforeprint", () => {
    revealAll();
    settleWords();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") revealInView();
  });

  // And once on a timer, in case the observer is simply not going to fire in
  // this environment. Blocks further down the page are left untouched. The
  // headline is deliberately not settled here: its entrance runs on a real
  // timeline that keeps advancing while a tab is hidden, so forcing it early
  // would replace an animation with a jump cut. Print is the one case where the
  // entrance will never play, so that is where the words get pinned.
  window.setTimeout(revealInView, 2500);
};

export default installRevealFailsafe;
