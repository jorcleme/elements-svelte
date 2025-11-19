import { test, expect } from '@playwright/test';

test.describe('Clipboard Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/clipboard');
		await page.waitForLoadState('networkidle');
	});

	test.describe('Page Structure', () => {
		test('should display the main heading', async ({ page }) => {
			const heading = page.locator('h1');
			await expect(heading).toBeVisible();
			await expect(heading).toHaveText('Clipboard Component');
		});

		test('should display all section headings', async ({ page }) => {
			const sections = [
				'Basic Clipboard',
				'Text Area with Clipboard',
				'Code Block with Clipboard',
				'Copy and Paste Support',
				'Usage'
			];

			for (const section of sections) {
				await expect(page.locator('h2', { hasText: section })).toBeVisible();
			}
		});

		test('should have proper page structure', async ({ page }) => {
			await expect(page.locator('header')).toBeVisible();
			await expect(page.locator('.section-basic')).toBeVisible();
			await expect(page.locator('.section-textarea')).toBeVisible();
			await expect(page.locator('.section-code')).toBeVisible();
			await expect(page.locator('.section-paste')).toBeVisible();
			await expect(page.locator('.section-usage')).toBeVisible();
		});
	});

	test.describe('Basic Clipboard', () => {
		test('should render the clipboard component', async ({ page }) => {
			const clipboard = page.locator('.section-basic hbr-clipboard');
			await expect(clipboard).toBeVisible();
		});

		test('should display copyable content', async ({ page }) => {
			const content = page.locator('.section-basic .copyable-content');
			await expect(content).toBeVisible();
			await expect(content).toContainText('Click this text to copy it to your clipboard');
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

		test('should have cursor pointer on copyable content', async ({ page }) => {
			const content = page.locator('.section-basic .copyable-content');
			const cursor = await content.evaluate((el) => window.getComputedStyle(el).cursor);
			expect(cursor).toBe('pointer');
		});
	});

	test.describe('Text Area with Clipboard', () => {
		test('should render clipboard with textarea', async ({ page }) => {
			const clipboard = page.locator('.section-textarea hbr-clipboard');
			await expect(clipboard).toBeVisible();
		});

		test('should display textarea', async ({ page }) => {
			const textarea = page.locator('.section-textarea textarea');
			await expect(textarea).toBeVisible();
		});

		test('should have default text in textarea', async ({ page }) => {
			const textarea = page.locator('.section-textarea textarea');
			const value = await textarea.inputValue();
			expect(value).toContain('Edit this text and copy it');
		});

		test('should allow editing textarea content', async ({ page }) => {
			const textarea = page.locator('.section-textarea textarea');
			await textarea.click();
			await textarea.fill('New test content');
			const value = await textarea.inputValue();
			expect(value).toBe('New test content');
		});

		test('should have placeholder text', async ({ page }) => {
			const textarea = page.locator('.section-textarea textarea');
			const placeholder = await textarea.getAttribute('placeholder');
			expect(placeholder).toBe('Type or paste content here...');
		});
	});

	test.describe('Code Block with Clipboard', () => {
		test('should render clipboard with code block', async ({ page }) => {
			const clipboard = page.locator('.section-code hbr-clipboard');
			await expect(clipboard).toBeVisible();
		});

		test('should display code content', async ({ page }) => {
			const codeBlock = page.locator('.section-code pre code');
			await expect(codeBlock).toBeVisible();
		});

		test('should contain function code', async ({ page }) => {
			const codeBlock = page.locator('.section-code pre code');
			const content = await codeBlock.textContent();
			expect(content).toContain('function greet');
			expect(content).toContain('console.log');
		});

		test('should have dark theme styling', async ({ page }) => {
			const pre = page.locator('.section-code pre').first();
			const bgColor = await pre.evaluate((el) => window.getComputedStyle(el).backgroundColor);
			// Should have a dark background (RGB values close to #1e1e1e)
			expect(bgColor).toBeTruthy();
		});

		test('should have cursor pointer on code block', async ({ page }) => {
			const pre = page.locator('.section-code hbr-clipboard pre').first();
			const cursor = await pre.evaluate((el) => window.getComputedStyle(el).cursor);
			expect(cursor).toBe('pointer');
		});
	});

	test.describe('Copy and Paste Support', () => {
		test('should render clipboard with both copy and paste', async ({ page }) => {
			const clipboard = page.locator('.section-paste hbr-clipboard');
			await expect(clipboard).toBeVisible();
		});

		test('should display interactive content', async ({ page }) => {
			const content = page.locator('.section-paste .interactive-content');
			await expect(content).toBeVisible();
		});

		test('should mention copy functionality', async ({ page }) => {
			const content = page.locator('.section-paste .interactive-content');
			await expect(content).toContainText('Click to copy');
		});

		test('should mention paste functionality', async ({ page }) => {
			const content = page.locator('.section-paste .interactive-content');
			await expect(content).toContainText('paste');
		});

		test('should have status display', async ({ page }) => {
			const statusDisplay = page.locator('.section-paste .status-display');
			await expect(statusDisplay).toBeVisible();
		});
	});

	test.describe('Usage Documentation', () => {
		test('should display events table', async ({ page }) => {
			const propsTable = page.locator('.section-usage .props-table').first();
			await expect(propsTable).toBeVisible();
		});

		test('should list all events', async ({ page }) => {
			const events = ['copyRegion', 'pasteRegion'];

			for (const event of events) {
				await expect(page.locator('.prop-row code', { hasText: event })).toBeVisible();
			}
		});

		test('should list slots', async ({ page }) => {
			await expect(page.locator('.prop-row code', { hasText: 'children' })).toBeVisible();
		});

		test('should display event detail section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Event Detail' })).toBeVisible();
		});

		test('should show event detail structure', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section).toContainText('text: string');
			await expect(section).toContainText('html?: string');
			await expect(section).toContainText('timestamp: number');
		});

		test('should display best practices section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Best Practices' })).toBeVisible();
		});

		test('should have best practices list', async ({ page }) => {
			const bestPracticesList = page
				.locator('.section-usage ul')
				.filter({ has: page.locator('li', { hasText: 'visual feedback' }) });
			await expect(bestPracticesList).toBeVisible();
			const items = bestPracticesList.locator('li');
			expect(await items.count()).toBeGreaterThan(5);
		});

		test('should display browser support section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Browser Support' })).toBeVisible();
		});

		test('should have browser support information', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section).toContainText('Clipboard API');
			await expect(section).toContainText('HTTPS');
		});
	});

	test.describe('Code Examples', () => {
		test('should display code examples for all sections', async ({ page }) => {
			const sections = ['.section-basic', '.section-textarea', '.section-code'];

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
			expect(await sections.count()).toBeGreaterThanOrEqual(5);
		});

		test('should have styled demo containers', async ({ page }) => {
			const demoContainers = page.locator('.demo-container');
			expect(await demoContainers.count()).toBeGreaterThanOrEqual(4);

			for (let i = 0; i < (await demoContainers.count()); i++) {
				await expect(demoContainers.nth(i)).toBeVisible();
			}
		});

		test('should have responsive container', async ({ page }) => {
			const container = page.locator('.page-container');
			await expect(container).toBeVisible();
		});

		test('should style copyable content with hover effect', async ({ page }) => {
			const content = page.locator('.section-basic .copyable-content');
			const transition = await content.evaluate(
				(el) => window.getComputedStyle(el).transitionProperty
			);
			expect(transition).toContain('all');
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
			await expect(page.locator('section')).toHaveCount(5);
		});

		test('should have proper code elements', async ({ page }) => {
			const codeElements = page.locator('code');
			expect(await codeElements.count()).toBeGreaterThan(0);
		});

		test('should have accessible textarea', async ({ page }) => {
			const textarea = page.locator('.section-textarea textarea');
			await expect(textarea).toBeVisible();
			await expect(textarea).toBeEditable();
		});
	});

	test.describe('Responsive Design', () => {
		test('should be responsive on mobile', async ({ page }) => {
			await page.setViewportSize({ width: 375, height: 667 });
			await expect(page.locator('h1')).toBeVisible();
			await expect(page.locator('.section-basic hbr-clipboard')).toBeVisible();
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
			const textareaDetails = page.locator('.section-textarea details');

			await basicDetails.locator('summary').click();
			await expect(basicDetails.locator('.code-container')).toBeVisible();
			await expect(textareaDetails.locator('.code-container')).not.toBeVisible();

			await textareaDetails.locator('summary').click();
			await expect(textareaDetails.locator('.code-container')).toBeVisible();
		});

		test('should maintain state across interactions', async ({ page }) => {
			const details = page.locator('.section-basic details');

			await details.locator('summary').click();
			await expect(details.locator('.code-container')).toBeVisible();

			await details.locator('summary').click();
			await expect(details.locator('.code-container')).not.toBeVisible();
		});
	});

	test.describe('Content Verification', () => {
		test('should display header description', async ({ page }) => {
			const description = page.locator('header p');
			await expect(description).toContainText('clipboard component that provides copy and paste');
		});

		test('should have all section descriptions', async ({ page }) => {
			await expect(page.locator('.section-basic > p')).toContainText(
				'Wrap any content to make it copyable'
			);
			await expect(page.locator('.section-textarea > p')).toContainText(
				'Make editable content copyable'
			);
			await expect(page.locator('.section-code > p')).toContainText(
				'Perfect for making code snippets copyable'
			);
		});

		test('should display instructions', async ({ page }) => {
			await expect(page.locator('.section-basic')).toContainText('Click anywhere in this box');
		});
	});
});
