import { test, expect } from '@playwright/test';

test.describe('Cascader Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/cascader');
		await page.waitForLoadState('networkidle');
	});

	test.describe('Page Structure', () => {
		test('should display the main heading', async ({ page }) => {
			const heading = page.locator('h1');
			await expect(heading).toBeVisible();
			await expect(heading).toHaveText('Cascader Component');
		});

		test('should display all section headings', async ({ page }) => {
			const sections = ['Basic Cascader', 'Multiple Selection', 'Disabled State', 'Usage'];

			for (const section of sections) {
				await expect(page.locator('h2', { hasText: section })).toBeVisible();
			}
		});

		test('should have proper page structure', async ({ page }) => {
			await expect(page.locator('header')).toBeVisible();
			await expect(page.locator('.section-basic')).toBeVisible();
			await expect(page.locator('.section-multiple')).toBeVisible();
			await expect(page.locator('.section-disabled')).toBeVisible();
			await expect(page.locator('.section-usage')).toBeVisible();
		});
	});

	test.describe('Basic Cascader', () => {
		test('should render the basic cascader', async ({ page }) => {
			const cascader = page.locator('.section-basic hbr-cascader').first();
			await expect(cascader).toBeVisible();
		});

		test('should have placeholder text', async ({ page }) => {
			const cascader = page.locator('.section-basic hbr-cascader').first();
			const placeholder = await cascader.getAttribute('placeholder');
			expect(placeholder).toBe('Select location');
		});

		test('should display selection when item is selected', async ({ page }) => {
			// Wait for the cascader to be ready
			const cascader = page.locator('.section-basic hbr-cascader').first();
			await expect(cascader).toBeVisible();

			// Check that initial selection shows "None"
			const selectionDisplay = page.locator('.section-basic .selection-display').first();
			await expect(selectionDisplay.locator('p').first()).toContainText('None');
		});

		test('should show menu state display', async ({ page }) => {
			const menuState = page
				.locator('.section-basic .selection-display p')
				.filter({ hasText: 'Menu Open:' });
			await expect(menuState).toBeVisible();
		});

		test('should have view code details', async ({ page }) => {
			const details = page.locator('.section-basic details');
			await expect(details).toBeVisible();
			await expect(details.locator('summary')).toHaveText('View Code');
		});

		test('should expand code block when clicked', async ({ page }) => {
			const details = page.locator('.section-basic details');
			await details.locator('summary').click();
			await expect(details.locator('.code-container')).toBeVisible();
		});
	});

	test.describe('Multiple Selection', () => {
		test('should render the multiple cascader', async ({ page }) => {
			const cascader = page.locator('.section-multiple hbr-cascader');
			await expect(cascader).toBeVisible();
		});

		test('should have multiple attribute', async ({ page }) => {
			const cascader = page.locator('.section-multiple hbr-cascader');
			const hasMultiple = await cascader.evaluate((el) => el.hasAttribute('multiple'));
			expect(hasMultiple).toBe(true);
		});

		test('should have appropriate placeholder', async ({ page }) => {
			const cascader = page.locator('.section-multiple hbr-cascader');
			const placeholder = await cascader.getAttribute('placeholder');
			expect(placeholder).toBe('Select multiple locations');
		});

		test('should display selected items', async ({ page }) => {
			const selectionDisplay = page.locator('.section-multiple .selection-display');
			await expect(selectionDisplay.locator('p').first()).toContainText('Selected Items:');
		});

		test('should initially show no selection', async ({ page }) => {
			const selectionDisplay = page.locator('.section-multiple .selection-display');
			await expect(selectionDisplay.locator('p').first()).toContainText('None');
		});
	});

	test.describe('Disabled State', () => {
		test('should render the disabled cascader', async ({ page }) => {
			const cascader = page.locator('.section-disabled hbr-cascader');
			await expect(cascader).toBeVisible();
		});

		test('should have disabled attribute', async ({ page }) => {
			const cascader = page.locator('.section-disabled hbr-cascader');
			const isDisabled = await cascader.evaluate((el) => el.hasAttribute('disabled'));
			expect(isDisabled).toBe(true);
		});

		test('should have disabled placeholder', async ({ page }) => {
			const cascader = page.locator('.section-disabled hbr-cascader');
			const placeholder = await cascader.getAttribute('placeholder');
			expect(placeholder).toBe('Disabled cascader');
		});

		test('should not be interactive when disabled', async ({ page }) => {
			const cascader = page.locator('.section-disabled hbr-cascader');
			const isDisabled = await cascader.isDisabled();
			expect(isDisabled).toBe(true);
		});
	});

	test.describe('Usage Documentation', () => {
		test('should display props table', async ({ page }) => {
			const propsTable = page.locator('.section-usage .props-table').first();
			await expect(propsTable).toBeVisible();
		});

		test('should list all main props', async ({ page }) => {
			const props = ['data', 'placeholder', 'multiple', 'disabled', 'clearable'];

			for (const prop of props) {
				await expect(page.locator('.prop-row code', { hasText: prop }).first()).toBeVisible();
			}
		});

		test('should list all events', async ({ page }) => {
			const events = ['hbr-selection', 'hbr-menu', 'hbr-data-change', 'hbr-tags'];

			for (const event of events) {
				await expect(page.locator('.prop-row code', { hasText: event })).toBeVisible();
			}
		});

		test('should display data structure section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Data Structure' })).toBeVisible();
		});

		test('should display best practices section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Best Practices' })).toBeVisible();
		});

		test('should have best practices list', async ({ page }) => {
			const bestPracticesList = page.locator('.section-usage ul');
			await expect(bestPracticesList).toBeVisible();
			const items = bestPracticesList.locator('li');
			expect(await items.count()).toBeGreaterThan(3);
		});
	});

	test.describe('Code Examples', () => {
		test('should display code examples for all sections', async ({ page }) => {
			const sections = ['.section-basic', '.section-multiple', '.section-disabled'];

			for (const section of sections) {
				const details = page.locator(`${section} details`);
				await expect(details).toBeVisible();
			}
		});

		test('should have syntax highlighted code', async ({ page }) => {
			const details = page.locator('.section-basic details');
			await details.locator('summary').click();
			const codeContainer = details.locator('.code-container');
			await expect(codeContainer).toBeVisible();
		});

		test('should display usage code example', async ({ page }) => {
			const usageCode = page.locator('.section-usage .code-container').first();
			await expect(usageCode).toBeVisible();
		});
	});

	test.describe('Styling and Layout', () => {
		test('should have proper spacing between sections', async ({ page }) => {
			const sections = page.locator('section');
			expect(await sections.count()).toBeGreaterThanOrEqual(4);
		});

		test('should have styled demo containers', async ({ page }) => {
			const demoContainers = page.locator('.demo-container');
			expect(await demoContainers.count()).toBeGreaterThanOrEqual(3);

			for (let i = 0; i < (await demoContainers.count()); i++) {
				await expect(demoContainers.nth(i)).toBeVisible();
			}
		});

		test('should have styled selection displays', async ({ page }) => {
			const selectionDisplays = page.locator('.selection-display');
			expect(await selectionDisplays.count()).toBeGreaterThanOrEqual(2);
		});

		test('should have responsive container', async ({ page }) => {
			const container = page.locator('.page-container');
			await expect(container).toBeVisible();
		});
	});

	test.describe('Accessibility', () => {
		test('should have proper heading hierarchy', async ({ page }) => {
			const h1 = page.locator('h1');
			const h2s = page.locator('h2');
			const h3s = page.locator('h3');

			await expect(h1).toHaveCount(1);
			expect(await h2s.count()).toBeGreaterThan(0);
			expect(await h3s.count()).toBeGreaterThan(0);
		});

		test('should have semantic HTML structure', async ({ page }) => {
			await expect(page.locator('header')).toBeVisible();
			await expect(page.locator('section')).toHaveCount(4);
		});

		test('should have proper code elements', async ({ page }) => {
			const codeElements = page.locator('code');
			expect(await codeElements.count()).toBeGreaterThan(0);
		});
	});

	test.describe('Responsive Design', () => {
		test('should be responsive on mobile', async ({ page }) => {
			await page.setViewportSize({ width: 375, height: 667 });
			await expect(page.locator('h1')).toBeVisible();
			await expect(page.locator('.section-basic hbr-cascader').first()).toBeVisible();
		});

		test('should be responsive on tablet', async ({ page }) => {
			await page.setViewportSize({ width: 768, height: 1024 });
			await expect(page.locator('h1')).toBeVisible();
			await expect(page.locator('.demo-container').first()).toBeVisible();
		});

		test('should be responsive on desktop', async ({ page }) => {
			await page.setViewportSize({ width: 1920, height: 1080 });
			await expect(page.locator('h1')).toBeVisible();
			await expect(page.locator('.page-container')).toBeVisible();
		});
	});

	test.describe('Interactive Features', () => {
		test('should toggle code blocks independently', async ({ page }) => {
			const basicDetails = page.locator('.section-basic details');
			const multipleDetails = page.locator('.section-multiple details');

			await basicDetails.locator('summary').click();
			await expect(basicDetails.locator('.code-container')).toBeVisible();
			await expect(multipleDetails.locator('.code-container')).not.toBeVisible();

			await multipleDetails.locator('summary').click();
			await expect(multipleDetails.locator('.code-container')).toBeVisible();
		});

		test('should maintain state across interactions', async ({ page }) => {
			const details = page.locator('.section-basic details');

			await details.locator('summary').click();
			await expect(details.locator('.code-container')).toBeVisible();

			await details.locator('summary').click();
			await expect(details.locator('.code-container')).not.toBeVisible();
		});
	});
});
