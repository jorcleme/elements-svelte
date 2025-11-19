import { expect, test } from '@playwright/test';

test.describe('Carousel Component', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/carousel');
	});

	test('page loads successfully', async ({ page }) => {
		await expect(page.locator('h1')).toContainText('Carousel Component');
	});

	test('displays page description', async ({ page }) => {
		await expect(page.locator('header p')).toContainText('flexible carousel component');
	});

	test.describe('Basic Carousel', () => {
		test('renders basic section', async ({ page }) => {
			const section = page.locator('.section-basic');
			await expect(section.locator('h2')).toContainText('Basic Carousel');
		});

		test('displays basic carousel', async ({ page }) => {
			const carousel = page.locator('.section-basic hbr-carousel');
			await expect(carousel).toBeVisible();
		});

		test('carousel has slides', async ({ page }) => {
			const slides = page.locator('.section-basic .slide');
			const count = await slides.count();
			expect(count).toBe(3);
		});

		test('shows slide indicator', async ({ page }) => {
			const indicator = page.locator('.section-basic .slide-indicator');
			await expect(indicator).toBeVisible();
			await expect(indicator).toContainText('Current Slide:');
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

	test.describe('Carousel with Title', () => {
		test('renders title section', async ({ page }) => {
			const section = page.locator('.section-with-title');
			await expect(section.locator('h2')).toContainText('Carousel with Title');
		});

		test('displays carousel', async ({ page }) => {
			const carousel = page.locator('.section-with-title hbr-carousel');
			await expect(carousel).toBeVisible();
		});

		test('carousel has title', async ({ page }) => {
			const title = page.locator('.section-with-title .carousel-title h2');
			await expect(title).toBeVisible();
			await expect(title).toContainText('Image Gallery');
		});

		test('title has description', async ({ page }) => {
			const description = page.locator('.section-with-title .carousel-title p');
			await expect(description).toContainText('Browse through our collection');
		});

		test('carousel has image slides', async ({ page }) => {
			const slides = page.locator('.section-with-title .image-slide');
			const count = await slides.count();
			expect(count).toBe(3);
		});

		test('image slides have placeholder content', async ({ page }) => {
			const placeholders = page.locator('.section-with-title .placeholder-image');
			const count = await placeholders.count();
			expect(count).toBe(3);

			await expect(placeholders.nth(0)).toContainText('Mountain Landscape');
			await expect(placeholders.nth(1)).toContainText('Beautiful Sunset');
			await expect(placeholders.nth(2)).toContainText('Ocean Waves');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-with-title details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Carousel with Footer', () => {
		test('renders footer section', async ({ page }) => {
			const section = page.locator('.section-with-footer');
			await expect(section.locator('h2')).toContainText('Carousel with Footer');
		});

		test('displays carousel with footer', async ({ page }) => {
			const carousel = page.locator('.section-with-footer hbr-carousel');
			await expect(carousel).toBeVisible();
		});

		test('carousel has product slides', async ({ page }) => {
			const slides = page.locator('.section-with-footer .product-slide');
			const count = await slides.count();
			expect(count).toBe(3);
		});

		test('product slides have titles', async ({ page }) => {
			const carousel = page.locator('.section-with-footer hbr-carousel');

			await expect(carousel.locator('h3').filter({ hasText: 'Premium Headphones' })).toBeVisible();
		});

		test('product slides have prices', async ({ page }) => {
			const prices = page.locator('.section-with-footer .price');
			const count = await prices.count();
			expect(count).toBeGreaterThanOrEqual(1);

			const firstPrice = prices.first();
			await expect(firstPrice).toBeVisible();
		});

		test('carousel has footer', async ({ page }) => {
			const footer = page.locator('.section-with-footer .carousel-footer');
			await expect(footer).toBeVisible();
		});

		test('footer has action buttons', async ({ page }) => {
			const footer = page.locator('.section-with-footer .carousel-footer');
			const buttons = footer.locator('hbr-button');
			const count = await buttons.count();
			expect(count).toBe(2);

			await expect(buttons.nth(0)).toContainText('Buy Now');
			await expect(buttons.nth(1)).toContainText('Learn More');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-with-footer details');
			await expect(details).toBeVisible();
		});
	});

	test.describe('Autoplay Carousel', () => {
		test('renders autoplay section', async ({ page }) => {
			const section = page.locator('.section-autoplay');
			await expect(section.locator('h2')).toContainText('Autoplay Carousel');
		});

		test('displays autoplay carousel', async ({ page }) => {
			const carousel = page.locator('.section-autoplay hbr-carousel');
			await expect(carousel).toBeVisible();
		});

		test('carousel has title', async ({ page }) => {
			const title = page.locator('.section-autoplay .carousel-title h3');
			await expect(title).toBeVisible();
			await expect(title).toContainText('Testimonials');
		});

		test('carousel has testimonial slides', async ({ page }) => {
			const slides = page.locator('.section-autoplay .testimonial-slide');
			const count = await slides.count();
			expect(count).toBe(3);
		});

		test('testimonials have quotes', async ({ page }) => {
			const quotes = page.locator('.section-autoplay .quote');
			const count = await quotes.count();
			expect(count).toBeGreaterThanOrEqual(1);

			const firstQuote = quotes.first();
			await expect(firstQuote).toBeVisible();
		});

		test('testimonials have authors', async ({ page }) => {
			const authors = page.locator('.section-autoplay .author');
			const count = await authors.count();
			expect(count).toBeGreaterThanOrEqual(1);

			const firstAuthor = authors.first();
			await expect(firstAuthor).toBeVisible();
		});

		test('shows autoplay indicator', async ({ page }) => {
			const indicator = page.locator('.section-autoplay .slide-indicator');
			await expect(indicator).toBeVisible();
			await expect(indicator).toContainText('Auto-advancing:');
		});

		test('has code example', async ({ page }) => {
			const details = page.locator('.section-autoplay details');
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

		test('shows slots documentation', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Slots' })).toBeVisible();

			const slotsTable = section.locator('.props-table').first();
			await expect(slotsTable).toBeVisible();
		});

		test('lists all slots', async ({ page }) => {
			const slotsTable = page.locator('.section-usage .props-table').first();

			await expect(slotsTable.locator('code:has-text("slotTitle")')).toBeVisible();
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

			await expect(propsTable.locator('code:has-text("autoplay")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("interval")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("loop")')).toBeVisible();
			await expect(propsTable.locator('code:has-text("showIndicators")')).toBeVisible();
		});

		test('shows events documentation', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Events' })).toBeVisible();

			const eventsTable = section.locator('.props-table').nth(2);
			await expect(eventsTable).toBeVisible();
			await expect(eventsTable.locator('code:has-text("hbr-step")')).toBeVisible();
		});

		test('shows best practices section', async ({ page }) => {
			const section = page.locator('.section-usage');
			await expect(section.getByRole('heading', { name: 'Best Practices' })).toBeVisible();

			const list = section.locator('ul');
			await expect(list).toBeVisible();

			const listItems = list.locator('li');
			const count = await listItems.count();
			expect(count).toBeGreaterThanOrEqual(7);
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
			expect(count).toBeGreaterThanOrEqual(4);

			const firstContainer = containers.first();
			await expect(firstContainer).toHaveCSS('border-radius', /\d+px/);
		});

		test('code blocks have proper styling', async ({ page }) => {
			const codeBlock = page.locator('.code-block').first();
			await expect(codeBlock).toHaveCSS('border-radius', /\d+px/);
		});
	});

	test.describe('Accessibility', () => {
		test('carousel components are present', async ({ page }) => {
			const carousels = page.locator('hbr-carousel');
			const count = await carousels.count();
			expect(count).toBeGreaterThanOrEqual(4);
		});

		test('details/summary elements are keyboard accessible', async ({ page }) => {
			const summary = page.locator('.section-basic summary');
			await summary.focus();
			await expect(summary).toBeFocused();

			await summary.press('Enter');
			const details = page.locator('.section-basic details');
			await expect(details).toHaveAttribute('open', '');
		});

		test('buttons in footer are keyboard accessible', async ({ page }) => {
			const button = page.locator('.section-with-footer hbr-button').first();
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

			expect(codeText).toContain('HbrCarousel');
			expect(codeText).toContain('onhbr-step');
		});

		test('all carousel instances are in DOM', async ({ page }) => {
			const carousels = page.locator('hbr-carousel');
			const count = await carousels.count();
			expect(count).toBe(4);
		});

		test('all slide types are present', async ({ page }) => {
			await expect(page.locator('.slide-1')).toBeVisible();
			await expect(page.locator('.image-slide').first()).toBeVisible();
			await expect(page.locator('.product-slide').first()).toBeVisible();
			await expect(page.locator('.testimonial-slide').first()).toBeVisible();
		});
	});

	test.describe('Visual Elements', () => {
		test('gradient slides have proper styling', async ({ page }) => {
			const slide1 = page.locator('.section-basic .slide-1');
			await expect(slide1).toHaveCSS('border-radius', /\d+px/);
		});

		test('placeholder images are visible', async ({ page }) => {
			const placeholders = page.locator('.placeholder-image');
			const count = await placeholders.count();
			expect(count).toBeGreaterThanOrEqual(3);
		});

		test('testimonial content is centered', async ({ page }) => {
			const testimonialContent = page.locator('.testimonial-content').first();
			await expect(testimonialContent).toBeVisible();
		});
	});
});
