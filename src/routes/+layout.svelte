<script>
	import '../app.css';
</script>

<div class="mx-auto flex min-h-screen max-w-2xl flex-col px-6">
	<main class="flex-1 py-16 sm:py-24">
		<slot />
	</main>

	<footer class="flex justify-between gap-4 border-t border-brand/20 py-5 text-sm">
		<span>Made by <a href="https://jkob.cc" class="link">jkob.cc</a></span>
		<a href="https://github.com/jakobkordez/url_lengthener" class="link">Source on GitHub</a>
	</footer>
</div>
