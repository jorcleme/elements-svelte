<script lang="ts">
	import { onMount } from 'svelte';
	import {
		createThemeManager,
		type ThemeMode,
		type ThemeChangeEvent
	} from '$lib/stores/theme.svelte.js';
	import type { Snippet } from 'svelte';

	type Props = {
		/** Default mode (light/dark/system) */
		defaultMode?: ThemeMode;
		/** Whether to persist mode to localStorage */
		persist?: boolean;
		/** Target element for mode classes (defaults to document.documentElement) */
		el?: HTMLElement | null;
		/** Callback fired when mode changes */
		onChange?: (event: ThemeChangeEvent) => void;
		/** Child content */
		children?: Snippet;
	};

	let { defaultMode = 'system', persist = true, el = null, onChange, children }: Props = $props();

	// Create theme manager
	const manager = createThemeManager({
		defaultMode,
		persist,
		el
	});

	// Initialize on mount
	onMount(() => {
		manager.init();

		// Subscribe to changes
		const unsubscribe = manager.subscribe((event) => {
			onChange?.(event);
		});

		// Cleanup on unmount
		return () => {
			unsubscribe();
			manager.cleanup();
		};
	});

	// Export manager for programmatic access
	export { manager as themeManager };
</script>

<!--
Theme component initializes and manages Harbor mode (light/dark/system).
Automatically applies classes to document.documentElement (or custom element).

Usage:
<Theme defaultMode="system">
  <App />
</Theme>

Access the manager:
<script>
  let Theme;
  $: Theme?.themeManager.mode.set('dark');
</script>
<Theme bind:this={Theme}>...</Theme>
-->
{@render children?.()}
