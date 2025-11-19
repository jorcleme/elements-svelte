<script lang="ts">
	import HbrAccordion from '$lib/components/HbrAccordion.svelte';
	import HbrIcon from '$lib/components/HbrIcon.svelte';
	import { HbrFlexCol, HbrStack } from '$lib/layout/index.js';
	import { hbrText } from '$lib/layout-classes.js';

	let expandedAccordions = $state<Record<string, boolean>>({
		basic1: false,
		basic2: false,
		basic3: false,
		custom1: false,
		custom2: false
	});

	function handleShow(id: string) {
		expandedAccordions[id] = true;
	}

	function handleHide(id: string) {
		expandedAccordions[id] = false;
	}
</script>

<HbrFlexCol gap="xl" style="padding: 2rem; max-width: 1200px; margin: 0 auto;">
	<header>
		<h1 class={hbrText.heading.xlBold}>Accordion Component</h1>
		<p class={hbrText.secondary.md}>
			Collapsible content panels for organizing information in a compact, hierarchical way.
		</p>
	</header>

	<!-- Basic Accordion -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Basic Accordion</h2>
		<p class={hbrText.secondary.sm} style="margin-bottom: 1rem;">
			Simple accordion with text labels and content.
		</p>

		<HbrStack gap="sm">
			<HbrAccordion
				label="What is Harbor Elements?"
				onhbr-show={() => handleShow('basic1')}
				onhbr-hide={() => handleHide('basic1')}
			>
				<p class={hbrText.primary.sm}>
					Harbor Elements is a comprehensive UI component library built with Stencil, providing a
					rich set of web components that work across all modern frameworks including React, Vue,
					Angular, and Svelte.
				</p>
			</HbrAccordion>

			<HbrAccordion
				label="How do I install it?"
				onhbr-show={() => handleShow('basic2')}
				onhbr-hide={() => handleHide('basic2')}
			>
				<p class={hbrText.primary.sm} style="margin-bottom: 0.5rem;">Install via npm:</p>
				<pre
					class={hbrText.mono.sm}
					style="padding: 1rem; background: var(--hbr-color-surface-tertiary); border-radius: 4px;">npm install @harbor/elements</pre>
			</HbrAccordion>

			<HbrAccordion
				label="What browsers are supported?"
				onhbr-show={() => handleShow('basic3')}
				onhbr-hide={() => handleHide('basic3')}
			>
				<ul class={hbrText.primary.sm} style="padding-left: 1.5rem;">
					<li>Chrome (latest 2 versions)</li>
					<li>Firefox (latest 2 versions)</li>
					<li>Safari (latest 2 versions)</li>
					<li>Edge (latest 2 versions)</li>
				</ul>
			</HbrAccordion>
		</HbrStack>
	</section>

	<!-- Accordion with Custom Labels -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Custom Labels with Icons</h2>
		<p class={hbrText.secondary.sm} style="margin-bottom: 1rem;">
			Use the label slot for more complex headers with icons or custom styling.
		</p>

		<HbrStack gap="sm">
			<HbrAccordion
				onhbr-show={() => handleShow('custom1')}
				onhbr-hide={() => handleHide('custom1')}
			>
				{#snippet slotLabel()}
					<div style="display: flex; align-items: center; gap: 0.5rem;">
						<HbrIcon name="gear-six" size="sm"></HbrIcon>
						<span class={hbrText.primary.mdSemibold}>Configuration Options</span>
					</div>
				{/snippet}
				<p class={hbrText.primary.sm}>
					Configure your application with various settings including theme, language, and
					preferences.
				</p>
			</HbrAccordion>

			<HbrAccordion
				onhbr-show={() => handleShow('custom2')}
				onhbr-hide={() => handleHide('custom2')}
			>
				{#snippet slotLabel()}
					<div style="display: flex; align-items: center; gap: 0.5rem;">
						<HbrIcon sentiment="info" name="info"></HbrIcon>
						<span class={hbrText.primary.mdSemibold}>Additional Information</span>
					</div>
				{/snippet}
				<div>
					<p class={hbrText.primary.sm} style="margin-bottom: 0.75rem;">
						Here's some additional information about using custom labels:
					</p>
					<ul class={hbrText.primary.sm} style="padding-left: 1.5rem;">
						<li>You can use any content in the label slot</li>
						<li>Icons help with visual hierarchy</li>
						<li>Custom styling is fully supported</li>
					</ul>
				</div>
			</HbrAccordion>
		</HbrStack>
	</section>

	<!-- Initially Open Accordion -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Initially Open</h2>
		<p class={hbrText.secondary.sm} style="margin-bottom: 1rem;">
			Use the <code class={hbrText.mono.xs}>open</code> attribute to have an accordion expanded by default.
		</p>

		<HbrAccordion label="Already Expanded" open>
			<p class={hbrText.primary.sm}>
				This accordion starts in the expanded state. Users can still collapse it by clicking the
				header.
			</p>
		</HbrAccordion>
	</section>

	<!-- Disabled Accordion -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Disabled State</h2>
		<p class={hbrText.secondary.sm} style="margin-bottom: 1rem;">
			Disabled accordions cannot be interacted with.
		</p>

		<HbrAccordion label="Disabled Accordion" disabled>
			<p class={hbrText.primary.sm}>This content is not accessible.</p>
		</HbrAccordion>
	</section>

	<!-- Events -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Events</h2>
		<p class={hbrText.secondary.sm} style="margin-bottom: 1rem;">
			Accordions emit events when they're shown or hidden. Check the console for logs.
		</p>

		<HbrStack gap="sm">
			<HbrAccordion
				label="Event Example 1"
				onhbr-show={(e) => console.log('Accordion shown:', e)}
				onhbr-hide={(e) => console.log('Accordion hidden:', e)}
				onhbr-after-show={(e) => console.log('After show animation:', e)}
				onhbr-after-hide={(e) => console.log('After hide animation:', e)}
			>
				<p class={hbrText.primary.sm}>Open your browser console to see event logs.</p>
			</HbrAccordion>

			<HbrAccordion
				label="Event Example 2"
				onhbr-header-click={(e) => console.log('Header clicked:', e)}
			>
				<p class={hbrText.primary.sm}>The header click event fires before the show/hide events.</p>
			</HbrAccordion>
		</HbrStack>
	</section>

	<!-- State Display -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Current State</h2>
		<div style="padding: 1rem; background: var(--hbr-color-surface-secondary); border-radius: 4px;">
			<p class={hbrText.primary.smBold} style="margin-bottom: 0.5rem;">Expanded Accordions:</p>
			<pre class={hbrText.mono.xs}>{JSON.stringify(expandedAccordions, null, 2)}</pre>
		</div>
	</section>
</HbrFlexCol>

<style>
	section {
		margin-bottom: 3rem;
	}
</style>
