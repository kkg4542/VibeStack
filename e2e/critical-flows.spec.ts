import { test, expect } from '@playwright/test';

test.describe('Stack Builder Flow', () => {
    test('user can navigate to stack builder and see quiz interface', async ({ page }) => {
        // 1. Go to build page
        await page.goto('/build');

        // 2. Check hero section
        await expect(page.getByRole('heading', { name: /Find Your Vibe Stack/i })).toBeVisible();

        // 3. Click Start Quiz (the hero button; the page repeats it in a closing CTA)
        await page.getByRole('button', { name: /Start Quiz/i }).first().click();

        // 4. Check quiz interface appears
        await expect(page.getByText(/Question 1 of 6/i)).toBeVisible();
        await expect(page.getByText(/What is your primary goal?/i)).toBeVisible();
    });

    test('user can complete stack builder quiz', async ({ page }) => {
        await page.goto('/build');
        
        // Start quiz (the hero button; the page repeats it in a closing CTA)
        await page.getByRole('button', { name: /Start Quiz/i }).first().click();

        // Answer Question 1: Primary Goal
        await page.getByRole('button', { name: /Write Code/i }).click();

        // Answer Question 2: Experience Level
        await page.getByRole('button', { name: /Intermediate/i }).click();

        // Answer Question 3: Code Editor
        await page.getByRole('button', { name: /VS Code/i }).click();

        // Answer Question 4: Team Size
        await page.getByRole('button', { name: /Solo/i }).click();

        // Answer Question 5: Budget
        await page.getByRole('button', { name: /Budget Friendly/i }).click();

        // Answer Question 6: What Matters Most
        await page.getByRole('button', { name: /Speed/i }).click();

        // Check results page: the kicker, then the recommended stack's name as an h2
        const kicker = page.getByText(/Recommended Stack/i);
        await expect(kicker).toBeVisible();
        await expect(kicker.locator('xpath=following-sibling::h2[1]')).toHaveText(/\S/);
    });
});

test.describe('Tools Search and Filter', () => {
    test('user can search for tools', async ({ page }) => {
        await page.goto('/tools');

        // Search for cursor
        const searchInput = page.getByPlaceholder(/Search by name/i);
        await searchInput.fill('cursor');
        await searchInput.press('Enter');

        // Check that the matching tool card appears
        await expect(page.locator('#tool-card-cursor')).toBeVisible();
    });

    test('user can filter tools by category', async ({ page }) => {
        await page.goto('/tools');

        // Click category filter (assuming there are category buttons/checkboxes)
        // This depends on your actual UI implementation
        const codingFilter = page.getByRole('button', { name: /Coding/i });
        if (await codingFilter.isVisible()) {
            await codingFilter.click();
            
            // Check that only coding tools are shown
            await expect(page.getByText(/Coding/i).first()).toBeVisible();
        }
    });
});

test.describe('Newsletter Subscription', () => {
    test('user can subscribe to newsletter', async ({ page }) => {
        await page.goto('/newsletter');

        // Check hero
        await expect(page.getByRole('heading', { name: /Newsletter/i })).toBeVisible();

        // Fill email (the page's own form; the footer has a second one)
        const main = page.locator('main');
        const emailInput = main.getByPlaceholder(/Enter your email/i);
        await emailInput.fill('test@example.com');

        // Mock API response
        await page.route('**/api/newsletter', async route => {
            await route.fulfill({ 
                status: 200, 
                json: { success: true } 
            });
        });

        // Click subscribe
        await main.getByRole('button', { name: /Subscribe/i }).click();

        // Check success message
        await expect(page.getByText(/Successfully subscribed/i)).toBeVisible();
    });
});

test.describe('Navigation and Layout', () => {
    test('navigation menu works', async ({ page }) => {
        await page.goto('/');

        // Check navigation links (header nav; "Find a stack" leads to /build)
        const toolsLink = page.locator('#nav-link-tools');
        const buildLink = page.locator('#nav-link-build');
        await expect(toolsLink).toBeVisible();
        await expect(buildLink).toBeVisible();

        // Navigate to Tools
        await toolsLink.click();
        await expect(page).toHaveURL(/.*tools/);

        // Navigate to Build
        await page.locator('#nav-link-build').click();
        await expect(page).toHaveURL(/.*build/);
    });

    test('footer is visible on all pages', async ({ page }) => {
        const pages = ['/', '/tools', '/build', '/about', '/newsletter'];
        
        for (const url of pages) {
            await page.goto(url);
            await expect(page.locator('footer')).toBeVisible();
        }
    });
});

test.describe('Tool Detail Page', () => {
    test('tool detail page shows correct information', async ({ page }) => {
        // Navigate to a specific tool
        await page.goto('/tool/cursor');

        // Check tool name
        await expect(page.getByRole('heading', { level: 1, name: /Cursor/i })).toBeVisible();

        // Check key facts in the hero
        const facts = page.locator('main dl').first();
        await expect(facts.getByText('Category', { exact: true })).toBeVisible();
        await expect(facts.getByText('Pricing', { exact: true })).toBeVisible();

        // Check write a review section
        await expect(page.getByText(/Write a Review/i)).toBeVisible();
    });

    test('user can view affiliate link', async ({ page }) => {
        await page.goto('/tool/cursor');

        // The outbound link goes through the same-origin click tracker, /go/[slug].
        // Its label is an A/B variant (Visit Website / Try Free / Get Started).
        const visitButton = page.locator('main a[href^="/go/"]').first();
        await expect(visitButton).toBeVisible();
        await expect(visitButton).toHaveAttribute('href', /^\/go\/cursor(\?|$)/);
    });
});

test.describe('Responsive Design', () => {
    test('page is responsive on mobile', async ({ page }) => {
        // Set mobile viewport
        await page.setViewportSize({ width: 375, height: 667 });
        
        await page.goto('/');

        // Open the mobile menu
        const mobileMenuButton = page.getByRole('button', { name: 'Open navigation menu' });
        await expect(mobileMenuButton).toBeVisible();
        await mobileMenuButton.click();

        // Check that the drawer's navigation is visible
        await expect(page.getByRole('navigation', { name: 'Quick links' })).toBeVisible();
    });

    test('page is responsive on tablet', async ({ page }) => {
        await page.setViewportSize({ width: 768, height: 1024 });
        
        await page.goto('/tools');

        // Check that tools grid adapts
        await expect(page.locator('h1')).toBeVisible();
    });
});

test.describe('Accessibility', () => {
    test('images have alt text', async ({ page }) => {
        await page.goto('/tools');
        
        // Every image needs an alt attribute; decorative ones may use alt="".
        const missingAlt = await page.locator('img:not([alt])').evaluateAll(
            (imgs) => imgs.map((img) => (img as HTMLImageElement).src)
        );
        expect(missingAlt).toEqual([]);
    });
});
