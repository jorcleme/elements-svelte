// Position utilities for flexbox/grid alignment
export type Position =
	| 'justify-start'
	| 'justify-center'
	| 'justify-end'
	| 'justify-between'
	| 'justify-around'
	| 'justify-evenly'
	| 'justify-self-start'
	| 'justify-self-end'
	| 'align-start'
	| 'align-end'
	| 'align-center';

// Flex gap sizes (maps to Harbor spacing tokens)
export type FlexGapSize =
	| '3xs'
	| '2xs'
	| 'xs'
	| 'sm'
	| 'md'
	| 'lg'
	| 'xl'
	| '2xl'
	| '3xl'
	| '4xl'
	| 'base';

// Grid gap sizes
export type GridGapSize = 'sm' | 'md' | 'lg';

// Grid layout variants (Harbor presets)
export type GridVariant = 'sm' | 'md' | 'lg';

// Line length for optimal readability
export type LineLength = 'sm' | 'md' | 'lg';

// Center component axis
export type CenterAxis = 'both' | 'horizontal' | 'vertical';

// Pairs layout variants
export type PairsVariant = 'row' | 'row-no-gap' | 'row-sm' | 'col' | 'col-sm';

// Pairs alignment
export type PairsAlign = 'start' | 'end';

// Pairs group size
export type PairsGroupSize = 'base' | 'sm';

// Common base props for all layout components
export interface BaseLayoutProps<
	K extends keyof HTMLElementTagNameMap = keyof HTMLElementTagNameMap
> {
	as?: K;
	classname?: string;
	style?: string;
}
