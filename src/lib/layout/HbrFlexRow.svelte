<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { FlexGapSize, LineLength, Position, BaseLayoutProps } from '$lib/types/index.js';

	interface Props extends BaseLayoutProps {
		gap?: FlexGapSize;
		position?: Position | Position[];
		lineLength?: LineLength;
		children?: Snippet;
	}

	let {
		as = 'div',
		gap = 'md',
		position,
		lineLength,
		classname = '',
		style = '',
		children
	}: Props = $props();

	let classes = $derived.by(() => {
		const positionClass = !position
			? ''
			: Array.isArray(position)
				? position.map((pos) => `hbr-css__layout-${pos}`).join(' ')
				: `hbr-css__layout-${position}`;

		const lineLengthClass = lineLength ? `hbr-css__layout-line-length-${lineLength}` : '';

		return [`hbr-css__layout-row-${gap}`, lineLengthClass, positionClass, classname]
			.filter(Boolean)
			.join(' ')
			.trim();
	});
</script>

<svelte:element this={as} class={classes} {style}>
	{@render children?.()}
</svelte:element>
