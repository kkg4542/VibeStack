# 001 — Put the type scale in the design system, not in 700 arbitrary classes

**Blocking status:** `REQUIRES-APPROVAL` (choose Route A or B below before Step 1) · `TOUCHES-DS` (`app/globals.css` `@theme`)

Provenance: canon rule **US-004** (hard, judgement: fix systemic issues at the design-system source), evidence from detector rule B-3 (orange), unslop detector 1.0.3. Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
The site has a real type scale, but it lives only in arbitrary utilities. Detector B-3 counted 761 arbitrary values; the font-size ones dominate:

| class | uses |
|---|---|
| `text-[16px]` | 236 |
| `text-[14px]` | 106 |
| `text-[18px]` | 60 |
| `text-[15px]` | 48 |
| `text-[20px]` | 32 |
| `text-[13px]` | 32 |
| `text-[17px]` | 16 |
| `text-[24px]` | 13 |
| `text-[22px]`, `text-[26px]`, `text-[28px]`, `text-[32px]`, `text-[40px]` … | <10 each |

Example, `components/landing/ToolCategories.tsx:166`:
```tsx
<p className="mt-2 text-[16px] leading-normal text-muted-foreground …">
```
Six steps (13/14/15/16/17/18) inside 5px is not a scale, it is drift. Nothing stops a seventh.

## Decision the owner must make (before Step 1)
- **Route A — adopt Tailwind's default steps.** `text-[14px]`→`text-sm`, `[16px]`→`text-base`, `[18px]`→`text-lg`, `[20px]`→`text-xl`, `[24px]`→`text-2xl`; fold 13→14, 15→16, 17→18. *Tradeoff:* Tailwind v4's `text-sm/lg/xl/2xl` also set a line-height (e.g. `text-xl` = 1.4), so every element without an explicit `leading-*` changes leading. Bigger visual diff; zero new tokens.
- **Route B — name the project's own steps (recommended by the auditor).** Add font-size-only tokens so leading never changes:
  ```css
  @theme {
    --text-caption: 13px;
    --text-small: 14px;
    --text-body: 16px;
    --text-lead: 18px;
    --text-title: 20px;
    --text-heading: 24px;
  }
  ```
  and fold 15→16, 17→18 (or keep `--text-body-lg: 17px` if the hero sentence must stay 17px). *Tradeoff:* new names to learn; identical rendering except the folded steps.

## Repo conventions
Tokens are declared in `app/globals.css` in `@theme` / `@theme inline` (see `--color-vibe-link` at line 15). Utilities are consumed as Tailwind classes; there is no separate typography component.

## Steps (Route B; for Route A replace the class names with the mapping above)
1. In `app/globals.css`, inside the existing plain `@theme { … }` block (line 14), add the six `--text-*` tokens above. Do not give them `--line-height` sub-tokens.
2. Run `npm run build` once and confirm in `.next/static/css/*.css` that `.text-body{font-size:var(--text-body)}` is emitted **without** a `line-height` declaration. If Tailwind emits one, stop and report.
3. Replace across `app/` and `components/` (`.tsx` only): `text-[13px]`→`text-caption`, `text-[14px]`→`text-small`, `text-[15px]`→`text-body`, `text-[16px]`→`text-body`, `text-[17px]`→`text-lead`, `text-[18px]`→`text-lead`, `text-[20px]`→`text-title`, `text-[24px]`→`text-heading`. Include responsive/state prefixes (`md:text-[18px]`→`md:text-lead`).
4. Leave every `text-[clamp(…)]` alone (plan 002 owns display sizes) and leave `opengraph-image.tsx` files alone (Satori needs literal styles).

## Scope bounds
Do not touch `leading-*`, `tracking-*`, colours, or any `text-[clamp…]`. Do not touch `app/**/opengraph-image.tsx`, `lib/**`, or markdown/blog HTML strings.

## Verification
- `grep -rnoE "text-\[(13|14|15|16|17|18|20|24)px\]" app components` returns nothing.
- Screenshot `/`, `/tools`, `/blog`, `/pricing` before and after at 390px and 1440px; only the 15→16 and 17→18 folds may differ.
- `npm run lint` and `npm test` pass. A green build is not visual acceptance; compare the screenshots.
- Uncovered: admin pages are in scope of the replace but were not visually reviewed by the audit.
