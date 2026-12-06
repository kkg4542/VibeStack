# 002 — One display-heading utility instead of 62 copies of the same class string

**Blocking status:** `TOUCHES-DS` (`app/globals.css`) · not REQUIRES-APPROVAL

Provenance: canon rule **US-004** (hard, judgement), evidence from detector B-3 and C-4 hits on the same strings. Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
The display heading is the site's signature (Big Shoulders, uppercase, tight leading), but it is re-typed by hand. `font-display … uppercase leading-[0.88|0.9] tracking-[-0.005em]` appears **62 times**, and four pages each declare their own identical constant:

```ts
// app/submit-tool/page.tsx:25, app/roadmap/page.tsx:163, app/sponsor/page.tsx:107, app/pricing/page.tsx:94
const H2 = "font-display text-balance text-[clamp(32px,4vw,56px)] uppercase leading-[0.9] tracking-[-0.005em] text-foreground";
```
Leading already drifted (0.88 vs 0.9). `app/globals.css:577` separately sets `.font-display { line-height: .88 }`, which every instance then overrides.

## Target
Add to `app/globals.css` (after the `.font-display` rule at line 577):
```css
@utility display {
  font-family: var(--font-display);
  text-transform: uppercase;
  line-height: 0.88;
  letter-spacing: -0.005em;
}
@utility display-section { font-size: clamp(32px, 4vw, 56px); }
@utility display-page    { font-size: clamp(40px, 6vw, 96px); }
```
Size stays a separate utility so the hero (`clamp(2rem,12cqi,8rem)`) and CTA (`13.5vw`) keep their measured sizes.

## Steps
1. Add the three `@utility` blocks above. Keep the existing `.font-display { line-height: .88 }`.
2. In the four files with `const H2 = …`, change the constant to `"display display-section text-balance text-foreground"`.
3. Everywhere else in `app/` and `components/`, where a className contains all of `font-display`, `uppercase`, `leading-[0.88]` or `leading-[0.9]`, and `tracking-[-0.005em]`: replace those four tokens with `display` (keep `text-balance` where present; balancing is not part of the utility). Keep `font-extrabold` where it is: some display headings (e.g. `app/auth/signin/page.tsx:89`) do not set it, so weight is not part of the utility. Then replace `text-[clamp(32px,4vw,56px)]` with `display-section` and `text-[clamp(40px,6vw,96px)]` with `display-page`. Keep any other size class as is.
4. Do not change `whitespace-nowrap`, margins, or colour classes.

## Scope bounds
Do not touch `app/**/opengraph-image.tsx`. Do not change any measured size in `components/landing/VibeHero.tsx` or `CTASection.tsx` (their comments document the arithmetic); only swap the shared tokens.

## Verification
- `grep -rc "tracking-\[-0.005em\]" app components | awk -F: '{s+=$2} END {print s}'` drops from ~62 to under 5.
- Screenshot `/`, `/pricing`, `/sponsor`, `/roadmap`, `/submit-tool`, `/community-stacks` at 390 and 1440; headings must be pixel-identical except where leading was 0.9 (now 0.88, ≤1px per line).
- Uncovered: dark/light both must be checked; the utility carries no colour.
