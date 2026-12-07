import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',
    // The suite runs against `next dev` (webServer below), which compiles each
    // route on its first request; the 5s default is shorter than a cold compile.
    expect: { timeout: 15_000 },
    use: {
        baseURL: 'http://localhost:3000',
        trace: 'on-first-retry',
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
            testIgnore: /(performance|text-overlap)\.spec\.ts/,
        },
        {
            // The text collision check loads every route at three widths; it
            // runs after the functional tests so it does not slow them down.
            name: 'text-overlap',
            use: { ...devices['Desktop Chrome'] },
            testMatch: /text-overlap\.spec\.ts/,
            dependencies: ['chromium'],
        },
        {
            // Timing checks run alone, after the functional tests, so parallel
            // workers on the same dev server do not skew the measurement.
            name: 'performance',
            use: { ...devices['Desktop Chrome'] },
            testMatch: /performance\.spec\.ts/,
            dependencies: ['text-overlap'],
        },
    ],
    webServer: {
        command: 'npm run dev',
        url: 'http://localhost:3000',
        reuseExistingServer: !process.env.CI,
    },
});
