# 007 — Make the sponsorship plan cards keyboard-operable and fix heading order

**Blocking status:** none

Provenance: detector B-8a (red), J-6 (orange), verified by reading the code. **No pinned canon rule covers these** (the public canon has no keyboard-operability or heading-order rule); they are detector findings, not canon findings. Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
1. **A plan card is a clickable `<div>` with no keyboard path.** `components/monetization/SponsorshipPlanCard.tsx:24-31`: `<div onClick={() => setSelectedPlan(plan.name …)} className={cn("relative flex flex-col p-6 cursor-pointer …")}>`. Nothing inside it is a button, so a keyboard or screen-reader user cannot choose Standard vs Premium.
   - Checked and **not** a blocker: `app/submit-tool/page.tsx:189` has the same clickable `<div>`, but each card also contains a real `<Button onClick={() => setSelectedPlan(plan.id)}>` (`:224-236`), so the keyboard path exists. Only its state is unannounced.
2. **Heading levels jump.**
   - `app/auth/signin/page.tsx:115`: benefit titles are `<h3>` directly under the page `<h1>` (`:89`), before any `<h2>`.
   - `app/community-stacks/CommunityStacksPageClient.tsx:133`: stack card titles are `<h3>` directly under the `<h1>` (`:77`).

## Target
A single-choice set of cards is a radio group. `SponsorshipPlanCard` contains `<p>`, `<ul>` and `<li>` (`:53-61`), which are not allowed inside a `<button>`, so keep the `<div>` and give it the radio role and keyboard handling.

## Steps
1. `app/submit-tool/page.tsx:224`: add `aria-pressed={selected}` to the inner `<Button>`. Leave the outer `<div onClick>` as a pointer convenience (it is redundant with the button, not the only path). Do not convert the outer div into a button: it contains this `<Button>`, and nested interactive elements are invalid.
2. Wrap the cards' grid container (`app/submit-tool/page.tsx:185`, `<div className="grid gap-3 md:grid-cols-3 md:gap-6">`) with `role="group" aria-label="Submission tier"` (add the attributes to that div).
3. `components/monetization/SponsorshipPlanCard.tsx:24`: on the root `<div>` add
   ```tsx
   role="radio"
   aria-checked={isSelected}
   tabIndex={0}
   onKeyDown={(e) => {
     if (e.key === "Enter" || e.key === " ") {
       e.preventDefault();
       setSelectedPlan(plan.name as "Standard" | "Premium");
     }
   }}
   ```
   and add the classes `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-link` to its `cn(…)` base string. First confirm nothing inside the card is a `<button>`, `<a>` or `<Link>` (at audit time nothing is); if something is, stop and report.
3b. In `components/monetization/SponsorshipModal.tsx` (renders the cards at `:93`), add `role="radiogroup" aria-label="Sponsorship plan"` to the element that directly wraps the cards.
4. `app/auth/signin/page.tsx:115`: `<h3 className="font-semibold mb-1">` → `<p className="font-semibold mb-1">` (the four benefits are list items, not sections).
5. `app/community-stacks/CommunityStacksPageClient.tsx:133`: `<h3` → `<h2` (and its closing tag). Keep the classes, so it looks the same.

## Scope bounds
No visual change beyond the new focus outline. Do not restyle the cards.

## Verification
- Keyboard only, in the sponsorship modal (`components/monetization/SponsorshipModal.tsx`; find its trigger with `grep -rn "SponsorshipModal" app components`): Tab reaches each plan card, Space/Enter selects it, the selected style appears, and a screen reader announces "radio button, checked".
- On `/submit-tool`: the screen reader announces the inner button as pressed for the selected tier.
- `npx playwright test` (existing e2e) passes.
- Heading outline (e.g. the HeadingsMap extension or `document.querySelectorAll('h1,h2,h3')`) on `/auth/signin` and `/community-stacks` has no skipped level.
