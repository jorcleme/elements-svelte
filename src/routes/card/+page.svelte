<script lang="ts">
	import { codeToHtml } from 'shiki';
	import HbrCard from '$lib/components/HbrCard.svelte';
	import HbrButton from '$lib/components/HbrButton.svelte';
	import HbrFlexCol from '$lib/layout/HbrFlexCol.svelte';
	import HbrFlexRow from '$lib/layout/HbrFlexRow.svelte';
	import mountains from '$lib/assets/mountains.jpg';
	import HbrTag from '$lib/components/HbrTag.svelte';
	import HbrGrid from '$lib/layout/HbrGrid.svelte';

	let basicCardCode = $state('');
	let withImageCode = $state('');
	let withFooterCode = $state('');
	let interactiveCode = $state('');
	let usageCode = $state('');

	$effect(() => {
		codeToHtml(
			`<HbrCard>
  <div class="card-content">
    <h3>Simple Card</h3>
    <p>This is a basic card with default styling.</p>
  </div>
</HbrCard>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			basicCardCode = html;
		});

		codeToHtml(
			`<HbrCard>
  {#snippet slotHeader()}
    <h3>Card with Header</h3>
  {/snippet}
  
  {#snippet slotImage()}
    <img src="/placeholder-image.jpg" alt="Card image" />
  {/snippet}
  
  <div class="card-body">
    <p>Content with header and image slots.</p>
  </div>
  
  {#snippet slotFooter()}
    <div class="card-actions">
      <HbrButton sentiment="interact" size="small">Learn More</HbrButton>
    </div>
  {/snippet}
</HbrCard>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			withImageCode = html;
		});

		codeToHtml(
			`<HbrCard>
  {#snippet slotHeader()}
    <h3>Product Card</h3>
  {/snippet}
  
  <div class="card-body">
    <p class="price">$29.99</p>
    <p>Premium quality product description goes here.</p>
  </div>
  
  {#snippet slotFooter()}
    <HbrFlexRow gap="sm">
      <HbrButton sentiment="primary" size="sm">Add to Cart</HbrButton>
      <HbrButton sentiment="secondary" size="sm">Details</HbrButton>
    </HbrFlexRow>
  {/snippet}
</HbrCard>`,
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
  let count = $state(0);
</` +
				`script>

<HbrCard sentiment="primary">
  {#snippet slotHeader()}
    <h3>Interactive Card</h3>
  {/snippet}
  
  <div class="card-body">
    <p>Counter: {count}</p>
    <p>Cards can contain interactive elements and state management.</p>
  </div>
  
  {#snippet slotFooter()}
    <HbrFlexRow gap="sm">
      <HbrButton sentiment="primary" size="sm" onclick={() => count++}>
        Increment
      </HbrButton>
      <HbrButton sentiment="secondary" size="sm" onclick={() => count = 0}>
        Reset
      </HbrButton>
    </HbrFlexRow>
  {/snippet}
</HbrCard>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			interactiveCode = html;
		});

		codeToHtml(
			`<` +
				`script>
  let count = $state(0);
</` +
				`script>

<HbrCard sentiment="primary">
  {#snippet slotHeader()}
    <h3>Interactive Card</h3>
  {/snippet}
  
  <div class="card-body">
    <p>Counter: {count}</p>
    <p>Cards can contain interactive elements and state management.</p>
  </div>
  
  {#snippet slotFooter()}
    <HbrFlexRow gap="sm">
      <HbrButton sentiment="primary" size="sm" onclick={() => count++}>
        Increment
      </HbrButton>
      <HbrButton sentiment="secondary" size="sm" onclick={() => count = 0}>
        Reset
      </HbrButton>
    </HbrFlexRow>
  {/snippet}
</HbrCard>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			usageCode = html;
		});
	});

	let count = $state(0);
</script>

<HbrFlexCol gap="xl" classname="page-container">
	<header>
		<h1>Card Component</h1>
		<p>A flexible card component for displaying content in a contained, elevated container.</p>
	</header>

	<!-- Basic Card -->
	<section class="section-basic">
		<h2>Basic Card</h2>
		<p>A simple card with default content and styling.</p>

		<div class="demo-container">
			<HbrCard>
				<div class="card-content">
					<h3>Simple Card</h3>
					<p>This is a basic card with default styling and content.</p>
				</div>
			</HbrCard>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html basicCardCode}
			</div>
		</details>
	</section>

	<!-- Card with Header and Image -->
	<section class="section-with-image">
		<h2>Card with Header and Image</h2>
		<p>Cards can include header, image, and footer slots for structured content.</p>

		<div class="demo-container">
			<HbrCard>
				{#snippet slotHeader()}
					<h3>Mountain Landscape</h3>
					<HbrTag size="small">Nature</HbrTag>
				{/snippet}

				{#snippet slotImage()}
					<img src={mountains} alt="Mountains" />
				{/snippet}

				<div class="card-body">
					<p>
						Beautiful mountain landscape with snow-capped peaks and clear blue skies. Perfect for
						outdoor adventures.
					</p>
				</div>

				{#snippet slotFooter()}
					<HbrButton sentiment="interact" size="small">Learn More</HbrButton>
				{/snippet}
			</HbrCard>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withImageCode}
			</div>
		</details>
	</section>

	<!-- Product Card -->
	<section class="section-product">
		<h2>Product Card</h2>
		<p>Card with footer actions for e-commerce or product listings.</p>

		<div class="demo-container">
			<HbrCard>
				{#snippet slotHeader()}
					<h3>Premium Wireless Headphones</h3>
				{/snippet}

				<div class="card-body">
					<p class="price">$29.99</p>
					<p>
						High-quality wireless headphones with noise cancellation and 30-hour battery life.
						Perfect for music lovers.
					</p>
				</div>

				{#snippet slotFooter()}
					<HbrFlexRow gap="sm">
						<HbrButton sentiment="interact" size="small">Add to Cart</HbrButton>
						<HbrButton sentiment="neutral" size="small">Details</HbrButton>
					</HbrFlexRow>
				{/snippet}
			</HbrCard>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withFooterCode}
			</div>
		</details>
	</section>

	<!-- Interactive Card -->
	<section class="section-interactive">
		<h2>Interactive Card</h2>
		<p>Cards can contain interactive elements and manage state.</p>

		<div class="demo-container">
			<HbrCard sentiment="primary">
				{#snippet slotHeader()}
					<h3>Interactive Counter</h3>
				{/snippet}

				<div class="card-body">
					<p class="counter-display">Counter: {count}</p>
					<p>Cards can contain interactive elements and state management.</p>
				</div>

				{#snippet slotFooter()}
					<HbrFlexRow gap="sm">
						<HbrButton sentiment="interact" size="small" onclick={() => count++}>
							Increment
						</HbrButton>
						<HbrButton sentiment="neutral" size="small" onclick={() => (count = 0)}>
							Reset
						</HbrButton>
					</HbrFlexRow>
				{/snippet}
			</HbrCard>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html interactiveCode}
			</div>
		</details>
	</section>

	<!-- Card Grid -->
	<section class="section-grid">
		<h2>Card Grid Layout</h2>
		<p>Multiple cards arranged in a responsive grid layout.</p>

		<HbrGrid gap="sm">
			<HbrCard>
				{#snippet slotHeader()}
					<h4>Feature 1</h4>
				{/snippet}
				<div class="card-body">
					<p>Description of the first feature with relevant details.</p>
				</div>
			</HbrCard>

			<HbrCard>
				{#snippet slotHeader()}
					<h4>Feature 2</h4>
				{/snippet}
				<div class="card-body">
					<p>Description of the second feature with relevant details.</p>
				</div>
			</HbrCard>

			<HbrCard>
				{#snippet slotHeader()}
					<h4>Feature 3</h4>
				{/snippet}
				<div class="card-body">
					<p>Description of the third feature with relevant details.</p>
				</div>
			</HbrCard>
		</HbrGrid>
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
				<code>slotHeader</code>
				<span>Content for the card header section</span>
			</div>
			<div class="prop-row">
				<code>slotImage</code>
				<span>Image or media content for the card</span>
			</div>
			<div class="prop-row">
				<code>slotFooter</code>
				<span>Footer content, typically for actions or metadata</span>
			</div>
			<div class="prop-row">
				<code>children</code>
				<span>Default slot for main card body content</span>
			</div>
		</div>

		<h3>Props</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>sentiment</code>
				<span>Card sentiment style: "primary", "secondary", "success", "warning", "danger"</span>
			</div>
			<div class="prop-row">
				<code>elevation</code>
				<span>Shadow elevation level for the card</span>
			</div>
			<div class="prop-row">
				<code>interactive</code>
				<span>Whether the card should have interactive hover states</span>
			</div>
		</div>

		<h3>Best Practices</h3>
		<ul>
			<li>Use header slot for card titles and main headings</li>
			<li>Keep card content concise and scannable</li>
			<li>Place primary actions in the footer slot</li>
			<li>Use consistent card dimensions in grid layouts</li>
			<li>Consider accessibility when making cards interactive</li>
			<li>Use sentiment prop to indicate card purpose or status</li>
		</ul>
	</section>
</HbrFlexCol>

<style>
	:global(.page-container) {
		padding: var(--hbr-spacing-xl);
		max-width: 1200px;
		margin: 0 auto;
	}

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

	h4 {
		font-size: var(--hbr-font-size-lg);
		color: var(--hbr-color-text-primary);
		margin-bottom: var(--hbr-spacing-sm);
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
		max-width: 500px;
	}

	.cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: var(--hbr-spacing-lg);
		margin-bottom: var(--hbr-spacing-md);
	}

	.card-content,
	.card-body {
		padding: var(--hbr-spacing-md);
	}

	.card-content h3,
	.card-body h3 {
		margin-top: 0;
		margin-bottom: var(--hbr-spacing-sm);
		font-size: var(--hbr-font-size-lg);
	}

	.card-content p,
	.card-body p {
		margin: 0;
		color: var(--hbr-color-text-secondary);
		line-height: 1.6;
	}

	.card-actions {
		display: flex;
		gap: var(--hbr-spacing-sm);
		padding: var(--hbr-spacing-md);
	}

	.price {
		font-size: var(--hbr-font-size-2xl);
		font-weight: 600;
		color: var(--hbr-color-primary);
		margin-bottom: var(--hbr-spacing-sm) !important;
	}

	.counter-display {
		font-size: var(--hbr-font-size-xl);
		font-weight: 600;
		color: var(--hbr-color-primary);
		margin-bottom: var(--hbr-spacing-sm) !important;
	}

	.placeholder-image {
		width: 100%;
		height: 200px;
		background: linear-gradient(135deg, var(--hbr-color-primary-light), var(--hbr-color-primary));
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		font-size: var(--hbr-font-size-xl);
		font-weight: 600;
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

	ul {
		list-style: disc;
		padding-left: var(--hbr-spacing-xl);
		color: var(--hbr-color-text-secondary);
		line-height: 1.8;
	}

	ul li {
		margin-bottom: var(--hbr-spacing-sm);
	}
</style>
