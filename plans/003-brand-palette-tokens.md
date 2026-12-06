# 003 — Close the gaps in the colour tokens (paper, hover, danger text, always-dark surfaces)

**Blocking status:** `TOUCHES-DS` (`app/globals.css`) · not REQUIRES-APPROVAL

Provenance: canon rule **US-004** (hard, judgement), evidence from detector B-1 / B-2 / DS-2a (red), verified by hand. Checked against **XP-18** (no grey text on coloured fills): the orange CTA already uses `--color-vibe-deep` text, so no finding there. Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
The palette is good ("direction B": graphite + one orange), but four colours the UI actually uses have no token, so they are re-typed as hex:

1. **Light ink on dark fills, `#eff0f1`** (36 raw-hex hits across `.tsx`). Six buttons repeat the same "dark button on orange" recipe:
   `app/pricing/page.tsx:208`, `app/roadmap/page.tsx:261`, `app/sponsor/page.tsx:317`, `app/consulting/page.tsx:140`, `app/blog/page.tsx:348`, `app/tools/ToolsList.tsx:312` — all `bg-vibe-deep … text-[#eff0f1]`; and `components/landing/CTASection.tsx:40` uses `text-white` for the same button, `:44` uses `bg-[#eff0f1]`.
2. **Always-dark sections** hardcode the dark theme by hand instead of using it:
   `components/landing/VibeHero.tsx:34,62,98,114`, `components/landing/GoalPickerSection.tsx:20,25`, `components/landing/StackPicker.tsx:160,187,198,201,207,215` use `#eff0f1` (= dark `--foreground`), `#b0b2b6` (= dark `--muted-foreground`), `#222427` (= dark `--card`).
3. **Orange hover**, `app/globals.css:519`: `background-color: #e8401a;`.
4. **Danger as text** uses the raw Tailwind palette: `components/admin/ConfirmDeleteButton.tsx:51` (`text-red-700 dark:text-red-400 hover:bg-red-500 …`) and `components/layout/UserNav.tsx:60` (`text-red-700 dark:text-red-500 …`). `--destructive` cannot be reused: in dark mode it is `#7f1d1d`, a fill colour that is unreadable as text on `#18191b`.

Also: `--color-vibe-neon`, `--color-vibe-cyan`, `--color-vibe-purple`, `--color-vibe-pink` (`app/globals.css:54-58`) are kept "so existing utilities still compile", but a repo-wide grep finds **zero** uses outside `globals.css`.

## Target
In `app/globals.css`, `@theme inline` brand block (lines 47-59):
```css
--color-vibe-paper: #eff0f1;            /* light ink on graphite/orange fills */
--color-vibe-electric-hover: #e8401a;   /* orange fill, hovered */
```
In `:root` add `--danger-text: #b91c1c;`, in `.dark` add `--danger-text: #f87171;`, and in `@theme inline` add `--color-danger: var(--danger-text);`.

## Steps
1. Add the tokens above.
2. `app/globals.css:519`: `background-color: #e8401a;` → `background-color: var(--color-vibe-electric-hover);`.
3. Replace `text-[#eff0f1]` → `text-vibe-paper` and `bg-[#eff0f1]` → `bg-vibe-paper` in the seven button sites listed in Problem 1; in `CTASection.tsx:40` replace `text-white` → `text-vibe-paper`.
4. Always-dark sections: add the class `dark` to the outer `<section>` of `VibeHero.tsx` (line 96) and `GoalPickerSection.tsx` (line 18). Inside those two components and `StackPicker.tsx` (rendered inside GoalPickerSection) replace `text-[#eff0f1]`→`text-foreground`, `text-[#b0b2b6]` and `marker:text-[#b0b2b6]`→`text-muted-foreground` / `marker:text-muted-foreground`, `bg-[#222427]` and `hover:bg-[#222427]`→`bg-card` / `hover:bg-card`, `hover:text-[#eff0f1]`→`hover:text-foreground`, `focus-visible:outline-[#eff0f1]`→`focus-visible:outline-foreground`. In `VibeHero.tsx` `HERO_CSS`, `background:#222427` → `background:var(--card)`, and in `BAR_COLOURS` `"#eff0f1"` → `"var(--color-vibe-paper)"` (leave the two greys `#5a5c61`, `#74767b`).
5. Danger text: `ConfirmDeleteButton.tsx:51` → `text-danger hover:bg-destructive hover:text-destructive-foreground`; `UserNav.tsx:60` → `text-danger focus:text-danger`.
6. Delete the four unused aliases `--color-vibe-neon/cyan/purple/pink` (lines 54, 56-58) and the `.text-vibe-neon` rule (around line 373) — only after re-running `grep -rn "vibe-neon\|vibe-cyan\|vibe-purple\|vibe-pink" app components lib marketing` and finding no hits.

## Scope bounds
Do not touch `app/**/opengraph-image.tsx` (Satori cannot read CSS variables) or the `themeColor` hexes in `app/layout.tsx:45-46` (browser metadata needs literals). Do not touch `components/blog/InstagramReelCard.tsx` or the `bg-black/60` overlay in `MobileNavDrawer.tsx`: black/white scrims over media are correct there.

## Verification
- `grep -rnoE "#(eff0f1|b0b2b6|222427|e8401a)" app components --include=*.tsx | grep -v opengraph` returns only the `BAR_COLOURS` greys (none of these four).
- Toggle the theme to **light** and load `/`: the hero and goal picker must still render dark (that is what the `dark` class guarantees) and look identical to before. Then check dark mode.
- Hover the orange primary button: same colour as before.
- Admin delete button and user-menu sign-out: readable red text in both themes (contrast ≥ 4.5:1 on their backgrounds).
