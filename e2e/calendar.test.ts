import { expect, test } from '@playwright/test';

test.describe('Calendar Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/calendar');
	});

	test('page loads successfully', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Calendar Component');
	});

	test('displays page description', async ({ page }) => {
		await expect(page.locator('header p')).toContainText('flexible calendar component');
	});

	test.describe('Basic Calendar', () => {
		test('renders calendar section', async ({ page }) => {
			const section = page.locator('.section-basic');
			await expect(section.locator('h2')).toContainText('Basic Calendar');
		});

		test('displays calendar component', async ({ page }) => {
			const calendar = page.locator('.section-basic hbr-calendar');
			await expect(calendar).toBeVisible();
		});

		test('has expandable code block', async ({ page }) => {
			const details = page.locator('.section-basic details');
			await expect(details).toBeVisible();
		});

		test('code block expands on click', async ({ page }) => {
			const details = page.locator('.section-basic details');
			await details.locator('summary').click();
			await expect(details.locator('.code-container')).toBeVisible();
		});
	});

	test.describe('Date Range Selection', () => {
		test('renders range section', async ({ page }) => {
			const section = page.locator('.section-range');
			await expect(section.locator('h2')).toContainText('Date Range Selection');
		});

		test('displays calendar for range selection', async ({ page }) => {
			const calendar = page.locator('.section-range hbr-calendar');
			await expect(calendar).toBeVisible();
		});

		test('shows description about range selection', async ({ page }) => {
			const section = page.locator('.section-range');
			await expect(section.locator('p').first()).toContainText('Select two dates');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-range details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Disabled Dates', () => {
		test('renders disabled dates section', async ({ page }) => {
			const section = page.locator('.section-disabled');
			await expect(section.locator('h2')).toContainText('Minimum Date');
		});

		test('displays calendar with min date', async ({ page }) => {
			const calendar = page.locator('.section-disabled hbr-calendar');
			await expect(calendar).toBeVisible();
		});

		test('shows description about minimum date', async ({ page }) => {
			const section = page.locator('.section-disabled');
			await expect(section.locator('p').first()).toContainText('prevent selection of past dates');
		});

		test('has expandable code', async ({ page }) => {
			const details = page.locator('.section-disabled details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Controls', () => {
		test('renders reset button', async ({ page }) => {
			const button = page.locator('.section-controls hbr-button');
			await expect(button).toBeVisible();
			await expect(button).toContainText('Reset All Calendars');
		});

		test('reset button is clickable', async ({ page }) => {
			const button = page.locator('.section-controls hbr-button');
			await button.click();
			// Should not throw error
		});
	});

	test.describe('Usage Documentation', () => {
		test('renders usage section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.locator('h2')).toContainText('Usage');
		});

		test('displays usage code example', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.locator('.code-container').first()).toBeVisible();
		});

		test('shows props table', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Props' })).toBeVisible();

			const propsTable = section.locator('.props-table').first();
			await expect(propsTable).toBeVisible();
		});

		test('lists all key props', async ({ page }) => {
			const propsTable = page.locator('.section-usage .props-table').first();

			await expect(propsTable.locator('code:has-text("value")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("min")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("max")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("disabled")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("locale")')).toBeVisible();
		});

		test('shows events section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Events' })).toBeVisible();

			await expect(section.locator('code:has-text("hbr-day-click")')).toBeVisible();
			await expect(section.locator('code:has-text("hbr-day-focus")')).toBeVisible();
			await expect(section.locator('code:has-text("hbr-month-view")')).toBeVisible();
		});

		test('shows best practices section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Best Practices' })).toBeVisible();

			const list = section.locator('ul');
			await expect(list).toBeVisible();

			const listItems = list.locator('li');
			const count = await listItems.count();
			expect(count).toBeGreaterThanOrEqual(5);
		});
	});

	test.describe('Component Structure', () => {
		test('all sections have headings', async ({ page }) => {
			const h2Count = await page.locator('h2').count();
			expect(h2Count).toBeGreaterThanOrEqual(5);
		});

		test('all demo containers are styled', async ({ page }) => {
			const containers = page.locator('.demo-container');
			const count = await containers.count();
			expect(count).toBeGreaterThanOrEqual(3);

			const firstContainer = containers.first();
			await expect(firstContainer).toHaveCSS('border-radius', /\d+px/);
		});

		test('code blocks have proper styling', async ({ page }) => {
			const codeBlock = page.locator('.code-block').first();
			await expect(codeBlock).toHaveCSS('border-radius', /\d+px/);
		});
	});

	test.describe('Accessibility', () => {
		test('calendar components are present', async ({ page }) => {
			const calendars = page.locator('hbr-calendar');
			const count = await calendars.count();
			expect(count).toBeGreaterThanOrEqual(3);
		});

		test('details/summary elements are keyboard accessible', async ({ page }) => {
			const summary = page.locator('.section-basic summary');
			await summary.focus();
			await expect(summary).toBeFocused();

			await summary.press('Enter');
			const details = page.locator('.section-basic details');
			await expect(details).toHaveAttribute('open', '');
		});
	});

	test.describe('Interactions', () => {
		test('all code sections can be expanded', async ({ page }) => {
			const details = page.locator('details');
			const count = await details.count();
			expect(count).toBeGreaterThanOrEqual(3);

			await details.first().locator('summary').click();
			await expect(details.first()).toHaveAttribute('open', '');
		});

		test('multiple code sections can be open simultaneously', async ({ page }) => {
			const details = page.locator('details');

			await details.nth(0).locator('summary').click();
			await details.nth(1).locator('summary').click();

			await expect(details.nth(0)).toHaveAttribute('open', '');
			await expect(details.nth(1)).toHaveAttribute('open', '');
		});
	});

	test.describe('Content Validation', () => {
		test('usage code contains proper imports', async ({ page }) => {
			const section = page.locator('.section-usage');
			const codeText = await section.locator('.code-container').first().textContent();

			expect(codeText).toContain('HbrCalendar');
			expect(codeText).toContain('onhbr-day-click');
		});

		test('all calendar instances are in DOM', async ({ page }) => {
			const calendars = page.locator('hbr-calendar');
			const count = await calendars.count();
			expect(count).toBe(3);
		});
	});
});
