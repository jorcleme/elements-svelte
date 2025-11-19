import { expect, test } from '@playwright/test';

test.describe('Card Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/card');
	});

	test('page loads successfully', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Card Component');
	});

	test('displays page description', async ({ page }) => {
		await expect(page.locator('header p')).toContainText('flexible card component');
	});

	test.describe('Basic Card', () => {
		test('renders basic card section', async ({ page }) => {
			const section = page.locator('.section-basic');
			await expect(section.locator('h2')).toContainText('Basic Card');
		});

		test('displays basic card component', async ({ page }) => {
			const card = page.locator('.section-basic hbr-card');
			await expect(card).toBeVisible();
		});

		test('basic card has content', async ({ page }) => {
			const card = page.locator('.section-basic hbr-card');
			await expect(card.locator('h3')).toContainText('Simple Card');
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

	test.describe('Card with Image', () => {
		test('renders image card section', async ({ page }) => {
			const section = page.locator('.section-with-image');
			await expect(section.locator('h2')).toContainText('Card with Header and Image');
		});

		test('displays card with image', async ({ page }) => {
			const card = page.locator('.section-with-image hbr-card');
			await expect(card).toBeVisible();
		});

		test('card has header', async ({ page }) => {
			const card = page.locator('.section-with-image hbr-card');
			await expect(card.locator('h3')).toContainText('Mountain Landscape');
		});

		test('card has placeholder image', async ({ page }) => {
			const image = page.locator('.section-with-image .placeholder-image');
			await expect(image).toBeVisible();
		});

		test('card has body content', async ({ page }) => {
			const card = page.locator('.section-with-image hbr-card');
			await expect(card.locator('.card-body p')).toContainText('Beautiful mountain landscape');
		});

		test('card has footer with button', async ({ page }) => {
			const button = page.locator('.section-with-image hbr-card hbr-button');
			await expect(button).toBeVisible();
			await expect(button).toContainText('Learn More');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-with-image details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Product Card', () => {
		test('renders product card section', async ({ page }) => {
			const section = page.locator('.section-product');
			await expect(section.locator('h2')).toContainText('Product Card');
		});

		test('displays product card', async ({ page }) => {
			const card = page.locator('.section-product hbr-card');
			await expect(card).toBeVisible();
		});

		test('card has product title', async ({ page }) => {
			const card = page.locator('.section-product hbr-card');
			await expect(card.locator('h3')).toContainText('Premium Wireless Headphones');
		});

		test('card displays price', async ({ page }) => {
			const price = page.locator('.section-product .price');
			await expect(price).toBeVisible();
			await expect(price).toContainText('$29.99');
		});

		test('card has description', async ({ page }) => {
			const card = page.locator('.section-product hbr-card');
			await expect(card.locator('.card-body p').nth(1)).toContainText('High-quality wireless');
		});

		test('has multiple action buttons', async ({ page }) => {
			const buttons = page.locator('.section-product hbr-card hbr-button');
			const count = await buttons.count();
			expect(count).toBe(2);

			await expect(buttons.nth(0)).toContainText('Add to Cart');
			await expect(buttons.nth(1)).toContainText('Details');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-product details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Interactive Card', () => {
		test('renders interactive card section', async ({ page }) => {
			const section = page.locator('.section-interactive');
			await expect(section.locator('h2')).toContainText('Interactive Card');
		});

		test('displays interactive card', async ({ page }) => {
			const card = page.locator('.section-interactive hbr-card');
			await expect(card).toBeVisible();
		});

		test('card has counter display', async ({ page }) => {
			const counter = page.locator('.section-interactive .counter-display');
			await expect(counter).toBeVisible();
			await expect(counter).toContainText('Counter: 0');
		});

		test('increment button increases counter', async ({ page }) => {
			const counter = page.locator('.section-interactive .counter-display');
			const incrementBtn = page
				.locator('.section-interactive hbr-button')
				.filter({ hasText: 'Increment' });

			await incrementBtn.click();
			await expect(counter).toContainText('Counter: 1');

			await incrementBtn.click();
			await expect(counter).toContainText('Counter: 2');
		});

		test('reset button clears counter', async ({ page }) => {
			const counter = page.locator('.section-interactive .counter-display');
			const incrementBtn = page
				.locator('.section-interactive hbr-button')
				.filter({ hasText: 'Increment' });
			const resetBtn = page.locator('.section-interactive hbr-button').filter({ hasText: 'Reset' });

			await incrementBtn.click();
			await incrementBtn.click();
			await expect(counter).toContainText('Counter: 2');

			await resetBtn.click();
			await expect(counter).toContainText('Counter: 0');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-interactive details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Card Grid', () => {
		test('renders grid section', async ({ page }) => {
			const section = page.locator('.section-grid');
			await expect(section.locator('h2')).toContainText('Card Grid Layout');
		});

		test('displays grid of cards', async ({ page }) => {
			const grid = page.locator('.cards-grid');
			await expect(grid).toBeVisible();
		});

		test('grid contains three cards', async ({ page }) => {
			const cards = page.locator('.cards-grid hbr-card');
			const count = await cards.count();
			expect(count).toBe(3);
		});

		test('all grid cards have headers', async ({ page }) => {
			const cards = page.locator('.cards-grid hbr-card');

			await expect(cards.nth(0).locator('h4')).toContainText('Feature 1');
			await expect(cards.nth(1).locator('h4')).toContainText('Feature 2');
			await expect(cards.nth(2).locator('h4')).toContainText('Feature 3');
		});

		test('all grid cards have descriptions', async ({ page }) => {
			const cards = page.locator('.cards-grid hbr-card');

			await expect(cards.nth(0).locator('.card-body p')).toBeVisible();
			await expect(cards.nth(1).locator('.card-body p')).toBeVisible();
			await expect(cards.nth(2).locator('.card-body p')).toBeVisible();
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

		test('shows slots documentation', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Slots' })).toBeVisible();

			const slotsTable = section.locator('.props-table').first();
			await expect(slotsTable).toBeVisible();
		});

		test('lists all slots', async ({ page }) => {
			const slotsTable = page.locator('.section-usage .props-table').first();

			await expect(slotsTable.locator('code:has-text("slotHeader")')).toBeVisible();
			await expect(slotsTable.locator('code:has-text("slotImage")')).toBeVisible();
			await expect(slotsTable.locator('code:has-text("slotFooter")')).toBeVisible();
			await expect(slotsTable.locator('code:has-text("children")')).toBeVisible();
		});

		test('shows props documentation', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Props' })).toBeVisible();

			const propsTable = section.locator('.props-table').nth(1);
			await expect(propsTable).toBeVisible();
		});

		test('lists key props', async ({ page }) => {
			const propsTable = page.locator('.section-usage .props-table').nth(1);

			await expect(propsTable.locator('code:has-text("sentiment")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("elevation")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("interactive")')).toBeVisible();
		});

		test('shows best practices section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Best Practices' })).toBeVisible();

			const list = section.locator('ul');
			await expect(list).toBeVisible();

			const listItems = list.locator('li');
			const count = await listItems.count();
			expect(count).toBeGreaterThanOrEqual(6);
		});
	});

	test.describe('Component Structure', () => {
		test('all sections have headings', async ({ page }) => {
			const h2Count = await page.locator('h2').count();
			expect(h2Count).toBeGreaterThanOrEqual(6);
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
		test('card components are present', async ({ page }) => {
			const cards = page.locator('hbr-card');
			const count = await cards.count();
			expect(count).toBeGreaterThanOrEqual(7);
		});

		test('details/summary elements are keyboard accessible', async ({ page }) => {
			const summary = page.locator('.section-basic summary');
			await summary.focus();
			await expect(summary).toBeFocused();

			await summary.press('Enter');
			const details = page.locator('.section-basic details');
			await expect(details).toHaveAttribute('open', '');
		});

		test('buttons are keyboard accessible', async ({ page }) => {
			const button = page.locator('.section-interactive hbr-button').first();
			await button.focus();
			await expect(button).toBeFocused();
		});
	});

	test.describe('Interactions', () => {
		test('all code sections can be expanded', async ({ page }) => {
			const details = page.locator('details');
			const count = await details.count();
			expect(count).toBeGreaterThanOrEqual(4);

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

			expect(codeText).toContain('HbrCard');
			expect(codeText).toContain('HbrButton');
		});

		test('all card instances are in DOM', async ({ page }) => {
			const cards = page.locator('hbr-card');
			const count = await cards.count();
			expect(count).toBeGreaterThanOrEqual(7);
		});
	});
});
