import type { ToolData } from "./tool-types";

/**
 * The "Top Alternatives to <Tool>" picks on /tool/[slug].
 *
 * Score: same category +10, same pricing +5, same category but different
 * pricing +3 (unchanged from the original component). Ties used to keep the
 * directory's popularity order, so every page in a category linked the same
 * three or four popular tools and the rest of the category (Tabnine, Aider…)
 * got no alternatives links at all. Ties now go to the tool nearest the
 * current one in the list, wrapping around, the same ring trick
 * getRelatedPosts uses, so within a group of tools sharing category and
 * pricing every tool is picked by the tool just before it.
 */
export function pickRelatedTools(
    currentSlug: string,
    category: string,
    pricing: string | undefined,
    tools: ToolData[],
    limit = 4
): ToolData[] {
    const n = tools.length;
    const self = tools.findIndex((t) => t.slug === currentSlug);

    return tools
        .map((t, i) => {
            let score = 0;
            if (t.category === category) score += 10;
            if (t.pricing === pricing) score += 5;
            if (t.category === category && t.pricing !== pricing) score += 3;
            // Forward distance around the ring: the next tool in the list wins a tie.
            const dist = self < 0 ? i : (i - self + n) % n;
            return { tool: t, score, dist };
        })
        .filter(({ tool }) => tool.slug !== currentSlug)
        .sort((a, b) => b.score - a.score || a.dist - b.dist)
        .slice(0, limit)
        .map(({ tool }) => tool);
}
