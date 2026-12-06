# 006 — Replace stock "AI marketing" phrases with VibeStack's own voice

**Blocking status:** `REQUIRES-APPROVAL` (the owner signs off the wording; proposed lines below) · not TOUCHES-DS

Provenance: judgement (copy). Canon unavailable for this run. The homepage voice is the reference: "Pick a goal. Get the stack." / "Hand-picked AI tools grouped into stacks, with the order to set them up. Free to browse." (`components/landing/VibeHero.tsx:59-74,114-117`) — short, concrete, no adjectives.

## Problem (verbatim, with proposed replacement)
| Where | Current | Proposed |
|---|---|---|
| `app/auth/signin/page.tsx:85-87` kicker | `Join the community` | *(delete the kicker; the h1 already says it)* |
| `app/auth/signin/page.tsx:89-95` h1 | `Unlock the Full VibeStack Experience` | `Save stacks. Rate tools.` |
| `app/auth/signin/page.tsx:96-98` | `Discover and compare the best AI tools for your workflow.` | `An account keeps your favourites and reviews in one place. Browsing stays free without one.` |
| `app/auth/signin/page.tsx:148` h2 | `Welcome Back` (shown to first-time visitors too) | `Sign in` |
| `app/auth/signin/page.tsx:21-41` benefits | `Save Favorites` / `Write Reviews` / `Join Community` / `Personalized` + one-line descriptions | Keep three, drop `Personalized` unless recommendations actually ship. Sentence case: `Save favourites`, `Write reviews`, `Join the community`. |
| `app/auth/signin/page.tsx:134` | `Save your favorite tools and build your own AI stack — free.` | `Free. No card.` |
| `app/categories/[category]/page.tsx:28` | `…Streamline your workflow with intelligent task automation.` | `AI tools for project management and team task tracking, compared on pricing and features.` |
| `app/categories/[category]/page.tsx:29` | `Boost your productivity … Get more done in less time.` | `AI writing assistants, note-taking and automation tools, compared on pricing and features.` |
| `app/categories/[category]/page.tsx:31` | `Create stunning visuals with AI design tools…` | `AI image generation and UI design tools, compared on pricing and features.` |
| `app/build/components/QuizInterface.tsx:131` | `Seamlessly bridge design and development with AI-powered conversion` | `Turns Figma frames into React code you can edit.` |

(The category strings are also the page `<meta description>`; the proposed lines keep the target keywords "AI … tools" and "pricing".)

## Decision the owner must make
Approve, edit, or reject each proposed line. American vs British spelling ("favorite"/"favourite"): the site currently uses American — keep "favorite" if so.

## Steps (after approval)
1. Replace each string in the table with its approved text. Change only the string literal / JSX text.
2. If the kicker is deleted, delete its whole `<p>` element (`signin/page.tsx:85-87`).
3. If `Personalized` is dropped, delete its object from `benefits` and its icon import if unused.

## Scope bounds
No layout, class or component changes. Do not edit blog content in `lib/blog-data-*.ts`.

## Verification
- `grep -rnE "Unlock the|Streamline|Seamless|stunning|Boost your|Welcome Back" app components --include=*.tsx` returns nothing.
- Read `/auth/signin`, `/categories/management`, `/categories/design` aloud: no sentence should be swappable onto any other SaaS site.
