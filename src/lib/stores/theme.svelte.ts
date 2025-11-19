/**
 * Svelte-based Theme Management
 * Provides reactive mode management (light/dark/system) for Harbor Elements
 * using Svelte's native reactivity system
 */

const MODE_STORAGE_KEY = 'hbr-mode';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ThemeChangeEvent = {
	type: 'mode';
	event: 'set' | 'remove' | 'init';
	value: ThemeMode | null;
};

/**
 * Check if system prefers dark mode
 */
export function isSystemPreferredDarkMode(): boolean {
	if (typeof window === 'undefined') return false;
	return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Get the effective mode (resolves 'system' to actual light/dark)
 */
export function getEffectiveMode(mode: ThemeMode): 'light' | 'dark' {
	if (mode === 'system') {
		return isSystemPreferredDarkMode() ? 'dark' : 'light';
	}
	return mode;
}

/**
 * Mode Store - manages light/dark/system mode
 */
function createModeStore(options: {
	defaultMode?: ThemeMode;
	persist?: boolean;
	el?: HTMLElement | null;
}) {
	const { defaultMode = 'system', persist = true, el = null } = options;

	let currentMode = $state<ThemeMode | null>(null);
	let isInitialized = $state(false);
	let subscribers: Array<(event: ThemeChangeEvent) => void> = [];
	let mediaQueryListener: (() => void) | null = null;

	// Get target element
	const getElement = () =>
		el || (typeof document !== 'undefined' ? document.documentElement : null);

	// Initialize mode from localStorage or default
	async function init() {
		if (isInitialized) return;

		if (persist && typeof localStorage !== 'undefined') {
			const stored = localStorage.getItem(MODE_STORAGE_KEY) as ThemeMode | null;
			if (stored && ['light', 'dark', 'system'].includes(stored)) {
				currentMode = stored;
			}
		}

		if (!currentMode) {
			currentMode = defaultMode;
		}

		await applyMode(currentMode);
		setupMediaQueryListener();
		isInitialized = true;
		publish({ type: 'mode', event: 'init', value: currentMode });
	}

	// Setup listener for system preference changes (when mode is 'system')
	function setupMediaQueryListener() {
		if (typeof window === 'undefined') return;

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		mediaQueryListener = () => {
			if (currentMode && currentMode === 'system') {
				applyMode(currentMode);
			}
		};
		mediaQuery.addEventListener('change', mediaQueryListener);
	}

	// Clean up media query listener
	function cleanup() {
		if (typeof window !== 'undefined' && mediaQueryListener) {
			const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
			mediaQuery.removeEventListener('change', mediaQueryListener);
		}
	}

	// Apply mode to DOM
	async function applyMode(mode: ThemeMode | null) {
		const element = getElement();
		if (!element) return;

		// Remove all mode classes and attributes
		element.classList.remove('hbr-mode-light', 'hbr-mode-dark', 'hbr-mode-system');
		element.removeAttribute('data-hbr-mode');
		element.removeAttribute('data-hbr-mode-light');
		element.removeAttribute('data-hbr-mode-dark');
		element.removeAttribute('data-hbr-mode-system');

		// Apply new mode
		if (mode) {
			const effectiveMode = getEffectiveMode(mode);

			// Apply both the selected mode class AND the effective mode class
			element.classList.add(`hbr-mode-${mode}`);
			if (mode === 'system') {
				// For system mode, also add the effective mode class (light or dark)
				element.classList.add(`hbr-mode-${effectiveMode}`);
			}

			element.setAttribute('data-hbr-mode', effectiveMode);
			element.setAttribute(`data-hbr-mode-${mode}`, '');
		}
	}

	// Set mode
	async function set(mode: ThemeMode, shouldPersist = persist) {
		if (!['light', 'dark', 'system'].includes(mode)) {
			console.warn(`Mode "${mode}" is not valid. Use 'light', 'dark', or 'system'.`);
			return;
		}

		currentMode = mode;
		await applyMode(mode);

		if (shouldPersist && typeof localStorage !== 'undefined') {
			localStorage.setItem(MODE_STORAGE_KEY, mode);
		}

		publish({ type: 'mode', event: 'set', value: mode });
	}

	// Remove mode
	async function remove(shouldPersist = persist) {
		currentMode = null;
		await applyMode(null);

		if (shouldPersist && typeof localStorage !== 'undefined') {
			localStorage.removeItem(MODE_STORAGE_KEY);
		}

		publish({ type: 'mode', event: 'remove', value: null });
	}

	// Get current mode
	function get() {
		return currentMode;
	}

	// Get effective mode (resolves 'system')
	function getEffective() {
		return currentMode ? getEffectiveMode(currentMode) : null;
	}

	// Subscribe to changes
	function subscribe(fn: (event: ThemeChangeEvent) => void) {
		subscribers.push(fn);
		return () => {
			subscribers = subscribers.filter((sub) => sub !== fn);
		};
	}

	// Publish changes
	function publish(event: ThemeChangeEvent) {
		subscribers.forEach((fn) => fn(event));
	}

	return {
		get current() {
			return currentMode;
		},
		get effective() {
			return currentMode ? getEffectiveMode(currentMode) : null;
		},
		get initialized() {
			return isInitialized;
		},
		init,
		set,
		remove,
		get,
		getEffective,
		subscribe,
		cleanup
	};
}

/**
 * Create a theme manager (mode only - light/dark/system)
 */
export function createThemeManager(
	options: {
		defaultMode?: ThemeMode;
		persist?: boolean;
		el?: HTMLElement | null;
	} = {}
) {
	const modeStore = createModeStore(options);

	// Initialize mode store
	async function init() {
		await modeStore.init();
	}

	// Subscribe to changes
	function subscribe(fn: (event: ThemeChangeEvent) => void) {
		return modeStore.subscribe(fn);
	}

	// Cleanup
	function cleanup() {
		modeStore.cleanup();
	}

	return {
		mode: modeStore,
		init,
		subscribe,
		cleanup
	};
}

// Export type for the theme manager
export type ThemeManager = ReturnType<typeof createThemeManager>;
