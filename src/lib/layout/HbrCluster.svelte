<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { FlexGapSize, Position, BaseLayoutProps } from '$lib/types/index.js';
	import HbrFlexRow from './HbrFlexRow.svelte';

	interface Props extends BaseLayoutProps {
		gap?: FlexGapSize;
		position?: Position | Position[];
		children?: Snippet;
	}

	let { as = 'div', gap = 'md', position, classname = '', style = '', children }: Props = $props();
</script>

<!--
HbrCluster is a semantic alias for horizontal flex layout (HbrFlexRow).
Use for grouping related items horizontally with consistent spacing.
Examples: tags, button groups, inline navigation items.
-->
<HbrFlexRow {as} {gap} {position} {classname} {style}>
	{@render children?.()}
</HbrFlexRow>
