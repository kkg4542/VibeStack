import { test, expect } from '@playwright/test';

// Runs in its own Playwright project after every other test has finished
// (see playwright.config.ts), so the timing is not inflated by other workers
// loading the same dev server at the same time.
test.describe('Performance', () => {
    test('page loads within acceptable time', async ({ page }) => {
        // The suite runs against `next dev`, which compiles a route on its first
        // request. Warm the route first so the timing measures the page itself.
        await page.goto('/');
        const start = Date.now();
        await page.goto('/');
        const loadTime = Date.now() - start;

        // Page should load in less than 3 seconds
        expect(loadTime).toBeLessThan(3000);
    });
});
