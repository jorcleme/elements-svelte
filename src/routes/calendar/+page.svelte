<script lang="ts">
	import { HbrCalendar, HbrButton } from '$lib/components/index.js';
	import { HbrFlexCol, HbrStack } from '$lib/layout/index.js';
	import { hbrText } from '$lib/layout-classes.js';
	import { codeToHtml } from 'shiki';
	import type { CalendarConfig } from '@harbor/elements/dist/types/components/calendar/types.d.ts';

	// State for selected dates
	let selectedDate = $state<Date | undefined>(undefined);
	let rangeStart = $state<Date | undefined>(undefined);
	let rangeEnd = $state<Date | undefined>(undefined);
	let eventDate = $state<Date | undefined>(undefined);

	// Calendar configurations
	let basicConfig = $derived.by(() => {
		return {
			defaultDate: selectedDate,
			onSelect: (date: Date) => {
				selectedDate = date;
			}
		};
	});

	let rangeConfig = $state<CalendarConfig>({
		onSelect: (date: Date) => {
			if (!rangeStart || (rangeStart && rangeEnd)) {
				rangeStart = date;
				rangeEnd = undefined;
			} else {
				rangeEnd = date;
			}
		}
	});

	let minDateConfig = $state<CalendarConfig>({
		minDate: new Date(),
		defaultDate: eventDate,
		onSelect: (date: Date) => {
			eventDate = date;
		}
	});

	// State for code examples
	let usageCode = $state('');
	let basicCode = $state('');
	let disabledCode = $state('');
	let rangeCode = $state('');

	function resetCalendars() {
		selectedDate = undefined;
		rangeStart = undefined;
		rangeEnd = undefined;
		eventDate = undefined;
	}

	// Generate code examples
	$effect(() => {
		const generateExamples = async () => {
			usageCode = await codeToHtml(
				`<` +
					`script lang="ts">
  import { HbrCalendar } from '$lib/components';
  import type { CalendarConfig } from '@harbor/elements';

  let selectedDate = $state<Date | undefined>(undefined);

  let config: CalendarConfig = {
    onSelect: (date: Date) => {
      selectedDate = date;
      console.log("Selected date:", date);
    }
  };
</` +
					`script>

<HbrCalendar config={config} />`,
				{ lang: 'svelte', theme: 'github-dark' }
			);

			basicCode = await codeToHtml(
				`<` +
					`script lang="ts">
  import type { CalendarConfig } from '@harbor/elements';

  let selectedDate = $state<Date | undefined>(undefined);

  let config: CalendarConfig = {
    onSelect: (date: Date) => {
      selectedDate = date;
    }
  };
</` +
					`script>

<HbrCalendar config={config} />

{#if selectedDate}
  <p>Selected: {selectedDate.toLocaleDateString()}</p>
{/if}`,
				{ lang: 'svelte', theme: 'github-dark' }
			);

			disabledCode = await codeToHtml(
				`<` +
					`script lang="ts">
  import type { CalendarConfig } from '@harbor/elements';

  let config: CalendarConfig = {
    minDate: new Date(), // Disable dates before today
    onSelect: (date: Date) => {
      console.log("Selected:", date);
    }
  };
</` +
					`script>

<HbrCalendar config={config} />`,
				{ lang: 'svelte', theme: 'github-dark' }
			);

			rangeCode = await codeToHtml(
				`<` +
					`script lang="ts">
  import type { CalendarConfig } from '@harbor/elements';

  let rangeStart = $state<Date | undefined>(undefined);
  let rangeEnd = $state<Date | undefined>(undefined);

  let config: CalendarConfig = {
    onSelect: (date: Date) => {
      if (!rangeStart || (rangeStart && rangeEnd)) {
        rangeStart = date;
        rangeEnd = undefined;
      } else {
        rangeEnd = date;
      }
    }
  };
</` +
					`script>

<HbrCalendar config={config} />`,
				{ lang: 'svelte', theme: 'github-dark' }
			);
		};

		generateExamples();
	});
</script>

<div class="w-full min-h-screen p-8">
	<HbrFlexCol gap="xl" style="max-width: 1200px; margin: 0 auto;">
		<!-- Header -->
		<header>
			<h1 class={hbrText.heading.xlBold}>Calendar Component</h1>
			<p class={hbrText.secondary.md}>
				A flexible calendar component for date selection with support for single dates, ranges, and
				disabled dates.
			</p>
		</header>

		<!-- Basic Calendar -->
		<section class="section-basic">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Basic Calendar</h2>
				<p class={hbrText.secondary.sm}>
					Click on any date to select it. The calendar automatically handles month and year
					navigation.
				</p>

				<div class="demo-container">
					<HbrCalendar
						config={basicConfig}
						onhbr-day-click={(e) => {
							selectedDate = e.detail.date;
						}}
					/>
					{#if selectedDate}
						<p class={hbrText.primary.md} style="margin-top: var(--hbr-spacing-md);">
							Selected Date: <strong>{selectedDate.toLocaleDateString()}</strong>
						</p>
					{/if}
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

		<!-- Date Range Selection -->
		<section class="section-range">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Date Range Selection</h2>
				<p class={hbrText.secondary.sm}>
					Select two dates to define a range. Click the first date to start, then click the second
					date to complete the range.
				</p>

				<div class="demo-container">
					<HbrCalendar
						config={rangeConfig}
						onhbr-day-click={(e) => {
							console.log(e);
						}}
					/>
					<div style="margin-top: var(--hbr-spacing-md);">
						{#if rangeStart}
							<p class={hbrText.primary.md}>
								Start Date: <strong>{rangeStart.toLocaleDateString()}</strong>
							</p>
						{/if}
						{#if rangeEnd}
							<p class={hbrText.primary.md}>
								End Date: <strong>{rangeEnd.toLocaleDateString()}</strong>
							</p>
						{/if}
						{#if rangeStart && rangeEnd}
							<p class={hbrText.secondary.sm} style="margin-top: var(--hbr-spacing-xs);">
								Range: {rangeStart.toLocaleDateString()} to {rangeEnd.toLocaleDateString()}
							</p>
						{/if}
					</div>
				</div>

				{#if rangeCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html rangeCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Disabled Dates -->
		<section class="section-disabled">
			<HbrFlexCol gap="md">
				<h2 class={hbrText.heading.lgBold}>Minimum Date</h2>
				<p class={hbrText.secondary.sm}>
					Set a minimum date to prevent selection of past dates. Useful for booking systems and
					event planners.
				</p>

				<div class="demo-container">
					<HbrCalendar config={minDateConfig} />
					{#if eventDate}
						<p class={hbrText.primary.md} style="margin-top: var(--hbr-spacing-md);">
							Event Date: <strong>{eventDate.toLocaleDateString()}</strong>
						</p>
					{/if}
				</div>

				{#if disabledCode}
					<details class="code-block">
						<summary class={hbrText.primary.smSemibold}>View Code</summary>
						<div class="code-container">
							{@html disabledCode}
						</div>
					</details>
				{/if}
			</HbrFlexCol>
		</section>

		<!-- Reset Button -->
		<section class="section-controls">
			<HbrButton sentiment="neutral" onclick={resetCalendars}>Reset All Calendars</HbrButton>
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
					<h3 class={hbrText.heading.mdBold}>Props</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config</code>
								<span class={hbrText.secondary.sm}
									>CalendarConfig object to configure the calendar behavior</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config.defaultDate</code>
								<span class={hbrText.secondary.sm}
									>The initial date to view when first opened (Date object)</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config.minDate</code>
								<span class={hbrText.secondary.sm}
									>Minimum selectable date (Date object or string)</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config.maxDate</code>
								<span class={hbrText.secondary.sm}
									>Maximum selectable date (Date object or string)</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config.onSelect</code>
								<span class={hbrText.secondary.sm}
									>Callback function when a date is selected (selectedDate: Date) => void</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config.firstDay</code>
								<span class={hbrText.secondary.sm}>First day of week (0 = Sunday, 1 = Monday)</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config.disableWeekends</code>
								<span class={hbrText.secondary.sm}>Disable weekend dates</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>config.i18n</code>
								<span class={hbrText.secondary.sm}
									>Internationalization settings for months and weekdays</span
								>
							</div>
						</HbrStack>
					</div>
				</div>

				<div>
					<h3 class={hbrText.heading.mdBold}>Events</h3>
					<div class="props-table">
						<HbrStack gap="sm">
							<div class="prop-row">
								<code class={hbrText.mono.xs}>hbr-day-click</code>
								<span class={hbrText.secondary.sm}
									>Emitted when a day is clicked. Detail contains date info.</span
								>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>hbr-day-focus</code>
								<span class={hbrText.secondary.sm}>Emitted when a day receives focus</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>hbr-day-view</code>
								<span class={hbrText.secondary.sm}>Emitted when switching to day view</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>hbr-month-view</code>
								<span class={hbrText.secondary.sm}>Emitted when switching to month view</span>
							</div>
							<div class="prop-row">
								<code class={hbrText.mono.xs}>hbr-year-view</code>
								<span class={hbrText.secondary.sm}>Emitted when switching to year view</span>
							</div>
						</HbrStack>
					</div>
				</div>

				<div>
					<h3 class={hbrText.heading.mdBold}>Best Practices</h3>
					<ul class="list-disc list-inside space-y-2" style="color: var(--hbr-color-neutral-40);">
						<li>Use config.onSelect callback to respond to user date selections</li>
						<li>Set config.minDate and config.maxDate to restrict selectable date ranges</li>
						<li>For date ranges, implement custom logic in the onSelect callback</li>
						<li>Use config.defaultDate to set the initial calendar view</li>
						<li>Configure config.i18n for international applications</li>
						<li>Use config.disableWeekends or config.disableDayFn for custom disable logic</li>
					</ul>
				</div>
			</HbrFlexCol>
		</section>
	</HbrFlexCol>
</div>

<style>
	.demo-container {
		padding: var(--hbr-spacing-lg);
		background: var(--hbr-color-neutral-bg);
		border: 1px solid var(--hbr-color-neutral-border);
		border-radius: var(--hbr-border-radius-md);
	}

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
		min-width: 180px;
		color: var(--hbr-color-interact);
		font-weight: var(--hbr-font-weight-semibold);
	}
</style>
