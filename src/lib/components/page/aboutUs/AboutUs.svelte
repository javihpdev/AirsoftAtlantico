<script lang="ts">
	// Coordenadas del Mirador El Mazape

	import Location from "$lib/components/icons/Location.svelte";

	const latitude = 28.389735584930182;
	const longitude = -16.629758936999046;
	const placeName = 'Mirador El Mazape, La Guancha';

	// URL para abrir en Google Maps
	const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

	// URL correcta para el iframe
	const embedUrl = `https://www.google.com/maps?q=${latitude},${longitude}&hl=es&z=15&output=embed&t=k`;
</script>

<div class="w-full mb-5 px-6 py-12">
	<div class="mx-auto max-w-7xl text-center md:text-left">
		<h2 class="text-3xl font-bold tracking-tight md:text-4xl">SOBRE NOSOTROS</h2>
		<p class="mt-2 mb-10 text-neutral-400">Asociación de Airsoft del Atlántico</p>

		<!-- Información -->
		<div class="mb-12 flex items-center justify-center text-center">
			<div class="rounded-3xl bg-neutral-900 p-8 ring-1 ring-white/10">
				<h3 class="mb-4 text-2xl font-bold text-white">¿Quiénes Somos?</h3>
				<p class="mb-4 text-neutral-300">
					Somos una asociación dedicada al deporte / hobby del Airsoft en Tenerife que organiza
					partidas en diferentes lugares de la isla de forma legal y segura.
				</p>
				
			</div>
		</div>

		<!-- Mapa -->
		<div class="rounded-3xl bg-neutral-900 p-4 ring-1 ring-white/10">
			<h3 class="mb-4 text-center text-2xl font-bold text-white">Cómo Llegar</h3>

			<!-- Google Maps Iframe -->
			<div class="relative mb-4 h-96 w-full overflow-hidden rounded-lg">
				<iframe
					src={embedUrl}
					width="100%"
					height="100%"
					style="border:0;"
					allowfullscreen={true}
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
					title="Mapa de ubicación - Mirador El Mazape"
				></iframe>
			</div>

			<!-- Botón para abrir en Google Maps -->
			<div class="flex justify-center">
				<a
					href={googleMapsUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="btn-primary"
				>
					<Location/>
					Abrir en Google Maps
				</a>
			</div>
		</div>
	</div>
</div>
