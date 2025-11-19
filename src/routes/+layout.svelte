<script module>
	import { bootstrap } from '@harbor/elements';

	bootstrap({
		base: '/harbor-elements/',
		nonce: 'random-nonce',
		nonceMeta: true,
		injectScript: true,
		injectStyle: true,
		injectTokens: true,
		injectDarkTokens: true,
		// Magnetic Design System styles
		injectMagneticTheme: true,
		injectMagneticDarkTheme: true,
		// Magnetic classic status colors 🟢🟡🔴
		injectMagneticClassicTheme: true,
		// for brand colors (blue 🟦 instead of green)
		injectMagneticBrandAltTheme: true
	});
</script>

<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<main class="w-full min-h-screen bg-(--hbr-color-neutral-98) text-(--hbr-color-neutral-15)">
	{@render children?.()}
</main>
