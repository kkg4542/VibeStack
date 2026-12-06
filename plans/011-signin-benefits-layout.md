# 011 — Sign-in benefits: a list, not four cards

**Blocking status:** none. Run **after** 005 and 007 (they edit the same block).

Provenance: canon rules **DEC-3** (hard: cards only for real objects), **DEC-8** (hard: no identical feature grids of icon + heading + text), **DEC-1** (hard: structure before decoration). Canon: `public-2026.11.06-1`, checksum `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`, read from `https://oleg.design/unslop/mcp` (remote, validated).

## Problem
`app/auth/signin/page.tsx:101-121`: four benefits, each wrapped in its own `<Card className="rounded-none bg-card py-0 gap-0"><CardContent className="p-4 flex items-start gap-4">` with an icon, a title and a sentence. The cards are not objects (nothing to click, drag or select); four identical icon/title/text boxes is the feature-grid template. Remove the cards and the grouping still reads from spacing alone.

## Target
```tsx
<ul className="space-y-5">
  {benefits.map((benefit) => {
    const Icon = benefit.icon;
    return (
      <li key={benefit.title} className="flex items-start gap-4">
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-vibe-link" aria-hidden="true" />
        <div>
          <p className="font-semibold mb-1">{benefit.title}</p>
          <p className="text-base text-muted-foreground">{benefit.description}</p>
        </div>
      </li>
    );
  })}
</ul>
```

## Steps
1. Replace the `<div className="space-y-4">{benefits.map(…)}</div>` block (`:101-121` before plans 005/007 run; find it by `benefits.map`) with the Target markup.
2. Remove `Card`/`CardContent` from the imports only if no other element in the file still uses them (the sign-in form on the right does — keep them).

## Scope bounds
Do not change the sign-in form card on the right, the copy (plan 006 owns it) or the icons.

## Verification
- `/auth/signin` at 1440px, light and dark: benefits read as a clean list with the same left alignment as the heading; no boxes.
- Heading outline unchanged from plan 007 (no `h3`).
