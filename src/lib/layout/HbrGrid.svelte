<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { GridGapSize, GridVariant, Position, BaseLayoutProps } from '$lib/types/index.js';

	interface Props extends BaseLayoutProps {
		gap?: GridGapSize;
		position?: Position | Position[];
		children?: Snippet;
	}

	let { as = 'div', gap, position, classname = '', style = '', children }: Props = $props();

	let positionClass = $derived.by(() => {
		if (!position) return '';
		if (Array.isArray(position)) {
			return position.map((pos) => `hbr-css__grid-${pos}`).join(' ');
		}
		return `hbr-css__grid-${position}`;
	});

	let gridClass = $derived.by(() => {
		// Otherwise use gap-based grid
		return `hbr-css__grid-${gap || 'md'}`;
	});

	let classes = $derived([gridClass, positionClass, classname].filter(Boolean).join(' '));
</script>

<svelte:element this={as} class={classes} {style}>
	{@render children?.()}
</svelte:element>
