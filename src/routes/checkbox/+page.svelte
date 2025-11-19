<script lang="ts">
	import { codeToHtml } from 'shiki';
	import HbrCheckbox from '$lib/components/HbrCheckbox.svelte';
	import HbrFlexCol from '$lib/layout/HbrFlexCol.svelte';
	import HbrFlexRow from '$lib/layout/HbrFlexRow.svelte';

	let basicCode = $state('');
	let withLabelCode = $state('');
	let withDescriptionCode = $state('');
	let disabledCode = $state('');
	let usageCode = $state('');

	let basicChecked = $state(false);
	let withLabelChecked = $state(false);
	let withDescChecked = $state(true);
	let newsletterChecked = $state(false);
	let termsChecked = $state(false);
	let updatesChecked = $state(false);

	function handleBasicChange(event: CustomEvent) {
		basicChecked = event.detail;
		console.log('Basic checkbox changed:', event.detail);
	}

	function handleLabelChange(event: CustomEvent) {
		withLabelChecked = event.detail;
		console.log('Label checkbox changed:', event.detail);
	}

	function handleDescChange(event: CustomEvent) {
		withDescChecked = event.detail;
		console.log('Description checkbox changed:', event.detail);
	}

	function handleNewsletterChange(event: CustomEvent) {
		newsletterChecked = event.detail;
	}

	function handleTermsChange(event: CustomEvent) {
		termsChecked = event.detail;
	}

	function handleUpdatesChange(event: CustomEvent) {
		updatesChecked = event.detail;
	}

	$effect(() => {
		codeToHtml(
			`<` +
				`script>
  import HbrCheckbox from '$lib/components/HbrCheckbox.svelte';

  let checked = $state(false);

  function handleChange(event) {
    checked = event.detail;
  }
</` +
				`script>

<HbrCheckbox
  checked={checked}
  onhbr-change={handleChange}
/>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			basicCode = html;
		});

		codeToHtml(
			`<HbrCheckbox
  checked={checked}
  onhbr-change={handleChange}
>
  {#snippet slotLabel()}
    Accept terms and conditions
  {/snippet}
</HbrCheckbox>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			withLabelCode = html;
		});

		codeToHtml(
			`<HbrCheckbox
  checked={checked}
  onhbr-change={handleChange}
>
  {#snippet slotLabel()}
    Enable notifications
  {/snippet}
  {#snippet slotDescription()}
    Receive updates about your account activity
  {/snippet}
</HbrCheckbox>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			withDescriptionCode = html;
		});

		codeToHtml(
			`<HbrCheckbox
  checked={true}
  disabled
>
  {#snippet slotLabel()}
    This option is disabled
  {/snippet}
</HbrCheckbox>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			disabledCode = html;
		});

		codeToHtml(
			`<` +
				`script lang="ts">
  import HbrCheckbox from '$lib/components/HbrCheckbox.svelte';
  
  let checked = $state(false);
  
  function handleChange(event: CustomEvent) {
    checked = event.detail;
  }
  
  function handleFocus(event: CustomEvent) {
    console.log('Checkbox focused');
  }
  
  function handleBlur(event: CustomEvent) {
    console.log('Checkbox blurred');
  }
</` +
				`script>

<HbrCheckbox
  checked={checked}
  onhbr-change={handleChange}
  onhbr-focus={handleFocus}
  onhbr-blur={handleBlur}
>
  {#snippet slotLabel()}
    I agree to the terms
  {/snippet}
  {#snippet slotHelpText()}
    Please read our terms and conditions
  {/snippet}
</HbrCheckbox>`,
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
		<h1>Checkbox Component</h1>
		<p>
			A checkbox component for selecting binary options with support for labels, descriptions, and
			help text.
		</p>
	</header>

	<!-- Basic Checkbox -->
	<section class="section-basic">
		<h2>Basic Checkbox</h2>
		<p>A simple checkbox for binary selection.</p>

		<div class="demo-container">
			<HbrCheckbox checked={basicChecked} onhbr-change={handleBasicChange} />

			<div class="status-display">
				<p><strong>Checked:</strong> {basicChecked ? 'Yes' : 'No'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html basicCode}
			</div>
		</details>
	</section>

	<!-- With Label -->
	<section class="section-label">
		<h2>With Label</h2>
		<p>Add a label to provide context for the checkbox.</p>

		<div class="demo-container">
			<HbrCheckbox checked={withLabelChecked} onhbr-change={handleLabelChange}>
				{#snippet slotLabel()}
					Accept terms and conditions
				{/snippet}
			</HbrCheckbox>

			<div class="status-display">
				<p><strong>Checked:</strong> {withLabelChecked ? 'Yes' : 'No'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withLabelCode}
			</div>
		</details>
	</section>

	<!-- With Description -->
	<section class="section-description">
		<h2>With Description</h2>
		<p>Add a description to provide additional context.</p>

		<div class="demo-container">
			<HbrCheckbox checked={withDescChecked} onhbr-change={handleDescChange}>
				{#snippet slotLabel()}
					Enable notifications
				{/snippet}
				{#snippet slotDescription()}
					Receive updates about your account activity
				{/snippet}
			</HbrCheckbox>

			<div class="status-display">
				<p><strong>Checked:</strong> {withDescChecked ? 'Yes' : 'No'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withDescriptionCode}
			</div>
		</details>
	</section>

	<!-- Disabled State -->
	<section class="section-disabled">
		<h2>Disabled State</h2>
		<p>Disable the checkbox to prevent user interaction.</p>

		<div class="demo-container">
			<HbrFlexCol gap="md">
				<HbrCheckbox checked={false} disabled>
					{#snippet slotLabel()}
						Disabled unchecked
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={true} disabled>
					{#snippet slotLabel()}
						Disabled checked
					{/snippet}
				</HbrCheckbox>
			</HbrFlexCol>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html disabledCode}
			</div>
		</details>
	</section>

	<!-- Form Example -->
	<section class="section-form">
		<h2>Form Example</h2>
		<p>Multiple checkboxes in a form layout.</p>

		<div class="demo-container">
			<HbrFlexCol gap="lg">
				<HbrCheckbox checked={newsletterChecked} onhbr-change={handleNewsletterChange}>
					{#snippet slotLabel()}
						Subscribe to newsletter
					{/snippet}
					{#snippet slotDescription()}
						Get weekly updates about new features and products
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={termsChecked} onhbr-change={handleTermsChange}>
					{#snippet slotLabel()}
						I agree to the terms and conditions
					{/snippet}
					{#snippet slotHelpText()}
						Required field
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={updatesChecked} onhbr-change={handleUpdatesChange}>
					{#snippet slotLabel()}
						Receive product updates
					{/snippet}
					{#snippet slotDescription()}
						Stay informed about product improvements and updates
					{/snippet}
				</HbrCheckbox>
			</HbrFlexCol>

			<div class="status-display">
				<p><strong>Newsletter:</strong> {newsletterChecked ? 'Yes' : 'No'}</p>
				<p><strong>Terms Accepted:</strong> {termsChecked ? 'Yes' : 'No'}</p>
				<p><strong>Updates:</strong> {updatesChecked ? 'Yes' : 'No'}</p>
			</div>
		</div>
	</section>

	<!-- Usage Section -->
	<section class="section-usage">
		<h2>Usage</h2>

		<div class="code-container">
			{@html usageCode}
		</div>

		<h3>Props</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>checked</code>
				<span>Whether the checkbox is checked (default: false)</span>
			</div>
			<div class="prop-row">
				<code>disabled</code>
				<span>Disable the checkbox (default: false)</span>
			</div>
			<div class="prop-row">
				<code>indeterminate</code>
				<span>Show indeterminate state (default: false)</span>
			</div>
			<div class="prop-row">
				<code>value</code>
				<span>Value of the checkbox for form submission</span>
			</div>
			<div class="prop-row">
				<code>name</code>
				<span>Name attribute for form submission</span>
			</div>
		</div>

		<h3>Events</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>hbr-change</code>
				<span>Fired when the checked state changes. Event detail contains the checked value.</span>
			</div>
			<div class="prop-row">
				<code>hbr-focus</code>
				<span>Fired when the checkbox receives focus.</span>
			</div>
			<div class="prop-row">
				<code>hbr-blur</code>
				<span>Fired when the checkbox loses focus.</span>
			</div>
			<div class="prop-row">
				<code>hbr-click</code>
				<span>Fired when the checkbox is clicked.</span>
			</div>
		</div>

		<h3>Slots</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>slotLabel</code>
				<span>The label content for the checkbox</span>
			</div>
			<div class="prop-row">
				<code>slotDescription</code>
				<span>Additional description text below the label</span>
			</div>
			<div class="prop-row">
				<code>slotHelpText</code>
				<span>Help text for additional context</span>
			</div>
			<div class="prop-row">
				<code>slotLabelSuffix</code>
				<span>Content to append after the label</span>
			</div>
		</div>

		<h3>Best Practices</h3>
		<ul>
			<li>Always provide a label for accessibility</li>
			<li>Use descriptions to provide additional context when needed</li>
			<li>Group related checkboxes using CheckboxGroup</li>
			<li>Use help text for required fields or validation hints</li>
			<li>Consider the indeterminate state for parent checkboxes in hierarchies</li>
			<li>Ensure sufficient spacing between multiple checkboxes</li>
			<li>Provide clear feedback for disabled states</li>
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
	}

	.status-display {
		margin-top: var(--hbr-spacing-lg);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-surface-primary);
		border-radius: var(--hbr-border-radius-md);
		border: 1px solid var(--hbr-color-border);
	}

	.status-display p {
		margin: var(--hbr-spacing-xs) 0;
		color: var(--hbr-color-text-primary);
		font-family: var(--hbr-font-mono);
		font-size: var(--hbr-font-size-sm);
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
		padding: 8px;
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
