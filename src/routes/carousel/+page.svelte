<script lang="ts">
	import { codeToHtml } from 'shiki';
	import HbrCarousel from '$lib/components/HbrCarousel.svelte';
	import HbrButton from '$lib/components/HbrButton.svelte';
	import HbrFlexCol from '$lib/layout/HbrFlexCol.svelte';
	import HbrFlexRow from '$lib/layout/HbrFlexRow.svelte';
	import HbrIcon from '$lib/components/HbrIcon.svelte';
	import HbrModal from '$lib/components/HbrModal.svelte';
	import type { HbrModalElement } from '$lib/components/HbrModal.svelte';
	import { caretLeft, caretRight } from '@harbor/elements/icons';

	let basicCode = $state('');
	let withTitleCode = $state('');
	let withFooterCode = $state('');
	let autoplayCode = $state('');
	let usageCode = $state('');

	let currentSlide = $state(1);
	let autoplaySlide = $state(1);
	let withTitleSlide = $state(1);
	let withFooterSlide = $state(1);

	let modal1 = $state<null | HbrModalElement>(null);

	function handleStepChange(event: CustomEvent) {
		currentSlide = event.detail.current;
	}

	function handleAutoplayStep(event: CustomEvent) {
		autoplaySlide = event.detail.current;
	}

	function handleTitleStep(event: CustomEvent) {
		withTitleSlide = event.detail.current;
	}

	function handleFooterStep(event: CustomEvent) {
		withFooterSlide = event.detail.current;
	}

	$effect(() => {
		codeToHtml(
			`<` +
				`script>
  let currentSlide = $state(1);

  function handleStepChange(event) {
    currentSlide = event.detail.current;
  }
</` +
				`script>

<HbrCarousel active={currentSlide} onhbr-step={handleStepChange}>
  <div class="carousel-slide">
    <h3>Slide 1</h3>
    <p>First slide content</p>
  </div>
  <div class="carousel-slide">
    <h3>Slide 2</h3>
    <p>Second slide content</p>
  </div>
  <div class="carousel-slide">
    <h3>Slide 3</h3>
    <p>Third slide content</p>
  </div>
</HbrCarousel>

<style>
  .slide {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 300px;
  }
</style>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			basicCode = html;
		});

		codeToHtml(
			`<HbrCarousel>
  {#snippet slotTitle()}
    <h2>Image Gallery</h2>
  {/snippet}
  
  <div class="carousel-slide">
    <img src="/image1.jpg" alt="Slide 1" />
  </div>
  <div class="carousel-slide">
    <img src="/image2.jpg" alt="Slide 2" />
  </div>
</HbrCarousel>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			withTitleCode = html;
		});

		codeToHtml(
			`<HbrCarousel>
  <div class="carousel-slide">Content</div>
  
  {#snippet slotFooter()}
    <div class="carousel-footer">
      <HbrButton sentiment="interact" size="sm">Learn More</HbrButton>
    </div>
  {/snippet}
</HbrCarousel>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			withFooterCode = html;
		});

		codeToHtml(
			`<` +
				`script>
  function handleStepChange(event) {
    console.log('Current slide:', event.detail.current);
  }
</` +
				`script>

<HbrCarousel onhbr-step={handleStepChange}>
  <div class="carousel-slide">Slide 1</div>
  <div class="carousel-slide">Slide 2</div>
  <div class="carousel-slide">Slide 3</div>
</HbrCarousel>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			autoplayCode = html;
		});

		codeToHtml(
			`<` +
				`script lang="ts">
  import HbrCarousel from '$lib/components/HbrCarousel.svelte';
  
  let currentSlide = $state(1);
  
  function handleStepChange(event: CustomEvent) {
    currentSlide = event.detail.current;
    console.log('Slide changed to:', currentSlide);
  }
</` +
				`script>

<HbrCarousel active={currentSlide} onhbr-step={handleStepChange}>
  {#snippet slotTitle()}
    <h2>Carousel Title</h2>
  {/snippet}
  
  <div class="carousel-slide">Slide 1 content</div>
  <div class="carousel-slide">Slide 2 content</div>
  
  {#snippet slotFooter()}
    <div class="footer-content">Footer actions</div>
  {/snippet}
</HbrCarousel>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			usageCode = html;
		});
	});
</script>

<HbrFlexCol
	gap="xl"
	classname="page-container"
	style="max-width: 1200px; margin: 0 auto; padding: var(--hbr-spacing-lg)"
>
	<header>
		<h1>Carousel Component</h1>
		<p>A flexible carousel component for displaying slides with navigation and autoplay support.</p>
	</header>

	<!-- Basic Carousel -->
	<section class="section-basic">
		<h2>Basic Carousel</h2>
		<p>A simple carousel with multiple slides and navigation controls.</p>

		<div class="demo-container">
			<HbrButton onclick={() => modal1?.show()}>Open Carousel</HbrButton>
			<HbrModal elementRef={(e) => (modal1 = e)}>
				<HbrCarousel active={currentSlide} onhbr-step={handleStepChange}>
					<div class="carousel-slide">
						<div class="slide-content">
							<h3>Welcome</h3>
							<p>This is the first slide of the carousel.</p>
						</div>
					</div>
					<div class="carousel-slide">
						<div class="slide-content">
							<h3>Features</h3>
							<p>Discover amazing features in this slide.</p>
						</div>
					</div>
					<div class="carousel-slide">
						<div class="slide-content">
							<h3>Get Started</h3>
							<p>Ready to begin? Let's go!</p>
						</div>
					</div>
					{#snippet slotFooter()}
						<div class="flex justify-between">
							<HbrButton
								variant="text"
								onclick={(e) => {
									modal1?.hide();
								}}>Close</HbrButton
							>

							<div class="flex gap-2">
								<HbrButton
									variant="text"
									onclick={(e) => {
										currentSlide = Math.max(1, currentSlide - 1);
									}}
									disabled={currentSlide === 1}
								>
									Previous
									{#snippet slotPrefix()}
										<HbrIcon asset={caretLeft} />
									{/snippet}
								</HbrButton>
								<HbrButton
									variant="text"
									onclick={(e) => {
										currentSlide = Math.min(3, currentSlide + 1);
									}}
									disabled={currentSlide === 3}
								>
									Next {#snippet slotSuffix()}
										<HbrIcon asset={caretRight} />
									{/snippet}
								</HbrButton>
							</div>
						</div>
					{/snippet}
				</HbrCarousel>
			</HbrModal>

			<div class="slide-indicator">
				<p>Current Slide: {currentSlide} of 3</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html basicCode}
			</div>
		</details>
	</section>

	<!-- Carousel with Title -->
	<section class="section-with-title">
		<h2>Carousel with Title</h2>
		<p>Add a title to your carousel using the slotTitle snippet.</p>

		<div class="demo-container">
			<HbrCarousel active={withTitleSlide} onhbr-step={handleTitleStep}>
				{#snippet slotTitle()}
					<div class="carousel-title">
						<h2>Image Gallery</h2>
						<p>Browse through our collection</p>
					</div>
				{/snippet}

				<div class="carousel-slide image-slide">
					<div class="placeholder-image">
						<span>🏔️</span>
						<p>Mountain Landscape</p>
					</div>
				</div>
				<div class="carousel-slide image-slide">
					<div class="placeholder-image">
						<span>🌅</span>
						<p>Beautiful Sunset</p>
					</div>
				</div>
				<div class="carousel-slide image-slide">
					<div class="placeholder-image">
						<span>🌊</span>
						<p>Ocean Waves</p>
					</div>
				</div>
			</HbrCarousel>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withTitleCode}
			</div>
		</details>
	</section>

	<!-- Carousel with Footer -->
	<section class="section-with-footer">
		<h2>Carousel with Footer</h2>
		<p>Add custom footer content with actions or information.</p>

		<div class="demo-container">
			<HbrCarousel active={withFooterSlide} onhbr-step={handleFooterStep}>
				<div class="carousel-slide product-slide">
					<div class="product-content">
						<h3>Premium Headphones</h3>
						<p class="price">$199.99</p>
						<p>High-quality sound with noise cancellation.</p>
					</div>
				</div>
				<div class="carousel-slide product-slide">
					<div class="product-content">
						<h3>Wireless Speaker</h3>
						<p class="price">$149.99</p>
						<p>Portable speaker with 360° sound.</p>
					</div>
				</div>
				<div class="carousel-slide product-slide">
					<div class="product-content">
						<h3>Smart Watch</h3>
						<p class="price">$299.99</p>
						<p>Track your fitness and stay connected.</p>
					</div>
				</div>

				{#snippet slotFooter()}
					<div class="carousel-footer">
						<HbrFlexRow gap="sm" style="justify-content: center;">
							<HbrButton sentiment="interact" size="small">Buy Now</HbrButton>
							<HbrButton sentiment="default" size="small">Learn More</HbrButton>
						</HbrFlexRow>
					</div>
				{/snippet}
			</HbrCarousel>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withFooterCode}
			</div>
		</details>
	</section>

	<!-- Autoplay Carousel -->
	<section class="section-autoplay">
		<h2>Autoplay Carousel</h2>
		<p>Enable automatic slide transitions with the autoplay prop.</p>

		<div class="demo-container">
			<HbrCarousel active={autoplaySlide} onhbr-step={handleAutoplayStep}>
				{#snippet slotTitle()}
					<div class="carousel-title">
						<h3>Testimonials</h3>
					</div>
				{/snippet}

				<div class="carousel-slide testimonial-slide">
					<div class="testimonial-content">
						<p class="quote">"Excellent product! Highly recommended."</p>
						<p class="author">- John Doe</p>
					</div>
				</div>
				<div class="carousel-slide testimonial-slide">
					<div class="testimonial-content">
						<p class="quote">"Great quality and fast delivery."</p>
						<p class="author">- Jane Smith</p>
					</div>
				</div>
				<div class="carousel-slide testimonial-slide">
					<div class="testimonial-content">
						<p class="quote">"Will definitely buy again!"</p>
						<p class="author">- Mike Johnson</p>
					</div>
				</div>
			</HbrCarousel>

			<div class="slide-indicator">
				<p>Auto-advancing: Slide {autoplaySlide} of 3</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html autoplayCode}
			</div>
		</details>
	</section>

	<!-- Usage Section -->
	<section class="section-usage">
		<h2>Usage</h2>

		<div class="code-container">
			{@html usageCode}
		</div>

		<h3>Slots</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>slotTitle</code>
				<span>Content for the carousel title section</span>
			</div>
			<div class="prop-row">
				<code>slotFooter</code>
				<span>Footer content for actions or additional information</span>
			</div>
			<div class="prop-row">
				<code>children</code>
				<span>Default slot for carousel slides</span>
			</div>
		</div>

		<h3>Props</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>active</code>
				<span>Position or slide number where carousel will be active (default: 1)</span>
			</div>
			<div class="prop-row">
				<code>arrows</code>
				<span>Use arrows instead of buttons to move slides (default: false)</span>
			</div>
			<div class="prop-row">
				<code>arialabel</code>
				<span>'aria-label' attribute when a label is not set</span>
			</div>
		</div>

		<h3>Events</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>hbr-step</code>
				<span
					>Fired when the slide changes. Event detail contains 'current' property with the active
					slide number.</span
				>
			</div>
		</div>

		<h3>CSS Custom Properties</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>--content-height</code>
				<span>Height of the carousel's content</span>
			</div>
			<div class="prop-row">
				<code>--content-width</code>
				<span>Width of the carousel's content</span>
			</div>
		</div>

		<h3>Best Practices</h3>
		<ul>
			<li>Keep slide content concise and visually consistent</li>
			<li>Always provide the 'active' prop and bind it to track the current slide</li>
			<li>Use the 'hbr-step' event to update your active slide state</li>
			<li>Provide clear navigation controls for manual control</li>
			<li>Consider accessibility with keyboard navigation support</li>
			<li>Use title and footer slots for consistent branding</li>
			<li>Optimize images for performance in image carousels</li>
			<li>Add proper styling to slides with display: flex and min-height</li>
		</ul>
	</section>
</HbrFlexCol>

<style>
	header h1 {
		font-size: var(--hbr-font-size-3xl);
		color: var(--hbr-color-text-primary);
		margin-bottom: var(--hbr-spacing-sm);
	}

	header p {
		font-size: var(--hbr-font-size-lg);
		color: var(--hbr-color-text-secondary);
	}

	section {
		margin-top: var(--hbr-spacing-2xl);
	}

	h2 {
		font-size: var(--hbr-font-size-2xl);
		color: var(--hbr-color-text-primary);
		margin-bottom: var(--hbr-spacing-md);
	}

	h3 {
		font-size: var(--hbr-font-size-xl);
		color: var(--hbr-color-text-primary);
		margin-top: var(--hbr-spacing-xl);
		margin-bottom: var(--hbr-spacing-md);
	}

	section > p {
		color: var(--hbr-color-text-secondary);
		margin-bottom: var(--hbr-spacing-lg);
	}

	.demo-container {
		padding: var(--hbr-spacing-xl);
		background: var(--hbr-color-surface-secondary);
		border-radius: var(--hbr-border-radius-lg);
		margin-bottom: var(--hbr-spacing-md);
		overflow: hidden;
	}

	.carousel-slide {
		min-height: 300px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--hbr-border-radius-md);
		width: 100%;
	}

	.carousel-slide:nth-of-type(1) {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}

	.carousel-slide:nth-of-type(2) {
		background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
	}

	.carousel-slide:nth-of-type(3) {
		background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
	}

	.slide-content {
		text-align: center;
		color: white;
		padding: var(--hbr-spacing-xl);
	}

	.slide-content h3 {
		font-size: var(--hbr-font-size-2xl);
		margin-bottom: var(--hbr-spacing-md);
		margin-top: 0;
		color: white;
	}

	.slide-content p {
		font-size: var(--hbr-font-size-lg);
		margin: 0;
	}

	.slide-indicator {
		margin-top: var(--hbr-spacing-md);
		text-align: center;
		color: var(--hbr-color-text-secondary);
		font-weight: 500;
	}

	.carousel-title {
		padding: var(--hbr-spacing-lg);
		text-align: center;
	}

	.carousel-title h2,
	.carousel-title h3 {
		margin: 0 0 var(--hbr-spacing-xs) 0;
		color: var(--hbr-color-text-primary);
	}

	.carousel-title p {
		margin: 0;
		color: var(--hbr-color-text-secondary);
	}

	.image-slide {
		background: var(--hbr-color-surface-tertiary);
	}

	.placeholder-image {
		text-align: center;
		padding: var(--hbr-spacing-2xl);
	}

	.placeholder-image span {
		font-size: 5rem;
		display: block;
		margin-bottom: var(--hbr-spacing-md);
	}

	.placeholder-image p {
		font-size: var(--hbr-font-size-xl);
		color: var(--hbr-color-text-primary);
		margin: 0;
	}

	.product-slide {
		background: var(--hbr-color-surface-primary);
	}

	.product-content {
		text-align: center;
		padding: var(--hbr-spacing-2xl);
	}

	.product-content h3 {
		margin: 0 0 var(--hbr-spacing-sm) 0;
		font-size: var(--hbr-font-size-2xl);
	}

	.product-content .price {
		font-size: var(--hbr-font-size-3xl);
		font-weight: 700;
		color: var(--hbr-color-primary);
		margin: var(--hbr-spacing-md) 0;
	}

	.product-content p {
		color: var(--hbr-color-text-secondary);
		line-height: 1.6;
	}

	.carousel-footer {
		padding: var(--hbr-spacing-lg);
		background: var(--hbr-color-surface-secondary);
		border-top: 1px solid var(--hbr-color-border);
	}

	.testimonial-slide {
		background: var(--hbr-color-surface-primary);
	}

	.testimonial-content {
		text-align: center;
		padding: var(--hbr-spacing-2xl);
		max-width: 600px;
		margin: 0 auto;
	}

	.quote {
		font-size: var(--hbr-font-size-xl);
		font-style: italic;
		color: var(--hbr-color-text-primary);
		margin-bottom: var(--hbr-spacing-lg);
		line-height: 1.8;
	}

	.author {
		font-size: var(--hbr-font-size-md);
		color: var(--hbr-color-text-secondary);
		font-weight: 500;
	}

	.code-block {
		margin-top: var(--hbr-spacing-lg);
		border: 1px solid var(--hbr-color-border);
		border-radius: var(--hbr-border-radius-md);
		overflow: hidden;
	}

	.code-block summary {
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-surface-secondary);
		cursor: pointer;
		font-weight: 500;
		user-select: none;
	}

	.code-block summary:hover {
		background: var(--hbr-color-surface-tertiary);
	}

	.code-container {
		padding: var(--hbr-spacing-md);
		overflow-x: auto;
		background: #1e1e1e;
	}

	.code-container :global(pre) {
		margin: 0;
		background: transparent !important;
	}

	.props-table {
		display: flex;
		flex-direction: column;
		gap: var(--hbr-spacing-sm);
		margin-top: var(--hbr-spacing-md);
	}

	.prop-row {
		display: grid;
		grid-template-columns: 200px 1fr;
		gap: var(--hbr-spacing-md);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-surface-secondary);
		border-radius: var(--hbr-border-radius-sm);
	}

	.prop-row code {
		color: var(--hbr-color-primary);
		font-weight: 500;
	}

	.prop-row span {
		color: var(--hbr-color-text-secondary);
	}

	.section-usage ul {
		list-style: disc;
		padding-left: var(--hbr-spacing-xl);
		color: var(--hbr-color-text-secondary);
		line-height: 1.8;
	}

	.section-usage ul li {
		margin-bottom: var(--hbr-spacing-sm);
	}
</style>
