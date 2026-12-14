import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PageBackground, BackgroundPresets } from "@/components/effects/PageBackground";
import { Section } from "@/components/primitives/Section";
import { apps } from "@/lib/apps";

export const metadata: Metadata = {
    title: "Apps We Built With AI",
    description:
        "Small, private iPhone and Mac apps built by VibeStack's founder with AI coding tools: Tankfern (fuel log), Onceleaf PDF (PDF editor) and Duefern (bill reminders). No accounts, no subscriptions.",
    alternates: { canonical: "https://usevibestack.com/apps" },
};

export default function AppsIndexPage() {
    return (
        <PageBackground {...BackgroundPresets.content}>
            <Section spacing="default" containerSize="small">
                <header className="mb-14">
                    <h1 className="mb-6 font-display text-[clamp(32px,6vw,72px)] text-balance text-foreground">
                        Apps we built with AI
                    </h1>
                    <p className="text-[18px] leading-normal text-muted-foreground">
                        VibeStack reviews AI coding tools. These are the apps our founder shipped with them: small,
                        private, no account, and you pay once instead of subscribing.
                    </p>
                </header>
                <ul className="grid gap-6">
                    {apps.map((app) => (
                        <li key={app.slug}>
                            <Link
                                href={`/apps/${app.slug}`}
                                className="flex items-start gap-5 bg-card p-6 hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-vibe-link"
                            >
                                <Image
                                    src={`/apps/${app.slug}/icon.png`}
                                    alt=""
                                    width={64}
                                    height={64}
                                    className="rounded-[14px]"
                                />
                                <span className="flex flex-col gap-1">
                                    <span className="text-[20px] font-semibold text-foreground">{app.name}</span>
                                    <span className="text-muted-foreground">{app.tagline}</span>
                                    <span className="text-[14px] text-muted-foreground">
                                        {app.links.map((l) => `${l.platform}${l.status === "in-review" ? " (in review)" : ""}`).join(" · ")}
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Section>
        </PageBackground>
    );
}
