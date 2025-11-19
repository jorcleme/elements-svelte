/**
 * Harbor CSS Layout Utility Classes
 *
 * Type-safe constants for Harbor's global layout classes.
 * Use these for one-off layouts without creating components.
 *
 * @example
 * ```svelte
 * <script>
 *   import { hbrLayout } from 'svelte-elements/layout';
 * </script>
 *
 * <div class={hbrLayout.row.lg}>...</div>
 * <div class={hbrLayout.grid.md}>...</div>
 * ```
 */

export const hbrLayout = {
	// Responsive grids
	grid: {
		/** Small grid: 12px gap, 4/2/1 columns (desktop/tablet/mobile) */
		sm: 'hbr-css__grid-sm',
		/** Medium grid: 12px gap, 3/3/1 columns */
		md: 'hbr-css__grid-md',
		/** Large grid: 16px gap, 12/6 columns, min 4fr per card */
		lg: 'hbr-css__grid-lg'
	},

	// Flex rows with various gaps
	row: {
		/** No gap, wrap, or alignment */
		base: 'hbr-css__layout-row-base',
		/** 16px gap (default) */
		default: 'hbr-css__layout-row',
		/** 2px gap */
		'3xs': 'hbr-css__layout-row-3xs',
		/** 4px gap */
		'2xs': 'hbr-css__layout-row-2xs',
		/** 8px gap */
		xs: 'hbr-css__layout-row-xs',
		/** 12px gap */
		sm: 'hbr-css__layout-row-sm',
		/** 16px gap */
		md: 'hbr-css__layout-row-md',
		/** 24px gap */
		lg: 'hbr-css__layout-row-lg',
		/** 32px gap */
		xl: 'hbr-css__layout-row-xl',
		/** 48px gap */
		'2xl': 'hbr-css__layout-row-2xl',
		/** 60px gap */
		'3xl': 'hbr-css__layout-row-3xl',
		/** 72px gap */
		'4xl': 'hbr-css__layout-row-4xl'
	},

	// Flex columns with various gaps
	col: {
		/** No gap, wrap, or alignment */
		base: 'hbr-css__layout-col-base',
		/** 16px gap (default) */
		default: 'hbr-css__layout-col',
		/** 2px gap */
		'3xs': 'hbr-css__layout-col-3xs',
		/** 4px gap */
		'2xs': 'hbr-css__layout-col-2xs',
		/** 8px gap */
		xs: 'hbr-css__layout-col-xs',
		/** 12px gap */
		sm: 'hbr-css__layout-col-sm',
		/** 16px gap */
		md: 'hbr-css__layout-col-md',
		/** 24px gap */
		lg: 'hbr-css__layout-col-lg',
		/** 32px gap */
		xl: 'hbr-css__layout-col-xl'
	},

	// Justify content
	justify: {
		/** Justify children to start */
		start: 'hbr-css__layout-justify-start',
		/** Justify children to center */
		center: 'hbr-css__layout-justify-center',
		/** Justify children to end */
		end: 'hbr-css__layout-justify-end',
		/** Space between children */
		between: 'hbr-css__layout-justify-between',
		/** Space around children */
		around: 'hbr-css__layout-justify-around',
		/** Space evenly between children */
		evenly: 'hbr-css__layout-justify-evenly'
	},

	// Justify self
	justifySelf: {
		/** Justify self to start */
		start: 'hbr-css__layout-justify-self-start',
		/** Justify self to end */
		end: 'hbr-css__layout-justify-self-end'
	},

	// Align items
	align: {
		/** Align children to start */
		start: 'hbr-css__layout-align-start',
		/** Align children to center */
		center: 'hbr-css__layout-align-center',
		/** Align children to end */
		end: 'hbr-css__layout-align-end'
	},

	// Optimal line length for readability
	lineLength: {
		/** For 12px font */
		sm: 'hbr-css__layout-line-length-sm',
		/** For 14px font */
		md: 'hbr-css__layout-line-length-md',
		/** For 16px font */
		lg: 'hbr-css__layout-line-length-lg'
	},

	// Key-value pairs layouts
	pairs: {
		/** Horizontal pairs container */
		row: 'hbr-css__layout-pairs-row',
		/** Horizontal pairs, no gap */
		rowNoGap: 'hbr-css__layout-pairs-row-no-gap',
		/** Horizontal pairs, small */
		rowSm: 'hbr-css__layout-pairs-row-sm',
		/** Vertical pairs container */
		col: 'hbr-css__layout-pairs-col',
		/** Vertical pairs, small */
		colSm: 'hbr-css__layout-pairs-col-sm',
		/** Align values to end */
		alignEnd: 'hbr-css__layout-pairs-align-end',
		/** Pairs group */
		group: 'hbr-css__layout-pairs-group',
		/** Pairs group, small */
		groupSm: 'hbr-css__layout-pairs-group-sm'
	}
} as const;

export const hbrText = {
	// Headings
	heading: {
		/** Primary title - Page title, modal title, drawer title */
		xlBold: 'hbr-css__text-heading-xl-bold',
		/** Section title */
		lgBold: 'hbr-css__text-heading-lg-bold',
		/** Sub-section title */
		mdBold: 'hbr-css__text-heading-md-bold',
		/** Smallest title */
		smBold: 'hbr-css__text-heading-sm-bold'
	},

	// Primary text
	primary: {
		/** Text - Primary lg, 18px */
		lg: 'hbr-css__text-primary-lg',
		/** Text - Primary md, 16px */
		md: 'hbr-css__text-primary-md',
		/** Text - Primary sm, 14px */
		sm: 'hbr-css__text-primary-sm',
		/** Text - Primary xs, 12px */
		xs: 'hbr-css__text-primary-xs',
		/** Text - Primary lg semibold, 18px */
		lgSemibold: 'hbr-css__text-primary-lg-semibold',
		/** Text - Primary md semibold, 16px */
		mdSemibold: 'hbr-css__text-primary-md-semibold',
		/** Text - Primary sm semibold, 14px */
		smSemibold: 'hbr-css__text-primary-sm-semibold',
		/** Text - Primary xs semibold, 12px */
		xsSemibold: 'hbr-css__text-primary-xs-semibold',
		/** Text - Primary lg bold, 18px */
		lgBold: 'hbr-css__text-primary-lg-bold',
		/** Text - Primary md bold, 16px */
		mdBold: 'hbr-css__text-primary-md-bold',
		/** Text - Primary sm bold, 14px */
		smBold: 'hbr-css__text-primary-sm-bold',
		/** Text - Primary xs bold, 12px */
		xsBold: 'hbr-css__text-primary-xs-bold'
	},

	// Secondary text
	secondary: {
		/** Text - Secondary lg, 18px */
		lg: 'hbr-css__text-secondary-lg',
		/** Text - Secondary md, 16px */
		md: 'hbr-css__text-secondary-md',
		/** Text - Secondary sm, 14px */
		sm: 'hbr-css__text-secondary-sm',
		/** Text - Secondary xs, 12px */
		xs: 'hbr-css__text-secondary-xs',
		/** Text - Secondary lg semibold, 18px */
		lgSemibold: 'hbr-css__text-secondary-lg-semibold',
		/** Text - Secondary md semibold, 16px */
		mdSemibold: 'hbr-css__text-secondary-md-semibold',
		/** Text - Secondary sm semibold, 14px */
		smSemibold: 'hbr-css__text-secondary-sm-semibold',
		/** Text - Secondary xs semibold, 12px */
		xsSemibold: 'hbr-css__text-secondary-xs-semibold',
		/** Text - Secondary lg bold, 18px */
		lgBold: 'hbr-css__text-secondary-lg-bold',
		/** Text - Secondary md bold, 16px */
		mdBold: 'hbr-css__text-secondary-md-bold',
		/** Text - Secondary sm bold, 14px */
		smBold: 'hbr-css__text-secondary-sm-bold',
		/** Text - Secondary xs bold, 12px */
		xsBold: 'hbr-css__text-secondary-xs-bold'
	},

	// Placeholder text
	placeholder: {
		/** Text - Placeholder md, 16px */
		md: 'hbr-css__text-placeholder-md',
		/** Text - Placeholder sm, 14px */
		sm: 'hbr-css__text-placeholder-sm',
		/** Text - Placeholder xs, 12px */
		xs: 'hbr-css__text-placeholder-xs'
	},

	// Monospace text
	mono: {
		/** Text - Monospace lg, 18px */
		lg: 'hbr-css__text-mono-lg',
		/** Text - Monospace md, 16px */
		md: 'hbr-css__text-mono-md',
		/** Text - Monospace sm, 14px */
		sm: 'hbr-css__text-mono-sm',
		/** Text - Monospace xs, 12px */
		xs: 'hbr-css__text-mono-xs'
	},

	// Number text
	number: {
		/** Text - Number xl bold, 60px (e.g., 47% 79.5°F) */
		xlBold: 'hbr-css__text-number-xl-bold',
		/** Text - Number lg bold, 48px (e.g., 32% 79.5°F) */
		lgBold: 'hbr-css__text-number-lg-bold',
		/** Text - Number md bold, 40px (e.g., 75% 79.5°F) */
		mdBold: 'hbr-css__text-number-md-bold',
		/** Text - Number sm bold, 32px (e.g., 16% 79.5°F) */
		smBold: 'hbr-css__text-number-sm-bold',
		/** Text - Number xs bold, 24px (e.g., 98% 79.5°F) */
		xsBold: 'hbr-css__text-number-xs-bold'
	},

	// Utilities
	/** Link text styling */
	link: 'hbr-css__text-link',
	/** Label text styling */
	label: 'hbr-css__text-label',
	/** Small label text styling (key-value pairs, form labels, collapse header, popover/popconfirm labels) */
	labelSm: 'hbr-css__text-label-sm',
	/** Marked/highlighted text styling */
	mark: 'hbr-type-mark'
} as const;

export type HbrLayoutClass = typeof hbrLayout;
export type HbrTextClass = typeof hbrText;
