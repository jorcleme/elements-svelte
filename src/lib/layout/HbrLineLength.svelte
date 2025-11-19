<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LineLength, BaseLayoutProps } from '$lib/types/index.js';

	interface Props extends BaseLayoutProps {
		size?: LineLength;
		children?: Snippet;
	}

	let { as = 'div', size = 'md', classname = '', style = '', children }: Props = $props();

	let classes = $derived(`hbr-css__layout-line-length-${size} ${classname}`.trim());
</script>

<!--
HbrLineLength constrains content to optimal reading width.
Sizes: sm (12px text), md (14px text), lg (16px text).
-->
<svelte:element this={as} class={classes} {style}>
	{@render children?.()}
</svelte:element>
