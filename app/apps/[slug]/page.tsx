import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Check, ChevronRight } from "lucide-react";
import { PageBackground, BackgroundPresets } from "@/components/effects/PageBackground";
import { Section } from "@/components/primitives/Section";
import { apps, appJsonLd, getAppBySlug, type AppStoreLink } from "@/lib/apps";

export function generateStaticParams() {
    return apps.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const app = getAppBySlug(slug);
    if (!app) return { title: "Not Found" };
    const url = `https://usevibestack.com/apps/${app.slug}`;
    return {
        title: { absolute: app.metaTitle },
        description: app.metaDescription,
        alternates: { canonical: url },
        openGraph: {
            title: app.metaTitle,
            description: app.metaDescription,
            url,
            type: "website",
            images: [{ url: app.screenshots[0].src }],
        },
    };
}

function StoreButton({ link }: { link: AppStoreLink }) {
    if (link.status !== "available") {
        return (
            <span className="inline-flex h-[44px] items-center rounded-md border border-border px-4 text-[14px] text-muted-foreground">
                {link.platform}: in App Store review
            </span>
        );
    }
    const mac = link.platform === "Mac";
    return (
        <a
            href={link.url}
            aria-label={`Download on the ${mac ? "Mac " : ""}App Store (${link.platform})`}
            className="inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-link"
        >
            {/* Official Apple badge from toolbox.marketingtools.apple.com */}
            <Image
                src={mac ? "/apps/mac-app-store-badge.svg" : "/apps/app-store-badge.svg"}
                alt={`Download on the ${mac ? "Mac " : ""}App Store`}
                width={mac ? 172 : 132}
                height={44}
                unoptimized
            />
        </a>
    );
}

export default async function AppLandingPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const app = getAppBySlug(slug);
    if (!app) notFound();

    return (
        <PageBackground {...BackgroundPresets.content}>
            {Object.values(appJsonLd(app)).map((ld, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
            ))}

            <Section spacing="default" containerSize="small">
                <nav className="mb-10 flex flex-wrap items-center gap-1 text-[14px] text-muted-foreground">
                    <Link href="/" className="hover:text-foreground">Home</Link>
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                    <Link href="/apps" className="hover:text-foreground">Apps</Link>
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                    <span className="text-foreground">{app.name}</span>
                </nav>

                <header className="mb-14 flex flex-col gap-6">
                    <Image
                        src={`/apps/${app.slug}/icon.png`}
                        alt={`${app.name} app icon`}
                        width={96}
                        height={96}
                        className="rounded-[22px]"
                        priority
                    />
                    <h1 className="font-display text-[clamp(32px,6vw,72px)] text-balance text-foreground">{app.name}</h1>
                    <p className="text-[20px] font-semibold text-foreground">{app.tagline}</p>
                    <p className="text-[18px] leading-normal text-muted-foreground">{app.intro}</p>
                    <div className="flex flex-wrap items-center gap-3" data-testid="store-links">
                        {app.links.map((l) => (
                            <StoreButton key={l.platform} link={l} />
                        ))}
                    </div>
                </header>

                <section className="mb-14" aria-labelledby="shots">
                    <h2 id="shots" className="sr-only">Screenshots</h2>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {app.screenshots.map((s) => (
                            <Image
                                key={s.src}
                                src={s.src}
                                alt={s.alt}
                                width={253}
                                height={550}
                                className="h-[420px] w-auto shrink-0 rounded-xl border border-border"
                            />
                        ))}
                    </div>
                </section>

                <section className="mb-14">
                    <h2 className="mb-4 text-[24px] font-semibold">Who it&apos;s for</h2>
                    <ul className="space-y-2.5">
                        {app.audience.map((a) => (
                            <li key={a} className="flex gap-3 text-muted-foreground">
                                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-vibe-link" />
                                {a}
                            </li>
                        ))}
                    </ul>
                </section>

                {app.features.map((f) => (
                    <section key={f.title} className="mb-10">
                        <h2 className="mb-4 text-[24px] font-semibold">{f.title}</h2>
                        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                            {f.items.map((i) => (
                                <li key={i}>{i}</li>
                            ))}
                        </ul>
                    </section>
                ))}

                <section className="mb-14 bg-card p-6 md:p-8">
                    <h2 className="mb-3 text-[24px] font-semibold">Price</h2>
                    <p className="text-muted-foreground">{app.pricing}</p>
                </section>

                <section className="mb-14">
                    <h2 className="mb-6 text-[24px] font-semibold">FAQ</h2>
                    <div className="divide-y divide-border">
                        {app.faqs.map((f) => (
                            <details key={f.q} className="group py-4" open>
                                <summary className="cursor-pointer text-[17px] font-semibold text-foreground">{f.q}</summary>
                                <p className="mt-2 text-muted-foreground">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <footer className="flex flex-wrap gap-6 text-[14px] text-muted-foreground">
                    <a href={app.supportUrl} className="underline hover:text-foreground">Support</a>
                    <a href={app.privacyUrl} className="underline hover:text-foreground">Privacy Policy</a>
                    <Link href="/apps" className="underline hover:text-foreground">More apps</Link>
                </footer>
            </Section>
        </PageBackground>
    );
}
