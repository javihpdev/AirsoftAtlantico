<script lang="ts">
	type Props = {
		class?: string;
		width?: number;
		height?: number;
	};

	let { class: addClass = '', width, height }: Props = $props();
</script>

<!-- Réplica tipo M4: el cuerpo usa el color del texto; viewBox recortado al dibujo -->
<svg
	class={addClass}
	xmlns="http://www.w3.org/2000/svg"
	viewBox="25 40 525 145"
	width={width || 24}
	height={height || 24}
	fill="currentColor"
	aria-hidden="true"
>
	<!-- Culata retráctil -->
	<path d="M 30 75 L 120 75 L 120 95 L 95 105 L 65 135 L 30 135 Z" />
	<rect x="115" y="77" width="45" height="14" opacity="0.8" />
	<!-- Cuerpo principal -->
	<path d="M 160 72 L 310 72 L 310 112 L 265 112 L 255 125 L 225 125 L 215 112 L 160 112 Z" />
	<rect x="165" y="67" width="275" height="5" />
	<!-- Empuñadura y guardamonte -->
	<path d="M 175 112 L 205 112 L 195 168 L 165 165 Z" />
	<path d="M 205 112 L 235 112 L 235 128 L 200 128 Z" fill="none" stroke="currentColor" stroke-width="4" />
	<!-- Cargador -->
	<path d="M 245 112 L 285 112 L 298 175 L 260 182 Z" opacity="0.85" />
	<!-- Guardamanos con ranuras -->
	<rect x="310" y="72" width="135" height="34" rx="3" />
	<rect x="325" y="83" width="22" height="8" rx="3" fill="#000" opacity="0.35" />
	<rect x="360" y="83" width="22" height="8" rx="3" fill="#000" opacity="0.35" />
	<rect x="395" y="83" width="22" height="8" rx="3" fill="#000" opacity="0.35" />
	<!-- Mira con punto rojo -->
	<rect x="235" y="45" width="48" height="22" rx="3" />
	<circle cx="259" cy="55" r="4" fill="#ff2a2a" />
	<!-- Cañón y bocacha naranja (identifica réplica de airsoft) -->
	<rect x="445" y="82" width="75" height="10" />
	<rect x="520" y="80" width="24" height="14" rx="2" fill="#ff5500" />
</svg>
