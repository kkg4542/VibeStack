# unslop fix plans

Audit run: 2026-12-06, branch `claude/beautiful-keller-l402ch`, project files routed: 356.

**Canon (pinned for the whole run):** `public-2026.11.06-1`, index checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, not a local store). Topics requested: `process` (`157b3276…`), `interface` (`602ce866…`), `copy` (`eec7da27…`); none skipped; 62,724 bytes of 62,724 (full canon). All 56 rules are `judgement`; this version publishes no detector bindings, so every canon finding below was checked by reading code, and detector output (unslop detector 1.0.3, 1,035 raw hits) is evidence, not a canon verdict.

**Verdict: no pass.** Hard-rule findings remain open (KR-10, KR-15, KR-18, KR-21, TY-1, DEC-3, DEC-8, US-004 and others below). Visual acceptance per US-003 (screenshots in light and dark, independent reviewer) has not been done: no plan has been executed yet.

## Decisions waiting on the owner (REQUIRES-APPROVAL)
| Plan | Decision |
|---|---|
| 001 | Type scale: Tailwind defaults (leading changes) vs project-named font-size tokens (no leading change) |
| 004 | Custom cursor + scroll-progress badge (UR-1): remove vs keep-and-fix |
| 006 | Approve the rewritten copy (sign-in, categories, quiz, badges, 404 button) |

## Execution order
Design-system plans first: instances pull from the source.

| # | Plan | Canon rules | Flags | Status | Commit |
|---|---|---|---|---|---|
| 001 | [Type scale tokens](001-type-scale-tokens.md) | US-004 | REQUIRES-APPROVAL · TOUCHES-DS | open | |
| 002 | [Display heading utility](002-display-heading-utility.md) | US-004 | TOUCHES-DS | open | |
| 003 | [Brand palette tokens](003-brand-palette-tokens.md) | US-004 | TOUCHES-DS | open | |
| 008 | [Press feedback](008-press-feedback.md) | KR-10, US-004 | TOUCHES-DS | open | |
| 004 | [Cursor and scroll effects](004-cursor-and-scroll-effects.md) | UR-1, US-002 | REQUIRES-APPROVAL | open | |
| 005 | [Motion cleanup](005-motion-cleanup.md) | KR-15, KR-16, KR-21, DEC-1 | — | open | |
| 009 | [Numerals and font smoothing](009-numerals-and-smoothing.md) | TY-1, KR-8 | — | open | |
| 010 | [Scripted scroll](010-scripted-scroll.md) | KR-18 | — | open | |
| 006 | [Copy](006-generic-copy.md) | ST-5, DEC-7, ST-2 (+ judgement outside canon) | REQUIRES-APPROVAL | open | |
| 007 | [A11y: plan cards, heading order](007-a11y-selectable-cards-and-headings.md) | none (detector B-8a, J-6) | — | open | |
| 011 | [Sign-in benefits layout](011-signin-benefits-layout.md) | DEC-3, DEC-8, DEC-1 | — (after 005, 007) | open | |

Run one with: `unslop execute plans/00N-….md`.

## Canon rules checked and clean
DEC-2 on the homepage (no nested frames; rows separated by space and tone), DEC-4 (shadows only on popovers, dialogs, the floating compare bar), DEC-6 (muted tokens documented at ≥7:1), DEC-7 on the homepage (no section kickers), DEC-9 (no decorative gradients or glow; only edge masks and a media scrim), KR-1 (2px radius system; no nested rounded shapes found), KR-19 (monospace only in dev-only error output and the admin markdown editor), ST-11 (no emoji in interface `.tsx` outside admin), ST-13 (the navbar uses the product name as a text wordmark, no invented mark), XP-18 (dark text on orange fills), XP-33 / XP-34 / US-009 (no placeholder, build or service text in production), DEC-5 (testimonials come from verified records; "500+ tools" on `/roadmap` is an open goal, not a claim), C-11 (all-caps is a heading class, prose stays normal case), KR-7 (hero and CTA line breaks are deliberate compositions).

## Detector hits dropped in verification
- **DS-2a in `app/globals.css` (62)**: that file *is* the token source.
- **B-1 in `app/**/opengraph-image.tsx` (59)**: Satori needs literal colours.
- **B-1 `app/layout.tsx:45-46`**: `themeColor` metadata needs literals.
- **B-2 `InstagramReelCard.tsx`, `MobileNavDrawer.tsx:84`**: scrims over media and behind a drawer.
- **B-4 (86 `lucide-react` imports)**: one deliberate set, which ST-1 allows; no adapter needed.
- **H-1 (6)** em dashes in code comments; **H-6 (2)** "The End of Lorem Ipsum" is a blog title.
- **B-8a `app/submit-tool/page.tsx:189`**: the card contains a real `<Button>` (plan 007 only announces its state).
- **I-2 `next.config.ts:50`**: an allowed image host, not a hotlinked UI image.
- **G-5 `HeroMotionBackground.tsx:253`**: one-time ambient fade of a decorative canvas.
- `app/error.tsx` monospace and `<summary>` without a marker: rendered only when `NODE_ENV === "development"`.

## Already good (no plan)
Homepage hero, goal picker, category table and closing CTA: one accent colour, square geometry, no gradients, no icon-tile grid, no eyebrow labels, transform/opacity-only motion with reduced-motion guards, real links as hit areas, arrow-key navigation in the category list.
