/**
 * Landing-page copy for the iPhone/Mac apps made by VibeStack's founder.
 * Every claim here comes from the App Store listing of each app; change the
 * listing first, then this file. Screenshots live in /public/apps/<slug>/.
 */

export type AppStatus = "available" | "in-review";

export interface AppStoreLink {
    platform: "iPhone & iPad" | "iPhone" | "Mac";
    url: string;
    status: AppStatus;
}

export interface AppFaq {
    q: string;
    a: string;
}

export interface AppPage {
    slug: string;
    name: string;
    /** App Store name, used in JSON-LD. */
    storeName: string;
    metaTitle: string;
    metaDescription: string;
    tagline: string;
    intro: string;
    audience: string[];
    features: { title: string; items: string[] }[];
    pricing: string;
    /** Lowest paid price in USD, as listed on the App Store. */
    proPriceUsd: string;
    applicationCategory: "UtilitiesApplication" | "BusinessApplication" | "FinanceApplication";
    operatingSystem: string;
    links: AppStoreLink[];
    screenshots: { src: string; alt: string }[];
    faqs: AppFaq[];
    supportUrl: string;
    privacyUrl: string;
}

export const APPS_REVISED = "2026-12-13";

export const apps: AppPage[] = [
    {
        slug: "tankfern",
        name: "Tankfern",
        storeName: "Tankfern: Fuel & MPG Tracker",
        metaTitle: "Tankfern – Fuel, MPG and Car Maintenance Log for iPhone (No Account)",
        metaDescription:
            "Log fill-ups and car maintenance on your iPhone. Real MPG from tank to tank, oil change reminders, cost per mile. No account, no ads. Pro is a one-time $7.99.",
        tagline: "A fuel and car maintenance log that stays on your iPhone.",
        intro:
            "Add a fill-up at the pump: odometer, amount of fuel and price. Tankfern works out your fuel economy from one full tank to the next, shows what the car costs per mile, and reminds you before the next oil change is due.",
        audience: [
            "Drivers who want their real MPG, not the window-sticker number",
            "Anyone who forgets when the last oil change was",
            "Fuelly users who are tired of logins and sync problems: Tankfern imports a Fuelly export",
            "People who would rather pay once than subscribe to a simple log",
        ],
        features: [
            {
                title: "Fill-ups the way they really happen",
                items: [
                    "Type any two of amount, price and total, and the third is worked out",
                    "Partial fill-ups are counted together with the next full tank",
                    "Forgot one? Add it later with its date and odometer and it lands in the right place",
                    "MPG (US or UK), km/L or L/100 km, in miles or kilometers",
                ],
            },
            {
                title: "Service reminders",
                items: [
                    "Log oil changes, tires, brakes and anything else, with cost and notes",
                    "Reminders by distance, by months, or whichever comes first",
                    "A notification a week before a job is due and again on the day",
                ],
            },
            {
                title: "What the car costs",
                items: [
                    "Totals for the last 12 months, this year or all time",
                    "Fuel and service spending, distance driven and cost per mile",
                    "Average, best and worst tank",
                ],
            },
            {
                title: "Your log is yours",
                items: [
                    "No account and no sign-in, so there is no login to lose",
                    "No ads and no tracking (App Store privacy label: Data Not Collected)",
                    "Import a CSV from another fuel app, including Fuelly, or from a spreadsheet",
                    "Save a backup file to Files or iCloud Drive and restore it on a new phone",
                ],
            },
        ],
        pricing:
            "Free for one vehicle with unlimited fill-ups and services, reminders, totals, CSV import and backups. Tankfern Pro is a one-time $7.99 purchase, not a subscription: more vehicles, charts and CSV export.",
        proPriceUsd: "7.99",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS",
        links: [{ platform: "iPhone", url: "https://apps.apple.com/app/id6845921799", status: "available" }],
        screenshots: [
            { src: "/apps/tankfern/1-log.jpg", alt: "Tankfern fill-up log with MPG for each tank" },
            { src: "/apps/tankfern/3-service.jpg", alt: "Service reminders for oil change and tires" },
            { src: "/apps/tankfern/4-totals.jpg", alt: "Totals with fuel spending and cost per mile" },
            { src: "/apps/tankfern/5-import.jpg", alt: "Importing a CSV log from another fuel app" },
        ],
        faqs: [
            {
                q: "Does Tankfern need an account?",
                a: "No. There is no account and no sign-in. Your log is stored on your iPhone and is part of your normal iPhone backup. You can also save a backup file to Files or iCloud Drive.",
            },
            {
                q: "Can I import my log from Fuelly?",
                a: "Yes. Export your fill-ups from the Fuelly website or the Fuelly iPhone app as a CSV file, save it to Files, then in Tankfern go to Settings and tap “Import a Log from Another App”. Tankfern shows what it found before anything is added.",
            },
            {
                q: "Why is there no MPG for my first fill-up?",
                a: "Fuel economy is measured from one full tank to the next, so the number appears from the second full tank. A partial fill-up is counted together with the next full one.",
            },
            {
                q: "Is Tankfern a subscription?",
                a: "No. Tankfern is free for one vehicle. Tankfern Pro is a one-time $7.99 purchase that adds more vehicles, charts and CSV export.",
            },
            {
                q: "Does it find gas prices or stations?",
                a: "No. Tankfern does not find gas stations or prices and does not use your location.",
            },
        ],
        supportUrl: "https://kkg4542.github.io/tankfern/",
        privacyUrl: "https://kkg4542.github.io/tankfern/privacy.html",
    },
    {
        slug: "onceleaf",
        name: "Onceleaf PDF",
        storeName: "Onceleaf PDF for iPad & iPhone",
        metaTitle: "Onceleaf PDF – Private PDF Editor for iPhone, iPad and Mac, No Subscription",
        metaDescription:
            "Mark up, sign and fill PDFs for free. One purchase unlocks OCR, real redaction, compare and Word export. No subscription, no account, files stay on your device.",
        tagline: "A private PDF editor you pay for once.",
        intro:
            "Onceleaf PDF is a PDF editor for iPhone, iPad and Mac that respects your files and your wallet. Reading, marking up and signing are free on iPhone and iPad. The advanced tools are one purchase you keep: no subscription, no account, no ads.",
        audience: [
            "People who sign and fill PDFs a few times a month and refuse another subscription",
            "Students who annotate lecture PDFs with Apple Pencil",
            "Anyone handling contracts, IDs or medical forms who doesn't want files uploaded to a server",
            "Mac users who want a native, fast PDF editor",
        ],
        features: [
            {
                title: "Mark up and sign (free on iPhone and iPad)",
                items: [
                    "Highlight, underline and strikethrough that snap to whole words",
                    "Pen, pencil and marker with Apple Pencil, and a lasso to move handwriting",
                    "Text boxes, notes and a signature you draw once and place anywhere",
                    "Fill in form fields and checkboxes, reorder, rotate and delete pages",
                    "Tabs: keep several PDFs open and switch between them",
                ],
            },
            {
                title: "Full Version (one-time purchase)",
                items: [
                    "Text recognition (OCR) makes scanned pages searchable and selectable",
                    "Real redaction: marked areas are permanently removed, not just covered",
                    "Compare two versions of a document and see the changed words",
                    "Turn a plain PDF into a fillable form",
                    "Export to Word (.docx)",
                ],
            },
            {
                title: "Private by design",
                items: [
                    "No account and no login",
                    "Text recognition, redaction and comparison run on your device with Apple's built-in technology",
                    "English and Korean, light and dark mode",
                ],
            },
        ],
        pricing:
            "On iPhone and iPad, Onceleaf PDF is free to download; marking up, signing and form filling are free. The Full Version is a one-time $14.99 in-app purchase, not a subscription. A paid Mac version is in App Store review.",
        proPriceUsd: "14.99",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, iPadOS, macOS",
        links: [
            { platform: "iPhone & iPad", url: "https://apps.apple.com/app/id6842332933", status: "available" },
            { platform: "Mac", url: "https://apps.apple.com/app/id6840871545", status: "in-review" },
        ],
        screenshots: [
            { src: "/apps/onceleaf/1-words.jpg", alt: "Highlights that snap to whole words" },
            { src: "/apps/onceleaf/3-pencil.jpg", alt: "Writing on a PDF with Apple Pencil" },
            { src: "/apps/onceleaf/7-redact.jpg", alt: "Real redaction that removes the text" },
            { src: "/apps/onceleaf/8-sign.jpg", alt: "Signing a PDF on iPhone" },
        ],
        faqs: [
            {
                q: "Is Onceleaf PDF a subscription?",
                a: "No. On iPhone and iPad the app is free and the Full Version is a single $14.99 in-app purchase that you keep.",
            },
            {
                q: "What is free?",
                a: "Reading, highlighting, drawing with Apple Pencil, text boxes, notes, signatures, filling form fields, organizing pages, tabs and sharing are all free.",
            },
            {
                q: "Are my documents uploaded anywhere?",
                a: "No. There is no account. Text recognition, redaction and comparison run on your device with Apple's built-in technology.",
            },
            {
                q: "Is redaction really permanent?",
                a: "Yes. With real redaction the marked areas are removed from the page itself, not just covered with a black box.",
            },
            {
                q: "Is there a Mac version?",
                a: "Yes. Onceleaf PDF for Mac is a separate pay-once app. It is in App Store review; this page will link to it once it is live.",
            },
        ],
        supportUrl: "https://brook-otter-589.notion.site/Onceleaf-PDF-Support-428e48a37401808f91a1c040301c6390",
        privacyUrl: "https://brook-otter-589.notion.site/Onceleaf-PDF-Privacy-Policy-428e48a3740180b68433dd8ff3b9adcc",
    },
    {
        slug: "duefern",
        name: "Duefern",
        storeName: "Duefern: Bill Reminder",
        metaTitle: "Duefern – Bill and Credit Card Due Date Reminder for iPhone (No Bank Login)",
        metaDescription:
            "Get a reminder before every bill and credit card payment is due. Partial payments, autopay, calendar. No account, no bank login, no ads. Pro is a one-time $9.99.",
        tagline: "A reminder before every bill and card payment is due.",
        intro:
            "Add a bill once: the name, the due date and how often it repeats. Duefern shows what is due next, how much you owe in the next 7 and 30 days, and sends a reminder before each due date. It never connects to your bank.",
        audience: [
            "Anyone who has paid a late fee because a due date slipped by",
            "People juggling several credit cards with different due dates",
            "People who don't want to give a budgeting app their bank login",
        ],
        features: [
            {
                title: "Made for how bills really work",
                items: [
                    "Partial payments: pay part now and Duefern tracks what is left",
                    "Amounts that change: enter each card or utility statement when it arrives",
                    "Autopay bills are marked paid on their due date, with an optional heads-up",
                    "Weekly, every two weeks, monthly, yearly or your own interval",
                    "Skip one payment without changing the schedule",
                ],
            },
            {
                title: "See the month at a glance",
                items: [
                    "A list sorted by overdue, due today, due this week and later",
                    "A calendar with a dot on every day something is due",
                    "A history of what you paid, with a total for each month",
                ],
            },
            {
                title: "Private by design",
                items: [
                    "No account, no sign-in and no bank login",
                    "No ads and no tracking",
                    "Backup file to Files or iCloud Drive",
                ],
            },
        ],
        pricing:
            "Free for up to 6 bills with one reminder each, including partial payments, the calendar, payment history and backups. Duefern Pro is a one-time $9.99 purchase: unlimited bills, several reminders per bill, overdue follow-ups and CSV export.",
        proPriceUsd: "9.99",
        applicationCategory: "FinanceApplication",
        operatingSystem: "iOS",
        links: [{ platform: "iPhone", url: "https://apps.apple.com/app/id6845877274", status: "in-review" }],
        screenshots: [
            { src: "/apps/duefern/1-bills.jpg", alt: "Upcoming bills sorted by due date" },
            { src: "/apps/duefern/2-detail.jpg", alt: "Bill detail with partial payment" },
            { src: "/apps/duefern/3-calendar.jpg", alt: "Calendar with due dates" },
            { src: "/apps/duefern/4-paid.jpg", alt: "Payment history with monthly totals" },
        ],
        faqs: [
            {
                q: "Does Duefern connect to my bank?",
                a: "No. Duefern never connects to your bank or card issuer and does not move money. It is a reminder and tracking tool.",
            },
            {
                q: "Can it handle credit cards whose amount changes every month?",
                a: "Yes. Leave the amount empty and enter each statement when it arrives.",
            },
            {
                q: "Is Duefern a subscription?",
                a: "No. It is free for up to 6 bills. Duefern Pro is a one-time $9.99 purchase.",
            },
            {
                q: "When can I download it?",
                a: "Duefern is in App Store review. This page will link to it once it is live.",
            },
        ],
        supportUrl: "https://kkg4542.github.io/duefern/",
        privacyUrl: "https://kkg4542.github.io/duefern/privacy.html",
    },
];

export function getAppBySlug(slug: string): AppPage | undefined {
    return apps.find((a) => a.slug === slug);
}

export interface AppJsonLd {
    software: Record<string, unknown> & { "@type": "SoftwareApplication"; downloadUrl?: string };
    faq: { "@context": string; "@type": "FAQPage"; mainEntity: Record<string, unknown>[] };
}

/** JSON-LD for one app page: SoftwareApplication + FAQPage. */
export function appJsonLd(app: AppPage): AppJsonLd {
    const url = `https://usevibestack.com/apps/${app.slug}`;
    const live = app.links.find((l) => l.status === "available");
    return {
        software: {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: app.storeName,
            description: app.metaDescription,
            url,
            applicationCategory: app.applicationCategory,
            operatingSystem: app.operatingSystem,
            image: `https://usevibestack.com/apps/${app.slug}/icon.png`,
            ...(live ? { downloadUrl: live.url } : {}),
            offers: [
                { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free download" },
                { "@type": "Offer", price: app.proPriceUsd, priceCurrency: "USD", description: "One-time upgrade" },
            ],
        },
        faq: {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: app.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        },
    };
}
