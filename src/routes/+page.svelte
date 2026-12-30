<script lang="ts">
	import { encode } from '$lib';

	const title = 'URL Lengthener – Make short links ridiculously long';
	const description =
		'Free URL lengthener that turns any short link into a ridiculously long one. No sign-up, no cookies and no stored links.';
	const siteUrl = 'https://long.jkob.cc/';
	const imageUrl = `${siteUrl}og.png`;

	const structuredData = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: 'URL Lengthener',
		url: siteUrl,
		description,
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Any',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
	});

	const urlRegex =
		/^https?:\/\/[-a-zA-Z0-9@:%._+~#=]{1,256}(:\d+)?\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)$/;

	let url = '';
	let copied = false;

	$: isValid = urlRegex.test(url);
	$: encoded = isValid ? `${window.location.origin}/${encode(url)}` : '';
	$: encoded, (copied = false);

	async function copy() {
		await navigator.clipboard.writeText(encoded);
		copied = true;
	}
</script>

<!--
	The tracker is loaded on this page only, not in the layout or app.html: the path of a
	lengthened link contains its destination, which must not end up in the analytics.
-->
<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={siteUrl} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="URL Lengthener" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={siteUrl} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="URL Lengthener: go big or go home" />
	<meta name="twitter:card" content="summary_large_image" />

	<svelte:element this={'script'} type="application/ld+json">{structuredData}</svelte:element>

	<script
		defer
		src="https://umami.jkob.cc/script.js"
		data-website-id="fdcb705c-f3ab-4d34-b27f-eff8e9e5e8e5"
	></script>
</svelte:head>

<h1 class="text-5xl text-brand sm:text-6xl">URL Lengthener</h1>
<p class="mt-4 text-lg">
	Short links are overrated. Paste yours and make it big, because size <strong>does</strong> matter.
</p>

<label for="url" class="mt-10 block font-medium">Your URL</label>
<input
	id="url"
	type="url"
	placeholder="https://example.com"
	autocomplete="off"
	aria-invalid={url !== '' && !isValid}
	aria-describedby="url-hint"
	class="mt-2 w-full rounded-lg border border-brand bg-canvas px-4 py-3 text-lg placeholder:text-content/60 focus:outline-none focus:ring-2 focus:ring-brand/30"
	bind:value={url}
/>
<p id="url-hint" class="mt-2 text-sm {url && !isValid ? 'text-red-700 dark:text-red-400' : ''}">
	{url && !isValid ? 'That is not a valid URL. It' : 'It'} should start with http:// or https://
</p>

{#if isValid}
	<section class="mt-8 rounded-lg bg-brand/10 p-5" aria-label="Your long URL">
		<div class="flex items-center justify-between gap-4">
			<h2 class="text-lg">Your long URL</h2>
			<button
				type="button"
				class="rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-content hover:bg-brand/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
				on:click={copy}
			>
				<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
			</button>
		</div>

		<!-- A new tab also keeps the link out of client-side routing, which the tracker would record -->
		<a href={encoded} target="_blank" rel="noopener" class="link mt-3 block break-all text-lg">
			{encoded}
		</a>

		<p class="mt-4 text-sm">
			From {url.length} to {encoded.length} characters. That is {(
				encoded.length / url.length
			).toFixed(1)}× the length.
		</p>
	</section>
{/if}

<section class="mt-16">
	<h2 class="text-2xl">How it works</h2>
	<p class="mt-3">
		The original address is encoded into the long link itself, together with a checksum. Opening the
		link decodes it in the browser and redirects to the original page, so there is no database of
		links and nothing to expire.
	</p>
	<p class="mt-3">No sign-up, no cookies, no stored links. Only huge ones.</p>
</section>
