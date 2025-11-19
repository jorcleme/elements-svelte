<script lang="ts">
	import { HbrButton, HbrSpinner, HbrIcon, HbrButtonGroup } from '$lib/components/index.js';
	import { placeholder, paperclip, pencilSimple } from '@harbor/elements/icons/index.js';

	// Helper to log clicks in the demo
	function log(label: string) {
		return () => console.log(`Clicked: ${label}`);
	}
</script>

<div class="container flex flex-col gap-3 m-2">
	<h1 class="text-lg font-bold text-gray-800">Harbor Button Group Demo</h1>
	<p>Button groups allow grouping multiple buttons together.</p>
	<div class="hbr-css__layout-col-lg">
		<div class="hbr-css__layout-row-lg">
			<HbrButton disabled>
				{#snippet slotPrefix()}
					<HbrSpinner />
				{/snippet}
				Submit
			</HbrButton>

			<HbrButton disabled variant="outline">
				{#snippet slotPrefix()}
					<HbrSpinner />
				{/snippet}
				Submit
			</HbrButton>

			<HbrButton disabled variant="text">
				{#snippet slotPrefix()}
					<HbrSpinner />
				{/snippet}
				Submit
			</HbrButton>
		</div>

		<div class="hbr-css__layout-row-lg">
			<HbrButton disabled sentiment="danger">
				{#snippet slotPrefix()}
					<HbrSpinner />
				{/snippet}
				Submit
			</HbrButton>

			<HbrButton disabled variant="outline" sentiment="danger">
				{#snippet slotPrefix()}
					<HbrSpinner />
				{/snippet}
				Submit
			</HbrButton>
		</div>
		<!-- Basic interactive examples -->
		<div class="hbr-css__layout-row-lg">
			<!-- Prefix icon (ensure not treated as icon-label-button by giving slot attr) -->
			<HbrButton sentiment="interact" size="large" onclick={log('primary-with-prefix')}>
				{#snippet slotPrefix()}
					<HbrIcon asset={pencilSimple} size="small" style="margin-right: 4px;" />
				{/snippet}
				Submit
			</HbrButton>

			<!-- Outline neutral with prefix + suffix -->
			<HbrButton
				variant="outline"
				sentiment="neutral"
				size="large"
				onclick={log('outline-with-both')}
			>
				{#snippet slotPrefix()}
					<HbrIcon asset={placeholder} size="small" style="margin-right: 4px;" />
				{/snippet}
				{#snippet slotSuffix()}
					<HbrIcon asset={paperclip} size="small" style="margin-left: 4px;" />
				{/snippet}
				Submit
			</HbrButton>
		</div>

		<!-- Loading state (uses native loading prop) -->
		<div class="hbr-css__layout-row-lg">
			<HbrButton
				loading
				sentiment="danger"
				size="medium"
				arialabel="Deleting"
				onclick={log('loading-danger')}
			>
				{#snippet slotPrefix()}
					<HbrSpinner />
				{/snippet}
				Delete
			</HbrButton>
			<HbrButton
				loading
				variant="outline"
				sentiment="success"
				size="medium"
				arialabel="Saving"
				onclick={log('loading-success')}
			>
				{#snippet slotPrefix()}
					<HbrSpinner />
				{/snippet}
				Save
			</HbrButton>
		</div>

		<!-- Icon-only circle buttons (accessibility via arialabel) -->
		<div class="hbr-css__layout-row-lg">
			<HbrButton
				circle
				size="medium"
				sentiment="interact"
				arialabel="Edit"
				onclick={log('circle-edit')}
			>
				<HbrIcon asset={pencilSimple} size="small" />
			</HbrButton>
			<HbrButton
				circle
				size="medium"
				variant="outline"
				sentiment="neutral"
				arialabel="Attach"
				onclick={log('circle-attach')}
			>
				<HbrIcon asset={paperclip} size="small" />
			</HbrButton>
		</div>

		<!-- Button group example using raw custom element (registration handled by wrapper usage) -->
		<div class="hbr-css__layout-row-lg">
			<HbrButtonGroup>
				<HbrButton size="small" onclick={log('left')}>Left</HbrButton>
				<HbrButton size="small" sentiment="interact" onclick={log('middle')}>Middle</HbrButton>
				<HbrButton size="small" sentiment="danger" onclick={log('right')}>Right</HbrButton>
			</HbrButtonGroup>
		</div>
	</div>
</div>
