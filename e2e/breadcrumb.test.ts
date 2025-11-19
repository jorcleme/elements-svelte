import { expect, test } from '@playwright/test';

test.describe('Breadcrumb Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/breadcrumb');
	});

	test('page loads successfully', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Breadcrumb Component');
	});

	test('displays page description', async ({ page }) => {
		await expect(page.locator('header p')).toContainText(
			"user's location within a hierarchical structure"
		);
	});

	test.describe('Basic Breadcrumbs', () => {
		test('renders breadcrumb section', async ({ page }) => {
			const section = page.locator('.section-basic');
			await expect(section.locator('h2')).toContainText('Basic Breadcrumbs');
		});

		test('displays all breadcrumb items', async ({ page }) => {
			const breadcrumb = page.locator('.section-basic hbr-breadcrumb');
			await expect(breadcrumb).toBeVisible();

			const items = breadcrumb.locator('hbr-breadcrumb-item');
			await expect(items).toHaveCount(4);
		});

		test('breadcrumb items have correct text', async ({ page }) => {
			const items = page.locator('.section-basic hbr-breadcrumb-item');

			await expect(items.nth(0)).toContainText('Home');
			await expect(items.nth(1)).toContainText('Category');
			await expect(items.nth(2)).toContainText('Subcategory');
			await expect(items.nth(3)).toContainText('Current Page');
		});

		test('has expandable code block', async ({ page }) => {
			const details = page.locator('.section-basic details');
			await expect(details).toBeVisible();
			await expect(details.locator('summary')).toContainText('View Code');
		});

		test('code block expands on click', async ({ page }) => {
			const details = page.locator('.section-basic details');
			await details.locator('summary').click();
			await expect(details.locator('.code-container')).toBeVisible();
		});
	});

	test.describe('Breadcrumbs with Icons', () => {
		test('renders icon section', async ({ page }) => {
			const section = page.locator('.section-icons');
			await expect(section.locator('h2')).toContainText('Breadcrumbs with Icons');
		});

		test('displays breadcrumb with icons', async ({ page }) => {
			const breadcrumb = page.locator('.section-icons hbr-breadcrumb');
			await expect(breadcrumb).toBeVisible();

			const items = breadcrumb.locator('hbr-breadcrumb-item');
			await expect(items).toHaveCount(4);
		});

		test('breadcrumb items contain icons', async ({ page }) => {
			const firstItem = page.locator('.section-icons hbr-breadcrumb-item').first();
			const icon = firstItem.locator('hbr-icon');
			await expect(icon).toBeVisible();
		});

		test('items have correct labels', async ({ page }) => {
			const items = page.locator('.section-icons hbr-breadcrumb-item');

			await expect(items.nth(0)).toContainText('Root');
			await expect(items.nth(1)).toContainText('Documents');
			await expect(items.nth(2)).toContainText('Projects');
			await expect(items.nth(3)).toContainText('README.md');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-icons details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Custom Separator', () => {
		test('renders separator section', async ({ page }) => {
			const section = page.locator('.section-separator');
			await expect(section.locator('h2')).toContainText('Custom Separator');
		});

		test('displays breadcrumb with custom separator', async ({ page }) => {
			const breadcrumb = page.locator('.section-separator hbr-breadcrumb');
			await expect(breadcrumb).toBeVisible();
		});

		test('breadcrumb items are present', async ({ page }) => {
			const items = page.locator('.section-separator hbr-breadcrumb-item');
			await expect(items).toHaveCount(4);
		});

		test('has expandable code', async ({ page }) => {
			const details = page.locator('.section-separator details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Interactive Navigation', () => {
		test('renders interactive section', async ({ page }) => {
			const section = page.locator('.section-interactive');
			await expect(section.locator('h2')).toContainText('Interactive Navigation');
		});

		test('displays deep navigation breadcrumb', async ({ page }) => {
			const breadcrumb = page.locator('.section-interactive hbr-breadcrumb');
			await expect(breadcrumb).toBeVisible();

			const items = breadcrumb.locator('hbr-breadcrumb-item');
			await expect(items).toHaveCount(5);
		});

		test('items have correct navigation path', async ({ page }) => {
			const items = page.locator('.section-interactive hbr-breadcrumb-item');

			await expect(items.nth(0)).toContainText('Home');
			await expect(items.nth(1)).toContainText('Products');
			await expect(items.nth(2)).toContainText('Electronics');
			await expect(items.nth(3)).toContainText('Laptops');
			await expect(items.nth(4)).toContainText('Gaming Laptop XYZ');
		});

		test('home item contains icon', async ({ page }) => {
			const homeItem = page.locator('.section-interactive hbr-breadcrumb-item').first();
			const icon = homeItem.locator('hbr-icon');
			await expect(icon).toBeVisible();
		});
	});

	test.describe('Usage Documentation', () => {
		test('renders usage section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.locator('h2')).toContainText('Usage');
		});

		test('displays usage code example', async ({ page }) => {
			const section = page.locator('.section-usage');
			const codeContainer = section.locator('.code-container').first();
			await expect(codeContainer).toBeVisible();
		});

		test('shows HbrBreadcrumb props table', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'HbrBreadcrumb Props' })).toBeVisible();

			const propsTable = section.locator('.props-table').first();
			await expect(propsTable).toBeVisible();
			await expect(propsTable.locator('code:has-text("slotSeparator")')).toBeVisible();
		});

		test('shows HbrBreadcrumbItem props table', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'HbrBreadcrumbItem Props' })).toBeVisible();

			const propsTable = section.locator('.props-table').nth(1);
			await expect(propsTable.locator('code:has-text("href")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("target")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("rel")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("slotPrefix")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("slotSuffix")')).toBeVisible();
		});

		test('shows events section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Events' })).toBeVisible();

			await expect(section.locator('code:has-text("hbr-breadcrumb-change")')).toBeVisible();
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

		test('usage code contains snippet syntax', async ({ page }) => {
			const section = page.locator('.section-usage');
			const codeContainer = section.locator('.code-container').first();

			const codeText = await codeContainer.textContent();
			expect(codeText).toContain('HbrBreadcrumb');
			expect(codeText).toContain('HbrBreadcrumbItem');
		});
	});

	test.describe('Component Structure', () => {
		test('all sections have headings', async ({ page }) => {
			const h2Count = await page.locator('h2').count();
			expect(h2Count).toBeGreaterThanOrEqual(5); // 4 demo sections + usage
		});

		test('all demo containers are styled', async ({ page }) => {
			const containers = page.locator('.demo-container');
			const count = await containers.count();
			expect(count).toBeGreaterThanOrEqual(3);

			// Check first container has proper styling
			const firstContainer = containers.first();
			await expect(firstContainer).toHaveCSS('border-radius', /\d+px/);
		});

		test('code blocks have proper styling', async ({ page }) => {
			const codeBlock = page.locator('.code-block').first();
			await expect(codeBlock).toHaveCSS('border-radius', /\d+px/);
		});
	});

	test.describe('Accessibility', () => {
		test('all icons have proper attributes', async ({ page }) => {
			const icons = page.locator('hbr-icon');
			const count = await icons.count();

			expect(count).toBeGreaterThan(0);
		});

		test('breadcrumb items are keyboard accessible', async ({ page }) => {
			const firstItem = page.locator('.section-basic hbr-breadcrumb-item').first();
			await firstItem.focus();
			// Item should be focusable
			const isFocused = await firstItem.evaluate((el) => el === document.activeElement);
			expect(isFocused).toBeTruthy();
		});

		test('details/summary elements are keyboard accessible', async ({ page }) => {
			const summary = page.locator('.section-basic summary');
			await summary.focus();
			await expect(summary).toBeFocused();

			// Press Enter to expand
			await summary.press('Enter');
			const details = page.locator('.section-basic details');
			await expect(details).toHaveAttribute('open', '');
		});
	});

	test.describe('Interactions', () => {
		test('all code sections can be expanded', async ({ page }) => {
			const details = page.locator('details');
			const count = await details.count();

			// Should have at least 3 code sections
			expect(count).toBeGreaterThanOrEqual(3);

			// Expand first one
			await details.first().locator('summary').click();
			await expect(details.first()).toHaveAttribute('open', '');
		});

		test('multiple code sections can be open simultaneously', async ({ page }) => {
			const details = page.locator('details');

			// Open first and second
			await details.nth(0).locator('summary').click();
			await details.nth(1).locator('summary').click();

			await expect(details.nth(0)).toHaveAttribute('open', '');
			await expect(details.nth(1)).toHaveAttribute('open', '');
		});
	});

	test.describe('Content Validation', () => {
		test('usage code examples contain proper imports', async ({ page }) => {
			const section = page.locator('.section-usage');
			const codeText = await section.locator('.code-container').first().textContent();

			expect(codeText).toContain('HbrBreadcrumb');
			expect(codeText).toContain('HbrBreadcrumbItem');
		});

		test('icon examples reference correct icon imports', async ({ page }) => {
			const iconSection = page.locator('.section-icons');
			const codeBlock = iconSection.locator('details');

			await codeBlock.locator('summary').click();
			const codeText = await codeBlock.locator('.code-container').textContent();

			expect(codeText).toContain('slotPrefix');
			expect(codeText).toContain('HbrIcon');
		});

		test('all breadcrumb components are present in DOM', async ({ page }) => {
			const breadcrumbs = page.locator('hbr-breadcrumb');
			const count = await breadcrumbs.count();

			// Should have 4 breadcrumb instances (basic, icons, separator, interactive)
			expect(count).toBe(4);
		});

		test('last breadcrumb items do not have href attribute', async ({ page }) => {
			// Check the last item in basic breadcrumbs
			const lastItem = page.locator('.section-basic hbr-breadcrumb-item').last();
			const href = await lastItem.getAttribute('href');

			// Last item should not have href (represents current page)
			expect(href).toBeNull();
		});
	});
});
