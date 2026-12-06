# unslop fix plans

Audit run: 2026-12-06, branch `claude/beautiful-keller-l402ch`.
Detector: unslop 1.0.3 (`skills/audit/scripts/detect.mjs`), 1035 raw findings, verified by hand.
Canon: **unavailable for this run.** The `unslop` MCP server (`https://oleg.design/unslop/mcp`) could not be reached from the session network, so no canon version or checksum is pinned and **no pass is issued**. Severities are the detector's; everything else is labelled judgement.

## Decisions waiting on the owner (REQUIRES-APPROVAL)
| Plan | Decision |
|---|---|
| 001 | Type scale: Tailwind defaults (leading changes) vs project-named font-size tokens (no leading change) |
| 004 | Custom cursor + scroll-progress badge: remove vs keep-and-fix |
| 006 | Approve the rewritten sign-in / category / quiz copy |

## Execution order
Design-system plans first: instances pull from the source.

| # | Plan | Flags | Status | Commit |
|---|---|---|---|---|
| 001 | [Type scale tokens](001-type-scale-tokens.md) | REQUIRES-APPROVAL · TOUCHES-DS | open | |
| 002 | [Display heading utility](002-display-heading-utility.md) | TOUCHES-DS | open | |
| 003 | [Brand palette tokens](003-brand-palette-tokens.md) | TOUCHES-DS | open | |
| 004 | [Cursor and scroll effects](004-cursor-and-scroll-effects.md) | REQUIRES-APPROVAL | open | |
| 005 | [Motion cleanup](005-motion-cleanup.md) | — | open | |
| 006 | [Generic copy](006-generic-copy.md) | REQUIRES-APPROVAL | open | |
| 007 | [A11y: plan cards, heading order](007-a11y-selectable-cards-and-headings.md) | — | open | |

Run one with: `unslop execute plans/00N-….md`.

## Checked and dropped (verification)
- **DS-2a in `app/globals.css` (62)**: that file *is* the token source; hex there is correct.
- **B-1 in `app/**/opengraph-image.tsx` (~59)**: Satori renders OG images without CSS variables; literals are required.
- **B-1 `app/layout.tsx:45-46`**: `themeColor` metadata needs literal colours.
- **B-2 `InstagramReelCard.tsx`, `MobileNavDrawer.tsx:84`**: black/white scrims over video and behind a drawer are correct, not palette drift.
- **B-4 (86 direct `lucide-react` imports)**: the project has no icon adapter; direct imports are its convention. Not worth an adapter for one icon set.
- **H-1 (6)**: em dashes in code comments, not shipped copy. **H-6 (2)**: "The End of Lorem Ipsum" is a blog title, not placeholder copy.
- **B-8a `app/submit-tool/page.tsx:189`**: the card also contains a real `<Button>`, so it is keyboard-operable (plan 007 only announces its state).
- **I-2 `next.config.ts:50`**: an allowed image host, not a hotlinked image in the UI.
- **G-5 `HeroMotionBackground.tsx:253`**: one-time 700ms ambient fade-in of a decorative canvas, not an interaction.

## Already good (no plan)
Homepage hero, goal picker, category table and closing CTA: one accent colour, square geometry, no gradients, no icon-tile feature grid, no eyebrow labels, transform/opacity-only motion with `prefers-reduced-motion` guards, real links as hit areas, arrow-key navigation in the category list. Light/dark contrast is documented and tuned in `app/globals.css`.
