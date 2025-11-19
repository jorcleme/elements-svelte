# Harbor Layout Quick Reference

## Component API

```typescript
// All layout components accept:
{
  as?: keyof HTMLElementTagNameMap;  // 'div' | 'section' | 'article' | ...
  classname?: string;                // Additional classes
  children?: Snippet;                // Content
}
```

### Flex Layouts

```svelte
<HbrFlexRow gap="md" position="justify-between" />
<HbrFlexCol gap="lg" position={['align-center', 'justify-start']} />
```

**Gap sizes:** `'3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | 'base'`

**Position values:**

- Justify: `'justify-start' | 'justify-center' | 'justify-end' | 'justify-between' | 'justify-around' | 'justify-evenly'`
- Align: `'align-start' | 'align-center' | 'align-end'`
- Self: `'justify-self-start' | 'justify-self-end'`

### Grid Layouts

```svelte
<HbrGrid variant="md" /> // Harbor preset
<HbrGrid gap="lg" position="align-center" /> // Custom
```

**Variants:** `'sm'` (4/2/1 cols) | `'md'` (3/3/1 cols) | `'lg'` (12/6 cols)

### Semantic Layouts

```svelte
<HbrStack gap="md">...</HbrStack> // Vertical stack
<HbrCluster gap="xs">...</HbrCluster> // Horizontal cluster
<HbrCenter axis="both">...</HbrCenter> // Center content
```

### Specialized

```svelte
<HbrPairs variant="row" align="end" group={true} />
<HbrLineLength size="md">...</HbrLineLength>
```

## Class Constants

```svelte
<script>
	import { hbrLayout } from 'svelte-elements';
</script>

<!-- Row gaps -->
<div class={hbrLayout.row.sm}>...</div>
<div class={hbrLayout.row.lg}>...</div>

<!-- Column gaps -->
<div class={hbrLayout.col.md}>...</div>

<!-- Grid presets -->
<div class={hbrLayout.grid.md}>...</div>

<!-- Positioning -->
<div class={`${hbrLayout.row.md} ${hbrLayout.justify.between}`}>...</div>

<!-- Pairs -->
<dl class={hbrLayout.pairs.row}>
	<dt>Key</dt>
	<dd>Value</dd>
</dl>
```

## Common Patterns

### Form

```svelte
<HbrStack gap="lg">
	<HbrStack gap="sm">
		<label>Field</label>
		<input />
	</HbrStack>
	<HbrCluster gap="md" position="justify-end">
		<button>Cancel</button>
		<button>Submit</button>
	</HbrCluster>
</HbrStack>
```

### Card Grid

```svelte
<HbrGrid variant="md">
	{#each items as item}
		<HbrStack gap="sm">
			<h3>{item.title}</h3>
			<p>{item.text}</p>
		</HbrStack>
	{/each}
</HbrGrid>
```

### Centered Hero

```svelte
<HbrCenter axis="both" style="min-height: 80vh;">
	<HbrStack gap="lg" position="align-center">
		<h1>Title</h1>
		<HbrCluster gap="md">
			<button>CTA 1</button>
			<button>CTA 2</button>
		</HbrCluster>
	</HbrStack>
</HbrCenter>
```

### Metadata

```svelte
<HbrPairs variant="row" align="end">
	<dt>Created</dt>
	<dd>{date}</dd>
	<dt>Status</dt>
	<dd>{status}</dd>
</HbrPairs>
```

## Migration

**Before:**

```html
<div class="hbr-css__layout-row-lg hbr-css__layout-justify-between"></div>
```

**After (component):**

```svelte
<HbrFlexRow gap="lg" position="justify-between">
```

**After (constant):**

```svelte
<div class={hbrLayout.row.lg}>
```
