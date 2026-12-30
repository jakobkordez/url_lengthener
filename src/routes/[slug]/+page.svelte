<script lang="ts">
	import type { PageData } from './$types';

	export let data: PageData;

	window.location.replace(data.url);
</script>

<svelte:head>
	<title>Redirecting… | URL Lengthener</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<h1 class="text-3xl">Redirecting…</h1>
<p class="mt-4">
	Nothing happening? <a href={data.url} class="link">Continue to the page</a>.
</p>
