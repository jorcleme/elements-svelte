<script lang="ts">
	import HbrAvatar from '$lib/components/HbrAvatar.svelte';
	import { HbrFlexCol, HbrFlexRow, HbrStack } from '$lib/layout/index.js';
	import { hbrText, hbrLayout } from '$lib/layout-classes.js';
	import { codeToHtml } from 'shiki';

	let usageCode = $state('');
	let imagesCode = $state('');
	let initialsCode = $state('');
	let sizesCode = $state('');
	let shapesCode = $state('');

	$effect(() => {
		codeToHtml(
			'<' +
				'script>\n' +
				"  import HbrAvatar from '$lib/components/HbrAvatar.svelte';\n" +
				'<' +
				'/script>\n\n' +
				'<HbrAvatar\n' +
				'  image="https://i.pravatar.cc/150?img=3"\n' +
				"  aria={{ label: 'User avatar' }}\n" +
				'  size="medium"\n' +
				'  shape="circle"\n' +
				'/>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (usageCode = code));

		codeToHtml(
			'<HbrAvatar\n' +
				'  image="https://i.pravatar.cc/150?img=3"\n' +
				"  aria={{ label: 'John Doe' }}\n" +
				'/>\n\n' +
				'<HbrAvatar\n' +
				'  image="https://i.pravatar.cc/150?img=8"\n' +
				"  aria={{ label: 'Jane Smith' }}\n" +
				'  loading="lazy"\n' +
				'/>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (imagesCode = code));

		codeToHtml(
			'<HbrAvatar\n' +
				'  initials="AB"\n' +
				"  aria={{ label: 'Alice Brown' }}\n" +
				'/>\n\n' +
				'<HbrAvatar\n' +
				'  initials="CD"\n' +
				"  aria={{ label: 'Charlie Davis' }}\n" +
				'/>',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (initialsCode = code));

		codeToHtml(
			'<HbrAvatar size="small" initials="SM" aria={{ label: "Small avatar" }} />\n' +
				'<HbrAvatar size="medium" initials="MD" aria={{ label: "Medium avatar" }} />\n' +
				'<HbrAvatar size="large" initials="LG" aria={{ label: "Large avatar" }} />',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (sizesCode = code));

		codeToHtml(
			'<HbrAvatar shape="circle" initials="CI" aria={{ label: "Circle avatar" }} />\n' +
				'<HbrAvatar shape="rounded" initials="RO" aria={{ label: "Rounded avatar" }} />\n' +
				'<HbrAvatar shape="square" initials="SQ" aria={{ label: "Square avatar" }} />',
			{ lang: 'svelte', theme: 'github-dark' }
		).then((code) => (shapesCode = code));
	});
</script>

<HbrFlexCol gap="xl" style="padding: 2rem; max-width: 1200px; margin: 0 auto;">
	<header>
		<h1 class={hbrText.heading.xlBold}>Avatar Component</h1>
		<p class={hbrText.secondary.md}>
			Avatars represent users or entities with images or initials in various sizes and shapes.
		</p>
	</header>

	<!-- Images -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Avatars with Images</h2>
		<p class={hbrText.secondary.sm}>Display user photos or profile images.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center;">
			<HbrAvatar image="https://i.pravatar.cc/150?img=3" aria={{ label: 'John Doe' }} />
			<HbrAvatar image="https://i.pravatar.cc/150?img=8" aria={{ label: 'Jane Smith' }} />
			<HbrAvatar image="https://i.pravatar.cc/150?img=12" aria={{ label: 'Bob Johnson' }} />
			<HbrAvatar
				image="https://i.pravatar.cc/150?img=25"
				aria={{ label: 'Sarah Williams' }}
				loading="lazy"
			/>
		</HbrFlexRow>

		{#if imagesCode}
			<div style="margin-top: 1rem; padding: 8px;">
				{@html imagesCode}
			</div>
		{/if}
	</section>

	<!-- Initials -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Avatars with Initials</h2>
		<p class={hbrText.secondary.sm}>
			Use initials when no image is available. Great for representing users by their names.
		</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center;">
			<HbrAvatar initials="AB" aria={{ label: 'Alice Brown' }} />
			<HbrAvatar initials="CD" aria={{ label: 'Charlie Davis' }} />
			<HbrAvatar initials="EF" aria={{ label: 'Emma Foster' }} />
			<HbrAvatar initials="GH" aria={{ label: 'George Harris' }} />
		</HbrFlexRow>

		{#if initialsCode}
			<div style="margin-top: 1rem;">
				{@html initialsCode}
			</div>
		{/if}
	</section>

	<!-- Sizes -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Sizes</h2>
		<p class={hbrText.secondary.sm}>Avatars come in three sizes: small, medium, and large.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center;">
			<div style="text-align: center;">
				<HbrAvatar size="small" initials="SM" aria={{ label: 'Small avatar' }} />
				<p class={hbrText.secondary.xs} style="margin-top: 0.5rem;">Small</p>
			</div>
			<div style="text-align: center;">
				<HbrAvatar size="medium" initials="MD" aria={{ label: 'Medium avatar' }} />
				<p class={hbrText.secondary.xs} style="margin-top: 0.5rem;">Medium</p>
			</div>
			<div style="text-align: center;">
				<HbrAvatar size="large" initials="LG" aria={{ label: 'Large avatar' }} />
				<p class={hbrText.secondary.xs} style="margin-top: 0.5rem;">Large</p>
			</div>
		</HbrFlexRow>

		{#if sizesCode}
			<div style="margin-top: 1rem;">
				{@html sizesCode}
			</div>
		{/if}
	</section>

	<!-- Shapes -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Shapes</h2>
		<p class={hbrText.secondary.sm}>Choose between circle, rounded, or square shapes.</p>

		<HbrFlexRow gap="md" style="margin-top: 1rem; align-items: center;">
			<div style="text-align: center;">
				<HbrAvatar
					shape="circle"
					image="https://i.pravatar.cc/150?img=15"
					aria={{ label: 'Circle avatar' }}
				/>
				<p class={hbrText.secondary.xs} style="margin-top: 0.5rem;">Circle</p>
			</div>
			<div style="text-align: center;">
				<HbrAvatar
					shape="rounded"
					image="https://i.pravatar.cc/150?img=20"
					aria={{ label: 'Rounded avatar' }}
				/>
				<p class={hbrText.secondary.xs} style="margin-top: 0.5rem;">Rounded</p>
			</div>
			<div style="text-align: center;">
				<HbrAvatar
					shape="square"
					image="https://i.pravatar.cc/150?img=30"
					aria={{ label: 'Square avatar' }}
				/>
				<p class={hbrText.secondary.xs} style="margin-top: 0.5rem;">Square</p>
			</div>
		</HbrFlexRow>

		{#if shapesCode}
			<div style="margin-top: 1rem;">
				{@html shapesCode}
			</div>
		{/if}
	</section>

	<!-- Combinations -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Size and Shape Combinations</h2>
		<p class={hbrText.secondary.sm}>Mix and match sizes with different shapes.</p>

		<HbrStack gap="lg" style="margin-top: 1rem;">
			<HbrFlexRow gap="md" style="align-items: center;">
				<HbrAvatar size="small" shape="circle" initials="SC" aria={{ label: 'Small circle' }} />
				<HbrAvatar size="small" shape="rounded" initials="SR" aria={{ label: 'Small rounded' }} />
				<HbrAvatar size="small" shape="square" initials="SS" aria={{ label: 'Small square' }} />
			</HbrFlexRow>

			<HbrFlexRow gap="md" style="align-items: center;">
				<HbrAvatar size="medium" shape="circle" initials="MC" aria={{ label: 'Medium circle' }} />
				<HbrAvatar size="medium" shape="rounded" initials="MR" aria={{ label: 'Medium rounded' }} />
				<HbrAvatar size="medium" shape="square" initials="MS" aria={{ label: 'Medium square' }} />
			</HbrFlexRow>

			<HbrFlexRow gap="md" style="align-items: center;">
				<HbrAvatar size="large" shape="circle" initials="LC" aria={{ label: 'Large circle' }} />
				<HbrAvatar size="large" shape="rounded" initials="LR" aria={{ label: 'Large rounded' }} />
				<HbrAvatar size="large" shape="square" initials="LS" aria={{ label: 'Large square' }} />
			</HbrFlexRow>
		</HbrStack>
	</section>

	<!-- Usage -->
	<section>
		<h2 class={hbrText.heading.lgBold}>Usage</h2>
		<p class={hbrText.secondary.sm}>Import and use the HbrAvatar component in your Svelte files.</p>

		{#if usageCode}
			<div style="margin-top: 1rem;">
				{@html usageCode}
			</div>
		{/if}

		<div style="margin-top: 1rem;">
			<h3 class={hbrText.heading.mdBold}>Props</h3>
			<ul class={hbrText.primary.sm} style="margin-top: 0.5rem; margin-left: 1.5rem;">
				<li><code>image</code> - Image URL to display in the avatar</li>
				<li><code>initials</code> - Initials to display when no image is provided</li>
				<li><code>size</code> - Size of the avatar: "small", "medium" (default), or "large"</li>
				<li>
					<code>shape</code> - Shape of the avatar: "circle" (default), "rounded", or "square"
				</li>
				<li><code>loading</code> - Image loading strategy: "eager" (default) or "lazy"</li>
				<li><code>aria</code> - Accessibility label object: &#123; label: string &#125;</li>
			</ul>
		</div>
	</section>
</HbrFlexCol>
