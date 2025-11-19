import { test, expect } from '@playwright/test';

test.describe('CheckboxGroup Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/checkbox-group');
		await page.waitForLoadState('networkidle');
	});

	test.describe('Page Structure', () => {
		test('should display the main heading', async ({ page }) => {
			const heading = page.locator('h1');
			await expect(heading).toBeVisible();
			await expect(heading).toHaveText('CheckboxGroup Component');
		});

		test('should display all section headings', async ({ page }) => {
			const sections = [
				'Basic CheckboxGroup',
				'With Group Label',
				'With Help Text',
				'Complete Example',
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
			await expect(page.locator('.section-helptext')).toBeVisible();
			await expect(page.locator('.section-complete')).toBeVisible();
			await expect(page.locator('.section-usage')).toBeVisible();
		});
	});

	test.describe('Basic CheckboxGroup', () => {
		test('should render the checkbox group', async ({ page }) => {
			const group = page.locator('.section-basic hbr-checkbox-group');
			await expect(group).toBeVisible();
		});

		test('should render three checkboxes', async ({ page }) => {
			const checkboxes = page.locator('.section-basic hbr-checkbox');
			expect(await checkboxes.count()).toBe(3);
		});

		test('should display status for all options', async ({ page }) => {
			const statusDisplay = page.locator('.section-basic .status-display');
			await expect(statusDisplay.locator('p').filter({ hasText: 'Option 1:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Option 2:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Option 3:' })).toBeVisible();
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

	test.describe('With Group Label', () => {
		test('should render checkbox group with label', async ({ page }) => {
			const group = page.locator('.section-label hbr-checkbox-group');
			await expect(group).toBeVisible();
		});

		test('should display group label', async ({ page }) => {
			const section = page.locator('.section-label');
			await expect(section).toContainText('Notification Preferences');
		});

		test('should render notification checkboxes', async ({ page }) => {
			const checkboxes = page.locator('.section-label hbr-checkbox');
			expect(await checkboxes.count()).toBe(3);
		});

		test('should display all notification options', async ({ page }) => {
			const section = page.locator('.section-label');
			await expect(section).toContainText('Email Notifications');
			await expect(section).toContainText('SMS Notifications');
			await expect(section).toContainText('Push Notifications');
		});

		test('should show notification descriptions', async ({ page }) => {
			const section = page.locator('.section-label');
			await expect(section).toContainText('Receive updates via email');
			await expect(section).toContainText('Receive text message alerts');
			await expect(section).toContainText('Receive browser push notifications');
		});

		test('should display notification status', async ({ page }) => {
			const statusDisplay = page.locator('.section-label .status-display');
			await expect(statusDisplay.locator('p').filter({ hasText: 'Email:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'SMS:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Push:' })).toBeVisible();
		});
	});

	test.describe('With Help Text', () => {
		test('should render checkbox group with help text', async ({ page }) => {
			const group = page.locator('.section-helptext hbr-checkbox-group');
			await expect(group).toBeVisible();
		});

		test('should display group label and help text', async ({ page }) => {
			const section = page.locator('.section-helptext');
			await expect(section).toContainText('Enable Features');
			await expect(section).toContainText(
				'Select the features you want to enable for your account'
			);
		});

		test('should render feature checkboxes', async ({ page }) => {
			const checkboxes = page.locator('.section-helptext hbr-checkbox');
			expect(await checkboxes.count()).toBe(3);
		});

		test('should display all feature options', async ({ page }) => {
			const section = page.locator('.section-helptext');
			await expect(section).toContainText('Advanced Analytics');
			await expect(section).toContainText('API Access');
			await expect(section).toContainText('Priority Support');
		});

		test('should show feature descriptions', async ({ page }) => {
			const section = page.locator('.section-helptext');
			await expect(section).toContainText('Access detailed analytics and reports');
			await expect(section).toContainText('Enable programmatic access via API');
			await expect(section).toContainText('Get faster response times for support requests');
		});

		test('should display feature status', async ({ page }) => {
			const statusDisplay = page.locator('.section-helptext .status-display');
			await expect(statusDisplay.locator('p').filter({ hasText: 'Analytics:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'API:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Support:' })).toBeVisible();
		});
	});

	test.describe('Complete Example', () => {
		test('should render complete checkbox group', async ({ page }) => {
			const group = page.locator('.section-complete hbr-checkbox-group');
			await expect(group).toBeVisible();
		});

		test('should display all slots', async ({ page }) => {
			const section = page.locator('.section-complete');
			await expect(section).toContainText('Application Settings');
			await expect(section).toContainText('Customize your application experience');
			await expect(section).toContainText('(Optional)');
		});

		test('should render setting checkboxes', async ({ page }) => {
			const checkboxes = page.locator('.section-complete hbr-checkbox');
			expect(await checkboxes.count()).toBe(3);
		});

		test('should display all settings', async ({ page }) => {
			const section = page.locator('.section-complete');
			await expect(section).toContainText('Dark Mode');
			await expect(section).toContainText('Auto-save');
			await expect(section).toContainText('Show Tips');
		});

		test('should display setting descriptions', async ({ page }) => {
			const section = page.locator('.section-complete');
			await expect(section).toContainText('Use dark theme for the interface');
			await expect(section).toContainText('Automatically save changes as you work');
			await expect(section).toContainText('Display helpful tips and tutorials');
		});

		test('should display settings status', async ({ page }) => {
			const statusDisplay = page.locator('.section-complete .status-display');
			await expect(statusDisplay.locator('p').filter({ hasText: 'Dark Mode:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Auto-save:' })).toBeVisible();
			await expect(statusDisplay.locator('p').filter({ hasText: 'Show Tips:' })).toBeVisible();
		});
	});

	test.describe('Usage Documentation', () => {
		test('should display slots table', async ({ page }) => {
			const propsTable = page.locator('.section-usage .props-table').first();
			await expect(propsTable).toBeVisible();
		});

		test('should list all slots', async ({ page }) => {
			const slots = ['children', 'slotLabel', 'slotHelpText', 'slotLabelSuffix'];

			for (const slot of slots) {
				await expect(page.locator('.prop-row code', { hasText: slot })).toBeVisible();
			}
		});

		test('should display best practices section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Best Practices' })).toBeVisible();
		});

		test('should have best practices list', async ({ page }) => {
			const bestPracticesList = page.locator('.section-usage ul').first();
			await expect(bestPracticesList).toBeVisible();
			const items = bestPracticesList.locator('li');
			expect(await items.count()).toBeGreaterThan(5);
		});

		test('should display accessibility section', async ({ page }) => {
			await expect(page.locator('h3', { hasText: 'Accessibility' })).toBeVisible();
		});

		test('should have accessibility guidelines', async ({ page }) => {
			const accessibilityList = page.locator('.section-usage ul').nth(1);
			await expect(accessibilityList).toBeVisible();
			const items = accessibilityList.locator('li');
			expect(await items.count()).toBeGreaterThan(0);
		});
	});

	test.describe('Code Examples', () => {
		test('should display code examples for all sections', async ({ page }) => {
			const sections = ['.section-basic', '.section-label', '.section-helptext'];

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
			await expect(page.locator('section')).toHaveCount(5);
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
			await expect(page.locator('.section-basic hbr-checkbox-group')).toBeVisible();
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
			await expect(description).toContainText(
				'A container component for grouping related checkboxes'
			);
		});

		test('should have all section descriptions', async ({ page }) => {
			await expect(page.locator('.section-basic > p')).toContainText(
				'A simple group of checkboxes without labels'
			);
			await expect(page.locator('.section-label > p')).toContainText(
				'Add a label to describe the group of checkboxes'
			);
			await expect(page.locator('.section-helptext > p')).toContainText(
				'Add help text to provide additional context for the group'
			);
		});
	});
});
