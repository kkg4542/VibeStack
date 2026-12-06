# unslop fix plans

Audit run: 2026-12-06, branch `claude/beautiful-keller-l402ch`, project files routed: 356.

**Canon (pinned for the whole run):** `public-2026.11.06-1`, index checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, not a local store). Topics requested: `process` (`157b3276…`), `interface` (`602ce866…`), `copy` (`eec7da27…`); none skipped; 62,724 bytes of 62,724 (full canon). All 56 rules are `judgement`; this version publishes no detector bindings, so every canon finding below was checked by reading code, and detector output (unslop detector 1.0.3, 1,035 raw hits) is evidence, not a canon verdict.

**Verdict at audit time: no pass.** All eleven plans have since been executed (see the table). The canon verdict has not been re-run: US-003 asks for an independent visual reviewer, and the before/after comparison below was done by the same agent that made the changes.

## Owner decisions (REQUIRES-APPROVAL), closed 2026-12-06
The owner asked for every audit finding to be fixed; that request was taken as approval of the routes below.
| Plan | Decision taken |
|---|---|
| 001 | Route B: project-named font-size tokens (`--text-caption` … `--text-heading`), no leading change |
| 004 | Route A: remove the custom cursor and the scroll-progress badge |
| 006 | Proposed copy approved as written, with American spelling ("favorite") to match the site |

## Execution order
Design-system plans first: instances pull from the source.

| # | Plan | Canon rules | Flags | Status | Commit |
|---|---|---|---|---|---|
| 001 | [Type scale tokens](001-type-scale-tokens.md) | US-004 | REQUIRES-APPROVAL · TOUCHES-DS | done | `1878b53` |
| 002 | [Display heading utility](002-display-heading-utility.md) | US-004 | TOUCHES-DS | done | `1878b53` |
| 003 | [Brand palette tokens](003-brand-palette-tokens.md) | US-004 | TOUCHES-DS | done | `1878b53` |
| 008 | [Press feedback](008-press-feedback.md) | KR-10, US-004 | TOUCHES-DS | done | `1878b53` |
| 004 | [Cursor and scroll effects](004-cursor-and-scroll-effects.md) | UR-1, US-002 | REQUIRES-APPROVAL | done | `1878b53` |
| 005 | [Motion cleanup](005-motion-cleanup.md) | KR-15, KR-16, KR-21, DEC-1 | — | done | `1878b53` |
| 009 | [Numerals and font smoothing](009-numerals-and-smoothing.md) | TY-1, KR-8 | — | done | `1878b53` |
| 010 | [Scripted scroll](010-scripted-scroll.md) | KR-18 | — | done | `1878b53` |
| 006 | [Copy](006-generic-copy.md) | ST-5, DEC-7, ST-2 (+ judgement outside canon) | REQUIRES-APPROVAL | done | `1878b53` |
| 007 | [A11y: plan cards, heading order](007-a11y-selectable-cards-and-headings.md) | none (detector B-8a, J-6) | — | done | `1878b53` |
| 011 | [Sign-in benefits layout](011-signin-benefits-layout.md) | DEC-3, DEC-8, DEC-1 | — (after 005, 007) | done | `1878b53` |

Run one with: `unslop execute plans/00N-….md`.

## Execution notes (where the result differs from the plan text)
- **002**: `.font-display` (in `@layer components`) already carried the whole recipe, so no new `display` utility was added. Only the two size utilities `display-section` and `display-page` were added; redundant `uppercase leading-[…] tracking-[…] font-extrabold` next to `font-display` were removed.
- **001**: `lib/utils.ts` now registers the six size names with `extendTailwindMerge`; without it `cn("text-body", "text-foreground")` drops the size (test: `__tests__/cn-type-scale.test.ts`).
- **006**: the plan's verification grep also matched copies the table missed, fixed with the same wording: the client-side category descriptions (`CategoryPageClient.tsx`), the homepage Design category line (`ToolCategories.tsx`), and "AI Stack Finder" on `/build`, the quiz and `/about` (now "Stack Finder", the name the site already uses elsewhere). Under ST-5, footer and mobile-nav link labels were also put in sentence case. The mobile "Trending now" chips were left as they are, because their text is the search query.
- **007**: also fixed the third J-6 hit, `app/admin/users/page.tsx:60` (`h3` → `h2`).
- **010**: unit test `__tests__/lib/smooth-scroll.test.ts`.

## Verification (2026-12-06)
- `npx tsc --noEmit`, `npm run lint`: clean. `npx vitest run`: 206 passed, 1 skipped.
- `next build` not run: the local database holds 20 tools and the build guard in `lib/tools-db.ts` requires 40.
- Playwright e2e: 10 of 20 fail after the change; the same tests (plus one timing failure) fail on the pre-change commit `78fd295`, so none is new. They are stale selectors (strict-mode matches, an "All Tools" heading that no longer exists) and the local tool-count guard.
- Browser checks: the sponsorship cards are reached by Tab and selected by Space and Enter (`aria-checked` follows); `/submit-tool` reports `aria-pressed`; `/auth/signin` and `/community-stacks` skip no heading level.
- Screenshots of 19 routes, dark and light, at 1440 and 390, compared with the pre-change baseline. Layout unchanged apart from the intended edits. The homepage is taller because the testimonials section now renders: the baseline was shot while `unstable_cache` still held the empty result from before the local test testimonials were added. The tool page was compared separately against the pre-change commit with 20 temporary rows added (removed afterwards).
- Detector: 1,035 hits before, 427 after.

## Detector hits left after execution (checked, no change)
- **B-1 / B-7**: `opengraph-image.tsx` (Satori), `app/layout.tsx` `themeColor`, one brand mark colour in `components/icons/AiIcons.tsx`.
- **B-3 (165)**: one-off display sizes that plan 002 keeps on purpose, measure caps (`max-w-[..ch]`) and fixed control sizes.
- **DS-2a (66)**: all in `app/globals.css`, the token source; the count rose by the new tokens.
- **C-6 (16)**: `tracking-tight` (-0.025em) on 30–36px sans `h1`s in `/admin` and `/~offline`, a normal optical correction at that size, not crushed tracking.
- **J-4**: `.font-display` line-height .88 is for display caps, not body text.
- **B-6a**: the community-stacks and webhook dashboard fetches already render loading, error and empty states; `CsrfProvider` renders no UI.
- **H-6**: `lib/tool-extended-content.ts:885` is prose about placeholder text; the blog title as before; `plans/README.md` quotes it.
- **B-8a**: `submit-tool` as before; `SponsorshipPlanCard` is now `role="radio"` with keyboard handling (plan 007).

## Found during execution, not fixed (needs the owner)
- `app/community-stacks/CommunityStacksPageClient.tsx:65-69`: the stat strip shows "Most popular — This Week" and "Updated — Just Now". Neither value comes from data. Proposal: keep only the real stack count, or compute the two others. Removing them changes the header layout, so it is left for a decision.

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
