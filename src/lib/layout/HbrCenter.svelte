<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { CenterAxis, BaseLayoutProps } from '$lib/types/index.js';

	interface Props extends BaseLayoutProps {
		axis?: CenterAxis;
		inline?: boolean;
		children?: Snippet;
	}

	let {
		as = 'div',
		axis = 'both',
		inline = false,
		classname = '',
		style = '',
		children
	}: Props = $props();
	let classes = $derived.by(() => {
		const base = inline ? 'hbr-css__layout-row-base' : 'hbr-css__layout-col-base';
		const justify =
			axis === 'both' || axis === 'horizontal' ? 'hbr-css__layout-justify-center' : '';
		const align = axis === 'both' || axis === 'vertical' ? 'hbr-css__layout-align-center' : '';
		return [base, justify, align, classname].filter(Boolean).join(' ');
	});
</script>

<!--
HbrCenter centers content along one or both axes.
Use inline=true for horizontal (row) centering context.
-->
<svelte:element this={as} class={classes} {style}>
	{@render children?.()}
</svelte:element>
