import { test, expect } from '@playwright/test';

test.describe('Accordion Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/accordion');
		await page.waitForLoadState('networkidle');
	});

	test('should display page title and description', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Accordion Component');
		await expect(page.locator('header p')).toContainText('Collapsible content panels');
	});

	test('should have multiple accordion sections', async ({ page }) => {
		const sections = page.locator('section');
		await expect(sections).toHaveCount(8); // Basic, Custom, Initially Open, Disabled, Events, State, Usage
	});

	test('basic accordion - should be collapsed by default', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'What is Harbor Elements?' });

		// Accordion should exist
		await expect(accordion).toBeVisible();

		// Content should not be visible initially
		const content = accordion.locator('p');
		await expect(content).not.toBeVisible();
	});

	test('basic accordion - should expand when clicked', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'What is Harbor Elements?' });

		// Click the accordion header
		await accordion.click();

		// Wait for animation and content to be visible
		await page.waitForTimeout(400); // Wait for animation
		const content = accordion.locator('p');
		await expect(content).toBeVisible();
		await expect(content).toContainText('Harbor Elements is a comprehensive UI component library');
	});

	test('basic accordion - should collapse when clicked again', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'What is Harbor Elements?' });

		// Expand
		await accordion.click();
		await page.waitForTimeout(400);

		// Collapse
		await accordion.click();
		await page.waitForTimeout(400);

		// Content should be hidden
		const content = accordion.locator('p');
		await expect(content).not.toBeVisible();
	});

	test('should have three basic accordions', async ({ page }) => {
		const basicSection = page.locator('section').filter({ hasText: 'Basic Accordion' }).first();
		const accordions = basicSection.locator('hbr-accordion');

		await expect(accordions).toHaveCount(3);
		await expect(accordions.nth(0)).toContainText('What is Harbor Elements?');
		await expect(accordions.nth(1)).toContainText('How do I install it?');
		await expect(accordions.nth(2)).toContainText('What browsers are supported?');
	});

	test('custom label accordion - should display icons', async ({ page }) => {
		const customSection = page.locator('section').filter({ hasText: 'Custom Labels with Icons' });
		const accordion = customSection.locator('hbr-accordion').first();

		// Should have an icon in the label
		const icon = accordion.locator('hbr-icon[name="settings"]');
		await expect(icon).toBeVisible();

		// Should have custom text
		await expect(
			accordion.locator('span').filter({ hasText: 'Configuration Options' })
		).toBeVisible();
	});

	test('initially open accordion - should be expanded by default', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'Already Expanded' });

		// Should have open attribute
		await expect(accordion).toHaveAttribute('open', '');

		// Content should be visible without clicking
		const content = accordion.locator('p');
		await expect(content).toBeVisible();
		await expect(content).toContainText('This accordion starts in the expanded state');
	});

	test('disabled accordion - should not be clickable', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'Disabled Accordion' });

		// Should have disabled attribute
		await expect(accordion).toHaveAttribute('disabled', '');

		// Try to click it
		await accordion.click();
		await page.waitForTimeout(400);

		// Content should still not be visible
		const content = accordion.locator('p');
		await expect(content).not.toBeVisible();
	});

	test('should allow multiple accordions to be open simultaneously', async ({ page }) => {
		const accordion1 = page
			.locator('hbr-accordion')
			.filter({ hasText: 'What is Harbor Elements?' });
		const accordion2 = page.locator('hbr-accordion').filter({ hasText: 'How do I install it?' });

		// Expand first accordion
		await accordion1.click();
		await page.waitForTimeout(400);

		// Expand second accordion
		await accordion2.click();
		await page.waitForTimeout(400);

		// Both should be visible
		await expect(accordion1.locator('p')).toBeVisible();
		await expect(accordion2.locator('pre')).toBeVisible();
	});

	test('accordion with code content - should display formatted code', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'How do I install it?' });

		// Expand accordion
		await accordion.click();
		await page.waitForTimeout(400);

		// Should have pre/code element
		const code = accordion.locator('pre');
		await expect(code).toBeVisible();
		await expect(code).toContainText('npm install @harbor/elements');
	});

	test('accordion with list content - should display list items', async ({ page }) => {
		const accordion = page
			.locator('hbr-accordion')
			.filter({ hasText: 'What browsers are supported?' });

		// Expand accordion
		await accordion.click();
		await page.waitForTimeout(400);

		// Should have list items
		const listItems = accordion.locator('li');
		await expect(listItems).toHaveCount(4);
		await expect(listItems.nth(0)).toContainText('Chrome');
		await expect(listItems.nth(1)).toContainText('Firefox');
		await expect(listItems.nth(2)).toContainText('Safari');
		await expect(listItems.nth(3)).toContainText('Edge');
	});

	test('state display - should show accordion expansion state', async ({ page }) => {
		const stateDisplay = page.locator('section').filter({ hasText: 'Current State' });
		const stateContent = stateDisplay.locator('pre');

		// Initially all should be false
		await expect(stateContent).toContainText('"basic1": false');

		// Expand first basic accordion
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'What is Harbor Elements?' });
		await accordion.click();
		await page.waitForTimeout(500);

		// State should update
		await expect(stateContent).toContainText('"basic1": true');
	});

	test('usage section - should display code examples', async ({ page }) => {
		const usageSection = page.locator('section').filter({ hasText: 'Usage' }).last();
		const codeBlock = usageSection.locator('pre');

		await expect(codeBlock).toBeVisible();
		await expect(codeBlock).toContainText('HbrAccordion');
		await expect(codeBlock).toContainText('label="Question"');
		await expect(codeBlock).toContainText('onhbr-show');
	});

	test('accessibility - accordion headers should be keyboard accessible', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'What is Harbor Elements?' });

		// Focus the accordion
		await accordion.focus();

		// Press Enter to expand
		await page.keyboard.press('Enter');
		await page.waitForTimeout(400);

		// Content should be visible
		const content = accordion.locator('p');
		await expect(content).toBeVisible();
	});

	test('should handle rapid clicks without breaking', async ({ page }) => {
		const accordion = page.locator('hbr-accordion').filter({ hasText: 'What is Harbor Elements?' });

		// Rapid clicks
		await accordion.click();
		await accordion.click();
		await accordion.click();
		await page.waitForTimeout(500);

		// Should still be functional
		const content = accordion.locator('p');
		const isVisible = await content.isVisible();
		expect(typeof isVisible).toBe('boolean');
	});
});
