<script lang="ts">
	import CarruselEvents from '../CarruselEvents/carruselEvent.svelte';
	import ReplicasIcon from '$lib/components/icons/ReplicasIcon.svelte';

	const events = [
		{
			title: 'Classic Airsoft',
			description:
				'Partida clásica de Airsoft en la que se enfrentan dos equipos para conseguir la victoria.',
			iconGameMode: ReplicasIcon,
			gameMode: 'Misiones Variadas',
			day: '24',
			month: 'OCT',
			year: '2026',
			location: 'Arico',
			img: '/images/galleryImages/MiradorMazape/_M1A3381.avif',
			galleryImagesSelected: '#galeria-mirador-mazape',
		},

		{
			title: 'LAST ROUND',
			description:
				'Partida clásica de Airsoft en la que se enfrentan dos equipos para conseguir la victoria.',
			iconGameMode: ReplicasIcon,
			gameMode: 'CLASSIC AIRSOFT',
			day: '14',
			month: 'NOV',
			year: '2026',
			location: 'EL SAUZAL',
			img: '/images/events/lastround.png',
			galleryImagesSelected: '#galeria-distrito',
		},

		{
			title: 'ADVANCE WARFARE',
			description:
				'Partida clásica de Airsoft en la que se enfrentan dos equipos para conseguir la victoria.',
			iconGameMode: ReplicasIcon,
			gameMode: 'CLASSIC AIRSOFT',
			day: '21',
			month: 'NOV',
			year: '2026',
			location: 'EL SAUZAL',
			img: '/images/events/advancewarfare.png',
			galleryImagesSelected: '#galeria-advance-warfare',

		},
		
	];
</script>

<CarruselEvents {events} />
