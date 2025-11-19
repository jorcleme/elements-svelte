<script lang="ts">
	import { codeToHtml } from 'shiki';
	import HbrCheckboxGroup from '$lib/components/HbrCheckboxGroup.svelte';
	import HbrCheckbox from '$lib/components/HbrCheckbox.svelte';
	import HbrFlexCol from '$lib/layout/HbrFlexCol.svelte';

	let basicCode = $state('');
	let withLabelCode = $state('');
	let withHelpTextCode = $state('');
	let usageCode = $state('');

	// Basic group
	let option1 = $state(false);
	let option2 = $state(true);
	let option3 = $state(false);

	// Preferences group
	let emailNotif = $state(true);
	let smsNotif = $state(false);
	let pushNotif = $state(true);

	// Features group
	let feature1 = $state(false);
	let feature2 = $state(false);
	let feature3 = $state(false);

	// Settings group
	let darkMode = $state(true);
	let autoSave = $state(true);
	let showTips = $state(false);

	$effect(() => {
		codeToHtml(
			`<` +
				`script>
  import HbrCheckboxGroup from '$lib/components/HbrCheckboxGroup.svelte';
  import HbrCheckbox from '$lib/components/HbrCheckbox.svelte';

  let option1 = $state(false);
  let option2 = $state(true);
  let option3 = $state(false);
</` +
				`script>

<HbrCheckboxGroup>
  <HbrCheckbox checked={option1}>
    {#snippet slotLabel()}Option 1{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={option2}>
    {#snippet slotLabel()}Option 2{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={option3}>
    {#snippet slotLabel()}Option 3{/snippet}
  </HbrCheckbox>
</HbrCheckboxGroup>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			basicCode = html;
		});

		codeToHtml(
			`<HbrCheckboxGroup>
  {#snippet slotLabel()}
    Notification Preferences
  {/snippet}
  
  <HbrCheckbox checked={emailNotif}>
    {#snippet slotLabel()}Email Notifications{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={smsNotif}>
    {#snippet slotLabel()}SMS Notifications{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={pushNotif}>
    {#snippet slotLabel()}Push Notifications{/snippet}
  </HbrCheckbox>
</HbrCheckboxGroup>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			withLabelCode = html;
		});

		codeToHtml(
			`<HbrCheckboxGroup>
  {#snippet slotLabel()}
    Enable Features
  {/snippet}
  
  {#snippet slotHelpText()}
    Select the features you want to enable
  {/snippet}
  
  <HbrCheckbox checked={feature1}>
    {#snippet slotLabel()}Feature 1{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={feature2}>
    {#snippet slotLabel()}Feature 2{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={feature3}>
    {#snippet slotLabel()}Feature 3{/snippet}
  </HbrCheckbox>
</HbrCheckboxGroup>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			withHelpTextCode = html;
		});

		codeToHtml(
			`<` +
				`script lang="ts">
  import HbrCheckboxGroup from '$lib/components/HbrCheckboxGroup.svelte';
  import HbrCheckbox from '$lib/components/HbrCheckbox.svelte';
  
  let darkMode = $state(true);
  let autoSave = $state(true);
  let showTips = $state(false);
</` +
				`script>

<HbrCheckboxGroup>
  {#snippet slotLabel()}
    Application Settings
  {/snippet}
  
  {#snippet slotHelpText()}
    Customize your application experience
  {/snippet}
  
  {#snippet slotLabelSuffix()}
    <span style="color: var(--hbr-color-text-tertiary);">(Optional)</span>
  {/snippet}
  
  <HbrCheckbox checked={darkMode}>
    {#snippet slotLabel()}Dark Mode{/snippet}
    {#snippet slotDescription()}Use dark theme for the interface{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={autoSave}>
    {#snippet slotLabel()}Auto-save{/snippet}
    {#snippet slotDescription()}Automatically save changes{/snippet}
  </HbrCheckbox>
  
  <HbrCheckbox checked={showTips}>
    {#snippet slotLabel()}Show Tips{/snippet}
    {#snippet slotDescription()}Display helpful tips and tutorials{/snippet}
  </HbrCheckbox>
</HbrCheckboxGroup>`,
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
		<h1>CheckboxGroup Component</h1>
		<p>A container component for grouping related checkboxes with labels and help text.</p>
	</header>

	<!-- Basic Group -->
	<section class="section-basic">
		<h2>Basic CheckboxGroup</h2>
		<p>A simple group of checkboxes without labels.</p>

		<div class="demo-container">
			<HbrCheckboxGroup>
				<HbrCheckbox checked={option1} onhbr-change={(e) => (option1 = e.detail)}>
					{#snippet slotLabel()}
						Option 1
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={option2} onhbr-change={(e) => (option2 = e.detail)}>
					{#snippet slotLabel()}
						Option 2
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={option3} onhbr-change={(e) => (option3 = e.detail)}>
					{#snippet slotLabel()}
						Option 3
					{/snippet}
				</HbrCheckbox>
			</HbrCheckboxGroup>

			<div class="status-display">
				<p><strong>Option 1:</strong> {option1 ? 'Checked' : 'Unchecked'}</p>
				<p><strong>Option 2:</strong> {option2 ? 'Checked' : 'Unchecked'}</p>
				<p><strong>Option 3:</strong> {option3 ? 'Checked' : 'Unchecked'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html basicCode}
			</div>
		</details>
	</section>

	<!-- With Group Label -->
	<section class="section-label">
		<h2>With Group Label</h2>
		<p>Add a label to describe the group of checkboxes.</p>

		<div class="demo-container">
			<HbrCheckboxGroup>
				{#snippet slotLabel()}
					Notification Preferences
				{/snippet}

				<HbrCheckbox checked={emailNotif} onhbr-change={(e) => (emailNotif = e.detail)}>
					{#snippet slotLabel()}
						Email Notifications
					{/snippet}
					{#snippet slotDescription()}
						Receive updates via email
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={smsNotif} onhbr-change={(e) => (smsNotif = e.detail)}>
					{#snippet slotLabel()}
						SMS Notifications
					{/snippet}
					{#snippet slotDescription()}
						Receive text message alerts
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={pushNotif} onhbr-change={(e) => (pushNotif = e.detail)}>
					{#snippet slotLabel()}
						Push Notifications
					{/snippet}
					{#snippet slotDescription()}
						Receive browser push notifications
					{/snippet}
				</HbrCheckbox>
			</HbrCheckboxGroup>

			<div class="status-display">
				<p><strong>Email:</strong> {emailNotif ? 'Enabled' : 'Disabled'}</p>
				<p><strong>SMS:</strong> {smsNotif ? 'Enabled' : 'Disabled'}</p>
				<p><strong>Push:</strong> {pushNotif ? 'Enabled' : 'Disabled'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withLabelCode}
			</div>
		</details>
	</section>

	<!-- With Help Text -->
	<section class="section-helptext">
		<h2>With Help Text</h2>
		<p>Add help text to provide additional context for the group.</p>

		<div class="demo-container">
			<HbrCheckboxGroup>
				{#snippet slotLabel()}
					Enable Features
				{/snippet}

				{#snippet slotHelpText()}
					Select the features you want to enable for your account
				{/snippet}

				<HbrCheckbox checked={feature1} onhbr-change={(e) => (feature1 = e.detail)}>
					{#snippet slotLabel()}
						Advanced Analytics
					{/snippet}
					{#snippet slotDescription()}
						Access detailed analytics and reports
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={feature2} onhbr-change={(e) => (feature2 = e.detail)}>
					{#snippet slotLabel()}
						API Access
					{/snippet}
					{#snippet slotDescription()}
						Enable programmatic access via API
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={feature3} onhbr-change={(e) => (feature3 = e.detail)}>
					{#snippet slotLabel()}
						Priority Support
					{/snippet}
					{#snippet slotDescription()}
						Get faster response times for support requests
					{/snippet}
				</HbrCheckbox>
			</HbrCheckboxGroup>

			<div class="status-display">
				<p><strong>Analytics:</strong> {feature1 ? 'Enabled' : 'Disabled'}</p>
				<p><strong>API:</strong> {feature2 ? 'Enabled' : 'Disabled'}</p>
				<p><strong>Support:</strong> {feature3 ? 'Enabled' : 'Disabled'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html withHelpTextCode}
			</div>
		</details>
	</section>

	<!-- Complete Example -->
	<section class="section-complete">
		<h2>Complete Example</h2>
		<p>A fully-featured checkbox group with all available slots.</p>

		<div class="demo-container">
			<HbrCheckboxGroup>
				{#snippet slotLabel()}
					Application Settings
				{/snippet}

				{#snippet slotHelpText()}
					Customize your application experience
				{/snippet}

				{#snippet slotLabelSuffix()}
					<span style="color: var(--hbr-color-text-tertiary); font-size: var(--hbr-font-size-sm);"
						>(Optional)</span
					>
				{/snippet}

				<HbrCheckbox checked={darkMode} onhbr-change={(e) => (darkMode = e.detail)}>
					{#snippet slotLabel()}
						Dark Mode
					{/snippet}
					{#snippet slotDescription()}
						Use dark theme for the interface
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={autoSave} onhbr-change={(e) => (autoSave = e.detail)}>
					{#snippet slotLabel()}
						Auto-save
					{/snippet}
					{#snippet slotDescription()}
						Automatically save changes as you work
					{/snippet}
				</HbrCheckbox>

				<HbrCheckbox checked={showTips} onhbr-change={(e) => (showTips = e.detail)}>
					{#snippet slotLabel()}
						Show Tips
					{/snippet}
					{#snippet slotDescription()}
						Display helpful tips and tutorials
					{/snippet}
				</HbrCheckbox>
			</HbrCheckboxGroup>

			<div class="status-display">
				<p><strong>Dark Mode:</strong> {darkMode ? 'On' : 'Off'}</p>
				<p><strong>Auto-save:</strong> {autoSave ? 'On' : 'Off'}</p>
				<p><strong>Show Tips:</strong> {showTips ? 'On' : 'Off'}</p>
			</div>
		</div>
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
				<code>children</code>
				<span>The checkbox elements to group (default slot)</span>
			</div>
			<div class="prop-row">
				<code>slotLabel</code>
				<span>Label for the entire checkbox group</span>
			</div>
			<div class="prop-row">
				<code>slotHelpText</code>
				<span>Help text to provide additional context</span>
			</div>
			<div class="prop-row">
				<code>slotLabelSuffix</code>
				<span>Content to append after the group label</span>
			</div>
		</div>

		<h3>Best Practices</h3>
		<ul>
			<li>Use CheckboxGroup to organize related checkboxes together</li>
			<li>Provide a clear group label that describes the set of options</li>
			<li>Use help text to explain the purpose or impact of the selections</li>
			<li>Maintain consistent spacing between checkboxes within the group</li>
			<li>Consider using label suffixes for optional/required indicators</li>
			<li>Group checkboxes logically by category or feature area</li>
			<li>Keep the number of checkboxes in a group manageable (typically 3-7)</li>
			<li>Use individual checkbox descriptions for complex options</li>
		</ul>

		<h3>Accessibility</h3>
		<ul>
			<li>The group provides semantic structure for assistive technologies</li>
			<li>Group labels help screen readers understand the relationship between checkboxes</li>
			<li>Help text is associated with the group for context</li>
			<li>Individual checkboxes maintain their own labels and descriptions</li>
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
	}

	.code-container pre code {
		color: var(--hbr-color-text-primary);
		font-family: var(--hbr-font-mono);
		font-size: var(--hbr-font-size-sm);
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
