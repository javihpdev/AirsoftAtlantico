<script lang="ts">
	import Link from '$lib/components/common/form/Link.svelte';
	import NewEventIcon from '$lib/components/icons/NewEventIcon.svelte';
	import CalendarIcon from '../../../icons/Calendar.svelte';
	import LocationIcon from '../../../icons/Location.svelte';
	import type { Component } from 'svelte';
	type Props = {
		title?: string;
		description?: string;
		gameMode?: string;
		day?: string;
		month?: string;
		year?: string;
		location?: string;
		img?: string;
		iconGameMode?: Component;
		galleryImagesSelected?: string;
	};

	let {
		title,
		description,
		gameMode,
		day,
		month,
		year,
		location,
		img,
		iconGameMode: IconGameMode,
		galleryImagesSelected
	}: Props = $props();

	let currentDate = new Date();

	function isPreviousEvent({
		day,
		month,
		year
	}: {
		day?: string;
		month?: string;
		year?: string;
	}): boolean {
		const months = [
			'JAN',
			'FEB',
			'MAR',
			'APR',
			'MAY',
			'JUN',
			'JUL',
			'AUG',
			'SEP',
			'OCT',
			'NOV',
			'DEC'
		];
		const monthIndex = months.indexOf(month?.toUpperCase() ?? '');
		if (monthIndex === -1 || !day || !year) return false;

		const eventDate = new Date(Number(year), monthIndex, Number(day));
		const today = new Date(currentDate);
		today.setHours(0, 0, 0, 0);

		return eventDate < today;
	}
</script>

<div
	class="relative isolate flex w-full max-w-md flex-col gap-4 rounded-xl text-white shadow-lg lg:h-120"
>
	<img
		src="/images/events/fondoEvent.png"
		alt=""
		aria-hidden="true"
		class="absolute inset-0 z-0 h-full w-full rounded-xl object-cover"
	/>
	<div class="relative z-10 h-44 w-full overflow-hidden rounded-t-xl">
		<img
			src={img}
			alt="Imagen del evento"
			class="absolute inset-0 h-full w-full object-cover object-center"
		/>
		<div class="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
			<div
				class={`flex max-w-full items-center gap-2 rounded-full ${
					isPreviousEvent({ day, month, year }) ? 'bg-red-500' : 'bg-[#00ACC9]'
				} px-3 py-1 text-sm font-semibold text-black`}
			>
				<NewEventIcon />
				<span class="text-sm leading-tight font-semibold text-black md:text-lg"
					>{isPreviousEvent({ day, month, year }) ? 'Evento Finalizado' : 'Próximo evento'}</span
				>
			</div>
			<div
				class="flex items-center justify-center gap-2 rounded-lg bg-black/70 px-3 py-2 text-white"
			>
				<span class="flex flex-col items-center gap-2">
					<CalendarIcon width={36} height={36} class="text-[#00ACC9]" />
					<span class="text-xl font-semibold text-[#00ACC9]">{month}</span>
				</span>
				<span class="flex flex-col items-center gap-2 font-bold">
					<span class="text-3xl font-semibold">{day}</span>
					<span class="text-lg font-semibold">{year}</span>
				</span>
			</div>
		</div>
	</div>
	<div class="relative z-10 flex flex-col gap-2 px-6 pt-2 text-left">
		<div class="flex flex-wrap items-center justify-between gap-2">
			<h1 class="min-w-0 flex-1 text-2xl font-bold break-words sm:text-3xl lg:text-3xl">
				{title}
			</h1>
			{#if galleryImagesSelected}
				<Link
					class="md:text-md rounded-lg bg-green-600 px-3 py-2 text-base text-white hover:bg-green-800"
					href="/{galleryImagesSelected}">VER FOTOS</Link
				>
			{/if}
		</div>

		<p class="flex min-w-0 items-center gap-2">
			<LocationIcon width={36} height={36} class="shrink-0 text-[#00ACC9]" />
			<span class="min-w-0 text-lg break-words sm:text-xl">{location}</span>
		</p>

		<p class="text-lg break-words">{description}</p>
	</div>
	<div
		class="relative z-10 mt-auto flex flex-wrap items-center gap-y-2 px-4 pb-4 lg:absolute lg:right-0 lg:bottom-5 lg:left-0 lg:mt-0 lg:pb-0"
	>
		<IconGameMode width={36} height={36} class="shrink-0 text-[#00ACC9] lg:h-[60px] lg:w-[60px]" />
		<p class="basis-40 pl-2 text-lg break-words lg:w-50 lg:flex-none">
			{gameMode}
		</p>
		<a
			href="https://wa.me/34674957386"
			target="_blank"
			class="ml-auto shrink-0 rounded-lg bg-[#00ACC9] px-3 py-2 text-base text-white hover:bg-[#007FAA] md:text-lg lg:px-4"
		>
			Reservar Plaza
		</a>
	</div>
</div>
