<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { FlexGapSize, Position, BaseLayoutProps } from '$lib/types/index.js';
	import HbrFlexCol from './HbrFlexCol.svelte';

	interface Props extends BaseLayoutProps {
		gap?: FlexGapSize;
		position?: Position | Position[];
		children?: Snippet;
	}

	let { as = 'div', gap = 'md', position, classname = '', style = '', children }: Props = $props();
</script>

<!--
HbrStack is a semantic alias for vertical flex layout (HbrFlexCol).
Use for stacking content with consistent vertical spacing.
Examples: form fields, card content, vertical lists.
-->
<HbrFlexCol {as} {gap} {position} {classname} {style}>
	{@render children?.()}
</HbrFlexCol>
