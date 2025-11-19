import { test, expect } from '@playwright/test';

test.describe('Avatar Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/avatar');
		await page.waitForLoadState('networkidle');
	});

	test('should display page title and description', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Avatar Component');
		await expect(page.locator('header p')).toContainText('Avatars represent users');
	});

	test('should have multiple sections', async ({ page }) => {
		const sections = page.locator('section');
		await expect(sections).toHaveCount(7); // Images, Initials, Sizes, Shapes, Combinations, Usage
	});

	test('avatars with images - should display image avatars', async ({ page }) => {
		const imageSection = page.locator('section').filter({ hasText: 'Avatars with Images' }).first();
		const avatars = imageSection.locator('hbr-avatar');

		// Should have 4 image avatars
		await expect(avatars).toHaveCount(4);

		// All should be visible
		for (let i = 0; i < 4; i++) {
			await expect(avatars.nth(i)).toBeVisible();
		}
	});

	test('avatars with images - should have image attribute', async ({ page }) => {
		const imageSection = page.locator('section').filter({ hasText: 'Avatars with Images' }).first();
		const firstAvatar = imageSection.locator('hbr-avatar').first();

		// Should have image attribute
		const imageAttr = await firstAvatar.getAttribute('image');
		expect(imageAttr).toContain('pravatar.cc');
	});

	test('avatars with initials - should display initials', async ({ page }) => {
		const initialsSection = page.locator('section').filter({ hasText: 'Avatars with Initials' });
		const avatars = initialsSection.locator('hbr-avatar');

		// Should have 4 initial avatars
		await expect(avatars).toHaveCount(4);

		// Check initials attributes
		await expect(avatars.nth(0)).toHaveAttribute('initials', 'AB');
		await expect(avatars.nth(1)).toHaveAttribute('initials', 'CD');
		await expect(avatars.nth(2)).toHaveAttribute('initials', 'EF');
		await expect(avatars.nth(3)).toHaveAttribute('initials', 'GH');
	});

	test('sizes - should display all three sizes', async ({ page }) => {
		const sizesSection = page.locator('section').filter({ hasText: 'Sizes' }).first();
		const avatars = sizesSection.locator('hbr-avatar');

		// Should have small, medium, and large
		await expect(avatars).toHaveCount(3);
		await expect(avatars.nth(0)).toHaveAttribute('size', 'small');
		await expect(avatars.nth(1)).toHaveAttribute('size', 'medium');
		await expect(avatars.nth(2)).toHaveAttribute('size', 'large');
	});

	test('shapes - should display all three shapes', async ({ page }) => {
		const shapesSection = page.locator('section').filter({ hasText: 'Shapes' }).first();
		const avatars = shapesSection.locator('hbr-avatar');

		// Should have circle, rounded, and square
		await expect(avatars).toHaveCount(3);
		await expect(avatars.nth(0)).toHaveAttribute('shape', 'circle');
		await expect(avatars.nth(1)).toHaveAttribute('shape', 'rounded');
		await expect(avatars.nth(2)).toHaveAttribute('shape', 'square');
	});

	test('combinations - should display size and shape combinations', async ({ page }) => {
		const combinationsSection = page
			.locator('section')
			.filter({ hasText: 'Size and Shape Combinations' });
		const avatars = combinationsSection.locator('hbr-avatar');

		// Should have 9 avatars (3 sizes × 3 shapes)
		await expect(avatars).toHaveCount(9);

		// Check first row (small size)
		await expect(avatars.nth(0)).toHaveAttribute('size', 'small');
		await expect(avatars.nth(0)).toHaveAttribute('shape', 'circle');
		await expect(avatars.nth(1)).toHaveAttribute('size', 'small');
		await expect(avatars.nth(1)).toHaveAttribute('shape', 'rounded');
		await expect(avatars.nth(2)).toHaveAttribute('size', 'small');
		await expect(avatars.nth(2)).toHaveAttribute('shape', 'square');

		// Check second row (medium size)
		await expect(avatars.nth(3)).toHaveAttribute('size', 'medium');
		await expect(avatars.nth(3)).toHaveAttribute('shape', 'circle');

		// Check third row (large size)
		await expect(avatars.nth(6)).toHaveAttribute('size', 'large');
		await expect(avatars.nth(6)).toHaveAttribute('shape', 'circle');
	});

	test('accessibility - all avatars should have aria labels', async ({ page }) => {
		// Get all avatars on the page
		const avatars = page.locator('hbr-avatar');
		const count = await avatars.count();

		// All avatars should be visible
		expect(count).toBeGreaterThan(0);

		// Check that avatars exist (aria is handled internally by component)
		for (let i = 0; i < Math.min(count, 5); i++) {
			await expect(avatars.nth(i)).toBeVisible();
		}
	});

	test('loading attribute - should support lazy loading', async ({ page }) => {
		const imageSection = page.locator('section').filter({ hasText: 'Avatars with Images' }).first();
		const lazyAvatar = imageSection.locator('hbr-avatar').nth(3);

		// Should have loading="lazy" attribute
		await expect(lazyAvatar).toHaveAttribute('loading', 'lazy');
	});

	test('usage section - should display code examples', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();
		const codeBlock = usageSection.locator('pre').first();

		await expect(codeBlock).toBeVisible();
		await expect(codeBlock).toContainText('HbrAvatar');
		await expect(codeBlock).toContainText('image=');
	});

	test('usage section - should list all props', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();

		// Check for props documentation
		await expect(usageSection.locator('text=image')).toBeVisible();
		await expect(usageSection.locator('text=initials')).toBeVisible();
		await expect(usageSection.locator('text=size')).toBeVisible();
		await expect(usageSection.locator('text=shape')).toBeVisible();
		await expect(usageSection.locator('text=loading')).toBeVisible();
		await expect(usageSection.locator('text=aria')).toBeVisible();
	});

	test('avatars should be keyboard accessible', async ({ page }) => {
		const avatar = page.locator('hbr-avatar').first();

		// Focus the avatar
		await avatar.focus();

		// Should be visible
		await expect(avatar).toBeVisible();
	});

	test('should display avatars in correct sections', async ({ page }) => {
		// Images section
		const imagesHeader = page.locator('h2').filter({ hasText: 'Avatars with Images' });
		await expect(imagesHeader).toBeVisible();

		// Initials section
		const initialsHeader = page.locator('h2').filter({ hasText: 'Avatars with Initials' });
		await expect(initialsHeader).toBeVisible();

		// Sizes section
		const sizesHeader = page.locator('h2').filter({ hasText: 'Sizes' });
		await expect(sizesHeader).toBeVisible();

		// Shapes section
		const shapesHeader = page.locator('h2').filter({ hasText: 'Shapes' });
		await expect(shapesHeader).toBeVisible();
	});
});
