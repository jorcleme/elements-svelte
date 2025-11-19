<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Position, FlexGapSize, BaseLayoutProps } from '$lib/types/index.ts';

	interface Props extends BaseLayoutProps {
		gap?: FlexGapSize;
		position?: Position | Position[];
		children?: Snippet;
	}

	let { as = 'div', gap = 'md', position, classname = '', style = '', children }: Props = $props();

	let classes = $derived.by(() => {
		const positionClass = !position
			? ''
			: Array.isArray(position)
				? position.map((pos) => `hbr-css__layout-${pos}`).join(' ')
				: `hbr-css__layout-${position}`;

		return [`hbr-css__layout-col-${gap}`, positionClass, classname]
			.filter(Boolean)
			.join(' ')
			.trim();
	});
</script>

<svelte:element this={as} class={classes} {style}>
	{@render children?.()}
</svelte:element>
