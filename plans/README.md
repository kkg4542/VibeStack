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
- Playwright e2e: at first 10 of 20 failed, and the same tests also failed on the pre-change commit `78fd295`. Since fixed (selectors updated to the current UI, `expect` timeout raised for `next dev` cold compiles, the load-time check moved to its own project that runs after the rest, the skipped auth-dialog test re-enabled): 21 of 21 pass, twice in a row. The tool pages need at least 40 tools in the database (`lib/tools-db.ts`), so the local run used 20 temporary rows, removed afterwards.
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

## Found during execution
- `app/community-stacks/CommunityStacksPageClient.tsx`: the stat strip showed "Most popular — This Week" and "Updated — Just Now", values that came from no data. The owner chose to keep only the real stack count; done.

## Found after deploy (2026-12-07)
- `components/landing/FeaturedStacks.tsx`: in Popular stacks, the slash of "2/2" ran into the "with a free plan" label below it, at every width. The `.font-display` line height is .88 and the Big Shoulders slash hangs 0.215em below the baseline, past the line box. The defect predates this audit (`94d08a1`), so the before/after screenshot comparison, which only looks for changes, could not show it, and the detector reads code, not rendered glyphs. Fixed with `pb-[0.28em]` on the number when it is a fraction.
- New check `e2e/text-overlap.spec.ts` (its own Playwright project, after the functional tests): for every large or tight-leading text element on 12 routes at 1440, 768 and 390px, it compares screenshots with each text hidden in turn and fails when two inks touch. It fails on the old code and passes on the fix; a full sweep of 27 routes at four widths found no other collision.
