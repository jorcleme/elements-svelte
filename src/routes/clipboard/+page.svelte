<script lang="ts">
	import { codeToHtml } from 'shiki';
	import HbrClipboard from '$lib/components/HbrClipboard.svelte';
	import HbrFlexCol from '$lib/layout/HbrFlexCol.svelte';
	import HbrFlexRow from '$lib/layout/HbrFlexRow.svelte';

	let basicCode = $state('');
	let textAreaCode = $state('');
	let codeBlockCode = $state('');
	let usageCode = $state('');

	let copyMessage = $state('');
	let pasteMessage = $state('');
	let textAreaContent = $state('Edit this text and copy it!');
	let codeContent = $state(`function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));`);

	let lastCopied = $state('');
	let lastPasted = $state('');

	function handleCopy(event: CustomEvent) {
		const content = event.detail.text || 'Unknown content';
		copyMessage = `Copied to clipboard!`;
		lastCopied = content.substring(0, 50) + (content.length > 50 ? '...' : '');
		console.log('Copied:', event.detail);

		setTimeout(() => {
			copyMessage = '';
		}, 3000);
	}

	function handlePaste(event: CustomEvent) {
		pasteMessage = `Pasted from clipboard!`;
		lastPasted =
			event.detail.text?.substring(0, 50) + (event.detail.text?.length > 50 ? '...' : '');
		console.log('Pasted:', event.detail);

		setTimeout(() => {
			pasteMessage = '';
		}, 3000);
	}

	$effect(() => {
		codeToHtml(
			`<` +
				`script>
  import HbrClipboard from '$lib/components/HbrClipboard.svelte';

  function handleCopy(event) {
    console.log('Copied:', event.detail.text);
  }
</` +
				`script>

<HbrClipboard oncopyRegion={handleCopy}>
  <div style="padding: 1rem; background: #f5f5f5; border-radius: 4px;">
    This text can be copied to clipboard
  </div>
</HbrClipboard>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			basicCode = html;
		});

		codeToHtml(
			`<` +
				`script>
  let content = $state('Edit this text and copy it!');
  
  function handleCopy(event) {
    console.log('Copied:', event.detail.text);
  }
</` +
				`script>

<HbrClipboard oncopyRegion={handleCopy}>
  <textarea
    bind:value={content}
    style="width: 100%; min-height: 100px; padding: 0.5rem;"
  />
</HbrClipboard>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			textAreaCode = html;
		});

		codeToHtml(
			`<HbrClipboard oncopyRegion={handleCopy}>
  <pre style="background: #1e1e1e; color: #d4d4d4; padding: 1rem; border-radius: 4px; overflow-x: auto;">
    <code>{codeContent}</code>
  </pre>
</HbrClipboard>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			codeBlockCode = html;
		});

		codeToHtml(
			`<` +
				`script lang="ts">
  import HbrClipboard from '$lib/components/HbrClipboard.svelte';
  
  function handleCopy(event: CustomEvent) {
    console.log('Copied to clipboard:', event.detail.text);
    // Show success notification
  }
  
  function handlePaste(event: CustomEvent) {
    console.log('Pasted from clipboard:', event.detail.text);
    // Handle pasted content
  }
</` +
				`script>

<HbrClipboard
  oncopyRegion={handleCopy}
  onpasteRegion={handlePaste}
>
  <div class="content">
    Content that can be copied or receive pasted content
  </div>
</HbrClipboard>`,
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
		<h1>Clipboard Component</h1>
		<p>
			A clipboard component that provides copy and paste functionality for wrapped content with
			event notifications.
		</p>
	</header>

	<!-- Basic Clipboard -->
	<section class="section-basic">
		<h2>Basic Clipboard</h2>
		<p>Wrap any content to make it copyable. Click the text to copy it to clipboard.</p>

		<div class="demo-container">
			<HbrClipboard oncopyRegion={handleCopy}>
				<div class="copyable-content">
					<p>Click this text to copy it to your clipboard!</p>
					<p style="font-size: var(--hbr-font-size-sm); color: var(--hbr-color-text-secondary);">
						(Click anywhere in this box)
					</p>
				</div>
			</HbrClipboard>

			{#if copyMessage}
				<div class="success-message">
					✓ {copyMessage}
				</div>
			{/if}

			{#if lastCopied}
				<div class="status-display">
					<p><strong>Last Copied:</strong> {lastCopied}</p>
				</div>
			{/if}
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html basicCode}
			</div>
		</details>
	</section>

	<!-- Text Area -->
	<section class="section-textarea">
		<h2>Text Area with Clipboard</h2>
		<p>Make editable content copyable by wrapping it in the clipboard component.</p>

		<div class="demo-container">
			<HbrClipboard oncopyRegion={handleCopy}>
				<textarea
					bind:value={textAreaContent}
					style="width: 100%; min-height: 120px; padding: var(--hbr-spacing-md); font-family: var(--hbr-font-sans); font-size: var(--hbr-font-size-md); border: 1px solid var(--hbr-color-border); border-radius: var(--hbr-border-radius-md); resize: vertical;"
					placeholder="Type or paste content here..."
				/>
			</HbrClipboard>

			{#if copyMessage}
				<div class="success-message">
					✓ {copyMessage}
				</div>
			{/if}
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html textAreaCode}
			</div>
		</details>
	</section>

	<!-- Code Block -->
	<section class="section-code">
		<h2>Code Block with Clipboard</h2>
		<p>Perfect for making code snippets copyable.</p>

		<div class="demo-container">
			<HbrClipboard oncopyRegion={handleCopy}>
				<pre
					style="background: #1e1e1e; color: #d4d4d4; padding: var(--hbr-spacing-md); border-radius: var(--hbr-border-radius-md); overflow-x: auto; margin: 0; cursor: pointer;"><code
						>{codeContent}</code
					></pre>
			</HbrClipboard>

			{#if copyMessage}
				<div class="success-message">
					✓ {copyMessage}
				</div>
			{/if}
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html codeBlockCode}
			</div>
		</details>
	</section>

	<!-- With Paste Support -->
	<section class="section-paste">
		<h2>Copy and Paste Support</h2>
		<p>Handle both copy and paste events on the same element.</p>

		<div class="demo-container">
			<HbrClipboard oncopyRegion={handleCopy} onpasteRegion={handlePaste}>
				<div class="interactive-content">
					<p><strong>Click to copy</strong> this content to clipboard.</p>
					<p style="margin-top: var(--hbr-spacing-md);">
						You can also <strong>paste</strong> content here by clicking and using Ctrl+V (Cmd+V on Mac).
					</p>
				</div>
			</HbrClipboard>

			{#if copyMessage || pasteMessage}
				<div class="success-message">
					✓ {copyMessage || pasteMessage}
				</div>
			{/if}

			<div class="status-display">
				{#if lastCopied}
					<p><strong>Last Copied:</strong> {lastCopied}</p>
				{/if}
				{#if lastPasted}
					<p><strong>Last Pasted:</strong> {lastPasted}</p>
				{/if}
			</div>
		</div>
	</section>

	<!-- Usage Section -->
	<section class="section-usage">
		<h2>Usage</h2>

		<div class="code-container">
			{@html usageCode}
		</div>

		<h3>Events</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>copyRegion</code>
				<span
					>Fired when content is copied to clipboard. Event detail contains the copied text and
					related information.</span
				>
			</div>
			<div class="prop-row">
				<code>pasteRegion</code>
				<span
					>Fired when content is pasted from clipboard. Event detail contains the pasted text and
					related information.</span
				>
			</div>
		</div>

		<h3>Slots</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>children</code>
				<span
					>The content to wrap with clipboard functionality. Can be text, form inputs, code blocks,
					or any HTML content.</span
				>
			</div>
		</div>

		<h3>Event Detail</h3>
		<p>Both copy and paste events provide detailed information:</p>
		<div class="code-container">
			<pre><code
					>{`{
  text: string;        // The copied/pasted text content
  html?: string;       // HTML content if available
  timestamp: number;   // When the action occurred
  // Additional metadata may be included
}`}</code
				></pre>
		</div>

		<h3>Best Practices</h3>
		<ul>
			<li>Provide visual feedback when content is copied (e.g., success message or tooltip)</li>
			<li>Use appropriate cursor styling to indicate copyable content</li>
			<li>Consider adding a copy button for explicit user action</li>
			<li>Handle copy errors gracefully (e.g., if clipboard access is denied)</li>
			<li>For code blocks, preserve formatting and indentation</li>
			<li>Consider showing what was copied in a confirmation message</li>
			<li>Be mindful of sensitive data when implementing clipboard functionality</li>
			<li>Test clipboard functionality across different browsers and devices</li>
		</ul>

		<h3>Browser Support</h3>
		<ul>
			<li>Modern browsers support the Clipboard API for secure copy/paste operations</li>
			<li>HTTPS is required for clipboard access in most browsers</li>
			<li>Some browsers may require user permission for clipboard access</li>
			<li>Fallback mechanisms may be needed for older browser support</li>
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

	.copyable-content {
		padding: var(--hbr-spacing-xl);
		background: var(--hbr-color-surface-primary);
		border: 2px dashed var(--hbr-color-border);
		border-radius: var(--hbr-border-radius-md);
		cursor: pointer;
		text-align: center;
		transition: all 0.2s ease;
	}

	.copyable-content:hover {
		border-color: var(--hbr-color-primary);
		background: var(--hbr-color-surface-tertiary);
	}

	.interactive-content {
		padding: var(--hbr-spacing-xl);
		background: var(--hbr-color-surface-primary);
		border: 2px solid var(--hbr-color-border);
		border-radius: var(--hbr-border-radius-md);
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.interactive-content:hover {
		border-color: var(--hbr-color-primary);
		background: var(--hbr-color-surface-tertiary);
	}

	.success-message {
		margin-top: var(--hbr-spacing-md);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-success-bg, #d4edda);
		color: var(--hbr-color-success-text, #155724);
		border: 1px solid var(--hbr-color-success-border, #c3e6cb);
		border-radius: var(--hbr-border-radius-md);
		font-weight: 500;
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
