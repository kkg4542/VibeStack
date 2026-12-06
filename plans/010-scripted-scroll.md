# 010 — Scripted scrolling that confirms it arrived

**Blocking status:** none

Provenance: canon rule **KR-18** (hard: do not rely on `html { scroll-behavior: smooth }` when the page scrolls from code; confirm arrival and jump if `scrollY` has not changed after 400 ms). Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
`app/globals.css:302-304` sets `html { scroll-behavior: smooth; }`, and six call sites scroll from code with no arrival check:
`app/build/page.tsx:17,22`, `app/submit-stack/page.tsx:91`, `app/tools/ToolsList.tsx:251,266,285` — e.g. `window.scrollTo({ top: 400, behavior: 'smooth' });`. In embedded viewers (in-app browsers, iframes) a smooth `scrollTo` can silently not move, leaving the user on the old pagination/step.

## Target
New file `lib/smooth-scroll.ts`:
```ts
/** Smooth scroll that falls back to a jump when the browser does not move (KR-18). */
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
```

## Steps
1. Create `lib/smooth-scroll.ts` with the code above.
2. In each of the six call sites, replace `window.scrollTo({ top: X, behavior: 'smooth' })` (either quote style) with `smoothScrollTo(X)` and add `import { smoothScrollTo } from "@/lib/smooth-scroll";`.
3. `app/globals.css:302-304`: wrap the rule so in-page anchor links keep smoothness only when motion is welcome:
   ```css
   @media (prefers-reduced-motion: no-preference) {
     html { scroll-behavior: smooth; }
   }
   ```

## Scope bounds
No change to scroll targets (`0`, `400`) or to when scrolling happens.

## Verification
- `grep -rn "behavior: ['\"]smooth" app components` returns only `lib/smooth-scroll.ts`.
- `/tools`: change page; the list scrolls to the top of the results. Repeat with reduce-motion on: it jumps.
- Unit test (vitest): mock `window.scrollTo` as a no-op, call `smoothScrollTo(400)`, advance timers 400 ms, expect a second call with `behavior: "instant"`.
