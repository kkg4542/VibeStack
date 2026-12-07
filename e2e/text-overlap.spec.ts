import { test, expect, type Page } from '@playwright/test';

/**
 * Text collision check.
 *
 * The display face (.font-display) is set at line-height .88, and some of its
 * glyphs (the slash, for one) hang well below that line box. A label placed
 * right under such text can end up with glyphs painted on top of it, which no
 * static check or before/after screenshot diff notices.
 *
 * For every large or tight-leading text element E and every nearby line of
 * other text S, this screenshots S's line box three times: as rendered, with E
 * hidden and with S hidden. The pixels that change tell where each one's ink
 * is; if they touch or share a pixel, the glyphs collide.
 */

const ROUTES = [
    '/', '/build', '/tools', '/tool/cursor', '/stack/magic-wand', '/community-stacks',
    '/categories/coding', '/best/coding', '/pricing', '/about', '/blog', '/zz-not-found',
];
const WIDTHS = [1440, 768, 390];

type Pair = { e: string; s: string; eText: string; sText: string; rect: { x: number; y: number; w: number; h: number } };

async function findPairs(page: Page): Promise<Pair[]> {
    return page.evaluate(() => {
        const ownText = (el: Element) =>
            [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
        const visible = (el: Element) => {
            const cs = getComputedStyle(el);
            return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0 && el.getClientRects().length > 0;
        };
        const all = [...document.body.querySelectorAll('*')].filter((el) => ownText(el).length && visible(el)) as HTMLElement[];
        const lineRects = (el: Element) =>
            ownText(el)
                .flatMap((n) => { const r = document.createRange(); r.selectNodeContents(n); return [...r.getClientRects()]; })
                .filter((r) => r.width > 1 && r.height > 1);
        const big = all.filter((el) => {
            const cs = getComputedStyle(el);
            const fs = parseFloat(cs.fontSize);
            const lh = parseFloat(cs.lineHeight);
            return fs >= 24 || (lh > 0 && lh / fs < 1);
        });
        const pairs: Pair[] = [];
        let id = 0;
        for (const E of big) {
            const fs = parseFloat(getComputedStyle(E).fontSize);
            const er = E.getBoundingClientRect();
            const pad = fs * 0.4;
            for (const S of all) {
                if (S === E || S.contains(E) || E.contains(S)) continue;
                for (const r of lineRects(S)) {
                    if (r.right < er.left - pad || r.left > er.right + pad || r.bottom < er.top - pad || r.top > er.bottom + pad) continue;
                    E.dataset.ovE ||= String(++id);
                    S.dataset.ovS ||= String(++id);
                    pairs.push({
                        e: E.dataset.ovE, s: S.dataset.ovS,
                        eText: (E.textContent ?? '').trim().slice(0, 40), sText: (S.textContent ?? '').trim().slice(0, 40),
                        rect: { x: r.left - er.left, y: r.top - er.top, w: r.width, h: r.height },
                    });
                }
            }
        }
        return pairs;
    });
}

/**
 * Decodes three PNG shots of one clip in the page: as rendered, without E and
 * without S. The pixels that change in each tell where E's and S's ink is.
 * Whichever is painted on top hides the other where they overlap, so a pixel
 * of one ink on or next to a pixel of the other counts as a collision.
 */
async function inksCollide(page: Page, shown: Buffer, withoutE: Buffer, withoutS: Buffer): Promise<boolean> {
    return page.evaluate(async (pngs) => {
        const images = await Promise.all(pngs.map(async (b64) => {
            // Bytes, not a data: URL fetch: the site's CSP blocks that.
            const bytes = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
            const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
            const c = new OffscreenCanvas(bmp.width, bmp.height);
            const ctx = c.getContext('2d')!;
            ctx.drawImage(bmp, 0, 0);
            return ctx.getImageData(0, 0, bmp.width, bmp.height);
        }));
        const { width: w, height: h } = images[0];
        const [a, b, c] = images.map((img) => img.data);
        const differs = (x: Uint8ClampedArray, y: Uint8ClampedArray, i: number) =>
            Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 24;
        const inkE = new Uint8Array(w * h), inkS = new Uint8Array(w * h);
        for (let p = 0; p < w * h; p++) {
            inkE[p] = differs(a, b, p * 4) ? 1 : 0;
            inkS[p] = differs(a, c, p * 4) ? 1 : 0;
        }
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            if (!inkE[y * w + x]) continue;
            for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
                const yy = y + dy, xx = x + dx;
                if (yy >= 0 && yy < h && xx >= 0 && xx < w && inkS[yy * w + xx]) return true;
            }
        }
        return false;
    }, [shown, withoutE, withoutS].map((buf) => buf.toString('base64')));
}

for (const width of WIDTHS) {
    test.describe(`Text collisions at ${width}px`, () => {
        test.use({ viewport: { width, height: 900 }, contextOptions: { reducedMotion: 'reduce' } });

        for (const route of ROUTES) {
            test(`no text paints over other text on ${route}`, async ({ page }) => {
                test.setTimeout(180_000);
                await page.addInitScript(() => {
                    try { localStorage.setItem('vibestack-exit-intent-shown', '1'); } catch { /* storage blocked */ }
                });
                await page.goto(route, { waitUntil: 'networkidle' });
                await page.addStyleTag({
                    content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}.reveal{opacity:1!important;transform:none!important}',
                });
                await page.evaluate(() => document.fonts.ready);

                const collisions: string[] = [];
                for (const p of await findPairs(page)) {
                    const E = page.locator(`[data-ov-e="${p.e}"]`).first();
                    const S = page.locator(`[data-ov-s="${p.s}"]`).first();
                    await E.evaluate((el) => el.scrollIntoView({ block: 'center' }));
                    const clip = await E.evaluate((el, rect) => {
                        const er = el.getBoundingClientRect();
                        const x = Math.max(0, er.left + rect.x), y = Math.max(0, er.top + rect.y);
                        return { x, y, width: Math.min(innerWidth - x, rect.w), height: Math.min(innerHeight - y, rect.h) };
                    }, p.rect);
                    if (clip.width < 2 || clip.height < 2) continue;

                    const hide = (el: HTMLElement) => { el.dataset.ovVis = el.style.visibility; el.style.visibility = 'hidden'; };
                    const show = (el: HTMLElement) => { el.style.visibility = el.dataset.ovVis ?? ''; };
                    const shown = await page.screenshot({ clip });
                    await E.evaluate(hide); const withoutE = await page.screenshot({ clip }); await E.evaluate(show);
                    await S.evaluate(hide); const withoutS = await page.screenshot({ clip }); await S.evaluate(show);

                    if (await inksCollide(page, shown, withoutE, withoutS)) collisions.push(`"${p.eText}" paints over "${p.sText}"`);
                }
                expect([...new Set(collisions)]).toEqual([]);
            });
        }
    });
}
