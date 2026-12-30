<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>{$page.status} | URL Lengthener</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<h1 class="text-5xl">{$page.status}</h1>
<p class="mt-4 text-lg">{$page.error?.message}</p>
<p class="mt-6"><a href="/" class="link">Lengthen a URL</a></p>
