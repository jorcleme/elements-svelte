# Harbor Layout Components

Type-safe, composable layout components built on Harbor's global CSS utility classes.

## Overview

This library provides **two ways** to work with Harbor's layout system:

1. **Component-based** - Semantic Svelte components with props
2. **Class-based** - Typed utility class constants

Choose components for dynamic layouts with many variations. Choose classes for static one-off layouts.

---

## Components

### `HbrFlexRow` / `HbrFlexCol`

Flexible row/column layouts with configurable gaps and alignment.

**Props:**

- `as?: keyof HTMLElementTagNameMap` - Element type (default: `'div'`)
- `gap?: FlexGapSize` - Gap size: `'3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'`
- `position?: Position | Position[]` - Alignment/justification utilities
- `classname?: string` - Additional classes

**Examples:**

```svelte
<script>
	import { HbrFlexRow, HbrFlexCol } from 'svelte-elements';
</script>

<!-- Horizontal with large gap -->
<HbrFlexRow gap="lg">
	<button>Action 1</button>
	<button>Action 2</button>
</HbrFlexRow>

<!-- Centered both ways -->
<HbrFlexRow gap="md" position={['justify-center', 'align-center']}>
	<div>Centered content</div>
</HbrFlexRow>

<!-- Vertical stack -->
<HbrFlexCol gap="sm">
	<input type="text" />
	<input type="email" />
	<button>Submit</button>
</HbrFlexCol>
```

---

### `HbrGrid`

Responsive CSS Grid layouts. Supports Harbor's preset grids or custom gap-based grids.

**Props:**

- `as?: keyof HTMLElementTagNameMap`
- `gap?: GridGapSize` - Custom gap: `'sm' | 'md' | 'lg'`
- `variant?: 'sm' | 'md' | 'lg'` - Harbor preset grids:
  - `sm`: 4/2/1 columns (desktop/tablet/mobile), 12px gap
  - `md`: 3/3/1 columns, 12px gap
  - `lg`: 12/6 columns, 16px gap, min 4fr per card
- `position?: Position | Position[]`
- `classname?: string`

**Examples:**

```svelte
<script>
	import { HbrGrid } from 'svelte-elements';
</script>

<!-- Harbor preset: medium responsive grid -->
<HbrGrid variant="md">
	<div>Card 1</div>
	<div>Card 2</div>
	<div>Card 3</div>
</HbrGrid>

<!-- Custom gap grid -->
<HbrGrid gap="lg">
	<div>Item A</div>
	<div>Item B</div>
</HbrGrid>
```

---

### `HbrStack` / `HbrCluster`

Semantic aliases for vertical/horizontal layouts. Use for clearer intent.

- **`HbrStack`**: Vertical (column) layout - for forms, card stacks, content flows
- **`HbrCluster`**: Horizontal (row) layout - for tags, button groups, inline items

**Props:** Same as `HbrFlexCol` / `HbrFlexRow`

**Examples:**

```svelte
<script>
	import { HbrStack, HbrCluster } from 'svelte-elements';
</script>

<!-- Form stack -->
<HbrStack gap="md">
	<label>Username</label>
	<input />
	<label>Password</label>
	<input type="password" />
</HbrStack>

<!-- Tag cluster -->
<HbrCluster gap="xs">
	<span class="tag">React</span>
	<span class="tag">Svelte</span>
	<span class="tag">Vue</span>
</HbrCluster>
```

---

### `HbrCenter`

Centers content along one or both axes.

**Props:**

- `axis?: 'both' | 'horizontal' | 'vertical'` (default: `'both'`)
- `inline?: boolean` - Use row (horizontal) context instead of column

**Examples:**

```svelte
<script>
	import { HbrCenter } from 'svelte-elements';
</script>

<!-- Center everything -->
<HbrCenter axis="both" style="min-height: 200px;">
	<h1>Welcome</h1>
</HbrCenter>

<!-- Center horizontally only -->
<HbrCenter axis="horizontal" inline={true}>
	<button>Centered Button</button>
</HbrCenter>
```

---

### `HbrPairs`

Key-value pair layouts (horizontal or vertical).

**Props:**

- `variant?: 'row' | 'row-no-gap' | 'row-sm' | 'col' | 'col-sm'`
- `align?: 'start' | 'end'` - Align values
- `group?: boolean` - Group styling
- `groupSize?: 'base' | 'sm'`

**Examples:**

```svelte
<script>
	import { HbrPairs } from 'svelte-elements';
</script>

<!-- Horizontal pairs -->
<HbrPairs variant="row">
	<dt>Name:</dt>
	<dd>John Doe</dd>
	<dt>Email:</dt>
	<dd>john@example.com</dd>
</HbrPairs>

<!-- Vertical pairs with grouping -->
<HbrPairs variant="col" group={true}>
	<div>Username</div>
	<div>johndoe</div>
	<div>Password</div>
	<div>••••••••</div>
</HbrPairs>
```

---

### `HbrLineLength`

Constrains content to optimal reading width based on font size.

**Props:**

- `size?: 'sm' | 'md' | 'lg'` - For 12px, 14px, or 16px fonts

**Example:**

```svelte
<script>
	import { HbrLineLength } from 'svelte-elements';
</script>

<HbrLineLength size="md">
	<p>
		Long-form content here will automatically wrap at the optimal line length for comfortable
		reading (45-75 characters).
	</p>
</HbrLineLength>
```

---

## Utility Classes

For static layouts or one-off usage, import typed class constants:

```svelte
<script>
	import { hbrLayout } from 'svelte-elements';
</script>

<!-- Direct class usage -->
<div class={hbrLayout.row.lg}>
	<button>Action</button>
</div>

<!-- Compose multiple classes -->
<div class={`${hbrLayout.col.md} ${hbrLayout.align.center}`}>
	<p>Centered column</p>
</div>

<!-- Access all variants -->
<div class={hbrLayout.grid.sm}>Grid small</div>
<div class={hbrLayout.justify.between}>Space between</div>
<div class={hbrLayout.pairs.rowSm}>Key-value pairs</div>
```

**Available constants:**

- `hbrLayout.row.*` - Row gaps (base, 3xs…4xl)
- `hbrLayout.col.*` - Column gaps (base, 3xs…xl)
- `hbrLayout.grid.*` - Grid presets (sm, md, lg)
- `hbrLayout.justify.*` - Justify content (start, center, end, between, around, evenly)
- `hbrLayout.justifySelf.*` - Justify self (start, end)
- `hbrLayout.align.*` - Align items (start, center, end)
- `hbrLayout.lineLength.*` - Reading width (sm, md, lg)
- `hbrLayout.pairs.*` - Key-value layouts (row, col, group, align)

---

## Composition Patterns

### Responsive Card Grid

```svelte
<HbrGrid variant="md">
	{#each items as item}
		<HbrStack gap="sm">
			<h3>{item.title}</h3>
			<p>{item.description}</p>
			<HbrCluster gap="xs">
				{#each item.tags as tag}
					<span class="tag">{tag}</span>
				{/each}
			</HbrCluster>
		</HbrStack>
	{/each}
</HbrGrid>
```

### Form Layout

```svelte
<HbrStack gap="lg">
	<HbrStack gap="sm">
		<label for="name">Name</label>
		<input id="name" type="text" />
	</HbrStack>

	<HbrStack gap="sm">
		<label for="email">Email</label>
		<input id="email" type="email" />
	</HbrStack>

	<HbrCluster gap="md" position="justify-end">
		<button variant="text">Cancel</button>
		<button variant="primary">Submit</button>
	</HbrCluster>
</HbrStack>
```

### Dashboard Metadata

```svelte
<HbrPairs variant="row" align="end">
	<dt>Created</dt>
	<dd>{formatDate(created)}</dd>
	<dt>Modified</dt>
	<dd>{formatDate(modified)}</dd>
	<dt>Status</dt>
	<dd><Badge {status} /></dd>
</HbrPairs>
```

---

## TypeScript Support

All components and utilities are fully typed:

```typescript
import type { FlexGapSize, Position, GridVariant } from 'svelte-elements';

// Component props are inferred
const MyRow: typeof HbrFlexRow = ...;

// Constants are const-typed
const rowClass: "hbr-css__layout-row-lg" = hbrLayout.row.lg;
```

---

## Design Tokens

Layout components use Harbor's CSS custom properties:

- **Gaps**: `--hbr-spacing-{3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl}`
- **Grid**: Responsive columns via media queries
- **Pairs**: Aligned via CSS Grid with `auto 1fr` template

Override tokens globally or per-component via inline styles.

---

## Migration from Raw Classes

**Before:**

```svelte
<div class="hbr-css__layout-row-lg hbr-css__layout-justify-between">...</div>
```

**After (component):**

```svelte
<HbrFlexRow gap="lg" position="justify-between">...</HbrFlexRow>
```

**After (constant):**

```svelte
<script>
	import { hbrLayout } from 'svelte-elements';
</script>

<div class={hbrLayout.row.lg}>...</div>
```

---

## Browser Support

Works in all modern browsers. Uses standard Flexbox and CSS Grid. No JavaScript layout calculations.

---

## See Also

- [Harbor Design System](https://harbor.design)
- [Component Demo](/layouts) - Live examples
- [Types Reference](./src/lib/types/) - TypeScript definitions
