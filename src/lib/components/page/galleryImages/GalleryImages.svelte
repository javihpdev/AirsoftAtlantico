<script lang="ts">
	import { images } from './GalleryImages.svelte.js';

	const initialImages = 8;
	const miradorImages = $derived(images.filter((image) => image.includes('/MiradorMazape/')));
	const distritoImages = $derived(images.filter((image) => image.includes('/distrito/')));
	const advanceWarfareImages = $derived(images.filter((image) => image.includes('/advanceWarfare/')));

	let selectedImage = $state<string | null>(null);
	let selectedLocation = $state('');
	let visibleMiradorImages = $state(initialImages);
	let visibleDistritoImages = $state(initialImages);
	let visibleAdvanceWarfareImages = $state(initialImages);

	function openImage(image: string, location: string) {
		selectedImage = image;
		selectedLocation = location;
	}

	function closeImage() {
		selectedImage = null;
	}

	function handleModalKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') closeImage();
	}
</script>

<svelte:window onkeydown={handleModalKeydown} />

<div class="mx-auto flex w-full max-w-7xl flex-col px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
	<header class="mb-12 text-center sm:mb-16 md:text-left">
		<p class="text-sm font-bold tracking-[0.3em] text-[#00ACC9] uppercase">Nuestros encuentros</p>
		<h2 class="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
			Galería de imágenes
		</h2>
		<p class="mt-2 text-base text-neutral-400">
			Revive las partidas y descubre los momentos de cada jornada.
		</p>

		<nav aria-label="Ir a una galería" class="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
			<a
				href="#galeria-mirador-mazape"
				class="rounded-full border border-white/10 px-5 py-2 text-sm font-semibold text-neutral-300 transition hover:border-[#00ACC9] hover:text-[#008ba3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
			>
				Mirador Mazape
				<span class="ml-1 text-gray-400">({miradorImages.length})</span>
			</a>
			<a
				href="#galeria-distrito"
				class="rounded-full border border-white/10 px-5 py-2 text-sm font-semibold text-neutral-300 transition hover:border-[#00ACC9] hover:text-[#008ba3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
			>
				Distrito
				<span class="ml-1 text-gray-400">({distritoImages.length})</span>
			</a>
			<a
				href="#galeria-advance-warfare"
				class="rounded-full border border-white/10 px-5 py-2 text-sm font-semibold text-neutral-300 transition hover:border-[#00ACC9] hover:text-[#008ba3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
			>
				Advance Warfare
				<span class="ml-1 text-gray-400">({advanceWarfareImages.length})</span>
			</a>
		</nav>
	</header>

	<section id="galeria-mirador-mazape" aria-labelledby="titulo-mirador-mazape" class="scroll-mt-24">
		<div
			class="mb-6 flex flex-col items-center gap-3 text-center sm:text-left border-b border-white/10 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between"
		>
			<div>
				<p class="text-xs font-bold tracking-[0.25em] text-[#00ACC9] uppercase">01 / Tenerife</p>
				<h3 id="titulo-mirador-mazape" class="mt-1 text-2xl font-bold text-white sm:text-3xl">
					Mirador Mazape
				</h3>
				<p class="mt-1 text-sm text-neutral-400 sm:text-base">
					Momentos de nuestras partidas en el mirador.
				</p>
			</div>
			<p class="text-sm font-medium text-neutral-500">
				{miradorImages.length}
				{miradorImages.length === 1 ? 'fotografía' : 'fotografías'}
			</p>
		</div>

		<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
			{#each miradorImages.slice(0, visibleMiradorImages) as photo, index (photo)}
				<button
					type="button"
					onclick={() => openImage(photo, 'Mirador Mazape')}
					aria-label="Ampliar foto {index + 1} de Mirador Mazape"
					class="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl bg-neutral-900 shadow-sm ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00ACC9]"
				>
					<img
						src={photo}
						alt="Partida de Airsoft en Mirador Mazape, foto {index + 1}"
						class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
						loading="lazy"
						decoding="async"
					/>
					<span
						class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					></span>
					<span
						class="pointer-events-none absolute right-3 bottom-3 left-3 text-left text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					>
						Mirador Mazape · {String(index + 1).padStart(2, '0')}
					</span>
				</button>
			{/each}
		</div>

		{#if miradorImages.length > initialImages}
			<div class="mt-7 flex justify-center">
				{#if visibleMiradorImages < miradorImages.length}
					<button
						type="button"
						onclick={() =>
							(visibleMiradorImages = Math.min(
								visibleMiradorImages + initialImages,
								miradorImages.length
							))}
						class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
					>
						Cargar más fotos
						<span class="ml-1 text-neutral-500"
							>({miradorImages.length - visibleMiradorImages} restantes)</span
						>
					</button>
				{:else}
					<button
						type="button"
						onclick={() => (visibleMiradorImages = initialImages)}
						class="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-neutral-300 transition hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
					>
						Mostrar menos
					</button>
				{/if}
			</div>
		{/if}
	</section>

	<section
		id="galeria-distrito"
		aria-labelledby="titulo-distrito"
		class="mt-16 scroll-mt-24 border-t border-white/10 pt-12 sm:mt-20 sm:pt-16"
	>
		<div
			class="mb-6 flex flex-col items-center gap-3 text-center sm:text-left border-b border-white/10 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between"
		>
			<div>
				<p class="text-xs font-bold tracking-[0.25em] text-[#00ACC9] uppercase">02 / Tenerife</p>
				<h3 id="titulo-distrito" class="mt-1 text-2xl font-bold text-white sm:text-3xl">
					Distrito
				</h3>
				<p class="mt-1 text-sm text-neutral-400 sm:text-base">
					La acción y los mejores momentos en Distrito.
				</p>
			</div>
			<p class="text-sm font-medium text-neutral-500">
				{distritoImages.length}
				{distritoImages.length === 1 ? 'fotografía' : 'fotografías'}
			</p>
		</div>

		<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
			{#each distritoImages.slice(0, visibleDistritoImages) as photo, index (photo)}
				<button
					type="button"
					onclick={() => openImage(photo, 'Distrito')}
					aria-label="Ampliar foto {index + 1} de Distrito"
					class="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl bg-neutral-900 shadow-sm ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00ACC9]"
				>
					<img
						src={photo}
						alt="Partida de Airsoft en Distrito, foto {index + 1}"
						class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
						loading="lazy"
						decoding="async"
					/>
					<span
						class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					></span>
					<span
						class="pointer-events-none absolute right-3 bottom-3 left-3 text-left text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					>
						Distrito · {String(index + 1).padStart(2, '0')}
					</span>
				</button>
			{/each}
		</div>

		{#if distritoImages.length > initialImages}
			<div class="mt-7 flex justify-center">
				{#if visibleDistritoImages < distritoImages.length}
					<button
						type="button"
						onclick={() =>
							(visibleDistritoImages = Math.min(
								visibleDistritoImages + initialImages,
								distritoImages.length
							))}
						class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
					>
						Cargar más fotos
						<span class="ml-1 text-neutral-500"
							>({distritoImages.length - visibleDistritoImages} restantes)</span
						>
					</button>
				{:else}
					<button
						type="button"
						onclick={() => (visibleDistritoImages = initialImages)}
						class="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-neutral-300 transition hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
					>
						Mostrar menos
					</button>
				{/if}
			</div>
		{/if}
	</section>
	<!-- Galería de imágenes de ADVANCE WARFARE -->
	<section
		id="galeria-advance-warfare"
		aria-labelledby="titulo-advance-warfare"
		class="mt-16 scroll-mt-24 border-t border-white/10 pt-12 sm:mt-20 sm:pt-16"
	>
		<div
			class="mb-6 flex flex-col items-center gap-3 text-center sm:text-left border-b border-white/10 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between"
		>
			<div>
				<p class="text-xs font-bold tracking-[0.25em] text-[#00ACC9] uppercase">03 / Tenerife</p>
				<h3 id="titulo-advance-warfare" class="mt-1 text-2xl font-bold text-white sm:text-3xl">
					ADVANCE WARFARE
				</h3>
				<p class="mt-1 text-sm text-neutral-400 sm:text-base">
					La acción y los mejores momentos en ADVANCE WARFARE.
				</p>
			</div>
			<p class="text-sm font-medium text-neutral-500">
				{advanceWarfareImages.length}
				{advanceWarfareImages.length === 1 ? 'fotografía' : 'fotografías'}
			</p>
		</div>

		<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
			{#each advanceWarfareImages.slice(0, visibleAdvanceWarfareImages) as photo, index (photo)}
				<button
					type="button"
					onclick={() => openImage(photo, 'ADVANCE WARFARE')}
					aria-label="Ampliar foto {index + 1} de ADVANCE WARFARE"
					class="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl bg-neutral-900 shadow-sm ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00ACC9]"
				>
					<img
						src={photo}
						alt="Partida de Airsoft en ADVANCE WARFARE, foto {index + 1}"
						class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
						loading="lazy"
						decoding="async"
					/>
					<span
						class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					></span>
					<span
						class="pointer-events-none absolute right-3 bottom-3 left-3 text-left text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					>
						ADVANCE WARFARE · {String(index + 1).padStart(2, '0')}
					</span>
				</button>
			{/each}
		</div>

		{#if advanceWarfareImages.length > initialImages}
			<div class="mt-7 flex justify-center">
				{#if visibleAdvanceWarfareImages < advanceWarfareImages.length}
					<button
						type="button"
						onclick={() =>
							(visibleAdvanceWarfareImages = Math.min(
								visibleAdvanceWarfareImages + initialImages,
								advanceWarfareImages.length
							))}
						class="rounded-full cursor-pointer bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
					>
						Cargar más fotos
						<span class="ml-1 text-neutral-500"
							>({advanceWarfareImages.length - visibleAdvanceWarfareImages} restantes)</span
						>
					</button>
				{:else}
					<button
						type="button"
						onclick={() => (visibleAdvanceWarfareImages = initialImages)}
						class="rounded-full border cursor-pointer border-white/10 px-6 py-3 text-sm font-semibold text-neutral-300 transition hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ACC9]"
					>
						Mostrar menos
					</button>
				{/if}
			</div>
		{/if}
	</section>
</div>

{#if selectedImage}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
		role="presentation"
	>
		<button
			type="button"
			class="absolute inset-0 h-full w-full cursor-zoom-out"
			aria-label="Cerrar imagen ampliada"
			onclick={closeImage}
		></button>
		<div
			role="dialog"
			aria-modal="true"
			aria-label="Imagen ampliada de {selectedLocation}"
			class="relative z-10 flex max-h-full max-w-full flex-col items-center"
			tabindex="-1"
		>
			<button
				type="button"
				class="absolute -top-11 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-0 sm:-right-12"
				onclick={closeImage}
				aria-label="Cerrar imagen ampliada"
			>
				&times;
			</button>
			<img
				src={selectedImage}
				alt="Partida de Airsoft en {selectedLocation}"
				class="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl"
			/>
			<p class="mt-3 text-sm font-medium text-white/80">{selectedLocation}</p>
		</div>
	</div>
{/if}
