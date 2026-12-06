# 005 — Remove entrance slides and slow hovers that read as template motion

**Blocking status:** none (no fork, no DS change)

Provenance: canon rules **KR-15** (hard: no animation on first render), **KR-16** (hard: duration follows the weight of the action; direct feedback 100–160 ms), **KR-21** (hard: hover highlight needs a click), **DEC-1** (hard: structure before decoration); detector G-5, G-6 (orange). Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
1. **Sign-in page slides in from both sides.** `app/auth/signin/page.tsx`:
   - `:79-82` left column `initial={{ opacity: 1, x: -20 }} … transition={{ duration: 0.6 }}`
   - `:104-109` each benefit card `initial={{ opacity: 1, y: 20 }} … transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}`
   - `:126-129` value line `delay: 0.6`
   - `:138-141` right column `initial={{ opacity: 1, x: 20 }} … transition={{ duration: 0.6, delay: 0.2 }}`
   The fades were already neutralised (`opacity: 1`), leaving only a staggered drift whose sole effect is that the sign-in form arrives 0.8s late. The rest of the site (hero, categories) is deliberately static or CSS-only.
2. **Testimonials stagger up on scroll.** `components/testimonials/TestimonialCard.tsx:48-52`: `initial={{ opacity: 1, y: 20 }} whileInView … transition={{ duration: 0.5, delay: index * 0.1 }}`. Same pattern. The card also carries a 48px decorative quote glyph at 10% opacity (`:55-57`), a stock testimonial-card ornament (DEC-1: remove it and nothing is lost). And the card highlights on hover (`:54` `<Card className="h-full hover:bg-accent transition-colors duration-200 … group">`) although it is not clickable (KR-21).
3. **Blog image hover is 500ms** (KR-16: direct feedback is 100–160 ms). `app/blog/page.tsx:231` and `:303`: `transition-transform duration-500 group-hover:scale-[1.03]`. 500ms feels sluggish for a hover response.
4. **Progress bar animates width.** `components/ui/progress.tsx:25`: `transition-[width] duration-300 ease-in-out` (layout-thrashing property).

## Repo conventions
Motion elsewhere is CSS, transform/opacity only, ≤200ms on interaction, with `motion-reduce:` guards — e.g. `components/landing/ToolCategories.tsx:139` `transition-colors duration-150 motion-reduce:transition-none`.

## Steps
1. `app/auth/signin/page.tsx`: replace the four `m.div` wrappers listed in Problem 1 with plain `div`, deleting their `initial`, `animate` and `transition` props (keep `className` and `key`). If `m` is then unused, remove it from the `framer-motion` import.
2. `components/testimonials/TestimonialCard.tsx`: replace the outer `m.div` (`:47-53`) with `<div className="h-full">`; delete the decorative quote block (`:55-57`, the `<div className="absolute top-0 right-0 p-3 opacity-10 …"><Quote …/></div>`) and the `Quote` import if unused; remove `m` from the import if unused. On the `<Card>` (`:54`) remove `hover:bg-accent`, `transition-colors`, `duration-200` and `group` (the hover existed only for the glyph and the highlight). The `index` prop may become unused: keep it in the props type to avoid touching callers.
3. `app/blog/page.tsx:231` and `:303`: `duration-500` → `duration-150`.
4. `components/ui/progress.tsx:24-27`: the indicator currently is
   ```tsx
   <div className="h-full w-full flex-1 bg-primary transition-[width] duration-300 ease-in-out"
        style={{ width: `${percentage}%` }} />
   ```
   Change it to
   ```tsx
   <div className="h-full w-full flex-1 origin-left bg-primary transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={{ transform: `scaleX(${percentage / 100})` }} />
   ```

## Scope bounds
Do not touch `HeroMotionBackground.tsx` (its 700ms is a one-time ambient fade-in, not an interaction), the `VibeHero` bar drop, or framer-motion usage in other files.

## Verification
- `/auth/signin` at 1440px: both columns are in place on first paint (record a performance trace or screen video: no horizontal movement).
- Homepage testimonials: visible without scrolling animation; no quote glyph.
- `/blog`: hovering a card image zooms within ~150ms.
- Homepage testimonials: hovering a card changes nothing (it is not a link).
- Any page using `<Progress>` (grep `components/ui/progress`): bar still fills correctly at 0, 50, 100.
