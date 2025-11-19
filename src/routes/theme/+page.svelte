<script lang="ts">
	import { codeToHtml } from 'shiki';
	import Theme from '$lib/components/Theme.svelte';
	import type { ThemeChangeEvent } from '$lib/stores/theme.svelte.js';
	import { HbrFlexCol, HbrFlexRow, HbrStack } from '$lib/layout/index.js';

	let ThemeComponent = $state<any>(null);
	let events: ThemeChangeEvent[] = $state([]);
	const example =
		`
<scr` +
		`ipt>
  let ThemeComponent;

  function changeMode() {
    ThemeComponent?.themeManager.mode.set('dark');
  }
</scr` +
		`ipt>

<Theme bind:this={ThemeComponent}>
  <button onclick={changeMode}>Dark Mode</button>
</Theme>
`;

	let programmticCodeHighlighted = $derived.by(async () => {
		return await codeToHtml(example, { lang: 'svelte', theme: 'github-dark' });
	});

	let eventLogHighlighted = $derived.by(async () => {
		const example = `<Theme onChange={(event) => {
  console.log(event.type);  // 'mode'
  console.log(event.event); // 'set', 'remove', 'init'
  console.log(event.value); // 'light', 'dark', or 'system'
}}>
  <App />
</Theme>`;
		return await codeToHtml(example, { lang: 'svelte', theme: 'github-dark' });
	});

	function handleModeChange(event: ThemeChangeEvent) {
		events = [...events, event];
		console.log('Mode change:', event);
	}

	function setMode(mode: 'light' | 'dark' | 'system') {
		ThemeComponent?.themeManager.mode.set(mode);
	}

	const demoCard =
		'padding: 1.5rem; background: var(--hbr-color-surface-secondary); border-radius: 8px; border: 1px solid var(--hbr-color-border-default);';
	const codeBlock =
		'padding: 1rem; background: var(--hbr-color-surface-tertiary); border-radius: 4px; font-family: monospace; font-size: 0.9rem; overflow-x: auto;';
</script>

<Theme bind:this={ThemeComponent} defaultMode="system" persist={true} onChange={handleModeChange}>
	<HbrFlexCol gap="xl" style="padding: 2rem; max-width: 1200px; margin: 0 auto;">
		<header>
			<h1 style="margin-bottom: 0.5rem;">Theme Manager</h1>
			<p style="color: var(--hbr-color-text-secondary); font-size: 1.1rem;">
				Svelte-based mode management (light/dark/system) using Harbor CSS variables
			</p>
		</header>

		<!-- Mode Controls -->
		<section style={demoCard}>
			<h2 style="margin-bottom: 1rem;">Mode Selection</h2>
			<HbrFlexRow gap="md">
				<button
					onclick={() => setMode('light')}
					style="padding: 0.75rem 1.5rem; background: var(--hbr-color-surface-tertiary); border: 1px solid var(--hbr-color-border-default); border-radius: 4px; cursor: pointer;"
				>
					☀️ Light
				</button>
				<button
					onclick={() => setMode('dark')}
					style="padding: 0.75rem 1.5rem; background: var(--hbr-color-surface-tertiary); border: 1px solid var(--hbr-color-border-default); border-radius: 4px; cursor: pointer;"
				>
					🌙 Dark
				</button>
				<button
					onclick={() => setMode('system')}
					style="padding: 0.75rem 1.5rem; background: var(--hbr-color-surface-tertiary); border: 1px solid var(--hbr-color-border-default); border-radius: 4px; cursor: pointer;"
				>
					💻 System
				</button>
			</HbrFlexRow>
			{#if ThemeComponent?.themeManager}
				<p style="margin-top: 1rem; color: var(--hbr-color-text-tertiary);">
					Current mode: <strong>{ThemeComponent.themeManager.mode.current || 'none'}</strong>
					(effective: {ThemeComponent.themeManager.mode.effective || 'none'})
				</p>
			{/if}
		</section>

		<!-- Color Showcase -->
		<section style={demoCard}>
			<h2 style="margin-bottom: 1rem;">Harbor CSS Variables</h2>
			<HbrStack gap="sm">
				<div
					style="padding: 1rem; background: var(--hbr-color-primary); color: white; border-radius: 4px;"
				>
					Primary Color
				</div>
				<div
					style="padding: 1rem; background: var(--hbr-color-surface-primary); border: 1px solid var(--hbr-color-border-default); border-radius: 4px;"
				>
					Surface Primary
				</div>
				<div
					style="padding: 1rem; background: var(--hbr-color-surface-secondary); border: 1px solid var(--hbr-color-border-default); border-radius: 4px;"
				>
					Surface Secondary
				</div>
				<div
					style="padding: 1rem; background: var(--hbr-color-surface-tertiary); border: 1px solid var(--hbr-color-border-default); border-radius: 4px;"
				>
					Surface Tertiary
				</div>
			</HbrStack>
		</section>

		<!-- Usage Examples -->
		<section style={demoCard}>
			<h2 style="margin-bottom: 1rem;">Usage</h2>

			<h3 style="margin-top: 1.5rem; margin-bottom: 0.75rem;">Basic Setup</h3>
			<pre style={codeBlock}>{`
  import { Theme } from '@your-org/svelte-elements';
</script>

<Theme defaultMode="system" persist={true}>
  <App />
</Theme>`}</pre>

			<h3 style="margin-top: 1.5rem; margin-bottom: 0.75rem;">Programmatic Control</h3>
			{#await programmticCodeHighlighted then code}
				{@html code}
			{/await}

			<h3 style="margin-top: 1.5rem; margin-bottom: 0.75rem;">Listen to Changes</h3>
			{#await eventLogHighlighted then code}
				{@html code}
			{/await}
			<pre style={codeBlock}>{`<Theme onChange={(event) => {
  console.log(event.type);  // 'mode'
  console.log(event.event); // 'set', 'remove', 'init'
  console.log(event.value); // 'light', 'dark', or 'system'
}}>
  <App />
</Theme>`}</pre>
		</section>

		<!-- Event Log -->
		<section style={demoCard}>
			<h2 style="margin-bottom: 1rem;">Event Log</h2>
			{#if events.length === 0}
				<p style="color: var(--hbr-color-text-tertiary); font-style: italic;">
					No events yet. Change mode to see events.
				</p>
			{:else}
				<HbrStack gap="xs">
					{#each events.slice(-10).reverse() as event}
						<div
							style="padding: 0.75rem; background: var(--hbr-color-surface-tertiary); border-radius: 4px; font-family: monospace; font-size: 0.85rem;"
						>
							<strong>{event.type}</strong> - {event.event}: {event.value || 'null'}
						</div>
					{/each}
				</HbrStack>
			{/if}
		</section>

		<!-- Features -->
		<section style={demoCard}>
			<h2 style="margin-bottom: 1rem;">Features</h2>
			<HbrStack gap="md">
				<div>
					<h3 style="margin-bottom: 0.5rem;">🌓 Mode Support</h3>
					<p style="color: var(--hbr-color-text-secondary);">
						Light, dark, and system modes with automatic system preference detection
					</p>
				</div>
				<div>
					<h3 style="margin-bottom: 0.5rem;">💾 Persistence</h3>
					<p style="color: var(--hbr-color-text-secondary);">
						Automatic localStorage persistence with opt-out
					</p>
				</div>
				<div>
					<h3 style="margin-bottom: 0.5rem;">⚡ Reactive</h3>
					<p style="color: var(--hbr-color-text-secondary);">
						Built with Svelte 5 runes for fine-grained reactivity
					</p>
				</div>
				<div>
					<h3 style="margin-bottom: 0.5rem;">🔄 System Mode</h3>
					<p style="color: var(--hbr-color-text-secondary);">
						Automatically syncs with system preference changes
					</p>
				</div>
				<div>
					<h3 style="margin-bottom: 0.5rem;">📡 Event System</h3>
					<p style="color: var(--hbr-color-text-secondary);">
						Subscribe to mode changes for custom logic
					</p>
				</div>
				<div>
					<h3 style="margin-bottom: 0.5rem;">🎯 Simple API</h3>
					<p style="color: var(--hbr-color-text-secondary);">
						Focused on modes only - no theme complexity
					</p>
				</div>
			</HbrStack>
		</section>
	</HbrFlexCol>
</Theme>

<style>
	h1 {
		font-size: 2.5rem;
		color: var(--hbr-color-text-primary);
	}

	h2 {
		font-size: 1.5rem;
		color: var(--hbr-color-text-primary);
	}

	h3 {
		font-size: 1.1rem;
		color: var(--hbr-color-text-primary);
	}

	button:hover {
		opacity: 0.9;
		transform: translateY(-1px);
		transition: all 0.2s;
	}

	button:active {
		transform: translateY(0);
	}
</style>
