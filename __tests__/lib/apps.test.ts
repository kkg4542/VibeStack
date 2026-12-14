import { describe, it, expect } from "vitest";
import { existsSync } from "fs";
import path from "path";
import { apps, appJsonLd, getAppBySlug } from "@/lib/apps";

const pub = (src: string) => path.join(__dirname, "../../public", src);

describe("app landing pages data", () => {
    it("has unique slugs for the three apps", () => {
        expect(apps.map((a) => a.slug).sort()).toEqual(["duefern", "onceleaf", "tankfern"]);
    });

    it("keeps titles and descriptions within search-result length", () => {
        for (const a of apps) {
            expect(a.metaTitle.length).toBeLessThanOrEqual(90);
            expect(a.metaDescription.length).toBeLessThanOrEqual(170);
        }
    });

    it("links only to apps.apple.com app ids", () => {
        for (const a of apps) {
            for (const l of a.links) expect(l.url).toMatch(/^https:\/\/apps\.apple\.com\/app\/id\d+$/);
        }
    });

    it("ships every screenshot, icon and badge it references", () => {
        for (const a of apps) {
            expect(existsSync(pub(`apps/${a.slug}/icon.png`))).toBe(true);
            for (const s of a.screenshots) expect(existsSync(pub(s.src))).toBe(true);
        }
        expect(existsSync(pub("apps/app-store-badge.svg"))).toBe(true);
        expect(existsSync(pub("apps/mac-app-store-badge.svg"))).toBe(true);
    });

    it("emits SoftwareApplication and FAQPage JSON-LD; no downloadUrl before release", () => {
        const { software: sw, faq } = appJsonLd(getAppBySlug("tankfern")!);
        expect(sw["@type"]).toBe("SoftwareApplication");
        expect(sw.downloadUrl).toBe("https://apps.apple.com/app/id6845921799");
        expect(faq["@type"]).toBe("FAQPage");
        expect(faq.mainEntity.length).toBeGreaterThanOrEqual(4);
        const due = appJsonLd(getAppBySlug("duefern")!).software;
        expect(due.downloadUrl).toBeUndefined();
    });
});
