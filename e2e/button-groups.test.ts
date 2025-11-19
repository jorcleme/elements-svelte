import { test, expect, Page } from '@playwright/test';

// Helper to get bounding boxes for prefix part
async function getPrefixBox(page: Page, index: number) {
	return await page.evaluate((i: number) => {
		const btn = document.querySelectorAll('hbr-button')[i];
		if (!btn) return null;
		const prefix = btn.shadowRoot?.querySelector('[part="prefix"]');
		const base = btn.shadowRoot?.querySelector('button[part="base"]');
		if (!prefix || !base) return null;
		const pr = prefix.getBoundingClientRect();
		const br = base.getBoundingClientRect();
		return {
			prefixLeft: pr.left - br.left,
			prefixWidth: pr.width,
			baseWidth: br.width
		};
	}, index);
}

// We assume the /button-groups route lists several disabled buttons first, then interactive ones added in demo.

test.describe('/button-groups page', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/button-groups');
		// Wait for all hbr-button elements on the page to be upgraded (shadowRoot present)
		await page.waitForFunction(() => {
			const btns = Array.from(document.querySelectorAll('hbr-button'));
			return btns.length > 0 && btns.every((b) => (b as any).shadowRoot);
		});
	});

	test('renders all demo buttons', async ({ page }) => {
		// We expect 14 total (disabled 5 + interactive 2 + loading 2 + circle 2 + group 3)
		const count = await page.evaluate(() => document.querySelectorAll('hbr-button').length);
		expect(count).toBe(14);
	});

	test('prefix icon is inside base for large primary button', async ({ page }) => {
		// Based on static demo ordering, large interact button is index 5.
		const idx = 5;
		await page.waitForFunction((i) => {
			const btn = document.querySelectorAll('hbr-button')[i] as any;
			return !!btn?.shadowRoot?.querySelector('[part="prefix"]');
		}, idx);
		const box = await getPrefixBox(page, idx);
		expect(box).not.toBeNull();
		expect(box!.prefixLeft).toBeGreaterThanOrEqual(0);
		expect(box!.baseWidth).toBeGreaterThan(box!.prefixWidth);
	});

	test('outline large button has both prefix and suffix', async ({ page }) => {
		// Outline large button is index 6.
		const outlineIdx = 6;
		await page.waitForFunction((i) => {
			const btn = document.querySelectorAll('hbr-button')[i] as any;
			if (!btn?.shadowRoot) return false;
			return (
				!!btn.shadowRoot.querySelector('[part="prefix"]') &&
				!!btn.shadowRoot.querySelector('[part="suffix"]')
			);
		}, outlineIdx);
		const hasPrefix = await page.evaluate(
			(i) =>
				!!document.querySelectorAll('hbr-button')[i].shadowRoot?.querySelector('[part="prefix"]'),
			outlineIdx
		);
		const hasSuffix = await page.evaluate(
			(i) =>
				!!document.querySelectorAll('hbr-button')[i].shadowRoot?.querySelector('[part="suffix"]'),
			outlineIdx
		);
		expect(hasPrefix).toBeTruthy();
		expect(hasSuffix).toBeTruthy();
	});

	test('loading buttons show spinner', async ({ page }) => {
		// Loading buttons at indices 7 and 8.
		for (const idx of [7, 8]) {
			const hasSpinner = await page.evaluate((i) => {
				const btn = document.querySelectorAll('hbr-button')[i] as HTMLElement;
				const prefix = btn.querySelector('span[slot="prefix"]');
				return !!prefix?.querySelector('hbr-spinner');
			}, idx);
			expect(hasSpinner).toBeTruthy();
		}
	});

	test('circle icon-only buttons have accessible name', async ({ page }) => {
		// Circle buttons at indices 9 and 10.
		for (const idx of [9, 10]) {
			const labelInfo = await page.evaluate((i) => {
				const btn = document.querySelectorAll('hbr-button')[i] as any;
				const directAriaLabel = btn.getAttribute('aria-label');
				const directAriaLabelNoDash = btn.getAttribute('arialabel');
				const shadowBase = btn.shadowRoot?.querySelector('[part="base"]');
				const shadowLabel = shadowBase?.getAttribute('aria-label');
				return directAriaLabel || directAriaLabelNoDash || shadowLabel || null;
			}, idx);
			expect(labelInfo).toBeTruthy();
		}
	});
});
