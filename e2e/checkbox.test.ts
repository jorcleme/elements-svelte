import { test, expect } from '@playwright/test';

test.describe('Checkbox Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/checkbox');
		await page.waitForLoadState('networkidle');
	});

	test.describe('Page Structure', () => {
		test('should display the main heading', async ({ page }) => {
			const heading = page.locator('h1');
			await expect(heading).toBeVisible();
			await expect(heading).toHaveText('Checkbox Component');
		});

		test('should display all section headings', async ({ page }) => {
			const sections = [
				'Basic Checkbox',
				'With Label',
				'With Description',
				'Disabled State',
				'Form Example',
				'Usage'
			];

			for (const section of sections) {
				await expect(page.locator('h2', { hasText: section })).toBeVisible();
			}
		});

		test('should have proper page structure', async ({ page }) => {
			await expect(page.locator('header')).toBeVisible();
			await expect(page.locator('.section-basic')).toBeVisible();
			await expect(page.locator('.section-label')).toBeVisible();
			await expect(page.locator('.section-description')).toBeVisible();
			await expect(page.locator('.section-disabled')).toBeVisible();
			await expect(page.locator('.section-form')).toBeVisible();
			await expect(page.locator('.section-usage')).toBeVisible();
		});
	});

	test.describe('Basic Checkbox', () => {
		test('should render the basic checkbox', async ({ page }) => {
			const checkbox = page.locator('.section-basic hbr-checkbox');
			await expect(checkbox).toBeVisible();
		});

		test('should display checked status', async ({ page }) => {
			const statusDisplay = page.locator('.section-basic .status-display');
			await expect(statusDisplay.locator('p').first()).toContainText('Checked:');
		});

		test('should initially be unchecked', async ({ page }) => {
			const statusDisplay = page.locator('.section-basic .status-display');
			await expect(statusDisplay.locator('p').first()).toContainText('No');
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

	test.describe('With Label', () => {
		test('should render checkbox with label', async ({ page }) => {
			const checkbox = page.locator('.section-label hbr-checkbox');
			await expect(checkbox).toBeVisible();
		});

		test('should display label text', async ({ page }) => {
			const section = page.locator('.section-label');
			await expect(section).toContainText('Accept terms and conditions');
		});

		test('should display checked status', async ({ page }) => {
			const statusDisplay = page.locator('.section-label .status-display');
			await expect(statusDisplay).toBeVisible();
		});
	});

	test.describe('With Description', () => {
		test('should render checkbox with description', async ({ page }) => {
			const checkbox = page.locator('.section-description hbr-checkbox');
			await expect(checkbox).toBeVisible();
		});

		test('should display label and description', async ({ page }) => {
			const section = page.locator('.section-description');
			await expect(section).toContainText('Enable notifications');
			await expect(section).toContainText('Receive updates about your account activity');
		});

		test('should be initially checked', async ({ page }) => {
			const statusDisplay = page.locator('.section-description .status-display');
			await expect(statusDisplay.locator('p').first()).toContainText('Yes');
		});
	});

	test.describe('Disabled State', () => {
		test('should render disabled checkboxes', async ({ page }) => {
			const checkboxes = page.locator('.section-disabled hbr-checkbox');
			expect(await checkboxes.count()).toBe(2);
		});

		test('should have disabled attribute', async ({ page }) => {
			const checkboxes = page.locator('.section-disabled hbr-checkbox');
			for (let i = 0; i < (await checkboxes.count()); i++) {
				const isDisabled = await checkboxes.nth(i).evaluate((el) => el.hasAttribute('disabled'));
				expect(isDisabled).toBe(true);
			}
		});

		test('should display both unchecked and checked disabled states', async ({ page }) => {
			const section = page.locator('.section-disabled');
			await expect(section).toContainText('Disabled unchecked');
			await expect(section).toContainText('Disabled checked');
		});
	});

	test.describe('Form Example', () => {
		test('should render multiple checkboxes in form', async ({ page }) => {
			const checkboxes = page.locator('.section-form hbr-checkbox');
			expect(await checkboxes.count()).toBe(3);
		});

		test('should display all form labels', async ({ page }) => {
			const section = page.locator('.section-form');
			await expect(section).toContainText('Subscribe to newsletter');
			await expect(section).toContainText('I agree to the terms and conditions');
			await expect(section).toContainText('Receive product updates');
		});

		test('should display all form descriptions', async ({ page }) => {
			const section = page.locator('.section-form');
			await expect(section).toContainText('Get weekly updates about new features and products');
			await expect(section).toContainText('Stay informed about product improvements and updates');
		});

		test('should show status for all checkboxes', async ({ page }) => {
			const statusDisplay = page.locator('.section-form .status-display');
			await expect(statusDisplay.locator('p').filter({ hasText: 'Newsletter:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Terms Accepted:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Updates:' })).toBeVisible();
		});

		test('should display required field help text', async ({ page }) => {
			const section = page.locator('.section-form');
			await expect(section).toContainText('Required field');
		});
	});

	test.describe('Usage Documentation', () => {
		test('should display props table', async ({ page }) => {
			const propsTable = page.locator('.section-usage .props-table').first();
			await expect(propsTable).toBeVisible();
		});

		test('should list all main props', async ({ page }) => {
			const props = ['checked', 'disabled', 'indeterminate', 'value', 'name'];

			for (const prop of props) {
				await expect(page.locator('.prop-row code', { hasText: prop }).first()).toBeVisible();
			}
		});

		test('should list all events', async ({ page }) => {
			const events = ['hbr-change', 'hbr-focus', 'hbr-blur', 'hbr-click'];

			for (const event of events) {
				await expect(page.locator('.prop-row code', { hasText: event })).toBeVisible();
			}
		});

		test('should list all slots', async ({ page }) => {
			const slots = ['slotLabel', 'slotDescription', 'slotHelpText', 'slotLabelSuffix'];

			for (const slot of slots) {
				await expect(page.locator('.prop-row code', { hasText: slot })).toBeVisible();
			}
		});

		test('should display best practices section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Best Practices' })).toBeVisible();
		});

		test('should have best practices list', async ({ page }) => {
			const bestPracticesList = page.locator('.section-usage ul');
			await expect(bestPracticesList).toBeVisible();
			const items = bestPracticesList.locator('li');
			expect(await items.count()).toBeGreaterThan(5);
		});
	});

	test.describe('Code Examples', () => {
		test('should display code examples for all sections', async ({ page }) => {
			const sections = [
				'.section-basic',
				'.section-label',
				'.section-description',
				'.section-disabled'
			];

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
			expect(await sections.count()).toBeGreaterThanOrEqual(6);
		});

		test('should have styled demo containers', async ({ page }) => {
			const demoContainers = page.locator('.demo-container');
			expect(await demoContainers.count()).toBeGreaterThanOrEqual(5);

			for (let i = 0; i < (await demoContainers.count()); i++) {
				await expect(demoContainers.nth(i)).toBeVisible();
			}
		});

		test('should have styled status displays', async ({ page }) => {
			const statusDisplays = page.locator('.status-display');
			expect(await statusDisplays.count()).toBeGreaterThanOrEqual(4);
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
			await expect(page.locator('section')).toHaveCount(6);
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
			await expect(page.locator('.section-basic hbr-checkbox')).toBeVisible();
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
			const labelDetails = page.locator('.section-label details');

			await basicDetails.locator('summary').click();
			await expect(basicDetails.locator('.code-container')).toBeVisible();
			await expect(labelDetails.locator('.code-container')).not.toBeVisible();

			await labelDetails.locator('summary').click();
			await expect(labelDetails.locator('.code-container')).toBeVisible();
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
			await expect(description).toContainText('A checkbox component for selecting binary options');
		});

		test('should have all section descriptions', async ({ page }) => {
			await expect(page.locator('.section-basic > p')).toContainText(
				'A simple checkbox for binary selection'
			);
			await expect(page.locator('.section-label > p')).toContainText(
				'Add a label to provide context'
			);
			await expect(page.locator('.section-description > p')).toContainText(
				'Add a description to provide additional context'
			);
		});
	});
});
