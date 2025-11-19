import { test, expect } from '@playwright/test';

test.describe('Badge Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/badge');
		await page.waitForLoadState('networkidle');
	});

	test('should display page title and description', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Badge Component');
		await expect(page.locator('header p')).toContainText('indicators to draw attention');
	});

	test('should have multiple sections', async ({ page }) => {
		const sections = page.locator('section');
		await expect(sections).toHaveCount(11); // Sentiments, Sizes, Pill, Square, Dot, Pulse, Inline, Disabled, Combinations, Icons, Usage
	});

	test('sentiments - should display all sentiment types', async ({ page }) => {
		const sentimentsSection = page.locator('section').filter({ hasText: 'Sentiments' }).first();
		const badges = sentimentsSection.locator('hbr-badge');

		// Should have 6 sentiment badges
		await expect(badges).toHaveCount(6);
		await expect(badges.nth(0)).toHaveAttribute('sentiment', 'interact');
		await expect(badges.nth(1)).toHaveAttribute('sentiment', 'success');
		await expect(badges.nth(2)).toHaveAttribute('sentiment', 'neutral');
		await expect(badges.nth(3)).toHaveAttribute('sentiment', 'info');
		await expect(badges.nth(4)).toHaveAttribute('sentiment', 'warning');
		await expect(badges.nth(5)).toHaveAttribute('sentiment', 'danger');
	});

	test('sentiments - should display correct text', async ({ page }) => {
		const sentimentsSection = page.locator('section').filter({ hasText: 'Sentiments' }).first();

		await expect(sentimentsSection).toContainText('Interact');
		await expect(sentimentsSection).toContainText('Success');
		await expect(sentimentsSection).toContainText('Neutral');
		await expect(sentimentsSection).toContainText('Info');
		await expect(sentimentsSection).toContainText('Warning');
		await expect(sentimentsSection).toContainText('Danger');
	});

	test('sizes - should display all three sizes', async ({ page }) => {
		const sizesSection = page.locator('section').filter({ hasText: 'Sizes' }).first();
		const badges = sizesSection.locator('hbr-badge');

		// Should have small, medium, and large
		await expect(badges).toHaveCount(3);
		await expect(badges.nth(0)).toHaveAttribute('size', 'small');
		await expect(badges.nth(1)).toHaveAttribute('size', 'medium');
		await expect(badges.nth(2)).toHaveAttribute('size', 'large');
	});

	test('pill badges - should have pill attribute', async ({ page }) => {
		const pillSection = page.locator('section').filter({ hasText: 'Pill Badges' });
		const badges = pillSection.locator('hbr-badge');

		// Should have 6 pill badges
		await expect(badges).toHaveCount(6);

		// All should have pill attribute
		for (let i = 0; i < 6; i++) {
			await expect(badges.nth(i)).toHaveAttribute('pill', '');
		}
	});

	test('square badges - should have square attribute', async ({ page }) => {
		const squareSection = page.locator('section').filter({ hasText: 'Square Badges' });
		const badges = squareSection.locator('hbr-badge');

		// Should have 4 square badges
		await expect(badges).toHaveCount(4);

		// All should have square attribute
		for (let i = 0; i < 4; i++) {
			await expect(badges.nth(i)).toHaveAttribute('square', '');
		}

		// Check content
		await expect(badges.nth(0)).toContainText('1');
		await expect(badges.nth(1)).toContainText('5');
		await expect(badges.nth(2)).toContainText('12');
		await expect(badges.nth(3)).toContainText('99+');
	});

	test('dot indicator - should have dot attribute', async ({ page }) => {
		const dotSection = page.locator('section').filter({ hasText: 'Dot Indicator' });
		const badges = dotSection.locator('hbr-badge');

		// Should have 3 badges with dots
		await expect(badges).toHaveCount(3);

		// All should have dot attribute
		for (let i = 0; i < 3; i++) {
			await expect(badges.nth(i)).toHaveAttribute('dot', '');
		}
	});

	test('pulse animation - should have pulse attribute', async ({ page }) => {
		const pulseSection = page.locator('section').filter({ hasText: 'Pulse Animation' });
		const badges = pulseSection.locator('hbr-badge');

		// Should have 3 pulsing badges
		await expect(badges).toHaveCount(3);

		// All should have pulse attribute
		for (let i = 0; i < 3; i++) {
			await expect(badges.nth(i)).toHaveAttribute('pulse', '');
		}

		// Check sentiments
		await expect(badges.nth(0)).toHaveAttribute('sentiment', 'danger');
		await expect(badges.nth(1)).toHaveAttribute('sentiment', 'warning');
		await expect(badges.nth(2)).toHaveAttribute('sentiment', 'info');
	});

	test('inline badges - should have inline attribute', async ({ page }) => {
		const inlineSection = page.locator('section').filter({ hasText: 'Inline Badges' });
		const badges = inlineSection.locator('hbr-badge');

		// Should have at least 3 inline badges
		expect(await badges.count()).toBeGreaterThanOrEqual(3);

		// Check that some badges have inline attribute
		await expect(badges.first()).toHaveAttribute('inline', '');
	});

	test('inline badges - should be displayed within text', async ({ page }) => {
		const inlineSection = page.locator('section').filter({ hasText: 'Inline Badges' });

		// Check that badges appear within paragraphs
		await expect(inlineSection.locator('p').first()).toContainText('Check your inbox');
		await expect(inlineSection.locator('p').nth(1)).toContainText('completed tasks');
		await expect(inlineSection.locator('p').nth(2)).toContainText('System status');
	});

	test('disabled state - should have disabled attribute', async ({ page }) => {
		const disabledSection = page.locator('section').filter({ hasText: 'Disabled State' });
		const badges = disabledSection.locator('hbr-badge');

		// Should have 3 disabled badges
		await expect(badges).toHaveCount(3);

		// All should have disabled attribute
		for (let i = 0; i < 3; i++) {
			await expect(badges.nth(i)).toHaveAttribute('disabled', '');
		}
	});

	test('combinations - should combine multiple props', async ({ page }) => {
		const combinationsSection = page.locator('section').filter({ hasText: 'Combinations' });
		const badges = combinationsSection.locator('hbr-badge');

		// Should have 4 badges with combinations
		await expect(badges).toHaveCount(4);

		// Check pill + dot combination
		await expect(badges.nth(0)).toHaveAttribute('pill', '');
		await expect(badges.nth(0)).toHaveAttribute('dot', '');

		// Check square + pulse combination
		await expect(badges.nth(1)).toHaveAttribute('square', '');
		await expect(badges.nth(1)).toHaveAttribute('pulse', '');

		// Check large + pill + pulse combination
		await expect(badges.nth(2)).toHaveAttribute('size', 'large');
		await expect(badges.nth(2)).toHaveAttribute('pill', '');
		await expect(badges.nth(2)).toHaveAttribute('pulse', '');

		// Check small + inline combination
		await expect(badges.nth(3)).toHaveAttribute('size', 'small');
		await expect(badges.nth(3)).toHaveAttribute('inline', '');
	});

	test('badges with icons - should display icons', async ({ page }) => {
		const iconsSection = page.locator('section').filter({ hasText: 'Badges with Icons' });
		const badges = iconsSection.locator('hbr-badge');

		// Should have 3 badges with icons
		await expect(badges).toHaveCount(3);

		// Each badge should contain an icon
		await expect(badges.nth(0).locator('hbr-icon')).toBeVisible();
		await expect(badges.nth(1).locator('hbr-icon')).toBeVisible();
		await expect(badges.nth(2).locator('hbr-icon')).toBeVisible();

		// Check icon names
		await expect(badges.nth(0).locator('hbr-icon')).toHaveAttribute('name', 'check');
		await expect(badges.nth(1).locator('hbr-icon')).toHaveAttribute('name', 'x');
		await expect(badges.nth(2).locator('hbr-icon')).toHaveAttribute('name', 'info');
	});

	test('usage section - should display code examples', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();
		const codeBlock = usageSection.locator('pre').first();

		await expect(codeBlock).toBeVisible();
		await expect(codeBlock).toContainText('HbrBadge');
		await expect(codeBlock).toContainText('sentiment=');
	});

	test('usage section - should list all props', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();

		// Check for props documentation
		await expect(usageSection.locator('text=sentiment')).toBeVisible();
		await expect(usageSection.locator('text=size')).toBeVisible();
		await expect(usageSection.locator('text=pill')).toBeVisible();
		await expect(usageSection.locator('text=square')).toBeVisible();
		await expect(usageSection.locator('text=dot')).toBeVisible();
		await expect(usageSection.locator('text=pulse')).toBeVisible();
		await expect(usageSection.locator('text=inline')).toBeVisible();
		await expect(usageSection.locator('text=disabled')).toBeVisible();
	});

	test('badges should be visible and accessible', async ({ page }) => {
		const badges = page.locator('hbr-badge');
		const count = await badges.count();

		// Should have many badges on the page
		expect(count).toBeGreaterThan(20);

		// First few badges should be visible
		for (let i = 0; i < Math.min(count, 5); i++) {
			await expect(badges.nth(i)).toBeVisible();
		}
	});

	test('should display section headers correctly', async ({ page }) => {
		// Sentiments section
		await expect(page.locator('h2').filter({ hasText: 'Sentiments' })).toBeVisible();

		// Sizes section
		await expect(page.locator('h2').filter({ hasText: 'Sizes' })).toBeVisible();

		// Pill Badges section
		await expect(page.locator('h2').filter({ hasText: 'Pill Badges' })).toBeVisible();

		// Square Badges section
		await expect(page.locator('h2').filter({ hasText: 'Square Badges' })).toBeVisible();
	});
});
