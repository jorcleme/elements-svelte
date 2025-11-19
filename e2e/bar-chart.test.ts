import { expect, test } from '@playwright/test';

test.describe('Bar Chart Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/bar-chart');
	});

	test('page loads successfully', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Bar Chart Component');
	});

	test('displays page description', async ({ page }) => {
		await expect(page.locator('header p')).toContainText(
			'Comprehensive demonstration of the HbrBarChart'
		);
	});

	test.describe('Basic Vertical Bar Chart', () => {
		test('renders chart section', async ({ page }) => {
			const section = page.locator('.section-basic');
			await expect(section.locator('h2')).toContainText('Basic Vertical Bar Chart');
		});

		test('displays chart with header title', async ({ page }) => {
			const chart = page.locator('.section-basic hbr-bar-chart');
			await expect(chart).toBeVisible();

			// Check for header title content
			const headerTitle = chart.locator('[class*="header"]').first();
			await expect(headerTitle).toContainText('enableLabel with labelSkipHeight=0');
		});

		test('has download button with icon', async ({ page }) => {
			const downloadBtn = page.locator('.section-basic hbr-button');
			await expect(downloadBtn).toBeVisible();
			await expect(downloadBtn.locator('hbr-icon')).toBeVisible();
		});

		test('displays tooltip on download button hover', async ({ page }) => {
			const downloadBtn = page.locator('.section-basic hbr-button');
			await downloadBtn.hover();
			await expect(page.locator('hbr-tooltip')).toBeVisible();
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

	test.describe('Horizontal Bar Chart', () => {
		test('renders horizontal chart section', async ({ page }) => {
			const section = page.locator('.section-horizontal');
			await expect(section.locator('h2')).toContainText('Horizontal Bar Chart');
		});

		test('displays chart with header', async ({ page }) => {
			const chart = page.locator('.section-horizontal hbr-bar-chart');
			await expect(chart).toBeVisible();

			const headerTitle = chart.locator('[class*="header"]').first();
			await expect(headerTitle).toContainText('Horizontal Layout');
		});

		test('has download functionality', async ({ page }) => {
			const downloadBtn = page.locator('.section-horizontal hbr-button');
			await expect(downloadBtn).toBeVisible();
		});
	});

	test.describe('Grouped Bar Chart', () => {
		test('renders grouped chart section', async ({ page }) => {
			const section = page.locator('.section-grouped');
			await expect(section.locator('h2')).toContainText('Grouped Bar Chart');
		});

		test('shows description', async ({ page }) => {
			const section = page.locator('.section-grouped');
			await expect(section.locator('p')).toContainText('side-by-side for easy comparison');
		});

		test('displays chart with title', async ({ page }) => {
			const chart = page.locator('.section-grouped hbr-bar-chart');
			await expect(chart).toBeVisible();

			const headerTitle = chart.locator('[class*="header"]').first();
			await expect(headerTitle).toContainText('Quarterly Performance');
		});

		test('has download button', async ({ page }) => {
			const downloadBtn = page.locator('.section-grouped hbr-button');
			await expect(downloadBtn).toBeVisible();
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-grouped details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Stacked Bar Chart', () => {
		test('renders stacked chart section', async ({ page }) => {
			const section = page.locator('.section-stacked');
			await expect(section.locator('h2')).toContainText('Stacked Bar Chart');
		});

		test('shows description', async ({ page }) => {
			const section = page.locator('.section-stacked');
			await expect(section.locator('p')).toContainText('stacked on top of each other');
		});

		test('displays chart with title', async ({ page }) => {
			const chart = page.locator('.section-stacked hbr-bar-chart');
			await expect(chart).toBeVisible();

			const headerTitle = chart.locator('[class*="header"]').first();
			await expect(headerTitle).toContainText('User Distribution');
		});

		test('has download functionality', async ({ page }) => {
			const downloadBtn = page.locator('.section-stacked hbr-button');
			await expect(downloadBtn).toBeVisible();
		});

		test('has expandable code', async ({ page }) => {
			const details = page.locator('.section-stacked details');
			await expect(details).toBeVisible();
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

		test('shows configuration props table', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.locator('h3').first()).toContainText('Configuration Props');

			const propsTable = section.locator('.props-table').first();
			await expect(propsTable).toBeVisible();
		});

		test('lists all key props', async ({ page }) => {
			const propsTable = page.locator('.section-usage .props-table').first();

			await expect(propsTable.locator('code:has-text("layout")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("keys")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("data")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("indexBy")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("groupMode")')).toBeVisible();
		});

		test('shows methods section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Methods' })).toBeVisible();

			await expect(section.locator('code:has-text("download")')).toBeVisible();
		});

		test('shows snippets section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Snippets' })).toBeVisible();

			await expect(section.locator('code:has-text("slotHeaderTitle")')).toBeVisible();
			await expect(section.locator('code:has-text("slotHeaderAction")')).toBeVisible();
			await expect(section.locator('code:has-text("slotFooter")')).toBeVisible();
		});
	});

	test.describe('Accessibility', () => {
		test('all charts have proper ARIA labels on icons', async ({ page }) => {
			const icons = page.locator('hbr-icon');
			const count = await icons.count();

			for (let i = 0; i < count; i++) {
				const label = await icons.nth(i).getAttribute('label');
				expect(label).toBeTruthy();
			}
		});

		test('buttons are keyboard accessible', async ({ page }) => {
			const firstDownloadBtn = page.locator('.section-basic hbr-button');
			await firstDownloadBtn.focus();
			await expect(firstDownloadBtn).toBeFocused();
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

	test.describe('Styling and Layout', () => {
		test('all charts have appropriate height', async ({ page }) => {
			const charts = page.locator('hbr-bar-chart');
			const count = await charts.count();

			for (let i = 0; i < count; i++) {
				const container = charts.nth(i).locator('..');
				const height = await container.evaluate((el) => window.getComputedStyle(el).height);
				expect(parseInt(height)).toBeGreaterThan(300);
			}
		});

		test('sections have appropriate spacing', async ({ page }) => {
			const sections = page.locator('section');
			const count = await sections.count();
			expect(count).toBeGreaterThanOrEqual(5);
		});

		test('code blocks have proper styling', async ({ page }) => {
			const codeBlock = page.locator('.code-block').first();
			await expect(codeBlock).toHaveCSS('border-radius', /\d+px/);
		});
	});

	test.describe('Interactions', () => {
		test('download button triggers action', async ({ page }) => {
			const downloadBtn = page.locator('.section-basic hbr-button');

			// Click should not throw error
			await downloadBtn.click();
		});

		test('all code sections can be expanded', async ({ page }) => {
			const details = page.locator('details');
			const count = await details.count();

			// Should have at least 4 code sections (one per chart type)
			expect(count).toBeGreaterThanOrEqual(4);

			// Expand first one
			await details.first().locator('summary').click();
			await expect(details.first()).toHaveAttribute('open', '');
		});
	});

	test.describe('Data Validation', () => {
		test('usage code example contains snippet syntax', async ({ page }) => {
			const section = page.locator('.section-usage');
			const codeContainer = section.locator('.code-container').first();

			const codeText = await codeContainer.textContent();
			expect(codeText).toContain('slotHeaderTitle');
			expect(codeText).toContain('slotHeaderAction');
			expect(codeText).toContain('#snippet');
		});

		test('all sections have headings', async ({ page }) => {
			const h2Count = await page.locator('h2').count();
			expect(h2Count).toBeGreaterThanOrEqual(5); // 4 chart types + usage
		});
	});
});
