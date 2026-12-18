import ReplicasIcon from '$lib/components/icons/ReplicasIcon.svelte';

// Añade aquí cada evento: según su fecha sale solo en "Próximos eventos" o en "Eventos pasados".
// month: abreviatura en inglés (JAN, FEB, ..., DEC).
export const events = [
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
		galleryImagesSelected: '#galeria-mirador-mazape'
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
		galleryImagesSelected: '#galeria-distrito'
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
		galleryImagesSelected: '#galeria-advance-warfare'
	}
];

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// Un evento cuenta como pasado desde el día siguiente a su fecha.
export function isPastEvent({ day, month, year }: { day?: string; month?: string; year?: string }) {
	const monthIndex = months.indexOf(month?.toUpperCase() ?? '');
	if (monthIndex === -1 || !day || !year) return false;

	const today = new Date();
	today.setHours(0, 0, 0, 0);
	return new Date(Number(year), monthIndex, Number(day)) < today;
}
