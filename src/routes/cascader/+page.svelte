<script lang="ts">
	import { codeToHtml } from 'shiki';
	import HbrCascader from '$lib/components/HbrCascader.svelte';
	import HbrFlexCol from '$lib/layout/HbrFlexCol.svelte';
	import HbrFlexRow from '$lib/layout/HbrFlexRow.svelte';
	import HbrCombobox from '$lib/components/HbrCombobox.svelte';
	import HbrDropdown from '$lib/components/HbrDropdown.svelte';
	import HbrMenu from '$lib/components/HbrMenu.svelte';
	import HbrMenuItem from '$lib/components/HbrMenuItem.svelte';
	import HbrIcon from '$lib/components/HbrIcon.svelte';
	import type { count } from 'console';

	const createHashMap = (data: typeof countries) => {
		const map: Record<string, string> = {};

		const traverse = (node?: {
			id: string;
			name: string;
			children?: Array<{
				id: string;
				name: string;
				children?: Array<{ id: string; name: string }>;
			}>;
		}) => {
			if (!node) return;
			map[node.id] = node.name;
			if (node.children) {
				node.children.forEach((child) => traverse(child));
			}
		};

		data.forEach((item) => traverse(item));
		return map;
	};

	const countries = $state([
		{
			id: '1',
			name: 'Africa',
			children: [
				{
					id: '1.1',
					name: 'Northern Africa',
					children: [
						{ id: '1.1.1', name: 'Algeria' },
						{ id: '1.1.2', name: 'Egypt' },
						{ id: '1.1.3', name: 'Libya' },
						{ id: '1.1.4', name: 'Mauritania' },
						{ id: '1.1.5', name: 'Morocco' },
						{ id: '1.1.6', name: 'Sudan' },
						{ id: '1.1.7', name: 'Tunisia' }
					]
				},
				{
					id: '1.2',
					name: 'Sub-Saharan Africa',
					children: [
						{ id: '1.2.1', name: 'Angola' },
						{ id: '1.2.2', name: 'Benin' },
						{ id: '1.2.3', name: 'Botswana' },
						{ id: '1.2.4', name: 'Burkina Faso' },
						{ id: '1.2.5', name: 'Burundi' },
						{ id: '1.2.6', name: 'Cabo Verde' },
						{ id: '1.2.7', name: 'Cameroon' },
						{ id: '1.2.8', name: 'Central African Republic' },
						{ id: '1.2.9', name: 'Chad' },
						{ id: '1.2.10', name: 'Comoros' },
						{ id: '1.2.11', name: 'Congo, Democratic Republic of the' },
						{ id: '1.2.12', name: 'Congo, Republic of the' },
						{ id: '1.2.13', name: 'Djibouti' },
						{ id: '1.2.14', name: 'Equatorial Guinea' },
						{ id: '1.2.15', name: 'Eritrea' },
						{ id: '1.2.16', name: 'Eswatini' },
						{ id: '1.2.17', name: 'Ethiopia' },
						{ id: '1.2.18', name: 'Gabon' },
						{ id: '1.2.19', name: 'Gambia' },
						{ id: '1.2.20', name: 'Ghana' },
						{ id: '1.2.21', name: 'Guinea' },
						{ id: '1.2.22', name: 'Guinea-Bissau' },
						{ id: '1.2.23', name: 'Ivory Coast' },
						{ id: '1.2.24', name: 'Kenya' },
						{ id: '1.2.25', name: 'Lesotho' },
						{ id: '1.2.26', name: 'Liberia' },
						{ id: '1.2.27', name: 'Madagascar' },
						{ id: '1.2.28', name: 'Malawi' },
						{ id: '1.2.29', name: 'Mali' },
						{ id: '1.2.30', name: 'Mauritius' },
						{ id: '1.2.31', name: 'Mozambique' },
						{ id: '1.2.32', name: 'Namibia' },
						{ id: '1.2.33', name: 'Niger' },
						{ id: '1.2.34', name: 'Nigeria' },
						{ id: '1.2.35', name: 'Rwanda' },
						{ id: '1.2.36', name: 'Sao Tome and Principe' },
						{ id: '1.2.37', name: 'Senegal' },
						{ id: '1.2.38', name: 'Seychelles' },
						{ id: '1.2.39', name: 'Sierra Leone' },
						{ id: '1.2.40', name: 'Somalia' },
						{ id: '1.2.41', name: 'South Africa' },
						{ id: '1.2.42', name: 'South Sudan' },
						{ id: '1.2.43', name: 'Sudan' },
						{ id: '1.2.44', name: 'Togo' },
						{ id: '1.2.45', name: 'Uganda' },
						{ id: '1.2.46', name: 'United Republic of Tanzania' },
						{ id: '1.2.47', name: 'Zambia' },
						{ id: '1.2.48', name: 'Zimbabwe' }
					]
				}
			]
		},
		{
			id: '2',
			name: 'Asia',
			children: [
				{
					id: '2.1',
					name: 'Central Asia',
					children: [
						{ id: '2.1.1', name: 'Kazakhstan' },
						{ id: '2.1.2', name: 'Kyrgyzstan' },
						{ id: '2.1.3', name: 'Tajikistan' },
						{ id: '2.1.4', name: 'Turkmenistan' },
						{ id: '2.1.5', name: 'Uzbekistan' }
					]
				},
				{
					id: '2.2',
					name: 'East Asia',
					children: [
						{ id: '2.2.1', name: 'China' },
						{ id: '2.2.2', name: 'Hong Kong' },
						{ id: '2.2.3', name: 'Japan' },
						{ id: '2.2.4', name: 'Macao' },
						{ id: '2.2.5', name: 'Mongolia' },
						{ id: '2.2.6', name: 'North Korea' },
						{ id: '2.2.7', name: 'South Korea' },
						{ id: '2.2.8', name: 'Taiwan' }
					]
				},
				{
					id: '2.3',
					name: 'South Asia',
					children: [
						{ id: '2.3.1', name: 'Afghanistan' },
						{ id: '2.3.2', name: 'Bangladesh' },
						{ id: '2.3.3', name: 'Bhutan' },
						{ id: '2.3.4', name: 'India' },
						{ id: '2.3.5', name: 'Maldives' },
						{ id: '2.3.6', name: 'Nepal' },
						{ id: '2.3.7', name: 'Pakistan' },
						{ id: '2.3.8', name: 'Sri Lanka' }
					]
				},
				{
					id: '2.4',
					name: 'Southeast Asia',
					children: [
						{ id: '2.4.1', name: 'Brunei' },
						{ id: '2.4.2', name: 'Burma (Myanmar)' },
						{ id: '2.4.3', name: 'Cambodia' },
						{ id: '2.4.4', name: 'East Timor (Timor-Leste)' },
						{ id: '2.4.5', name: 'Indonesia' },
						{ id: '2.4.6', name: 'Laos' },
						{ id: '2.4.7', name: 'Malaysia' },
						{ id: '2.4.8', name: 'Philippines' },
						{ id: '2.4.9', name: 'Singapore' },
						{ id: '2.4.10', name: 'Thailand' },
						{ id: '2.4.11', name: 'Vietnam' }
					]
				},
				{
					id: '2.5',
					name: 'Western Asia',
					children: [
						{ id: '2.5.1', name: 'Armenia' },
						{ id: '2.5.2', name: 'Azerbaijan' },
						{ id: '2.5.3', name: 'Bahrain' },
						{ id: '2.5.4', name: 'Cyprus' },
						{ id: '2.5.5', name: 'Georgia' },
						{ id: '2.5.6', name: 'Iraq' },
						{ id: '2.5.7', name: 'Israel' },
						{ id: '2.5.8', name: 'Jordan' },
						{ id: '2.5.9', name: 'Kuwait' },
						{ id: '2.5.10', name: 'Lebanon' },
						{ id: '2.5.11', name: 'Oman' },
						{ id: '2.5.12', name: 'Palestine' },
						{ id: '2.5.13', name: 'Qatar' },
						{ id: '2.5.14', name: 'Saudi Arabia' },
						{ id: '2.5.15', name: 'Syria' },
						{ id: '2.5.16', name: 'Turkey' },
						{ id: '2.5.17', name: 'United Arab Emirates' },
						{ id: '2.5.18', name: 'Yemen' }
					]
				}
			]
		},
		{
			id: '3',
			name: 'Europe',
			children: [
				{
					id: '3.1',
					name: 'Eastern Europe',
					children: [
						{ id: '3.1.1', name: 'Belarus' },
						{ id: '3.1.2', name: 'Bulgaria' },
						{ id: '3.1.3', name: 'Czech Republic' },
						{ id: '3.1.4', name: 'Hungary' },
						{ id: '3.1.5', name: 'Moldova' },
						{ id: '3.1.6', name: 'Poland' },
						{ id: '3.1.7', name: 'Romania' },
						{ id: '3.1.8', name: 'Russia' },
						{ id: '3.1.9', name: 'Slovakia' },
						{ id: '3.1.10', name: 'Ukraine' }
					]
				},
				{
					id: '3.2',
					name: 'Northern Europe',
					children: [
						{ id: '3.2.1', name: 'Denmark' },
						{ id: '3.2.2', name: 'Estonia' },
						{ id: '3.2.3', name: 'Finland' },
						{ id: '3.2.4', name: 'Iceland' },
						{ id: '3.2.5', name: 'Ireland' },
						{ id: '3.2.6', name: 'Latvia' },
						{ id: '3.2.7', name: 'Lithuania' },
						{ id: '3.2.8', name: 'Norway' },
						{ id: '3.2.9', name: 'Sweden' },
						{ id: '3.2.10', name: 'United Kingdom' }
					]
				},
				{
					id: '3.3',
					name: 'Southern Europe',
					children: [
						{ id: '3.3.1', name: 'Andorra' },
						{ id: '3.3.2', name: 'Albania' },
						{ id: '3.3.3', name: 'Greece' },
						{ id: '3.3.4', name: 'Italy' },
						{ id: '3.3.5', name: 'Malta' },
						{ id: '3.3.6', name: 'Monaco' },
						{ id: '3.3.7', name: 'San Marino' },
						{ id: '3.3.8', name: 'Spain' },
						{ id: '3.3.9', name: 'Vatican City' }
					]
				},
				{
					id: '3.4',
					name: 'Western Europe',
					children: [
						{ id: '3.4.1', name: 'Austria' },
						{ id: '3.4.2', name: 'Belgium' },
						{ id: '3.4.3', name: 'France' },
						{ id: '3.4.4', name: 'Germany' },
						{ id: '3.4.5', name: 'Liechtenstein' },
						{ id: '3.4.6', name: 'Luxembourg' },
						{ id: '3.4.7', name: 'Netherlands' },
						{ id: '3.4.8', name: 'Switzerland' }
					]
				}
			]
		},
		{
			id: '4',
			name: 'North America',
			children: [
				{
					id: '4.1',
					name: 'Central America',
					children: [
						{ id: '4.1.1', name: 'Belize' },
						{ id: '4.1.2', name: 'Costa Rica' },
						{ id: '4.1.3', name: 'El Salvador' },
						{ id: '4.1.4', name: 'Guatemala' },
						{ id: '4.1.5', name: 'Honduras' },
						{ id: '4.1.6', name: 'Nicaragua' },
						{ id: '4.1.7', name: 'Panama' }
					]
				},
				{
					id: '4.2',
					name: 'Caribbean',
					children: [
						{ id: '4.2.1', name: 'Antigua and Barbuda' },
						{ id: '4.2.2', name: 'The Bahamas' },
						{ id: '4.2.3', name: 'Barbados' },
						{ id: '4.2.4', name: 'Cuba' },
						{ id: '4.2.5', name: 'Dominica' },
						{ id: '4.2.6', name: 'Grenada' },
						{ id: '4.2.7', name: 'Haiti' },
						{ id: '4.2.8', name: 'Jamaica' },
						{ id: '4.2.9', name: 'Saint Kitts and Nevis' },
						{ id: '4.2.10', name: 'Saint Lucia' },
						{ id: '4.2.11', name: 'Saint Vincent and the Grenadines' },
						{ id: '4.2.12', name: 'Trinidad and Tobago' }
					]
				},
				{
					id: '4.3',
					name: 'Northern America',
					children: [
						{ id: '4.3.1', name: 'Canada' },
						{ id: '4.3.2', name: 'Mexico' },
						{ id: '4.3.3', name: 'United States' }
					]
				}
			]
		},
		{
			id: '5',
			name: 'Oceania',
			children: [
				{
					id: '5.1',
					name: 'Australia and New Zealand',
					children: [
						{ id: '5.1.1', name: 'Australia' },
						{ id: '5.1.2', name: 'New Zealand' }
					]
				},
				{
					id: '5.2',
					name: 'Melanesia',
					children: [
						{ id: '5.2.1', name: 'Fiji' },
						{ id: '5.2.2', name: 'Papua New Guinea' },
						{ id: '5.2.3', name: 'Solomon Islands' },
						{ id: '5.2.4', name: 'Vanuatu' }
					]
				},
				{
					id: '5.3',
					name: 'Micronesia',
					children: [
						{ id: '5.3.1', name: 'Federated States of Micronesia' },
						{ id: '5.3.2', name: 'Palau' },
						{ id: '5.3.3', name: 'Marshall Islands' },
						{ id: '5.3.4', name: 'Nauru' },
						{ id: '5.3.5', name: 'Kiribati' },
						{ id: '5.3.6', name: 'Tuvalu' }
					]
				},
				{
					id: '5.4',
					name: 'Polynesia',
					children: [
						{ id: '5.4.1', name: 'American Samoa' },
						{ id: '5.4.2', name: 'Cook Islands' },
						{ id: '5.4.3', name: 'Niue' },
						{ id: '5.4.4', name: 'Samoa' },
						{ id: '5.4.5', name: 'Tonga' },
						{ id: '5.4.6', name: 'Tuvalu' },
						{ id: '5.4.7', name: 'Wallis and Futuna' }
					]
				}
			]
		}
	]);
	const hashmap = $derived.by(() => {
		return createHashMap(countries);
	});

	let basicCode = $state('');
	let singleSelectCode = $state('');
	let multiSelectCode = $state('');
	let disabledCode = $state('');
	let usageCode = $state('');

	// Single Select with Combobox state
	let selection = $state('');
	let tree = $state([countries]);
	let open = $state<string[]>(['']);
	let inputValue = $state('');
	let flatData = $state<any[]>([]);
	let formatData = $state<any[]>([]);
	let comboboxElement = $state<any>();

	// Sample cascader data
	const locationData = [
		{
			label: 'North America',
			value: 'na',
			children: [
				{
					label: 'United States',
					value: 'us',
					children: [
						{ label: 'California', value: 'ca' },
						{ label: 'New York', value: 'ny' },
						{ label: 'Texas', value: 'tx' }
					]
				},
				{
					label: 'Canada',
					value: 'canada',
					children: [
						{ label: 'Ontario', value: 'on' },
						{ label: 'Quebec', value: 'qc' }
					]
				}
			]
		},
		{
			label: 'Europe',
			value: 'eu',
			children: [
				{
					label: 'United Kingdom',
					value: 'uk',
					children: [
						{ label: 'England', value: 'en' },
						{ label: 'Scotland', value: 'sc' }
					]
				},
				{
					label: 'Germany',
					value: 'de',
					children: [
						{ label: 'Bavaria', value: 'by' },
						{ label: 'Berlin', value: 'be' }
					]
				}
			]
		}
	];

	let selectedValue = $state<any>(null);
	let multiSelectedValues = $state<any[]>([]);
	let menuOpen = $state(false);

	function handleSelection(event: CustomEvent) {
		selectedValue = event.detail;
		console.log('Selection changed:', event.detail);
	}

	function handleMultiSelection(event: CustomEvent) {
		multiSelectedValues = event.detail;
		console.log('Multi-selection changed:', event.detail);
	}

	function handleMenuChange(event: CustomEvent) {
		menuOpen = event.detail.open;
		console.log('Menu state:', event.detail);
	}

	function handleDataChange(event: CustomEvent) {
		console.log('Data changed:', event.detail);
	}

	// Single Select handlers
	function handleSingleSelectDataChange(event: CustomEvent) {
		console.log('Single Select - Data changed:', event.detail);
		flatData = event.detail.flat || [];
		formatData = event.detail.format || [];
		tree = event.detail.menu || [countries];
	}

	function handleSingleSelection(event: CustomEvent) {
		console.log('Single Select - Selection:', event.detail);
		const id = event.detail.item?.dataset?.id;
		if (id) {
			selection = id;
			inputValue = '';
		}
	}

	function handleSingleMenuChange(event: CustomEvent) {
		console.log('Single Select - Menu change:', event.detail);
		tree = event.detail.data || [countries];
	}

	function handleSingleOpenChange(event: CustomEvent) {
		console.log('Single Select - Open change:', event.detail);
		open = event.detail.open || [''];
	}

	function handleInputChange(event: CustomEvent) {
		console.log(event);
	}

	function handleClear() {
		inputValue = '';
		selection = '';
		tree = [countries];
		open = [''];
	}

	function handleComboboxClick(e: MouseEvent) {
		console.log('Combobox clicked', e);
		inputValue = '';
	}

	$effect(() => {
		codeToHtml(
			`<` +
				`script>
  import HbrCascader from '$lib/components/HbrCascader.svelte';

  const data = [
    {
      label: 'North America',
      value: 'na',
      children: [
        {
          label: 'United States',
          value: 'us',
          children: [
            { label: 'California', value: 'ca' },
            { label: 'New York', value: 'ny' }
          ]
        }
      ]
    }
  ];

  let selectedValue = $state(null);

  function handleSelection(event) {
    selectedValue = event.detail;
  }
</` +
				`script>

<HbrCascader
  data={JSON.stringify(data)}
  placeholder="Select location"
  onhbr-selection={handleSelection}
/>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			basicCode = html;
		});

		codeToHtml(
			`<` +
				`script>
  import HbrCascader from '$lib/components/HbrCascader.svelte';
  import HbrCombobox from '$lib/components/HbrCombobox.svelte';
  import HbrDropdown from '$lib/components/HbrDropdown.svelte';
  import HbrMenu from '$lib/components/HbrMenu.svelte';
  import HbrMenuItem from '$lib/components/HbrMenuItem.svelte';

  // Hierarchical data structure
  const countries = [/* ... country data ... */];
  
  // Create a hashmap for quick ID to name lookup
  const hashmap = createHashMap(countries);
  
  let selection = $state('');
  let tree = $state([countries]);
  let open = $state(['']);
  let inputValue = $state('');
  let flatData = $state([]);
  let formatData = $state([]);

  function handleSelection(event) {
    const id = event.detail.item?.dataset?.id;
    if (id) {
      selection = id;
      inputValue = '';
    }
  }

  function handleDataChange(event) {
    flatData = event.detail.flat || [];
    formatData = event.detail.format || [];
    tree = event.detail.menu || [countries];
  }

  function handleOpenChange(event) {
    open = event.detail.open || [''];
  }
</` +
				`script>

<HbrCombobox
  id="cascader-combobox"
  value={hashmap[selection] || ''}
  inputValue={inputValue}
  placeholder="Select a country"
  searchable
  dynamicPlaceholder
  style="--width: 300px"
  onhbr-input={handleInputChange}
  onhbr-clear={handleClear}
  onclick={handleComboboxClick}
/>

<HbrDropdown
  menu
  uncontrolled
  closeOnSelect={false}
  anchor="#cascader-combobox"
>
  <HbrCascader
    data={countries}
    open={open}
    style="--body-max-width: 720px"
    onhbr-data-change={handleDataChange}
    onhbr-selection={handleSelection}
    onhbr-open={handleOpenChange}
  >
    {#each tree as menuData, idx}
      <HbrMenu style="--width: 240px" cascading id="menu-{open[idx]}">
        {#each menuData as item}
          <HbrMenuItem
            data-id={item.id}
            value={item.id}
            cascading
            checkMark={!item.children && selection === item.id}
            leaf={!item.children}
            checked={selection === item.id}
            open={open.includes(item.id)}
            title={item.name}
          >
            {item.name}
            {#if item.children}
              <hbr-icon slot="suffix" name="dropdown-caret-right" />
            {/if}
          </HbrMenuItem>
        {/each}
      </HbrMenu>
    {/each}
  </HbrCascader>
</HbrDropdown>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			singleSelectCode = html;
		});

		codeToHtml(
			`<HbrCascader
  data={JSON.stringify(data)}
  multiple
  placeholder="Select multiple locations"
  onhbr-selection={handleSelection}
/>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			multiSelectCode = html;
		});

		codeToHtml(
			`<HbrCascader
  data={JSON.stringify(data)}
  disabled
  placeholder="Disabled cascader"
/>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			disabledCode = html;
		});

		codeToHtml(
			`<` +
				`script lang="ts">
  import HbrCascader from '$lib/components/HbrCascader.svelte';
  
  let selectedValue = $state(null);
  
  function handleSelection(event: CustomEvent) {
    selectedValue = event.detail;
  }
  
  function handleMenuChange(event: CustomEvent) {
    console.log('Menu open:', event.detail.open);
  }
</` +
				`script>

<HbrCascader
  data={JSON.stringify(data)}
  placeholder="Select option"
  onhbr-selection={handleSelection}
  onhbr-menu={handleMenuChange}
/>`,
			{
				lang: 'svelte',
				theme: 'github-dark'
			}
		).then((html) => {
			usageCode = html;
		});
	});
</script>

{#snippet slotSuffix()}
	<HbrIcon name="dropdown-caret-right" />
{/snippet}

<HbrFlexCol
	gap="xl"
	classname="page-container"
	style="max-width: 1200px; margin: 0 auto; padding: var(--hbr-spacing-lg)"
>
	<header>
		<h1>Cascader Component</h1>
		<p>
			A cascader component for selecting hierarchical data with support for single and multiple
			selection.
		</p>
	</header>

	<!-- Basic Cascader -->
	<section class="section-basic">
		<h2>Basic Cascader</h2>
		<p>A simple cascader with hierarchical data selection.</p>

		<div class="demo-container">
			<HbrCascader
				data={locationData}
				onhbr-selection={handleSelection}
				onhbr-menu={handleMenuChange}
				onhbr-data-change={handleDataChange}
			/>

			<div class="selection-display">
				<p><strong>Selected:</strong> {selectedValue ? JSON.stringify(selectedValue) : 'None'}</p>
				<p><strong>Menu Open:</strong> {menuOpen ? 'Yes' : 'No'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html basicCode}
			</div>
		</details>
	</section>

	<!-- Single Select with Combobox -->
	<section class="section-single-select">
		<h2>Single Select with Combobox</h2>
		<p>
			Advanced single selection using a combobox for input with cascading menu navigation through
			hierarchical country data.
		</p>

		<div class="demo-container">
			<HbrCombobox
				elementRef={(el) => {
					comboboxElement = el;
					if (el) el.id = 'cascader-combobox';
				}}
				value={hashmap[selection] || ''}
				{inputValue}
				placeholder="Select a country"
				searchable
				dynamicPlaceholder
				style="--width: 300px"
				onhbr-input={handleInputChange}
				onhbr-clear={handleClear}
				onclick={handleComboboxClick}
			/>

			<HbrDropdown
				menu
				uncontrolled
				closeOnSelect={false}
				anchor={comboboxElement || '#cascader-combobox'}
				onhbr-hide={(e) => {
					console.log('HbrDropdown', e);
					tree = [countries];
					open = [''];
					inputValue = '';
				}}
			>
				<HbrCascader
					data={countries}
					{open}
					style="--body-max-width: 720px"
					onhbr-data-change={handleSingleSelectDataChange}
					onhbr-selection={handleSingleSelection}
					onhbr-menu={handleSingleMenuChange}
					onhbr-open={handleSingleOpenChange}
				>
					{#if !inputValue}
						{#each tree as menuData, idx}
							<HbrMenu style="--width: 240px" cascading>
								{#each menuData as item}
									<HbrMenuItem
										value={item.id}
										cascading
										checkMark={!item.children && selection === item.id}
										checked={selection === item.id}
										open={open.includes(item.id)}
										slotPrefix={item.children ? slotSuffix : undefined}
									>
										{item.name}
									</HbrMenuItem>
								{/each}
							</HbrMenu>
						{/each}
					{:else}
						<!-- Search results when typing -->
						<HbrMenu style="--width: 300px" cascading>
							{#if formatData.filter((item) => item.label
									.toLowerCase()
									.includes(inputValue.toLowerCase())).length > 0}
								{#each formatData.filter((item) => item.label
										.toLowerCase()
										.includes(inputValue.toLowerCase())) as item}
									<HbrMenuItem value={item.id} cascading checked={selection === item.id} checkMark>
										{item.label}
									</HbrMenuItem>
								{/each}
							{:else}
								<div
									style="padding: var(--hbr-spacing-xl); text-align: center; color: var(--hbr-color-text-secondary);"
								>
									No matches found for "{inputValue}"
								</div>
							{/if}
						</HbrMenu>
					{/if}
				</HbrCascader>
			</HbrDropdown>

			<div class="selection-display">
				<p><strong>Selected ID:</strong> {selection || 'None'}</p>
				<p><strong>Selected Name:</strong> {hashmap[selection] || 'None'}</p>
				<p><strong>Search Input:</strong> {inputValue || 'Empty'}</p>
				<p><strong>Open Path:</strong> {open.join(' → ') || 'Root'}</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html singleSelectCode}
			</div>
		</details>
	</section>

	<!-- Multiple Selection -->
	<section class="section-multiple">
		<h2>Multiple Selection</h2>
		<p>Enable multiple selection mode to select multiple items.</p>

		<div class="demo-container">
			<HbrCascader data={locationData} multiple onhbr-selection={handleMultiSelection} />

			<div class="selection-display">
				<p>
					<strong>Selected Items:</strong>
					{multiSelectedValues.length > 0 ? JSON.stringify(multiSelectedValues) : 'None'}
				</p>
			</div>
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html multiSelectCode}
			</div>
		</details>
	</section>

	<!-- Disabled State -->
	<section class="section-disabled">
		<h2>Disabled State</h2>
		<p>Disable the cascader to prevent user interaction.</p>

		<div class="demo-container">
			<HbrCascader data={locationData} />
		</div>

		<details class="code-block">
			<summary>View Code</summary>
			<div class="code-container">
				{@html disabledCode}
			</div>
		</details>
	</section>

	<!-- Usage Section -->
	<section class="section-usage">
		<h2>Usage</h2>

		<div class="code-container">
			{@html usageCode}
		</div>

		<h3>Props</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>data</code>
				<span>JSON string of hierarchical data structure</span>
			</div>
			<div class="prop-row">
				<code>placeholder</code>
				<span>Placeholder text when no selection is made</span>
			</div>
			<div class="prop-row">
				<code>multiple</code>
				<span>Enable multiple selection mode (default: false)</span>
			</div>
			<div class="prop-row">
				<code>disabled</code>
				<span>Disable the cascader (default: false)</span>
			</div>
			<div class="prop-row">
				<code>clearable</code>
				<span>Show clear button to reset selection (default: false)</span>
			</div>
		</div>

		<h3>Events</h3>
		<div class="props-table">
			<div class="prop-row">
				<code>hbr-selection</code>
				<span>Fired when selection changes. Event detail contains the selected value(s).</span>
			</div>
			<div class="prop-row">
				<code>hbr-menu</code>
				<span>Fired when menu opens or closes. Event detail contains open state.</span>
			</div>
			<div class="prop-row">
				<code>hbr-data-change</code>
				<span>Fired when data changes.</span>
			</div>
			<div class="prop-row">
				<code>hbr-tags</code>
				<span>Fired when tags are added or removed (multiple mode).</span>
			</div>
		</div>

		<h3>Data Structure</h3>
		<p>The cascader expects data in a hierarchical format:</p>
		<div class="code-container">
			<pre><code
					>{`[
  {
    label: "Category",
    value: "category-id",
    children: [
      {
        label: "Subcategory",
        value: "subcategory-id",
        children: [...]
      }
    ]
  }
]`}</code
				></pre>
		</div>

		<h3>Best Practices</h3>
		<ul>
			<li>Provide clear, descriptive labels for each level of the hierarchy</li>
			<li>Keep the hierarchy depth reasonable (3-4 levels maximum)</li>
			<li>Use meaningful values that can be used in your application logic</li>
			<li>Consider adding search functionality for large datasets</li>
			<li>Provide clear feedback for the selected items</li>
			<li>Handle loading states if data is fetched asynchronously</li>
		</ul>
	</section>
</HbrFlexCol>

<style>
	header h1 {
		font-size: var(--hbr-font-size-3xl);
		color: var(--hbr-color-text-primary);
		margin-bottom: var(--hbr-spacing-sm);
	}

	header p {
		font-size: var(--hbr-font-size-lg);
		color: var(--hbr-color-text-secondary);
	}

	section {
		margin-top: var(--hbr-spacing-2xl);
	}

	h2 {
		font-size: var(--hbr-font-size-2xl);
		color: var(--hbr-color-text-primary);
		margin-bottom: var(--hbr-spacing-md);
	}

	h3 {
		font-size: var(--hbr-font-size-xl);
		color: var(--hbr-color-text-primary);
		margin-top: var(--hbr-spacing-xl);
		margin-bottom: var(--hbr-spacing-md);
	}

	section > p {
		color: var(--hbr-color-text-secondary);
		margin-bottom: var(--hbr-spacing-lg);
	}

	.demo-container {
		padding: var(--hbr-spacing-xl);
		background: var(--hbr-color-surface-secondary);
		border-radius: var(--hbr-border-radius-lg);
		margin-bottom: var(--hbr-spacing-md);
	}

	.selection-display {
		margin-top: var(--hbr-spacing-lg);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-surface-primary);
		border-radius: var(--hbr-border-radius-md);
		border: 1px solid var(--hbr-color-border);
	}

	.selection-display p {
		margin: var(--hbr-spacing-xs) 0;
		color: var(--hbr-color-text-primary);
		font-family: var(--hbr-font-mono);
		font-size: var(--hbr-font-size-sm);
	}

	.code-block {
		margin-top: var(--hbr-spacing-lg);
		border: 1px solid var(--hbr-color-border);
		border-radius: var(--hbr-border-radius-md);
		overflow: hidden;
	}

	.code-block summary {
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-surface-secondary);
		cursor: pointer;
		font-weight: 500;
		user-select: none;
	}

	.code-block summary:hover {
		background: var(--hbr-color-surface-tertiary);
	}

	.code-container {
		padding: var(--hbr-spacing-md);
		overflow-x: auto;
		background: #1e1e1e;
	}

	.code-container :global(pre) {
		margin: 0;
		background: transparent !important;
	}

	.code-container pre code {
		color: var(--hbr-color-text-primary);
		font-family: var(--hbr-font-mono);
		font-size: var(--hbr-font-size-sm);
	}

	.props-table {
		display: flex;
		flex-direction: column;
		gap: var(--hbr-spacing-sm);
		margin-top: var(--hbr-spacing-md);
	}

	.prop-row {
		display: grid;
		grid-template-columns: 200px 1fr;
		gap: var(--hbr-spacing-md);
		padding: var(--hbr-spacing-md);
		background: var(--hbr-color-surface-secondary);
		border-radius: var(--hbr-border-radius-sm);
	}

	.prop-row code {
		color: var(--hbr-color-primary);
		font-weight: 500;
	}

	.prop-row span {
		color: var(--hbr-color-text-secondary);
	}

	.section-usage ul {
		list-style: disc;
		padding-left: var(--hbr-spacing-xl);
		color: var(--hbr-color-text-secondary);
		line-height: 1.8;
	}

	.section-usage ul li {
		margin-bottom: var(--hbr-spacing-sm);
	}
</style>
