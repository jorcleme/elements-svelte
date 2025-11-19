<script lang="ts">
	import {
		HbrFlexRow,
		HbrFlexCol,
		HbrGrid,
		HbrStack,
		HbrCluster,
		HbrCenter,
		HbrPairs,
		HbrLineLength
	} from '$lib/layout/index.js';
	import { hbrLayout } from '$lib/layout-classes.js';

	const demoCard =
		'padding: 1rem; background: var(--hbr-color-surface-secondary); border-radius: 4px;';
	const demoText =
		'padding: 0.5rem; background: var(--hbr-color-surface-tertiary); border-radius: 2px;';
</script>

<div class={hbrLayout.col.lg} style="padding: 2rem;">
	<h1>Harbor Layout Components</h1>

	<!-- HbrFlexRow Examples -->
	<section>
		<h2>HbrFlexRow (Horizontal Layouts)</h2>

		<h3>Different Gap Sizes</h3>
		<HbrFlexRow gap="sm">
			<div style={demoCard}>Gap: sm (12px)</div>
			<div style={demoCard}>Item 2</div>
			<div style={demoCard}>Item 3</div>
		</HbrFlexRow>

		<HbrFlexRow gap="lg">
			<div style={demoCard}>Gap: lg (24px)</div>
			<div style={demoCard}>Item 2</div>
			<div style={demoCard}>Item 3</div>
		</HbrFlexRow>

		<h3>With Position (Alignment)</h3>
		<HbrFlexRow gap="md" position="justify-between">
			<div style={demoCard}>Space</div>
			<div style={demoCard}>Between</div>
			<div style={demoCard}>Items</div>
		</HbrFlexRow>

		<HbrFlexRow gap="md" position={['justify-center', 'align-center']}>
			<div style={demoCard}>Centered Both Ways</div>
		</HbrFlexRow>
	</section>

	<!-- HbrFlexCol Examples -->
	<section>
		<h2>HbrFlexCol (Vertical Layouts)</h2>

		<HbrFlexCol gap="md">
			<div style={demoCard}>Vertical</div>
			<div style={demoCard}>Stack</div>
			<div style={demoCard}>With md gap</div>
		</HbrFlexCol>
	</section>

	<!-- HbrGrid Examples -->
	<section>
		<h2>HbrGrid (Responsive Grids)</h2>

		<h3>Custom Gap Grid</h3>
		<HbrGrid gap="md" position="justify-center">
			<div style={demoCard}>Grid 1</div>
			<div style={demoCard}>Grid 2</div>
			<div style={demoCard}>Grid 3</div>
			<div style={demoCard}>Grid 4</div>
		</HbrGrid>

		<h3>Harbor Preset Grids</h3>
		<p>Small (4/2/1 columns)</p>
		<HbrGrid gap="sm">
			<div style={demoCard}>A</div>
			<div style={demoCard}>B</div>
			<div style={demoCard}>C</div>
			<div style={demoCard}>D</div>
		</HbrGrid>

		<p>Medium (3/3/1 columns)</p>
		<HbrGrid gap="md">
			<div style={demoCard}>A</div>
			<div style={demoCard}>B</div>
			<div style={demoCard}>C</div>
		</HbrGrid>
	</section>

	<!-- Semantic Components -->
	<section>
		<h2>Semantic Components</h2>

		<h3>HbrStack (Vertical with meaning)</h3>
		<HbrStack gap="sm">
			<div style={demoCard}>Stack semantically implies vertical flow</div>
			<div style={demoCard}>Like a stack of cards</div>
			<div style={demoCard}>Or a form</div>
		</HbrStack>

		<h3>HbrCluster (Horizontal grouping)</h3>
		<HbrCluster gap="xs">
			<div style={demoCard}>Tag 1</div>
			<div style={demoCard}>Tag 2</div>
			<div style={demoCard}>Tag 3</div>
			<div style={demoCard}>Tag 4</div>
		</HbrCluster>

		<h3>HbrCenter</h3>
		<HbrCenter
			axis="both"
			style="min-height: 150px; background: var(--hbr-color-surface-secondary);"
		>
			<div style={demoCard}>Perfectly Centered</div>
		</HbrCenter>
	</section>

	<!-- HbrPairs -->
	<section>
		<h2>HbrPairs (Key-Value Layouts)</h2>

		<h3>Horizontal Pairs</h3>
		<HbrPairs variant="row">
			<div style={demoText}>Name:</div>
			<div style={demoText}>John Doe</div>
			<div style={demoText}>Email:</div>
			<div style={demoText}>john@example.com</div>
			<div style={demoText}>Role:</div>
			<div style={demoText}>Developer</div>
		</HbrPairs>

		<h3>Vertical Pairs</h3>
		<HbrPairs variant="col" style="max-width: 300px;">
			<div style={demoText}>Username</div>
			<div style={demoText}>johndoe123</div>
			<div style={demoText}>Password</div>
			<div style={demoText}>••••••••</div>
		</HbrPairs>

		<h3>Pairs with Group</h3>
		<HbrPairs variant="row" group={true}>
			<div style={demoText}>Created:</div>
			<div style={demoText}>2024-01-15</div>
			<div style={demoText}>Modified:</div>
			<div style={demoText}>2024-03-20</div>
		</HbrPairs>
	</section>

	<!-- HbrLineLength -->
	<section>
		<h2>HbrLineLength (Readable Text Width)</h2>

		<HbrLineLength size="md">
			<p style="background: var(--hbr-color-surface-secondary); padding: 1rem;">
				This text is constrained to optimal line length for 14px font. Research shows that line
				lengths between 45-75 characters are most comfortable for reading. This component
				automatically handles that for you based on font size.
			</p>
		</HbrLineLength>
	</section>

	<!-- Using Raw Classes -->
	<section>
		<h2>Using Raw Layout Classes</h2>
		<p>For one-off layouts, use the typed constants:</p>

		<div class={hbrLayout.row.lg}>
			<div style={demoCard}>Using</div>
			<div style={demoCard}>Raw</div>
			<div style={demoCard}>Classes</div>
		</div>

		<div class={`${hbrLayout.col.md} ${hbrLayout.align.center}`} style="max-width: 300px;">
			<div style={demoCard}>Composed</div>
			<div style={demoCard}>Classes</div>
		</div>
	</section>
</div>

<style>
	section {
		margin-bottom: 3rem;
	}

	h1 {
		margin-bottom: 2rem;
		font-size: 2rem;
	}

	h2 {
		margin-bottom: 1.5rem;
		padding-bottom: 0.5rem;
		border-bottom: 2px solid var(--hbr-color-border-default);
	}

	h3 {
		margin-top: 1.5rem;
		margin-bottom: 0.75rem;
		font-size: 1.1rem;
		color: var(--hbr-color-text-secondary);
	}

	p {
		margin-bottom: 0.5rem;
		color: var(--hbr-color-text-tertiary);
	}
</style>
