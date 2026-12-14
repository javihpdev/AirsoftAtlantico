<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Página no encontrada | Asociación de Airsoft del Atlántico</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="flex min-h-[70vh] items-center justify-center px-6 text-center">
	<section class="max-w-xl">
		<p class="text-8xl font-bold text-cyan-600">{page.status}</p>
		<h1 class="mt-4 text-3xl font-bold text-gray-900">Esta página no existe</h1>
		<p class="mt-3 text-gray-600">Puede que el enlace haya cambiado o que la dirección esté escrita incorrectamente.</p>
		<a href="/" class="mt-6 inline-block rounded-xl bg-cyan-600 px-6 py-3 font-bold text-white hover:bg-cyan-700">
			Volver al inicio
		</a>
	</section>
</main>
