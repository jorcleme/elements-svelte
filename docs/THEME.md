# Theme Management

Svelte-based theme and mode management system for Harbor Elements, using Svelte 5 runes and native reactivity instead of custom store implementations.

## Overview

The Theme system provides:

- **Theme Management**: Support multiple named themes (e.g., 'default', 'ocean', 'forest')
- **Mode Management**: Light, dark, and auto modes with system preference detection
- **Persistence**: Automatic localStorage persistence (configurable)
- **Reactivity**: Built with Svelte 5 runes for fine-grained reactivity
- **Auto Mode**: Automatically syncs with system preference changes
- **Event System**: Subscribe to theme/mode changes for custom logic

## Quick Start

```svelte
<script>
	import { Theme } from '@your-org/svelte-elements';
</script>

<Theme themes={['default', 'ocean', 'forest']} defaultTheme="default" defaultMode="auto">
	<App />
</Theme>
```

## Component API

### Props

| Prop           | Type                                | Default       | Description                                             |
| -------------- | ----------------------------------- | ------------- | ------------------------------------------------------- |
| `themes`       | `string[]`                          | `['default']` | List of supported theme names                           |
| `defaultTheme` | `string`                            | `'default'`   | Initial theme to use                                    |
| `defaultMode`  | `'light' \| 'dark' \| 'auto'`       | `'auto'`      | Initial mode                                            |
| `persist`      | `boolean`                           | `true`        | Persist to localStorage                                 |
| `el`           | `HTMLElement \| null`               | `null`        | Target element (defaults to `document.documentElement`) |
| `onChange`     | `(event: ThemeChangeEvent) => void` | `undefined`   | Callback for changes                                    |
| `children`     | `Snippet`                           | -             | Child content                                           |

### ThemeChangeEvent

```typescript
type ThemeChangeEvent = {
	type: 'theme' | 'mode';
	event: 'set' | 'remove' | 'init';
	value: string | null;
};
```

## Programmatic Control

### Access the Theme Manager

```svelte
<script>
	import { Theme } from '@your-org/svelte-elements';

	let ThemeComponent;

	function changeTheme() {
		ThemeComponent?.themeManager.theme.set('ocean');
	}

	function changeMode() {
		ThemeComponent?.themeManager.mode.set('dark');
	}

	function getTheme() {
		console.log(ThemeComponent?.themeManager.theme.current);
	}
</script>

<Theme bind:this={ThemeComponent}>
	<button onclick={changeTheme}>Ocean Theme</button>
	<button onclick={changeMode}>Dark Mode</button>
	<button onclick={getTheme}>Log Theme</button>
</Theme>
```

### Theme Manager API

```typescript
// Theme Store
manager.theme.current; // Get current theme (reactive)
manager.theme.initialized; // Check if initialized
manager.theme.themes; // Get list of themes
manager.theme.init(); // Initialize (called automatically)
manager.theme.set(theme); // Set theme
manager.theme.remove(); // Remove theme
manager.theme.get(); // Get current theme
manager.theme.subscribe(fn); // Subscribe to changes

// Mode Store
manager.mode.current; // Get current mode (reactive)
manager.mode.effective; // Get effective mode (resolves 'auto')
manager.mode.initialized; // Check if initialized
manager.mode.init(); // Initialize (called automatically)
manager.mode.set(mode); // Set mode
manager.mode.remove(); // Remove mode
manager.mode.get(); // Get current mode
manager.mode.getEffective(); // Get effective mode
manager.mode.subscribe(fn); // Subscribe to changes
```

## Using Without Component

You can use the theme manager directly without the component:

```svelte
<script>
	import { createThemeManager } from '@your-org/svelte-elements';
	import { onMount } from 'svelte';

	const manager = createThemeManager({
		themes: ['default', 'ocean'],
		defaultTheme: 'default',
		defaultMode: 'auto'
	});

	onMount(() => {
		manager.init();

		const unsubscribe = manager.subscribe((event) => {
			console.log('Theme event:', event);
		});

		return () => {
			unsubscribe();
			manager.cleanup();
		};
	});
</script>

<button onclick={() => manager.theme.set('ocean')}>Ocean</button>
<button onclick={() => manager.mode.set('dark')}>Dark</button>
```

## How It Works

### Theme Application

When a theme is set, the following happens:

1. Adds CSS class: `hbr-theme-{themeName}`
2. Sets data attribute: `data-hbr-theme="{themeName}"`
3. Sets specific data attribute: `data-hbr-theme-{themeName}`
4. Removes previous theme classes/attributes

Example DOM result:

```html
<html class="hbr-theme-ocean" data-hbr-theme="ocean" data-hbr-theme-ocean>
	...
</html>
```

### Mode Application

When a mode is set:

1. Adds CSS class: `hbr-mode-{mode}` (e.g., `hbr-mode-auto`)
2. Sets data attribute: `data-hbr-mode="{effectiveMode}"` (e.g., `"dark"`)
3. Sets specific data attribute: `data-hbr-mode-{mode}` (e.g., `data-hbr-mode-auto`)

Example DOM result for auto mode (when system is dark):

```html
<html class="hbr-mode-auto" data-hbr-mode="dark" data-hbr-mode-auto>
	...
</html>
```

### Auto Mode

When mode is set to `'auto'`:

- Detects system preference via `prefers-color-scheme` media query
- Automatically updates when system preference changes
- Sets effective mode to `'light'` or `'dark'` based on system

## CSS Integration

Use Harbor CSS variables that respond to theme/mode:

```css
.my-component {
	background: var(--hbr-color-surface-primary);
	color: var(--hbr-color-text-primary);
	border: 1px solid var(--hbr-color-border-default);
}
```

Or target specific themes:

```css
[data-hbr-theme='ocean'] .my-component {
	background: navy;
}

[data-hbr-mode='dark'] .my-component {
	background: #1a1a1a;
}
```

## LocalStorage Keys

- Theme: `hbr-theme`
- Mode: `hbr-mode`

## Examples

### Multiple Themes

```svelte
<Theme themes={['default', 'ocean', 'forest', 'sunset']} defaultTheme="ocean">
	<App />
</Theme>
```

### No Persistence

```svelte
<Theme persist={false}>
	<App />
</Theme>
```

### Custom Target Element

```svelte
<script>
	let customElement;
</script>

<div bind:this={customElement}>
	<Theme el={customElement}>
		<App />
	</Theme>
</div>
```

### Listen to Changes

```svelte
<Theme
	onChange={(event) => {
		if (event.type === 'theme' && event.event === 'set') {
			console.log(`Theme changed to: ${event.value}`);
			analytics.track('theme_changed', { theme: event.value });
		}
	}}
>
	<App />
</Theme>
```

### Force Light Mode

```svelte
<script>
	import { Theme } from '@your-org/svelte-elements';

	let ThemeComponent;

	// Force light mode on mount
	onMount(() => {
		ThemeComponent?.themeManager.mode.set('light', false); // Don't persist
	});
</script>

<Theme bind:this={ThemeComponent} defaultMode="light">
	<App />
</Theme>
```

## Comparison with Harbor's ThemeManager

| Feature     | Harbor ThemeManager | Svelte Theme          |
| ----------- | ------------------- | --------------------- |
| Framework   | Vanilla JS          | Svelte 5              |
| Reactivity  | Custom subscribers  | Svelte runes ($state) |
| Stores      | Custom classes      | Svelte functions      |
| Auto mode   | ✅                  | ✅                    |
| Persistence | ✅                  | ✅                    |
| Events      | ✅                  | ✅                    |
| SSR         | ❌                  | ⚠️ (guards in place)  |

## Best Practices

1. **Wrap your app**: Place `<Theme>` at the root of your application
2. **Use auto mode**: Let users' system preferences dictate the mode
3. **Provide manual override**: Give users theme/mode pickers
4. **Test both modes**: Ensure your UI works in light and dark modes
5. **Use Harbor variables**: Leverage Harbor's CSS variables for consistency
6. **Avoid inline styles**: Use CSS classes that respond to theme/mode changes

## TypeScript Support

Full TypeScript support with exported types:

```typescript
import type { ThemeMode, ThemeChangeEvent, ThemeManager } from '@your-org/svelte-elements';
```

## Demo

See `/theme` route for a live interactive demo.
