<script>
	import Link from '$lib/components/common/form/Link.svelte';
	import { onMount } from 'svelte';

	let isLight = $state(false);

	// app.html ya puso la clase al cargar; aquí solo leemos el estado y lo cambiamos
	onMount(() => (isLight = document.documentElement.classList.contains('light')));

	function toggleTheme() {
		isLight = !isLight;
		document.documentElement.classList.toggle('light', isLight);
		localStorage.setItem('theme', isLight ? 'light' : 'dark');
	}

	let isOpen = $state(false);
	let isGameModesOpen = $state(false);
	let scrollY = $state(0);
	let isScrolled = $derived(scrollY > 100);

	function toggleMenu() {
		isOpen = !isOpen;
	}

	function closeMenu() {
		isOpen = false;
	}

	function toggleGameModes() {
		isGameModesOpen = !isGameModesOpen;
	}

	// Lista de modos de juego
	const gameModes = [
		{ name: 'Duelo por Equipos', href: '/#duelo-por-equipos' },
		{ name: 'Captura la Bandera', href: '/#captura-bandera' },
		{ name: 'Baja Confirmada', href: '/#baja-confirmada' },
		{ name: 'Colocar y Desactivar la Bomba', href: '/#colocar-y-desactivar' }
	];
</script>

<svelte:window bind:scrollY />

{#snippet themeButton()}
	<button
		type="button"
		onclick={toggleTheme}
		aria-label={isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
		title={isLight ? 'Modo oscuro' : 'Modo claro'}
		class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
	>
		{#if isLight}
			<!-- luna -->
			<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
				<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
			</svg>
		{:else}
			<!-- sol -->
			<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
				<circle cx="12" cy="12" r="4" />
				<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
			</svg>
		{/if}
	</button>
{/snippet}

<nav
	class="sticky top-0 z-50 flex w-full max-w-full flex-col border-b border-white/10 bg-black/70 text-white backdrop-blur-xl backdrop-saturate-150"
>
	<!-- Barra en móvil/tablet: al inicio el logo y la hamburguesa están juntos en el centro;
	     al hacer scroll se separan a los extremos y aparece el título en el medio -->
	<div class="relative h-16 lg:hidden">
		<div
			class={`absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full transition-all duration-700 ease-in-out ${isScrolled ? 'left-5 translate-x-0' : 'left-1/2 -translate-x-[60px]'}`}
		>
			<img
				class="h-full w-full object-cover"
				src="/images/logo.png"
				alt="Logotipo de la Asociación de Airsoft del Atlántico"
				width="60"
				height="60"
			/>
		</div>

		<p
			class={`absolute top-1/2 left-1/2 -translate-x-[45%] -translate-y-1/2 text-center text-xs leading-tight font-bold tracking-[2px] transition-opacity duration-700 ease-in-out sm:text-sm ${isScrolled ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
		>
			ASOCIACIÓN DE AIRSOFT<br /><span class="text-[#00ACC9]">DEL ATLÁNTICO</span>
		</p>

		<button
			class={`absolute top-1/2 flex h-11 w-11 -translate-y-1/2 flex-col items-center justify-center gap-1 p-1 transition-all duration-700 ease-in-out ${isScrolled ? 'right-5 translate-x-0' : 'right-1/2 translate-x-[60px]'}`}
			aria-label="Boton Menu"
			aria-expanded={isOpen}
			onclick={toggleMenu}
		>
			<!-- Ponemos {` `} para que svelte entienda la logica de javascript si lo ponmos con " " no es dinamico -->
			<span
				class={`block h-1 w-6 bg-white transition-all duration-500 ${isOpen ? ' translate-x-2 translate-y-[2.7px] scale-x-70 rotate-45' : ''}`}
			></span>
			<span class={`block h-1 w-6 bg-white`}></span>
			<span
				class={`block h-1 w-6 bg-white transition-all duration-500 ${isOpen ? ' translate-x-2 -translate-y-[2.7px] scale-x-70 -rotate-45' : ''}`}
			></span>
		</button>
	</div>

	<!-- Barra en escritorio -->
	<div class="mx-auto hidden w-full max-w-7xl items-center justify-between px-6 py-2 lg:flex">
		<a href="/" class="flex items-center overflow-hidden rounded-full">
			<img class="object-fill" src="/images/logo.png" alt="Asociación de Airsoft del Atlántico" width="52" height="52" />
		</a>
		<div class="flex items-center justify-center">
			<div class="flex items-center justify-center gap-8 text-sm tracking-[1px]">
				<Link href="/">INICIO</Link>
				<Link href="/#upcomingEvents">EVENTOS</Link>
				<!-- Desplegable para desktop -->
				<div class="relative z-50">
					<button
						class="cursor-pointer transition-colors duration-300 hover:text-neutral-400"
						onclick={toggleGameModes}
					>
						MODOS DE JUEGO {isGameModesOpen ? '▴' : '▾'}
					</button>
					<div
						class={`flex flex-col justify-center items-center text-center w-60 absolute -left-9 mt-2 overflow-hidden rounded-xl bg-neutral-900/95 ring-1 ring-white/10 backdrop-blur-xl shadow-lg transition-all duration-800 ease-in-out ${isGameModesOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
					>
						{#each gameModes as mode}
							<button onclick={toggleGameModes} class="w-full">
								<Link
									href={mode.href}
									class="block py-3 w-full hover:bg-white/10"
								>
									{mode.name}
								</Link>
							</button>
						{/each}
					</div>
				</div>
				<Link href="/#rules">REGLAS</Link>
				<Link href="/#galleryImages">IMÁGENES</Link>
				<Link href="/#influencers">INFLUENCERS</Link>
				<Link href="/#aboutUs">NOSOTROS</Link>
				<Link href="/#contact">CONTACTO</Link>
				{@render themeButton()}
			</div>
		</div>
	</div>
</nav>

<!-- Overlay + panel deslizante desde la derecha para móvil/tablet -->
<div
	class={`fixed inset-0 z-60 lg:hidden  ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
>
	<button
		aria-label="Cerrar menu"
		class={`absolute inset-0 bg-black/60 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
		onclick={closeMenu}
	></button>
	<div
		class={`absolute top-16 right-0 flex max-h-[calc(100vh-4rem)] w-72 max-w-[80%] transform flex-col items-center justify-center gap-5 overflow-y-auto rounded-bl-2xl bg-neutral-900/95 backdrop-blur-xl p-6 text-center text-lg shadow-2xl transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
	>
		
		<button onclick={closeMenu} class="w-full">
			<Link href="/" class="block w-full py-2 hover:bg-white/10">INICIO</Link>
		</button>
		<button onclick={closeMenu} class="w-full">
			<Link href="/#upcomingEvents" class="block w-full py-2 hover:bg-white/10">EVENTOS</Link>
		</button>
		<button onclick={closeMenu} class="w-full">
			<Link href="/#gameModes" class="block w-full py-2 tracking-[2px] hover:bg-white/10">
				MODOS DE JUEGO
			</Link>
		</button>
		<button onclick={closeMenu} class="w-full">
			<Link href="/#rules" class="block w-full py-2 hover:bg-white/10">REGLAS</Link>
		</button>
		<button onclick={closeMenu} class="w-full">
			<Link href="/#galleryImages" class="block w-full py-2 hover:bg-white/10">IMÁGENES</Link>
		</button>
		<button onclick={closeMenu} class="w-full">
			<Link href="/#influencers" class="block w-full py-2 hover:bg-white/10">INFLUENCERS</Link>
		</button>
		<button onclick={closeMenu} class="w-full">
			<Link href="/#aboutUs" class="block w-full py-2 hover:bg-white/10">NOSOTROS</Link>
		</button>
		<button onclick={closeMenu} class="w-full">
			<Link href="/#contact" class="block w-full py-2 hover:bg-white/10">CONTACTO</Link>
		</button>

		<div class="flex items-center gap-3 text-sm">
			{@render themeButton()}
			<span>{isLight ? 'Modo claro' : 'Modo oscuro'}</span>
		</div>

		<!-- Separacion -->
		<span class="h-px w-full bg-white/10"></span>

		<span class="text-sm leading-tight font-bold tracking-[2px] text-white">
			ASOCIACIÓN DE AIRSOFT<br /><span class="text-[#00ACC9]">DEL ATLÁNTICO</span>
		</span>
	</div>
</div>
