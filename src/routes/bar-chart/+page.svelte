<script lang="ts">
	import { HbrBarChart, HbrButton, HbrIcon, HbrTooltip } from '$lib/components/index.js';
	import { HbrFlexCol, HbrFlexRow, HbrStack } from '$lib/layout/index.js';
	import { hbrText } from '$lib/layout-classes.js';
	import { fileCsv } from '@harbor/elements/icons/index.js';
	import { codeToHtml } from 'shiki';

	// Sample data similar to React example
	const barBasicData = [
		{ country: 'AD', Value: 77, 'No Data': 23 },
		{ country: 'AE', Value: 60, 'No Data': 40 },
		{ country: 'AF', Value: 85, 'No Data': 15 },
		{ country: 'AG', Value: 45, 'No Data': 55 },
		{ country: 'AI', Value: 92, 'No Data': 8 }
	];

	const groupedData = [
		{ quarter: 'Q1', Sales: 120, Revenue: 240, Profit: 180 },
		{ quarter: 'Q2', Sales: 150, Revenue: 300, Profit: 220 },
		{ quarter: 'Q3', Sales: 180, Revenue: 360, Profit: 280 },
		{ quarter: 'Q4', Sales: 200, Revenue: 400, Profit: 320 }
	];

	const stackedData = [
		{ month: 'Jan', Desktop: 50, Mobile: 30, Tablet: 20 },
		{ month: 'Feb', Desktop: 60, Mobile: 40, Tablet: 25 },
		{ month: 'Mar', Desktop: 70, Mobile: 50, Tablet: 30 },
		{ month: 'Apr', Desktop: 80, Mobile: 60, Tablet: 35 }
	];

	// Configurations
	const basicVerticalConfig = {
		layout: 'vertical',
		keys: ['Value', 'No Data'],
		margin: { top: 20, right: 20, bottom: 60, left: 50 },
		data: barBasicData,
		enableLabel: true,
		labelSkipHeight: 0,
		indexBy: 'country',
		gridYValues: [0, 50, 100],
		axisLeft: {
			legendOffset: -44,
			legend: 'Y axis Description (unit)'
		},
		axisBottom: {
			legend: 'X axis Description'
		},
		legends: [
			{
				translateY: 60
			}
		],
		tooltip: (bar: any) => `$${bar.formattedValue} / ${bar.formattedValue}%`
	};

	const horizontalConfig = {
		layout: 'horizontal',
		keys: ['Value', 'No Data'],
		margin: { top: 20, right: 60, bottom: 50, left: 100 },
		data: barBasicData,
		enableLabel: false,
		indexBy: 'country',
		axisLeft: {
			legend: 'Countries'
		},
		axisBottom: {
			legend: 'Values'
		}
	};

	const groupedConfig = $state({
		layout: 'vertical',
		keys: ['Sales', 'Revenue', 'Profit'],
		margin: { top: 20, right: 100, bottom: 60, left: 60 },
		data: groupedData,
		enableLabel: true,
		labelSkipHeight: 10,
		indexBy: 'quarter',
		groupMode: 'grouped',
		axisLeft: {
			legendOffset: -50,
			legend: 'Amount ($)'
		},
		axisBottom: {
			legend: 'Quarter'
		},
		legends: [
			{
				anchor: 'right',
				direction: 'column',
				translateX: 100,
				translateY: 0
			}
		]
	});

	const stackedConfig = $state({
		layout: 'vertical',
		keys: ['Desktop', 'Mobile', 'Tablet'],
		margin: { top: 20, right: 100, bottom: 60, left: 60 },
		data: stackedData,
		enableLabel: true,
		labelSkipHeight: 0,
		indexBy: 'month',
		groupMode: 'stacked',
		axisLeft: {
			legendOffset: -50,
			legend: 'Users'
		},
		axisBottom: {
			legend: 'Month'
		},
		legends: [
			{
				anchor: 'right',
				direction: 'column',
				translateX: 100,
				translateY: 0
			}
		]
	});

	// State for code examples
	let usageCode = $state('');
	let basicCode = $state('');
	let horizontalCode = $state('');
	let groupedCode = $state('');
	let stackedCode = $state('');

	// Download handler
	function handleDownload(event: Event) {
		const target = event.target as HTMLElement;
		const chart = target.closest('hbr-bar-chart');
		if (chart) {
			(chart as any).download('Export.csv');
		}
	}

	// Generate code examples
	$effect(() => {
		const generateExamples = async () => {
			// Usage example
			usageCode = await codeToHtml(
				'<' +
					'script' +
					'>\n' +
					"  import { HbrBarChart, HbrButton, HbrIcon, HbrTooltip } from '$lib/components';\n" +
					"  import { fileCsv } from '@harbor/elements/icons';\n\n" +
					'  const data = [\n' +
					"    { country: 'AD', 'Value': 77, 'No Data': 23 },\n" +
					"    { country: 'AE', 'Value': 60, 'No Data': 40 }\n" +
					'  ];\n\n' +
					'  const config = {\n' +
					"    layout: 'vertical',\n" +
					"    keys: ['Value', 'No Data'],\n" +
					'    margin: { top: 20, right: 20, bottom: 60, left: 50 },\n' +
					'    data: data,\n' +
					"    indexBy: 'country',\n" +
					'    enableLabel: true\n' +
					'  };\n\n' +
					'  function onUpdate(config) {\n' +
					"    console.log('Config updated:', config);\n" +
					'    return config;\n' +
					'  }\n\n' +
					'  function handleDownload(event) {\n' +
					"    event.target.closest('hbr-bar-chart').download('Export.csv');\n" +
					'  }\n' +
					'<' +
					'/script>\n\n' +
					'<HbrBarChart config={config} modifyHbrConfig={onUpdate}>\n' +
					'  {#snippet slotHeaderTitle()}\n' +
					'    Bar Chart Title\n' +
					'  {/snippet}\n' +
					'  {#snippet slotHeaderAction()}\n' +
					'    <HbrTooltip content="Download CSV">\n' +
					'      <HbrButton variant="text" onclick={handleDownload}>\n' +
					'        <HbrIcon asset={fileCsv} label="Download Data" />\n' +
					'      </HbrButton>\n' +
					'    </HbrTooltip>\n' +
					'  {/snippet}\n' +
					'</HbrBarChart>',
				{
					lang: 'svelte',
					theme: 'github-dark'
				}
			);

			// Basic vertical bar chart
			basicCode = await codeToHtml(
				'const config = {\n' +
					"  layout: 'vertical',\n" +
					"  keys: ['Value', 'No Data'],\n" +
					'  margin: { top: 20, right: 20, bottom: 60, left: 50 },\n' +
					'  data: barBasicData,\n' +
					'  enableLabel: true,\n' +
					'  labelSkipHeight: 0,\n' +
					"  indexBy: 'country',\n" +
					'  gridYValues: [0, 50, 100],\n' +
					'  axisLeft: {\n' +
					'    legendOffset: -44,\n' +
					"    legend: 'Y axis Description (unit)'\n" +
					'  },\n' +
					'  axisBottom: {\n' +
					"    legend: 'X axis Description'\n" +
					'  },\n' +
					'  legends: [{\n' +
					'    translateY: 60\n' +
					'  }],\n' +
					'  tooltip: (bar) => `$${bar.formattedValue} / ${bar.formattedValue}%`\n' +
					'};',
				{
					lang: 'typescript',
					theme: 'github-dark'
				}
			);

			// Horizontal bar chart
			horizontalCode = await codeToHtml(
				'const config = {\n' +
					"  layout: 'horizontal',\n" +
					"  keys: ['Value', 'No Data'],\n" +
					'  margin: { top: 20, right: 60, bottom: 50, left: 100 },\n' +
					'  data: barBasicData,\n' +
					'  enableLabel: false,\n' +
					"  indexBy: 'country',\n" +
					'  axisLeft: {\n' +
					"    legend: 'Countries'\n" +
					'  },\n' +
					'  axisBottom: {\n' +
					"    legend: 'Values'\n" +
					'  }\n' +
					'};',
				{
					lang: 'typescript',
					theme: 'github-dark'
				}
			);

			// Grouped bar chart
			groupedCode = await codeToHtml(
				'const config = {\n' +
					"  layout: 'vertical',\n" +
					"  keys: ['Sales', 'Revenue', 'Profit'],\n" +
					'  margin: { top: 20, right: 100, bottom: 60, left: 60 },\n' +
					'  data: groupedData,\n' +
					'  enableLabel: true,\n' +
					'  labelSkipHeight: 10,\n' +
					"  indexBy: 'quarter',\n" +
					"  groupMode: 'grouped',\n" +
					'  axisLeft: {\n' +
					'    legendOffset: -50,\n' +
					"    legend: 'Amount ($)'\n" +
					'  },\n' +
					'  axisBottom: {\n' +
					"    legend: 'Quarter'\n" +
					'  },\n' +
					'  legends: [{\n' +
					"    anchor: 'right',\n" +
					"    direction: 'column',\n" +
					'    translateX: 100,\n' +
					'    translateY: 0\n' +
					'  }]\n' +
					'};',
				{
					lang: 'typescript',
					theme: 'github-dark'
				}
			);

			// Stacked bar chart
			stackedCode = await codeToHtml(
				'const config = {\n' +
					"  layout: 'vertical',\n" +
					"  keys: ['Desktop', 'Mobile', 'Tablet'],\n" +
					'  margin: { top: 20, right: 100, bottom: 60, left: 60 },\n' +
					'  data: stackedData,\n' +
					'  enableLabel: true,\n' +
					'  labelSkipHeight: 0,\n' +
					"  indexBy: 'month',\n" +
					"  groupMode: 'stacked',\n" +
					'  axisLeft: {\n' +
					'    legendOffset: -50,\n' +
					"    legend: 'Users'\n" +
					'  },\n' +
					'  axisBottom: {\n' +
					"    legend: 'Month'\n" +
					'  },\n' +
					'  legends: [{\n' +
					"    anchor: 'right',\n" +
					"    direction: 'column',\n" +
					'    translateX: 100,\n' +
					'    translateY: 0\n' +
					'  }]\n' +
					'};',
				{
					lang: 'typescript',
					theme: 'github-dark'
				}
			);
		};

		generateExamples();
	});
</script>

<div class="w-full min-h-screen p-8">
	<HbrFlexCol gap="xl" style="max-width: 1400px; margin: 0 auto;">
		<!-- Header -->
		<header>
			<h1 class={hbrText.heading.xlBold}>Bar Chart Component</h1>
			<p class={hbrText.secondary.md}>
				Comprehensive demonstration of the HbrBarChart component with various configurations
				including vertical, horizontal, grouped, and stacked layouts.
			</p>
		</header>

		<!-- Basic Vertical Bar Chart -->
		<section class="section-basic">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Basic Vertical Bar Chart</h2>
				<p class={hbrText.secondary.sm}>
					A vertical bar chart with labels enabled and custom tooltip formatting.
				</p>

				<div style="height: 400px; width: 100%;">
					<HbrBarChart config={basicVerticalConfig} height="400px" width="100%">
						{#snippet slotHeaderTitle()}
							<span class={hbrText.primary.mdSemibold}
								>enableLabel with labelSkipHeight=0 shows bar item value</span
							>
						{/snippet}
						{#snippet slotHeaderAction()}
							<HbrTooltip content="Download CSV">
								<HbrButton variant="text" onclick={handleDownload}>
									<HbrIcon asset={fileCsv} label="Download Data" />
								</HbrButton>
							</HbrTooltip>
						{/snippet}
					</HbrBarChart>
				</div>

				{#if basicCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html basicCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Horizontal Bar Chart -->
		<section class="section-horizontal">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Horizontal Bar Chart</h2>
				<p class={hbrText.secondary.sm}>
					A horizontal bar chart with labels disabled for a cleaner look.
				</p>

				<div style="height: 400px; width: 100%;">
					<HbrBarChart config={horizontalConfig} height="400px" width="100%">
						{#snippet slotHeaderTitle()}
							<span class={hbrText.primary.mdSemibold}>Horizontal Layout</span>
						{/snippet}
						{#snippet slotHeaderAction()}
							<HbrTooltip content="Download CSV">
								<HbrButton variant="text" onclick={handleDownload}>
									<HbrIcon asset={fileCsv} label="Download Data" />
								</HbrButton>
							</HbrTooltip>
						{/snippet}
					</HbrBarChart>
				</div>

				{#if horizontalCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html horizontalCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Grouped Bar Chart -->
		<section class="section-grouped">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Grouped Bar Chart</h2>
				<p class={hbrText.secondary.sm}>
					Multiple data series displayed side-by-side for easy comparison across categories.
				</p>

				<div style="height: 400px; width: 100%;">
					<HbrBarChart config={groupedConfig} height="400px" width="100%">
						{#snippet slotHeaderTitle()}
							<span class={hbrText.primary.mdSemibold}>Quarterly Performance (Grouped)</span>
						{/snippet}
						{#snippet slotHeaderAction()}
							<HbrTooltip content="Download CSV">
								<HbrButton variant="text" onclick={handleDownload}>
									<HbrIcon asset={fileCsv} label="Download Data" />
								</HbrButton>
							</HbrTooltip>
						{/snippet}
					</HbrBarChart>
				</div>

				{#if groupedCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html groupedCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Stacked Bar Chart -->
		<section class="section-stacked">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Stacked Bar Chart</h2>
				<p class={hbrText.secondary.sm}>
					Data series stacked on top of each other to show composition and total values.
				</p>

				<div style="height: 400px; width: 100%;">
					<HbrBarChart config={stackedConfig} height="400px" width="100%">
						{#snippet slotHeaderTitle()}
							<span class={hbrText.primary.mdSemibold}>User Distribution (Stacked)</span>
						{/snippet}
						{#snippet slotHeaderAction()}
							<HbrTooltip content="Download CSV">
								<HbrButton variant="text" onclick={handleDownload}>
									<HbrIcon asset={fileCsv} label="Download Data" />
								</HbrButton>
							</HbrTooltip>
						{/snippet}
					</HbrBarChart>
				</div>

				{#if stackedCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html stackedCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Usage Documentation -->
		<section class="section-usage">
			<HbrFlexCol gap="lg">
				<h2 class={hbrText.heading.lgBold}>Usage</h2>

				{#if usageCode}
					<div class="code-container">
						{@html usageCode}
					</div>
				{/if}

				<div>
					<h3 class={hbrText.heading.mdBold}>Configuration Props</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>layout</code>
								<span class={hbrText.secondary.sm}
									>'vertical' | 'horizontal' - Chart orientation</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>keys</code>
								<span class={hbrText.secondary.sm}>string[] - Data keys to display as bars</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>data</code>
								<span class={hbrText.secondary.sm}>Array - Chart data with indexBy key</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>indexBy</code>
								<span class={hbrText.secondary.sm}
									>string - Property to use for x-axis categories</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>groupMode</code>
								<span class={hbrText.secondary.sm}
									>'grouped' | 'stacked' - How to display multiple series</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>enableLabel</code>
								<span class={hbrText.secondary.sm}>boolean - Show values on bars</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>labelSkipHeight</code>
								<span class={hbrText.secondary.sm}
									>number - Skip labels on bars below this height</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>margin</code>
								<span class={hbrText.secondary.sm}
									>{'{'} top, right, bottom, left {'}'} - Chart margins</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>axisLeft</code>
								<span class={hbrText.secondary.sm}
									>object - Left axis configuration with legend</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>axisBottom</code>
								<span class={hbrText.secondary.sm}
									>object - Bottom axis configuration with legend</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>legends</code>
								<span class={hbrText.secondary.sm}
									>Array - Legend configuration and positioning</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>tooltip</code>
								<span class={hbrText.secondary.sm}>function - Custom tooltip formatter</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>gridYValues</code>
								<span class={hbrText.secondary.sm}>number[] - Y-axis grid line values</span>
							</div>
						</HbrStack>
					</div>
				</div>

				<div>
					<h3 class={hbrText.heading.mdBold}>Methods</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>download(filename: string)</code>
								<span class={hbrText.secondary.sm}>Export chart data as CSV</span>
							</div>
						</HbrStack>
					</div>
				</div>

				<div>
					<h3 class={hbrText.heading.mdBold}>Snippets</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>slotHeaderTitle</code>
								<span class={hbrText.secondary.sm}>Chart title area</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>slotHeaderAction</code>
								<span class={hbrText.secondary.sm}>Action buttons (e.g., download, settings)</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>slotFooter</code>
								<span class={hbrText.secondary.sm}>Chart footer content</span>
							</div>
						</HbrStack>
					</div>
				</div>
			</HbrFlexCol>
		</section>
	</HbrFlexCol>
</div>

<style>
	.code-block {
		border: 1px solid var(--hbr-color-neutral-border);
		border-radius: var(--hbr-border-radius-md);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-neutral-bg-weak);
	}

	.code-block summary {
		cursor: pointer;
		padding: var(--hbr-spacing-xs);
	}

	.code-block summary:hover {
		color: var(--hbr-color-interact);
	}

	.code-container {
		margin-top: var(--hbr-spacing-sm);
		border-radius: var(--hbr-border-radius-sm);
		overflow: auto;
	}

	.code-container :global(pre) {
		margin: 0;
		padding: var(--hbr-spacing-md);
		border-radius: var(--hbr-border-radius-sm);
		font-size: var(--hbr-font-size-xs);
		line-height: 1.5;
	}

	.props-table {
		border: 1px solid var(--hbr-color-neutral-border);
		border-radius: var(--hbr-border-radius-md);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-neutral-bg);
		margin-top: var(--hbr-spacing-sm);
	}

	.prop-row {
		display: flex;
		gap: var(--hbr-spacing-md);
		padding: var(--hbr-spacing-xs) 0;
		border-bottom: 1px solid var(--hbr-color-neutral-border-weak);
	}

	.prop-row:last-child {
		border-bottom: none;
	}

	.prop-row code {
		min-width: 200px;
		color: var(--hbr-color-interact);
		font-weight: var(--hbr-font-weight-semibold);
	}
</style>
