import { describe, it, expect } from "vitest";
import { pickRelatedTools } from "@/lib/related-tools";
import type { ToolData } from "@/lib/tool-types";

const tool = (slug: string, category: ToolData["category"], pricing: ToolData["pricing"] = "Freemium"): ToolData => ({
    slug,
    title: slug,
    description: "",
    category,
    pricing,
    websiteUrl: "https://example.com",
});

// Popularity order, as getTools() returns it: the popular coding tools first.
const TOOLS: ToolData[] = [
    tool("cursor", "Coding"),
    tool("github-copilot", "Coding"),
    tool("midjourney", "Design", "Paid"),
    tool("replit", "Coding"),
    tool("bolt-new", "Coding"),
    tool("aider", "Coding", "Free"),
    tool("cody", "Coding"),
    tool("cosine", "Coding"),
    tool("tabnine", "Coding"),
    tool("framer", "Design"),
];

describe("pickRelatedTools", () => {
    it("still ranks same category + same pricing first and never picks itself", () => {
        const picks = pickRelatedTools("cursor", "Coding", "Freemium", TOOLS);
        expect(picks).toHaveLength(4);
        expect(picks.map((t) => t.slug)).not.toContain("cursor");
        for (const t of picks) expect([t.category, t.pricing]).toEqual(["Coding", "Freemium"]);
    });

    it("breaks ties by position after the current tool, wrapping around", () => {
        expect(pickRelatedTools("cosine", "Coding", "Freemium", TOOLS).map((t) => t.slug))
            .toEqual(["tabnine", "cursor", "github-copilot", "replit"]);
    });

    it("gives every tool of a category+pricing group an inbound alternatives link", () => {
        const group = TOOLS.filter((t) => t.category === "Coding" && t.pricing === "Freemium");
        const inbound = new Map(group.map((t) => [t.slug, 0]));
        for (const t of group) {
            for (const pick of pickRelatedTools(t.slug, t.category, t.pricing, TOOLS)) {
                if (inbound.has(pick.slug)) inbound.set(pick.slug, inbound.get(pick.slug)! + 1);
            }
        }
        for (const [slug, n] of inbound) expect(n, slug).toBeGreaterThan(0);
        // The old popularity tie-break gave the tail of the list nothing.
        expect(inbound.get("tabnine")).toBeGreaterThan(0);
    });

    it("falls back to other categories when the category is small", () => {
        const picks = pickRelatedTools("framer", "Design", "Freemium", TOOLS);
        expect(picks[0].slug).toBe("midjourney");
        expect(picks).toHaveLength(4);
    });
});
