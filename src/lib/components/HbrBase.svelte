<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children?: Snippet } = $props();
</script>

<span
	style="background-color: var(--hbr-color-neutral-bg-weak); border-radius: var(--hbr-control-border-radius-sm); height: 4rem; width: 4rem; display: inline-flex; position: relative;"
>
	{@render children?.()}
</span>
