<script lang="ts">
	import { HbrBreadcrumb, HbrBreadcrumbItem, HbrIcon } from '$lib/components/index.js';
	import { HbrFlexCol, HbrStack } from '$lib/layout/index.js';
	import { hbrText } from '$lib/layout-classes.js';
	import { navHome, folder, file, caretRight } from '@harbor/elements/icons/index.js';
	import { codeToHtml } from 'shiki';

	// Sample breadcrumb data
	const basicBreadcrumbs = [
		{ label: 'Home', href: '/' },
		{ label: 'Category', href: '/category' },
		{ label: 'Subcategory', href: '/category/subcategory' },
		{ label: 'Current Page' }
	];

	const fileBreadcrumbs = [
		{ label: 'Root', href: '/', icon: navHome },
		{ label: 'Documents', href: '/documents', icon: folder },
		{ label: 'Projects', href: '/documents/projects', icon: folder },
		{ label: 'README.md', icon: file }
	];

	// State for code examples
	let usageCode = $state('');
	let basicCode = $state('');
	let withIconsCode = $state('');
	let customSeparatorCode = $state('');

	// Generate code examples
	$effect(() => {
		const generateExamples = async () => {
			// Usage example
			usageCode = await codeToHtml(
				'<' +
					'script' +
					'>\n' +
					"  import { HbrBreadcrumb, HbrBreadcrumbItem } from '$lib/components';\n\n" +
					'  const items = [\n' +
					"    { label: 'Home', href: '/' },\n" +
					"    { label: 'Category', href: '/category' },\n" +
					"    { label: 'Current Page' }\n" +
					'  ];\n' +
					'<' +
					'/script>\n\n' +
					'<HbrBreadcrumb>\n' +
					'  {#each items as item}\n' +
					'    <HbrBreadcrumbItem href={item.href}>\n' +
					'      {item.label}\n' +
					'    </HbrBreadcrumbItem>\n' +
					'  {/each}\n' +
					'</HbrBreadcrumb>',
				{
					lang: 'svelte',
					theme: 'github-dark'
				}
			);

			// Basic breadcrumb
			basicCode = await codeToHtml(
				'const items = [\n' +
					"  { label: 'Home', href: '/' },\n" +
					"  { label: 'Category', href: '/category' },\n" +
					"  { label: 'Subcategory', href: '/category/subcategory' },\n" +
					"  { label: 'Current Page' }\n" +
					'];\n\n' +
					'<HbrBreadcrumb>\n' +
					'  {#each items as item}\n' +
					'    <HbrBreadcrumbItem href={item.href}>\n' +
					'      {item.label}\n' +
					'    </HbrBreadcrumbItem>\n' +
					'  {/each}\n' +
					'</HbrBreadcrumb>',
				{
					lang: 'svelte',
					theme: 'github-dark'
				}
			);

			// With icons
			withIconsCode = await codeToHtml(
				'<' +
					'script' +
					'>\n' +
					"  import { house, folder, file } from '@harbor/elements/icons';\n" +
					'<' +
					'/script>\n\n' +
					'<HbrBreadcrumb>\n' +
					'  <HbrBreadcrumbItem href="/">\n' +
					'    {#snippet slotPrefix()}\n' +
					'      <HbrIcon asset={house} size="sm" />\n' +
					'    {/snippet}\n' +
					'    Home\n' +
					'  </HbrBreadcrumbItem>\n' +
					'  <HbrBreadcrumbItem href="/documents">\n' +
					'    {#snippet slotPrefix()}\n' +
					'      <HbrIcon asset={folder} size="sm" />\n' +
					'    {/snippet}\n' +
					'    Documents\n' +
					'  </HbrBreadcrumbItem>\n' +
					'  <HbrBreadcrumbItem>\n' +
					'    {#snippet slotPrefix()}\n' +
					'      <HbrIcon asset={file} size="sm" />\n' +
					'    {/snippet}\n' +
					'    README.md\n' +
					'  </HbrBreadcrumbItem>\n' +
					'</HbrBreadcrumb>',
				{
					lang: 'svelte',
					theme: 'github-dark'
				}
			);

			// Custom separator
			customSeparatorCode = await codeToHtml(
				'<' +
					'script' +
					'>\n' +
					"  import { caretRight } from '@harbor/elements/icons';\n" +
					'<' +
					'/script>\n\n' +
					'<HbrBreadcrumb>\n' +
					'{#each basicBreadcrumbs as item}\n' +
					'   <HbrBreadcrumbItem href={item.href}>\n' +
					'      {#snippet slotSeparator()}\n' +
					'         <HbrIcon asset={caretRight} size="sm" />\n' +
					'      {/snippet}\n' +
					'      {item.label}\n' +
					'   </HbrBreadcrumbItem>\n' +
					'{/each}\n' +
					'</HbrBreadcrumb>',
				{
					lang: 'svelte',
					theme: 'github-dark'
				}
			);
		};

		generateExamples();
	});
</script>

<div class="w-full min-h-screen p-8">
	<HbrFlexCol gap="xl" style="max-width: 1400px; margin: 0 auto;">
		<!-- Header -->
		<header>
			<h1 class={hbrText.heading.xlBold}>Breadcrumb Component</h1>
			<p class={hbrText.secondary.md}>
				Breadcrumbs provide navigation showing the user's location within a hierarchical structure.
			</p>
		</header>

		<!-- Basic Breadcrumbs -->
		<section class="section-basic">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Basic Breadcrumbs</h2>
				<p class={hbrText.secondary.sm}>
					Simple breadcrumb navigation with text links. The last item has no href and represents the
					current page.
				</p>

				<div class="demo-container">
					<HbrBreadcrumb>
						{#each basicBreadcrumbs as item}
							<HbrBreadcrumbItem href={item.href}>
								{item.label}
							</HbrBreadcrumbItem>
						{/each}
					</HbrBreadcrumb>
				</div>

				{#if basicCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html basicCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- With Icons -->
		<section class="section-icons">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Breadcrumbs with Icons</h2>
				<p class={hbrText.secondary.sm}>
					Add icons to breadcrumb items using the prefix slot for better visual hierarchy.
				</p>

				<div class="demo-container">
					<HbrBreadcrumb>
						{#each fileBreadcrumbs as item}
							<HbrBreadcrumbItem href={item.href}>
								{#snippet slotPrefix()}
									<HbrIcon asset={item.icon} size="sm" />
								{/snippet}

								{item.label}
							</HbrBreadcrumbItem>
						{/each}
					</HbrBreadcrumb>
				</div>

				{#if withIconsCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html withIconsCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Custom Separator -->
		<section class="section-separator">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Custom Separator</h2>
				<p class={hbrText.secondary.sm}>
					Customize the separator between breadcrumb items using the separator slot.
				</p>

				<div class="demo-container">
					<HbrBreadcrumb>
						{#each basicBreadcrumbs as item}
							<HbrBreadcrumbItem href={item.href}>
								{#snippet slotSeparator()}
									<HbrIcon asset={caretRight} size="sm" />
								{/snippet}
								{item.label}
							</HbrBreadcrumbItem>
						{/each}
					</HbrBreadcrumb>
				</div>

				{#if customSeparatorCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html customSeparatorCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Interactive Example -->
		<section class="section-interactive">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Interactive Navigation</h2>
				<p class={hbrText.secondary.sm}>
					Click on breadcrumb items to navigate (in a real app, these would link to actual pages).
				</p>

				<div class="demo-container">
					<HbrBreadcrumb>
						<HbrBreadcrumbItem href="/">
							{#snippet slotPrefix()}
								<HbrIcon asset={navHome} size="sm" />
							{/snippet}
							Home
						</HbrBreadcrumbItem>
						<HbrBreadcrumbItem href="/products">Products</HbrBreadcrumbItem>
						<HbrBreadcrumbItem href="/products/electronics">Electronics</HbrBreadcrumbItem>
						<HbrBreadcrumbItem href="/products/electronics/laptops">Laptops</HbrBreadcrumbItem>
						<HbrBreadcrumbItem>Gaming Laptop XYZ</HbrBreadcrumbItem>
					</HbrBreadcrumb>
				</div>
			</HbrFlexCol>
		</section>

		<!-- Usage Documentation -->
		<section class="section-usage">
			<HbrFlexCol gap="lg">
				<h2 class={hbrText.heading.lgBold}>Usage</h2>

				{#if usageCode}
					<div class="code-container">
						{@html usageCode}
					</div>
				{/if}

				<div>
					<h3 class={hbrText.heading.mdBold}>HbrBreadcrumb Props</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>slotSeparator</code>
								<span class={hbrText.secondary.sm}
									>Custom separator to display between breadcrumb items</span
								>
							</div>
						</HbrStack>
					</div>
				</div>

				<div>
					<h3 class={hbrText.heading.mdBold}>HbrBreadcrumbItem Props</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>href</code>
								<span class={hbrText.secondary.sm}
									>URL to navigate to. If omitted, renders as current page (not a link)</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>target</code>
								<span class={hbrText.secondary.sm}>Link target (_blank, _self, etc.)</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>rel</code>
								<span class={hbrText.secondary.sm}
									>Link relationship (noopener, noreferrer, etc.)</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>slotPrefix</code>
								<span class={hbrText.secondary.sm}
									>Content before the label (typically an icon)</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>slotSuffix</code>
								<span class={hbrText.secondary.sm}>Content after the label</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>slotSeparator</code>
								<span class={hbrText.secondary.sm}
									>Override separator for this specific item only</span
								>
							</div>
						</HbrStack>
					</div>
				</div>

				<div>
					<h3 class={hbrText.heading.mdBold}>Events</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>hbr-breadcrumb-change</code>
								<span class={hbrText.secondary.sm}>Emitted when a breadcrumb item is clicked</span>
							</div>
						</HbrStack>
					</div>
				</div>

				<div>
					<h3 class={hbrText.heading.mdBold}>Best Practices</h3>
					<ul class="list-disc list-inside space-y-2" style="color: var(--hbr-color-neutral-40);">
						<li>The last breadcrumb item should not have an href (represents current page)</li>
						<li>Keep breadcrumb labels short and descriptive</li>
						<li>Use consistent separator styling throughout your application</li>
						<li>Consider adding icons for visual hierarchy in deep navigation trees</li>
						<li>Ensure proper accessibility by using semantic HTML (generated by the component)</li>
					</ul>
				</div>
			</HbrFlexCol>
		</section>
	</HbrFlexCol>
</div>

<style>
	.demo-container {
		padding: var(--hbr-spacing-lg);
		background: var(--hbr-color-neutral-bg);
		border: 1px solid var(--hbr-color-neutral-border);
		border-radius: var(--hbr-border-radius-md);
	}

	.code-block {
		border: 1px solid var(--hbr-color-neutral-border);
		border-radius: var(--hbr-border-radius-md);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-neutral-bg-weak);
	}

	.code-block summary {
		cursor: pointer;
		padding: var(--hbr-spacing-xs);
	}

	.code-block summary:hover {
		color: var(--hbr-color-interact);
	}

	.code-container {
		margin-top: var(--hbr-spacing-sm);
		border-radius: var(--hbr-border-radius-sm);
		overflow: auto;
	}

	.code-container :global(pre) {
		margin: 0;
		padding: var(--hbr-spacing-md);
		border-radius: var(--hbr-border-radius-sm);
		font-size: var(--hbr-font-size-xs);
		line-height: 1.5;
	}

	.props-table {
		border: 1px solid var(--hbr-color-neutral-border);
		border-radius: var(--hbr-border-radius-md);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-neutral-bg);
		margin-top: var(--hbr-spacing-sm);
	}

	.prop-row {
		display: flex;
		gap: var(--hbr-spacing-md);
		padding: var(--hbr-spacing-xs) 0;
		border-bottom: 1px solid var(--hbr-color-neutral-border-weak);
	}

	.prop-row:last-child {
		border-bottom: none;
	}

	.prop-row code {
		min-width: 180px;
		color: var(--hbr-color-interact);
		font-weight: var(--hbr-font-weight-semibold);
	}
</style>
