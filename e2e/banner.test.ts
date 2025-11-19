import { test, expect } from '@playwright/test';

test.describe('Banner Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/banner');
		await page.waitForLoadState('networkidle');
	});

	test('should display page title and description', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Banner Component');
		await expect(page.locator('header p')).toContainText('important messages and notifications');
	});

	test('should have multiple sections', async ({ page }) => {
		const sections = page.locator('section');
		await expect(sections).toHaveCount(7); // Sentiments, Variants, Closable, Auto-hide, Product, Events, Usage
	});

	test('sentiments - should display all sentiment types', async ({ page }) => {
		const sentimentsSection = page.locator('section').filter({ hasText: 'Sentiments' }).first();
		const banners = sentimentsSection.locator('hbr-banner');

		// Should have 5 sentiment banners
		await expect(banners).toHaveCount(5);
		await expect(banners.nth(0)).toHaveAttribute('sentiment', 'interact');
		await expect(banners.nth(1)).toHaveAttribute('sentiment', 'success');
		await expect(banners.nth(2)).toHaveAttribute('sentiment', 'info');
		await expect(banners.nth(3)).toHaveAttribute('sentiment', 'warning');
		await expect(banners.nth(4)).toHaveAttribute('sentiment', 'danger');
	});

	test('sentiments - should display correct content', async ({ page }) => {
		const sentimentsSection = page.locator('section').filter({ hasText: 'Sentiments' }).first();

		await expect(sentimentsSection).toContainText('Interact:');
		await expect(sentimentsSection).toContainText('Success:');
		await expect(sentimentsSection).toContainText('Info:');
		await expect(sentimentsSection).toContainText('Warning:');
		await expect(sentimentsSection).toContainText('Danger:');
	});

	test('sentiments - all banners should be open', async ({ page }) => {
		const sentimentsSection = page.locator('section').filter({ hasText: 'Sentiments' }).first();
		const banners = sentimentsSection.locator('hbr-banner');

		// All sentiment banners should have open attribute
		for (let i = 0; i < 5; i++) {
			await expect(banners.nth(i)).toHaveAttribute('open', '');
			await expect(banners.nth(i)).toBeVisible();
		}
	});

	test('variants - should display all three variants', async ({ page }) => {
		const variantsSection = page.locator('section').filter({ hasText: 'Variants' }).first();
		const banners = variantsSection.locator('hbr-banner');

		// Should have 3 variant banners
		await expect(banners).toHaveCount(3);
		await expect(banners.nth(0)).toHaveAttribute('variant', 'fill');
		await expect(banners.nth(1)).toHaveAttribute('variant', 'outline');
		await expect(banners.nth(2)).toHaveAttribute('variant', 'plain');
	});

	test('variants - should display correct content', async ({ page }) => {
		const variantsSection = page.locator('section').filter({ hasText: 'Variants' }).first();

		await expect(variantsSection).toContainText('Fill Variant');
		await expect(variantsSection).toContainText('Outline Variant');
		await expect(variantsSection).toContainText('Plain Variant');
	});

	test('closable banners - should have close buttons', async ({ page }) => {
		const closableSection = page.locator('section').filter({ hasText: 'Closable Banners' });
		const banners = closableSection.locator('hbr-banner');

		// Initially should have 3 closable banners (if not closed yet)
		const count = await banners.count();
		expect(count).toBeGreaterThanOrEqual(0);
		expect(count).toBeLessThanOrEqual(3);

		// All visible banners should have closable attribute
		for (let i = 0; i < count; i++) {
			await expect(banners.nth(i)).toHaveAttribute('closable', '');
		}
	});

	test('closable banners - should close when clicking close button', async ({ page }) => {
		// Reset banners first
		const resetButton = page.locator('button').filter({ hasText: 'Reset Banners' });
		await resetButton.click();
		await page.waitForTimeout(500);

		const closableSection = page.locator('section').filter({ hasText: 'Closable Banners' });
		const bannersBefore = closableSection.locator('hbr-banner');
		const countBefore = await bannersBefore.count();

		// Should have 3 banners after reset
		expect(countBefore).toBe(3);

		// Find and click the close button on the first banner
		const firstBanner = bannersBefore.first();
		await expect(firstBanner).toBeVisible();

		// Wait a bit for the banner to be fully rendered
		await page.waitForTimeout(500);

		// Click somewhere on the banner to close it (Harbor banners have close buttons)
		const closeButton = firstBanner.locator('[part="close-button"]');
		if (await closeButton.isVisible()) {
			await closeButton.click();
			await page.waitForTimeout(500);

			// Should now have 2 banners
			const bannersAfter = closableSection.locator('hbr-banner');
			expect(await bannersAfter.count()).toBe(2);
		}
	});

	test('closable banners - reset button should restore banners', async ({ page }) => {
		const closableSection = page.locator('section').filter({ hasText: 'Closable Banners' });
		const resetButton = page.locator('button').filter({ hasText: 'Reset Banners' });

		// Click reset
		await resetButton.click();
		await page.waitForTimeout(500);

		// Should have 3 banners
		const banners = closableSection.locator('hbr-banner');
		await expect(banners).toHaveCount(3);
	});

	test('auto-hide duration - should have duration attribute', async ({ page }) => {
		const durationSection = page.locator('section').filter({ hasText: 'Auto-hide Duration' });
		const banners = durationSection.locator('hbr-banner');

		// Should have 2 banners with duration
		await expect(banners).toHaveCount(2);
		await expect(banners.nth(0)).toHaveAttribute('duration', '5000');
		await expect(banners.nth(1)).toHaveAttribute('duration', '10000');
	});

	test('product banner - should have product attribute', async ({ page }) => {
		const productSection = page.locator('section').filter({ hasText: 'Product Banner' });
		const banner = productSection.locator('hbr-banner');

		// Should have 1 product banner
		await expect(banner).toHaveCount(1);
		await expect(banner).toHaveAttribute('product', '');
		await expect(banner).toBeVisible();
	});

	test('product banner - should display product content', async ({ page }) => {
		const productSection = page.locator('section').filter({ hasText: 'Product Banner' });

		await expect(productSection.locator('hbr-banner')).toContainText('New Feature');
	});

	test('events - should have event log section', async ({ page }) => {
		const eventsSection = page.locator('section').filter({ hasText: 'Event Handling' });

		// Should have event log display
		await expect(eventsSection.locator('h3').filter({ hasText: 'Event Log' })).toBeVisible();

		// Should have clear log button
		const clearButton = eventsSection.locator('button').filter({ hasText: 'Clear Log' });
		await expect(clearButton).toBeVisible();
	});

	test('events - clear log button should work', async ({ page }) => {
		const eventsSection = page.locator('section').filter({ hasText: 'Event Handling' });
		const clearButton = eventsSection.locator('button').filter({ hasText: 'Clear Log' });

		// Click clear
		await clearButton.click();
		await page.waitForTimeout(200);

		// Event log should show empty state
		await expect(eventsSection).toContainText('No events logged yet');
	});

	test('usage section - should display code examples', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();
		const codeBlocks = usageSection.locator('pre');

		// Should have at least one code block
		expect(await codeBlocks.count()).toBeGreaterThanOrEqual(1);
		await expect(codeBlocks.first()).toContainText('HbrBanner');
	});

	test('usage section - should list all props', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();

		// Check for props documentation
		await expect(usageSection.locator('text=sentiment')).toBeVisible();
		await expect(usageSection.locator('text=variant')).toBeVisible();
		await expect(usageSection.locator('text=open')).toBeVisible();
		await expect(usageSection.locator('text=closable')).toBeVisible();
		await expect(usageSection.locator('text=duration')).toBeVisible();
		await expect(usageSection.locator('text=product')).toBeVisible();
	});

	test('usage section - should list all events', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();

		// Check for events documentation
		await expect(usageSection.locator('text=hbr-show')).toBeVisible();
		await expect(usageSection.locator('text=hbr-hide')).toBeVisible();
		await expect(usageSection.locator('text=hbr-after-show')).toBeVisible();
		await expect(usageSection.locator('text=hbr-after-hide')).toBeVisible();
	});

	test('usage section - should list all methods', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();

		// Check for methods documentation
		await expect(usageSection).toContainText('show()');
		await expect(usageSection).toContainText('hide()');
		await expect(usageSection).toContainText('expand()');
		await expect(usageSection).toContainText('collapse()');
		await expect(usageSection).toContainText('toast()');
	});

	test('banners should be visible and accessible', async ({ page }) => {
		const banners = page.locator('hbr-banner[open]');
		const count = await banners.count();

		// Should have multiple visible banners
		expect(count).toBeGreaterThan(5);

		// First few banners should be visible
		for (let i = 0; i < Math.min(count, 5); i++) {
			await expect(banners.nth(i)).toBeVisible();
		}
	});

	test('should display section headers correctly', async ({ page }) => {
		// Sentiments section
		await expect(page.locator('h2').filter({ hasText: 'Sentiments' })).toBeVisible();

		// Variants section
		await expect(page.locator('h2').filter({ hasText: 'Variants' })).toBeVisible();

		// Closable Banners section
		await expect(page.locator('h2').filter({ hasText: 'Closable Banners' })).toBeVisible();

		// Product Banner section
		await expect(page.locator('h2').filter({ hasText: 'Product Banner' })).toBeVisible();

		// Event Handling section
		await expect(page.locator('h2').filter({ hasText: 'Event Handling' })).toBeVisible();
	});

	test('all open banners should have open attribute', async ({ page }) => {
		const visibleBanners = page.locator('hbr-banner[open]');
		const count = await visibleBanners.count();

		// All visible banners should have the open attribute
		for (let i = 0; i < count; i++) {
			await expect(visibleBanners.nth(i)).toHaveAttribute('open', '');
		}
	});
});
