# 008 — Press feedback: scale(0.96), defined once

**Blocking status:** `TOUCHES-DS` (`components/ui/button.tsx` base recipe) · not REQUIRES-APPROVAL

Provenance: canon rule **KR-10** (hard, judgement: a pressed button responds with `scale(0.96)`; no feedback and other feedback are both findings), **US-004** (fix at the source). Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
1. The shared `Button` (`components/ui/button.tsx:8`, the `cva` base string) has **no** press state; it only sets `transition-colors`.
2. Six hand-built link buttons use a 1px drop instead:
   `components/landing/VibeHero.tsx:121`, `components/landing/CTASection.tsx:22`, `components/landing/NewsletterSection.tsx:82`, `components/layout/Footer.tsx:84`, `components/layout/Footer.tsx:171`, `components/tools/FeaturedSpotlight.tsx:55` — each contains
   `transition-transform duration-150 active:translate-y-px … motion-reduce:transition-none motion-reduce:active:translate-y-0`.

## Target
Press = `active:scale-[0.96]`, 150ms, transform only, off under reduced motion.

## Steps
1. `components/ui/button.tsx:8`: in the base string replace `transition-colors` with `transition-[color,background-color,transform] duration-150 active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100`.
2. In the six files above, replace `active:translate-y-px` → `active:scale-[0.96]` and `motion-reduce:active:translate-y-0` → `motion-reduce:active:scale-100`. Keep `transition-transform duration-150`.
3. If a file's class string has no `transition-transform`, add it.
4. Judgement (no canon rule): in the same file, the `xl` size (`components/ui/button.tsx:30`) is `rounded-full`, a pill in a system whose radius is 2px (`--radius: 0.125rem`); its only caller (`app/newsletter/page.tsx:151`) already overrides it with `rounded-none`. Change `rounded-full` → `rounded-lg` (= `var(--radius)`) in that variant so the recipe matches the system.

## Scope bounds
No colour, size or layout change. Do not add press feedback to links that are not styled as buttons, or to the category rows in `ToolCategories.tsx`.

## Verification
- `grep -rn "active:translate-y-px" app components` returns nothing.
- In a browser at 1440px, hold the mouse down on: hero "Find my stack", CTA "Find your stack", newsletter submit, footer button, any shadcn `<Button>` (e.g. `/pricing`): each shrinks slightly and returns on release; in the DevTools rendering panel with "prefers-reduced-motion: reduce", none moves.
- Check light and dark (US-003).
