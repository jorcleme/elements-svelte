<script lang="ts">
	import type { Snippet } from 'svelte';
	import type {
		PairsVariant,
		PairsAlign,
		PairsGroupSize,
		BaseLayoutProps
	} from '$lib/types/index.js';

	interface Props extends BaseLayoutProps {
		variant?: PairsVariant;
		align?: PairsAlign;
		group?: boolean;
		groupSize?: PairsGroupSize;
		children?: Snippet;
	}

	let {
		as = 'div',
		variant = 'row',
		align,
		group = false,
		groupSize = 'base',
		classname = '',
		style = '',
		children
	}: Props = $props();

	let classes = $derived.by(() => {
		const base = `hbr-css__layout-pairs-${variant}`;
		const alignClass = align ? `hbr-css__layout-pairs-align-${align}` : '';
		const groupClass = group ? `hbr-css__layout-pairs-group${groupSize === 'sm' ? '-sm' : ''}` : '';
		return [base, alignClass, groupClass, classname].filter(Boolean).join(' ');
	});
</script>

<svelte:element this={as} class={classes} {style}>
	{@render children?.()}
</svelte:element>
