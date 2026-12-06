# 004 — Site-wide custom cursor and scroll-progress widgets

**Blocking status:** `REQUIRES-APPROVAL` (remove vs keep-and-fix, below) · not TOUCHES-DS

Provenance: canon rules **UR-1** (hard: effects ship only if requested or in the approved layout) and **US-002** (needed additions are proposed, not shipped). Whether these effects were ever requested is unknown to the audit, which is why this plan is an owner decision. Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
`app/layout.tsx:127-128` mounts two effects on every page:
```tsx
<ScrollProgress />
<CustomCursor />
```
- `components/effects/CustomCursor.tsx`: a 40px **round** ring (`rounded-full border-2 border-[#ff4a1f]`, line ~47) that trails the pointer on a spring (`damping: 20, stiffness: 250`). A spring-lagged cursor follower is one of the most recognisable "AI template" tells. It also contradicts the site's own shape language (`--radius: 0.125rem`, square everywhere), has no `prefers-reduced-motion` branch, and adds a global `mousemove` listener on every page.
- `components/effects/ScrollProgress.tsx`: a scroll bar plus a fixed bottom-right circular percentage badge. Readers of a directory do not need to know they are 37% down the page; the badge also covers content in the corner on small laptops.

## Decision the owner must make (before Step 1)
- **Route A — remove both (auditor's recommendation).** The hero motion graphic and the orange bar already carry the brand; these add noise, not identity. Lowest risk, less JS on every page.
- **Route B — keep, but make them native to the system.** Cursor: square (`rounded-none`), `border-vibe-electric` instead of `#ff4a1f`, return `null` under `matchMedia('(prefers-reduced-motion: reduce)')`, and mount only on `/`. ScrollProgress: keep only the thin top bar on long reading pages (`/blog/[slug]`, `/tool/[slug]`), drop the circular badge.

## Steps — Route A
1. In `app/layout.tsx`, delete lines 127-128 and the now-unused imports on lines 14 and 16. If the surrounding `<LazyMotionProvider>` (lines 126-129) is then empty, delete it too.
2. Leave `components/effects/*.tsx` files in place; a follow-up can delete them once nothing imports them (`grep -rn "CustomCursor\|ScrollProgress" app components`).

## Steps — Route B
1. `CustomCursor.tsx`: replace `rounded-full` with `rounded-none` and `border-[#ff4a1f]` with `border-vibe-electric`; at the top of the effect, `if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;`.
2. Move `<CustomCursor />` from `app/layout.tsx` into `app/page.tsx` only.
3. `ScrollProgress.tsx`: remove the circular badge variant (the block rendering the `-rotate-90` SVG, around line 82-120); move `<ScrollProgress />` from the layout into `app/blog/[slug]/page.tsx` and `app/tool/[slug]/page.tsx`.

## Scope bounds
Do not touch `HeroMotionBackground.tsx` or any other motion.

## Verification
- Load `/`, `/tools`, `/blog/<any>` at 1440px: the native cursor is the only cursor (Route A) or the ring is square and only on `/` (Route B).
- With OS "reduce motion" on: no follower anywhere.
- Lighthouse "Total Blocking Time" on `/` should not get worse.
