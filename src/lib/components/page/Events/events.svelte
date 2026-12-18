<script lang="ts">
	import CarruselEvents from './CarruselEvents/carruselEvent.svelte';
	import { events, isPastEvent } from './eventsData.js';

	let { past = false }: { past?: boolean } = $props();

	const list = $derived(events.filter((event) => isPastEvent(event) === past));
</script>

{#if list.length || !past}
<div
	class="flex h-full w-full flex-col gap-4 rounded-xl {past ? 'mb-20' : 'mt-20 mb-10'} px-4 text-center"
>
	<div class="mx-auto w-full max-w-7xl px-2 text-center md:text-left">
		<h2 class="text-3xl font-bold tracking-tight md:text-4xl">
			{past ? 'EVENTOS PASADOS' : 'PRÓXIMOS EVENTOS'}
		</h2>
		<p class="mt-2 text-neutral-400">
			{past ? 'Revive las partidas que ya hemos jugado.' : 'Prepárate, equípate y no te quedes sin plaza.'}
		</p>
	</div>

	<div
		class="flex h-full w-full flex-col items-center justify-center gap-4 rounded-xl p-4 text-center "
	>
		{#if list.length}
			<CarruselEvents events={list} />
		{:else if !past}
			<div class="mx-auto w-full max-w-7xl rounded-3xl bg-neutral-900 p-8 text-center ring-1 md:text-left ring-white/10 md:p-12">
				<p class="text-2xl font-bold md:text-3xl">Todavía no hay nuevos eventos programados</p>
				<p class="mx-auto mt-3 max-w-2xl text-neutral-400 md:mx-0">
					Estamos preparando las próximas partidas. Síguenos en Instagram o escríbenos por WhatsApp
					para enterarte el primero cuando las anunciemos.
				</p>
				<div class="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
					<a href="https://www.instagram.com/asoairatlan/" target="_blank" rel="noopener noreferrer" class="btn-primary">Seguir en Instagram</a>
					<a href="https://wa.me/34674957386" target="_blank" rel="noopener noreferrer" class="btn-secondary">Escribir por WhatsApp</a>
				</div>
			</div>
		{/if}
	</div>
</div>
{/if}
