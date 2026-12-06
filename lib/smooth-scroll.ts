/**
 * Smooth scroll that falls back to a jump when the browser does not move.
 * Some embedded viewers (in-app browsers, iframes) silently ignore a smooth
 * window.scrollTo, which would leave the user on the old page or step.
 * With reduced motion requested it jumps straight away.
 */
export function smoothScrollTo(top: number): void {
  if (typeof window === "undefined") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = window.scrollY;
  if (Math.abs(start - top) < 1) return;
  window.scrollTo({ top, behavior: reduce ? "instant" : "smooth" });
  if (reduce) return;
  window.setTimeout(() => {
    if (window.scrollY === start) window.scrollTo({ top, behavior: "instant" });
  }, 400);
}
