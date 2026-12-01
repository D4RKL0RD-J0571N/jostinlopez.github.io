import { test, expect } from '@playwright/test';

test.describe('Contact & Dual-Track CV', () => {
    test('displays verified email, dual CV links, and submits to configured endpoint', async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem('portfolio_settings', JSON.stringify({
                accentColor: '#3b82f6',
                fontHeading: 'Plus Jakarta Sans',
                fontBody: 'Plus Jakarta Sans',
                formEndpoint: 'https://example.test/contact',
                email: 'jostinlopezsobalbarro@gmail.com'
            }));
        });

        await page.route('https://example.test/contact', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ ok: true })
            });
        });

        await page.goto('/');

        await expect(page.getByText('jostinlopezsobalbarro@gmail.com').first()).toBeVisible();
        await expect(page.getByText('Software & Applied AI CV')).toBeVisible();
        await expect(page.getByText('Operations & ERP Automation CV')).toBeVisible();

        await page.fill('input[name="name"]', 'Test Reviewer');
        await page.fill('input[name="email"]', 'reviewer@example.com');
        await page.fill('textarea[name="message"]', 'Interested in discussing a software engineering role.');
        await page.click('button[type="submit"]');

        await expect(page.getByText('Message sent successfully!')).toBeVisible();
    });

    test('shows honest mailto guidance when no form endpoint is configured', async ({ page }) => {
        await page.goto('/');
        await expect(page.getByText(/opens your default email client/i)).toBeVisible();
    });
});
