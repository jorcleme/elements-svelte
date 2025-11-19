<script lang="ts">
	import HbrBanner from '$lib/components/HbrBanner.svelte';
	import HbrButton from '$lib/components/HbrButton.svelte';
	import { HbrFlexCol, HbrStack } from '$lib/layout/index.js';
	import { hbrText } from '$lib/layout-classes.js';
	import { codeToHtml } from 'shiki';

	let usageCode = $state('');
	let sentimentsCode = $state('');
	let variantsCode = $state('');
	let eventsCode = $state('');

	let showBanner1 = $state(true);
	let showBanner2 = $state(true);
	let showBanner3 = $state(true);
	let eventLog = $state<string[]>([]);

	function logEvent(event: string) {
		eventLog = [...eventLog, `${new Date().toLocaleTimeString()}: ${event}`];
	}

	function resetBanners() {
		showBanner1 = true;
		showBanner2 = true;
		showBanner3 = true;
	}

	$effect(() => {
		codeToHtml(
			'<' +
				'script>\n' +
				"  import HbrBanner from '$lib/components/HbrBanner.svelte';\n" +
				'<' +
				'/script>\n\n' +
				'<HbrBanner sentiment="info" open closable>\n' +
				'  This is an informational banner message.\n' +
				'</HbrBanner>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (usageCode = code));

		codeToHtml(
			'<HbrBanner sentiment="interact" open>Interact Banner</HbrBanner>\n' +
				'<HbrBanner sentiment="success" open>Success Banner</HbrBanner>\n' +
				'<HbrBanner sentiment="info" open>Info Banner</HbrBanner>\n' +
				'<HbrBanner sentiment="warning" open>Warning Banner</HbrBanner>\n' +
				'<HbrBanner sentiment="danger" open>Danger Banner</HbrBanner>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (sentimentsCode = code));

		codeToHtml(
			'<HbrBanner sentiment="info" variant="fill" open>Fill Variant</HbrBanner>\n' +
				'<HbrBanner sentiment="info" variant="outline" open>Outline Variant</HbrBanner>\n' +
				'<HbrBanner sentiment="info" variant="plain" open>Plain Variant</HbrBanner>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (variantsCode = code));

		codeToHtml(
			'<' +
				'script>\n' +
				'  let showBanner = $state(true);\n' +
				'\n' +
				'  function handleShow() {\n' +
				"    console.log('Banner shown');\n" +
				'  }\n' +
				'\n' +
				'  function handleHide() {\n' +
				"    console.log('Banner hidden');\n" +
				'    showBanner = false;\n' +
				'  }\n' +
				'<' +
				'/script>\n\n' +
				'<HbrBanner\n' +
				'  sentiment="info"\n' +
				'  open={showBanner}\n' +
				'  closable\n' +
				'  onhbr-show={handleShow}\n' +
				'  onhbr-hide={handleHide}\n' +
				'>\n' +
				'  Banner with event handlers\n' +
				'</HbrBanner>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (eventsCode = code));
	});
</script>

<HbrFlexCol gap="xl" style="padding: 2rem; max-width: 1200px; margin: 0 auto;">
	<header>
		<h1 class={hbrText.heading.xlBold}>Banner Component</h1>
		<p class={hbrText.secondary.md}>
			Banners display important messages and notifications to users. They can be dismissible and
			support various sentiments and styles.
		</p>
	</header>

	<!-- Sentiments -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Sentiments</h2>
		<p class={hbrText.secondary.sm}>
			Banners use sentiments to convey the importance and type of message.
		</p>

		<HbrStack gap="md" style="margin-top: 1rem;">
			<HbrBanner sentiment="interact" open>
				<strong>Interact:</strong> General interactive message or prompt.
			</HbrBanner>
			<HbrBanner sentiment="success" open>
				<strong>Success:</strong> Operation completed successfully!
			</HbrBanner>
			<HbrBanner sentiment="info" open>
				<strong>Info:</strong> Here's some information you should know.
			</HbrBanner>
			<HbrBanner sentiment="warning" open>
				<strong>Warning:</strong> Please review this carefully before proceeding.
			</HbrBanner>
			<HbrBanner sentiment="danger" open>
				<strong>Danger:</strong> Critical issue that requires immediate attention.
			</HbrBanner>
		</HbrStack>

		{#if sentimentsCode}
			<div style="margin-top: 1rem;">
				{@html sentimentsCode}
			</div>
		{/if}
	</section>

	<!-- Variants -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Variants</h2>
		<p class={hbrText.secondary.sm}>
			Banners support three visual variants: fill, outline, and plain.
		</p>

		<HbrStack gap="md" style="margin-top: 1rem;">
			<HbrBanner sentiment="info" variant="fill" open>
				<strong>Fill Variant:</strong> Solid background with high contrast (default).
			</HbrBanner>
			<HbrBanner sentiment="info" variant="outline" open>
				<strong>Outline Variant:</strong> Border style with transparent background.
			</HbrBanner>
			<HbrBanner sentiment="info" variant="plain" open>
				<strong>Plain Variant:</strong> Minimal styling for subtle messages.
			</HbrBanner>
		</HbrStack>

		{#if variantsCode}
			<div style="margin-top: 1rem;">
				{@html variantsCode}
			</div>
		{/if}
	</section>

	<!-- Closable Banners -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Closable Banners</h2>
		<p class={hbrText.secondary.sm}>
			Add the closable prop to allow users to dismiss banners. Use the open prop to control
			visibility.
		</p>

		<HbrStack gap="md" style="margin-top: 1rem;">
			{#if showBanner1}
				<HbrBanner
					sentiment="info"
					open={showBanner1}
					closable
					onhbr-hide={() => {
						showBanner1 = false;
						logEvent('Banner 1 closed');
					}}
				>
					This banner can be dismissed by clicking the close button.
				</HbrBanner>
			{/if}

			{#if showBanner2}
				<HbrBanner
					sentiment="warning"
					open={showBanner2}
					closable
					onhbr-hide={() => {
						showBanner2 = false;
						logEvent('Banner 2 closed');
					}}
				>
					You can also control banner visibility programmatically.
				</HbrBanner>
			{/if}

			{#if showBanner3}
				<HbrBanner
					sentiment="success"
					open={showBanner3}
					closable
					onhbr-hide={() => {
						showBanner3 = false;
						logEvent('Banner 3 closed');
					}}
				>
					Try closing these banners and then clicking the reset button below.
				</HbrBanner>
			{/if}

			<HbrButton onclick={resetBanners} variant="fill" sentiment="interact">
				Reset Banners
			</HbrButton>
		</HbrStack>
	</section>

	<!-- Auto-hide Duration -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Auto-hide Duration</h2>
		<p class={hbrText.secondary.sm}>
			Set a duration (in milliseconds) to automatically close the banner after a specified time. The
			timer resets if the user interacts with the banner.
		</p>

		<HbrStack gap="md" style="margin-top: 1rem;">
			<HbrBanner sentiment="success" open closable duration={5000}>
				This banner will automatically close after 5 seconds (unless you interact with it).
			</HbrBanner>
			<HbrBanner sentiment="info" open closable duration={10000}>
				This one will close after 10 seconds.
			</HbrBanner>
		</HbrStack>
	</section>

	<!-- Product Banner -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Product Banner</h2>
		<p class={hbrText.secondary.sm}>
			Use the product prop for application-wide announcements and important notices.
		</p>

		<div style="margin-top: 1rem;">
			<HbrBanner sentiment="info" open product>
				<strong>New Feature:</strong> Check out our latest update! Click here to learn more.
			</HbrBanner>
		</div>
	</section>

	<!-- Events -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Event Handling</h2>
		<p class={hbrText.secondary.sm}>
			Banners emit events for show, hide, expand, collapse, and their "after" variants.
		</p>

		<HbrStack gap="md" style="margin-top: 1rem;">
			<HbrBanner
				sentiment="interact"
				open
				closable
				onhbr-show={() => logEvent('hbr-show event fired')}
				onhbr-hide={() => logEvent('hbr-hide event fired')}
				onhbr-after-show={() => logEvent('hbr-after-show event fired')}
				onhbr-after-hide={() => logEvent('hbr-after-hide event fired')}
			>
				This banner logs events. Try closing and reopening it to see the logs below.
			</HbrBanner>

			<div style="border: 1px solid #ccc; border-radius: 4px; padding: 1rem; background: #f9f9f9;">
				<h3 class={hbrText.heading.smBold}>Event Log:</h3>
				<div
					class={hbrText.mono.xs}
					style="margin-top: 0.5rem; max-height: 200px; overflow-y: auto;"
				>
					{#if eventLog.length === 0}
						<p class={hbrText.secondary.sm}>
							No events logged yet. Interact with the banner above.
						</p>
					{:else}
						{#each eventLog as log}
							<div style="padding: 2px 0;">{log}</div>
						{/each}
					{/if}
				</div>
				<HbrButton
					onclick={() => (eventLog = [])}
					variant="text"
					sentiment="neutral"
					style="margin-top: 0.5rem;"
				>
					Clear Log
				</HbrButton>
			</div>
		</HbrStack>

		{#if eventsCode}
			<div style="margin-top: 1rem;">
				{@html eventsCode}
			</div>
		{/if}
	</section>

	<!-- Usage -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Usage</h2>
		<p class={hbrText.secondary.sm}>Import and use the HbrBanner component in your Svelte files.</p>

		{#if usageCode}
			<div style="margin-top: 1rem;">
				{@html usageCode}
			</div>
		{/if}

		<div style="margin-top: 1rem;">
			<h3 class={hbrText.heading.mdBold}>Props</h3>
			<ul class={hbrText.primary.sm} style="margin-top: 0.5rem; margin-left: 1.5rem;">
				<li>
					<code>sentiment</code> - Banner type: "interact", "success", "info", "warning", "danger"
				</li>
				<li><code>variant</code> - Visual style: "fill" (default), "outline", "plain"</li>
				<li><code>open</code> - Boolean, controls visibility state</li>
				<li><code>closable</code> - Boolean, shows close button when true</li>
				<li><code>duration</code> - Number (ms), auto-hide timer duration</li>
				<li><code>product</code> - Boolean, for product-level announcements</li>
				<li><code>multiple</code> - Boolean, for displaying multiple messages</li>
				<li><code>expanded</code> - Boolean, controls multi-banner expansion state</li>
				<li><code>child</code> - Boolean, marks as child banner in multi-banner setup</li>
			</ul>

			<h3 class={hbrText.heading.mdBold} style="margin-top: 1rem;">Events</h3>
			<ul class={hbrText.primary.sm} style="margin-top: 0.5rem; margin-left: 1.5rem;">
				<li><code>hbr-show</code> - Fired when banner starts to show</li>
				<li><code>hbr-after-show</code> - Fired after show animation completes</li>
				<li><code>hbr-hide</code> - Fired when banner starts to hide</li>
				<li><code>hbr-after-hide</code> - Fired after hide animation completes</li>
				<li><code>hbr-expand</code> - Fired when multi-banner expands</li>
				<li><code>hbr-after-expand</code> - Fired after expand animation completes</li>
				<li><code>hbr-collapse</code> - Fired when multi-banner collapses</li>
				<li><code>hbr-after-collapse</code> - Fired after collapse animation completes</li>
			</ul>

			<h3 class={hbrText.heading.mdBold} style="margin-top: 1rem;">Methods</h3>
			<ul class={hbrText.primary.sm} style="margin-top: 0.5rem; margin-left: 1.5rem;">
				<li><code>show()</code> - Programmatically show the banner</li>
				<li><code>hide()</code> - Programmatically hide the banner</li>
				<li><code>expand()</code> - Expand multi-banner</li>
				<li><code>collapse()</code> - Collapse multi-banner</li>
				<li><code>toast()</code> - Display as toast notification</li>
			</ul>
		</div>
	</section>
</HbrFlexCol>
