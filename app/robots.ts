import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            // /_next/ is not disallowed: it holds the CSS, JS and fonts Google
            // needs to render pages, and blocking it was reported in Search
            // Console (a font file under "Blocked by robots.txt", Dec 2026).
            disallow: ["/admin/", "/api/", "/private/", "/consulting", "/go/"],
        },
        sitemap: "https://usevibestack.com/sitemap.xml",
    };
}
