# 009 — Ordinary numerals in running text; font smoothing per typeface

**Blocking status:** none

Provenance: canon rules **TY-1** (hard: regular text uses the font's ordinary numerals, no `tabular-nums`), **KR-8** (soft: choose font smoothing per typeface and size, not one value on the root). Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
1. `tabular-nums` is applied in 29 places, all regular text or display numbers, e.g. `components/landing/ToolCategories.tsx:152` `<span className="shrink-0 text-[16px] font-semibold tabular-nums">{count} tools</span>`. Full list:
   `app/search/page.tsx:241,285`; `app/categories/[category]/CategoryPageClient.tsx:100,104,127`; `app/stack/[stackId]/StackDetailClient.tsx:120,127,131,176,211,360,368`; `app/tool/[slug]/components/ToolHero.tsx:40`; `app/tool/[slug]/page.tsx:487,559`; `app/build/components/QuizInterface.tsx:282`; `app/build/components/WhyStacksMatter.tsx:41`; `app/tools/ToolsList.tsx:130,269`; `app/tools/ToolsPageClient.tsx:164,168,172`; `app/tools/page.tsx:156`; `app/best/[category]/page.tsx:199`; `components/landing/FeaturedStacks.tsx:73`; `components/landing/ToolCategories.tsx:152,174`; `components/layout/MobileNavDrawer.tsx:282`.
   Kept on purpose: `app/best/[category]/page.tsx:167`, a rank column inside a `<table>`; tabular data is not running text.
2. `app/layout.tsx:113`: `<body className={\`antialiased …\`}>` sets one smoothing for Public Sans body text and Big Shoulders display type alike.

## Steps
1. Remove the class `tabular-nums` from every location in the list above (not from `app/best/[category]/page.tsx:167`). Change nothing else on those lines.
2. `app/layout.tsx:113`: delete `antialiased` from the body className.
3. `app/globals.css`: on the existing `.font-display` rule (around line 577, `.font-display { line-height: .88 }`) add `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;`. Reason (judgement): heavy condensed capitals at display sizes bloat under subpixel smoothing; Public Sans at 13–18px reads better with the platform default.

## Scope bounds
No size, weight or colour change. Do not touch `opengraph-image.tsx`.

## Verification
- `grep -rn "tabular-nums" app components --include=*.tsx | grep -v opengraph` returns only `app/best/[category]/page.tsx:167`.
- On macOS Safari and Chrome, compare `/` and `/tools` before/after: body text slightly heavier (platform default), display headings unchanged. Light and dark separately (US-003).
- The live count under the category filter (`ToolCategories.tsx:174`) may change width as you type; confirm nothing around it moves (ST-4).
