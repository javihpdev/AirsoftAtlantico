<script lang="ts">
	import type { Component } from 'svelte';
	import CardEvents from '../cardEvents/cardEvents.svelte';

	type Event = {
		title: string;
		description: string;
		gameMode: string;
		day: string;
		month: string;
		year: string;
		location: string;
		img: string;
		typeEvent: string;
		iconGameMode: Component;
	};

	let { events }: { events: Event[] } = $props();
	let activeIndex = $state(Math.max(0, Math.min(1, events.length - 1)));
	let touchStartX: number | null = null;

	function showPrevious() {
		activeIndex = Math.max(0, activeIndex - 1);
	}

	function showNext() {
		activeIndex = Math.min(events.length - 1, activeIndex + 1);
	}

	function handlePointerDown(event: PointerEvent) {
		if (event.pointerType === 'mouse') return;
		touchStartX = event.clientX;
	}

	function handlePointerUp(event: PointerEvent) {
		if (touchStartX === null) return;

		const swipeDistance = event.clientX - touchStartX;
		touchStartX = null;
		if (Math.abs(swipeDistance) < 40) return;

		if (swipeDistance > 0) showPrevious();
		else showNext();
	}
</script>

<div
	class="relative w-full max-w-7xl touch-pan-y px-4 sm:px-12"
	role="region"
	aria-roledescription="carrusel"
	aria-label="Próximos eventos"
	onpointerdown={handlePointerDown}
	onpointerup={handlePointerUp}
	onpointercancel={() => (touchStartX = null)}
>
	<button
		type="button"
		onclick={showPrevious}
		disabled={activeIndex === 0}
		aria-label="Ver evento anterior"
		class="pointer-events-none hidden md:flex absolute top-1/2 left-0 z-20 -translate-y-1/2 rounded-full bg-[#00ACC9] p-3 text-white opacity-0 shadow-lg transition hover:bg-[#007FAA] focus:pointer-events-auto focus:opacity-100 disabled:cursor-not-allowed disabled:opacity-40 sm:pointer-events-auto sm:opacity-100"
	>
		<svg aria-hidden="true" viewBox="0 0 24 24" class="h-6 w-6" fill="none">
			<path
				d="m15 18-6-6 6-6"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>
	</button>

	<div class="grid w-full overflow-x-clip pb-8">
		{#each events as event, index (event.title + event.day + index)}
			{@const offset = index - activeIndex}
			{@const isVisible = Math.abs(offset) <= 1}
			<div
				class="event-slide col-start-1 row-start-1 flex w-full max-w-md justify-self-center transition-[transform,opacity] duration-500 ease-in-out motion-reduce:transition-none"
				style={`--slide-offset: ${offset * 80}%; --slide-mobile-offset: ${offset * 110}%; --slide-scale: ${offset === 0 ? 1 : 0.86}; z-index: ${offset === 0 ? 2 : 1}; opacity: ${offset === 0 ? 1 : 0.4}; visibility: ${isVisible ? 'visible' : 'hidden'}`}
				role="group"
				aria-roledescription="diapositiva"
				aria-label={`${index + 1} de ${events.length}`}
				aria-hidden={!isVisible}
				inert={!isVisible}
			>
				<CardEvents {...event} />
			</div>
		{/each}
	</div>

	<button
		type="button"
		onclick={showNext}
		disabled={activeIndex >= events.length - 1}
		aria-label="Ver siguiente evento"
		class="pointer-events-none hidden md:flex absolute top-1/2 right-0 z-20 -translate-y-1/2 rounded-full bg-[#00ACC9] p-3 text-white opacity-0 shadow-lg transition hover:bg-[#007FAA] focus:pointer-events-auto focus:opacity-100 disabled:cursor-not-allowed disabled:opacity-40 sm:pointer-events-auto sm:opacity-100"
	>
		<svg aria-hidden="true" viewBox="0 0 24 24" class="h-6 w-6" fill="none">
			<path
				d="m9 18 6-6-6-6"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>
	</button>
	
</div>

<p class="-mt-4 flex items-center justify-center gap-2 pb-4 text-sm text-white sm:hidden">
	<svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5 shrink-0" fill="none">
		<path
			d="M7 8 3 12l4 4M3 12h18m-4-4 4 4-4 4"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
	<span class="text-3xl text-black">Desliza para ver más eventos</span>
</p>


<style>
	.event-slide {
		transform: translateX(var(--slide-offset)) scale(var(--slide-scale));
	}

	@media (max-width: 639px) {
		.event-slide {
			transform: translateX(var(--slide-mobile-offset)) scale(var(--slide-scale));
		}
	}
</style>
