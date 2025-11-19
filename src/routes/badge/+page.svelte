<script lang="ts">
	import HbrBase from '$lib/components/HbrBase.svelte';
	import HbrBadge from '$lib/components/HbrBadge.svelte';
	import HbrIcon from '$lib/components/HbrIcon.svelte';
	import { HbrFlexCol, HbrFlexRow, HbrStack } from '$lib/layout/index.js';
	import { hbrText } from '$lib/layout-classes.js';
	import { codeToHtml } from 'shiki';

	let usageCode = $state('');
	let sentimentsCode = $state('');
	let sizesCode = $state('');
	let variantsCode = $state('');

	$effect(() => {
		codeToHtml(
			'<' +
				'script>\n' +
				"  import HbrBadge from '$lib/components/HbrBadge.svelte';\n" +
				'<' +
				'/script>\n\n' +
				'<HbrBadge sentiment="success" size="medium">\n' +
				'  Active\n' +
				'</HbrBadge>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (usageCode = code));

		codeToHtml(
			'<HbrBadge sentiment="interact">Interact</HbrBadge>\n' +
				'<HbrBadge sentiment="success">Success</HbrBadge>\n' +
				'<HbrBadge sentiment="neutral">Neutral</HbrBadge>\n' +
				'<HbrBadge sentiment="info">Info</HbrBadge>\n' +
				'<HbrBadge sentiment="warning">Warning</HbrBadge>\n' +
				'<HbrBadge sentiment="danger">Danger</HbrBadge>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (sentimentsCode = code));

		codeToHtml(
			'<HbrBadge size="small">Small</HbrBadge>\n' +
				'<HbrBadge size="medium">Medium</HbrBadge>\n' +
				'<HbrBadge size="large">Large</HbrBadge>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (sizesCode = code));

		codeToHtml(
			'<HbrBadge pill>Pill Badge</HbrBadge>\n' +
				'<HbrBadge square>Square</HbrBadge>\n' +
				'<HbrBadge dot>With Dot</HbrBadge>\n' +
				'<HbrBadge pulse sentiment="danger">Pulsing</HbrBadge>\n' +
				'<HbrBadge inline>Inline</HbrBadge>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (variantsCode = code));
	});
</script>

<HbrFlexCol gap="xl" style="padding: 2rem; max-width: 1200px; margin: 0 auto;">
	<header>
		<h1 class={hbrText.heading.xlBold}>Badge Component</h1>
		<p class={hbrText.secondary.md}>
			Badges are indicators to draw attention, display statuses or counts. They are placed in close
			proximity to other elements they are paired with.
		</p>
	</header>

	<!-- Sentiments -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Sentiments</h2>
		<p class={hbrText.secondary.sm}>
			Badges come in different sentiments to convey meaning and status.
		</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center; flex-wrap: wrap;">
			<HbrBadge sentiment="interact">Interact</HbrBadge>
			<HbrBadge sentiment="success">Success</HbrBadge>
			<HbrBadge sentiment="neutral">Neutral</HbrBadge>
			<HbrBadge sentiment="info">Info</HbrBadge>
			<HbrBadge sentiment="warning">Warning</HbrBadge>
			<HbrBadge sentiment="danger">Danger</HbrBadge>
		</HbrFlexRow>

		{#if sentimentsCode}
			<div style="margin-top: 1rem;">
				{@html sentimentsCode}
			</div>
		{/if}
	</section>

	<!-- Sizes -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Sizes</h2>
		<p class={hbrText.secondary.sm}>Badges are available in small, medium, and large sizes.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center;">
			<HbrBadge size="small" sentiment="info">Small</HbrBadge>
			<HbrBadge size="medium" sentiment="info">Medium</HbrBadge>
			<HbrBadge size="large" sentiment="info">Large</HbrBadge>
		</HbrFlexRow>

		{#if sizesCode}
			<div style="margin-top: 1rem;">
				{@html sizesCode}
			</div>
		{/if}
	</section>

	<!-- Pill Badges -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Pill Badges</h2>
		<p class={hbrText.secondary.sm}>Add the pill prop for rounded edges.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center; flex-wrap: wrap;">
			<HbrBadge pill sentiment="interact">Interact</HbrBadge>
			<HbrBadge pill sentiment="success">Success</HbrBadge>
			<HbrBadge pill sentiment="neutral">Neutral</HbrBadge>
			<HbrBadge pill sentiment="info">Info</HbrBadge>
			<HbrBadge pill sentiment="warning">Warning</HbrBadge>
			<HbrBadge pill sentiment="danger">Danger</HbrBadge>
		</HbrFlexRow>
	</section>

	<!-- Square Badges -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Square Badges</h2>
		<p class={hbrText.secondary.sm}>Use square badges for counts or compact indicators.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center; flex-wrap: wrap;">
			<HbrBadge square sentiment="danger">1</HbrBadge>
			<HbrBadge square sentiment="warning">5</HbrBadge>
			<HbrBadge square sentiment="info">12</HbrBadge>
			<HbrBadge square sentiment="success">99+</HbrBadge>
		</HbrFlexRow>
	</section>

	<!-- Dot Indicator -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Dot Indicator</h2>
		<p class={hbrText.secondary.sm}>Add a small dot to the top-right corner of the badge.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; position: relative;">
			<HbrBase>
				<HbrBadge
					style="position: absolute; top: 0; right: 0; transform: translateY(-50%) translateX(50%);"
					sentiment="info">99</HbrBadge
				>
			</HbrBase>

			<HbrBadge style="padding: 6px;" dot sentiment="success">99</HbrBadge>
			<HbrBadge dot sentiment="danger">16</HbrBadge>
		</HbrFlexRow>
	</section>

	<!-- Pulse Animation -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Pulse Animation</h2>
		<p class={hbrText.secondary.sm}>Make badges pulsate to draw attention.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center; flex-wrap: wrap;">
			<HbrBadge pulse sentiment="danger">Live</HbrBadge>
			<HbrBadge pulse sentiment="warning">Attention Needed</HbrBadge>
			<HbrBadge pulse sentiment="info">New</HbrBadge>
		</HbrFlexRow>
	</section>

	<!-- Inline Badges -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Inline Badges</h2>
		<p class={hbrText.secondary.sm}>
			Display badges inline with text content using the inline prop.
		</p>

		<div style="margin-top: 1rem;">
			<p class={hbrText.primary.md}>
				Check your inbox <HbrBadge inline sentiment="danger" size="small">3</HbrBadge> for new messages.
			</p>
			<p class={hbrText.primary.md}>
				You have <HbrBadge inline sentiment="success" size="small">5</HbrBadge> completed tasks.
			</p>
			<p class={hbrText.primary.md}>
				System status: <HbrBadge inline sentiment="success">Online</HbrBadge>
			</p>
		</div>
	</section>

	<!-- Disabled State -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Disabled State</h2>
		<p class={hbrText.secondary.sm}>Badges can be disabled to indicate inactive status.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center; flex-wrap: wrap;">
			<HbrBadge disabled sentiment="interact">Disabled</HbrBadge>
			<HbrBadge disabled sentiment="success">Success</HbrBadge>
			<HbrBadge disabled sentiment="danger">Danger</HbrBadge>
		</HbrFlexRow>
	</section>

	<!-- Combinations -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Combinations</h2>
		<p class={hbrText.secondary.sm}>Combine different props for custom badge styles.</p>

		<HbrStack gap="lg" style="margin-top: 1rem;">
			<HbrFlexRow gap="md" style="align-items: center; flex-wrap: wrap;">
				<span class={hbrText.secondary.sm}>Pill + Dot:</span>
				<HbrBadge pill dot sentiment="info">New Feature</HbrBadge>
			</HbrFlexRow>

			<HbrFlexRow gap="md" style="align-items: center; flex-wrap: wrap;">
				<span class={hbrText.secondary.sm}>Square + Pulse:</span>
				<HbrBadge square pulse sentiment="danger">!</HbrBadge>
			</HbrFlexRow>

			<HbrFlexRow gap="md" style="align-items: center; flex-wrap: wrap;">
				<span class={hbrText.secondary.sm}>Large + Pill + Pulse:</span>
				<HbrBadge size="large" pill pulse sentiment="warning">Urgent</HbrBadge>
			</HbrFlexRow>

			<HbrFlexRow gap="md" style="align-items: center; flex-wrap: wrap;">
				<span class={hbrText.secondary.sm}>Small + Inline:</span>
				<span class={hbrText.primary.md}>
					Status: <HbrBadge inline size="small" sentiment="success">Active</HbrBadge>
				</span>
			</HbrFlexRow>
		</HbrStack>
	</section>

	<!-- With Icons -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Badges with Icons</h2>
		<p class={hbrText.secondary.sm}>Combine badges with icons for enhanced visual communication.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center; flex-wrap: wrap;">
			<HbrBadge sentiment="success">
				<HbrIcon name="check" size="small" style="margin-right: 4px;" />
				Verified
			</HbrBadge>
			<HbrBadge sentiment="danger">
				<HbrIcon name="x" size="small" style="margin-right: 4px;" />
				Error
			</HbrBadge>
			<HbrBadge sentiment="info">
				<HbrIcon name="info" size="small" style="margin-right: 4px;" />
				Info
			</HbrBadge>
		</HbrFlexRow>
	</section>

	<!-- Usage -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Usage</h2>
		<p class={hbrText.secondary.sm}>Import and use the HbrBadge component in your Svelte files.</p>

		{#if usageCode}
			<div style="margin-top: 1rem;">
				{@html usageCode}
			</div>
		{/if}

		<div style="margin-top: 1rem;">
			<h3 class={hbrText.heading.mdBold}>Props</h3>
			<ul class={hbrText.primary.sm} style="margin-top: 0.5rem; margin-left: 1.5rem;">
				<li>
					<code>sentiment</code> - Badge color/meaning: "interact", "success", "neutral", "info", "warning",
					"danger"
				</li>
				<li><code>size</code> - Badge size: "small", "medium" (default), "large"</li>
				<li><code>pill</code> - Boolean, draws rounded pill-style badge</li>
				<li><code>square</code> - Boolean, draws square badge (good for counts)</li>
				<li><code>dot</code> - Boolean, adds small dot indicator to top-right</li>
				<li><code>pulse</code> - Boolean, makes the badge pulsate to draw attention</li>
				<li><code>inline</code> - Boolean, displays badge inline with surrounding content</li>
				<li><code>disabled</code> - Boolean, disables the badge</li>
			</ul>
		</div>
	</section>
</HbrFlexCol>
