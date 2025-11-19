<script lang="ts">
	import { HbrButton } from '$lib/components/index.js';
	import HbrIcon from '$lib/components/HbrIcon.svelte';
	import HbrFlexCol from '$lib/layout/HbrFlexCol.svelte';
	import { placeholder, pencilSimple } from '@harbor/elements/icons';
	import { onMount } from 'svelte';
	import HbrFlexRow from '$lib/layout/HbrFlexRow.svelte';

	let clicked = $state(false);
	let lastClickedButton: number = $state(0);
	const status = $derived(
		clicked ? `Button ${lastClickedButton} clicked!` : 'Click the Harbor button to emit an event.'
	);
	let element = $state<any | null>(null);

	function handleOneClick() {
		clicked = true;
		lastClickedButton = 1;
		setTimeout(() => {
			clicked = false;
		}, 3000);
	}

	function handleTwoClick() {
		clicked = true;
		lastClickedButton = 2;
		setTimeout(() => {
			clicked = false;
		}, 3000);
	}
	function handleClick() {
		clicked = true;
		lastClickedButton = 3;
		setTimeout(() => {
			clicked = false;
		}, 3000);
	}

	function handleIconLoad(event: CustomEvent) {
		console.log('Icon loaded:', event);
		console.log('Icon element:', $state.snapshot(element));
	}

	onMount(() => {
		console.log('Placeholder icon: ', placeholder);
	});
</script>

<h1>Harbor Button Demo</h1>
<p>{status}</p>

<div class="hbr-css__layout-pairs-row">
	<div>test</div>
	<div>answer</div>
</div>

<HbrFlexRow position={'justify-between'}>
	<HbrButton
		onhbr-blur={() => {
			console.log('Button blurred');
		}}
		onhbr-focus={() => {
			console.log('Button focused');
		}}
		onclick={handleOneClick}
		sentiment="positive"
		size="large"
	>
		{#snippet slotPrefix()}
			<HbrIcon
				library="phosphor"
				onhbr-load={handleIconLoad}
				onhbr-error={(e) => console.error('Icon load error:', e)}
				label="Placeholder"
				asset={pencilSimple}
			></HbrIcon>
		{/snippet}
		Click Me
	</HbrButton>
	<HbrButton
		onhbr-blur={() => {
			console.log('Button blurred');
		}}
		onhbr-focus={() => {
			console.log('Button focused');
		}}
		onclick={handleTwoClick}
		sentiment="info"
	>
		Click Me
	</HbrButton>
	<HbrButton
		register={true}
		onhbr-blur={() => {
			console.log('Button blurred');
		}}
		onhbr-focus={() => {
			console.log('Button focused');
		}}
		onclick={handleClick}
		sentiment="warning"
	>
		Click Me
	</HbrButton>
</HbrFlexRow>
