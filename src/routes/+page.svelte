<script lang="ts">
	import AboutUs from "$lib/components/page/aboutUs/AboutUs.svelte";
	import Contact from "$lib/components/page/contact/Contact.svelte";
	import GalleryImages from "$lib/components/page/galleryImages/GalleryImages.svelte";
	import GameModes from "$lib/components/page/gamesmodes/GameModes.svelte";
	import Rules from "$lib/components/page/rulesAirsoft/Rules.svelte";
    import ArrowUpIcon from '$lib/components/icons/ArrowUp.svelte';
	import Influencers from "$lib/components/page/Influencers/Influencers.svelte";
	import ArrowDown from "$lib/components/icons/ArrowDown.svelte";
	import Events from "$lib/components/page/Events/events.svelte";
 

    let scrollY = $state(0);
	let showScrollButton = $derived(() => scrollY > 600);
    
   // funcion para establecer el volumen del video al 10% por defecto
	function setVolume(event: Event) {
        const video = event.target as HTMLVideoElement;
        video.volume = 0.1;
    }

	  // Función para volver arriba
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
	
</script>

<svelte:window bind:scrollY />

<svelte:head>
	<title>Airsoft Atlántico | Asociación, eventos y reglas en Canarias</title>
	<meta name="description" content="Conoce a la Asociación de Airsoft del Atlántico, próximos eventos, reglas de juego y comunidad de airsoft en Canarias." />
	<meta property="og:url" content="https://www.airsoftatlantico.com/" />
</svelte:head>

<section class="flex h-full w-full flex-col max-w-full justify-center items-center">
    
    <!-- Hero con parallax -->
    <!-- theme-dark: la foto y su texto se ven igual en modo claro; solo el fundido final sigue al fondo de la página -->
    <div class="theme-dark w-full h-screen relative overflow-hidden bg-gray-400">
        <img
            src="/images/galleryImages/MiradorMazape/_M1A3364.avif"
            alt="Campo de airsoft de la Asociación de Airsoft del Atlántico"
            fetchpriority="high"
            class="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover"
            style="transform: translate(-50%, calc(-50% + {scrollY * 0.3}px))"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30" style="z-index:1"></div>
        <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-(--page-bg) to-transparent" style="z-index:1"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" style="z-index:1"></div>
        <div
            class="absolute inset-x-0 bottom-24 mx-auto flex max-w-7xl flex-col items-center gap-5 px-6 text-center md:bottom-32 md:items-start md:text-left"
            style="opacity: {Math.max(0, 1 - scrollY / 500)}; z-index: 2"
        >
            <span class="text-sm font-semibold tracking-[0.3em] text-white/80 uppercase">Airsoft en Tenerife</span>
            <h1 class="text-[2.5rem] leading-[1.05] font-bold tracking-tight text-white md:text-[4rem] lg:text-[5.5rem]">
                Asociación de Airsoft<br/><span class="text-[#00ACC9]">del Atlántico</span>
            </h1>
            <p class="max-w-xl text-lg text-neutral-300 md:text-xl">
                Partidas legales y seguras por toda la isla. Elige evento, reserva tu plaza y únete.
            </p>
            <div class="flex flex-wrap justify-center gap-3 md:justify-start">
                <a href="#upcomingEvents" class="btn-primary">Ver próximos eventos</a>
                <a href="#contact" class="btn-secondary">Contactar</a>
            </div>
        </div>
        <div
            class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white md:flex"
            style="opacity: {Math.max(0, 1 - scrollY / 250)}; z-index: 2"
        >
            <ArrowDown />
        </div>
    </div>

    <!-- ANCHOR: Descomentar cuando este el campo disponible -->
    <!-- <section class="relative flex w-full overflow-hidden justify-center items-center min-h-[500px]">
        <img
            src="/images/galleryImages/MiradorMazape/_M1A3535.avif"
            alt="foto presentación"
            class="absolute inset-0 min-w-full min-h-full object-cover brightness-[0.35]"
        />
        <div class="relative z-10 w-full py-16 text-white flex flex-col gap-8 justify-center max-w-[90%] md:max-w-[70%] items-center">
            <div class="flex flex-col items-center gap-1">
                <span class="text-[#00ACC9] text-sm tracking-[6px] uppercase">Mira lo que hacemos</span>
                <p class="tracking-[4px] text-2xl md:text-3xl font-bold">VÍDEO DE PRESENTACIÓN</p>
            </div>
            <video
                src="videos/4259e1e5-d72a-44f1-9c02-c5a462bea0fc.mp4"
                controls
                controlslist='nodownload'
                onloadedmetadata={setVolume}
                class="rounded-xl shadow-2xl ring-1 ring-white/20 md:max-w-[30%] w-full"
            >
                <track kind="captions" src="" label="Spanish" srclang="es" default />
            </video>
        </div>
    </section> -->

    <!-- seccion de los siguientes eventos -->
    <section id="upcomingEvents" class="flex w-full justify-center items-center scroll-mt-32">
        <Events/>
    </section>

    <!-- seccion de eventos pasados -->
    <section id="pastEvents" class="flex w-full justify-center items-center scroll-mt-32">
        <Events past />
    </section>

    <!-- seccion de los modos de juego -->
    <section id="gameModes" class="flex w-full justify-center items-center scroll-mt-32">
        <GameModes/>
    </section>

    <!-- seccion de reglas -->
    <section id="rules" class="mx-auto flex w-full max-w-7xl flex-col items-center text-center px-6 pt-12 scroll-mt-32">
        <h2 class="text-3xl font-bold tracking-tight md:text-4xl">Reglas</h2>
		<p class="mt-2 text-neutral-400">Reglas de Seguridad, Réplicas, Distancias y Notas de Interés</p>
    <div class="my-8 w-full rounded-3xl bg-neutral-900 text-lg text-center ring-1 ring-white/10">
            <Rules/>
        </div>
    </section>
    <!-- NOTE: separador provisional mirar si queda bien cuando esten los modos de juego-->
    <!-- <span class="flex w-300 max-w-[90%] h-0.5 bg-gray-700"></span> -->
    <!-- seccion de imagenes varias que van apareciendo -->
    <section id="galleryImages" class="w-full scroll-mt-32">
        <GalleryImages/>
    </section>

    <section id="influencers" class="w-full scroll-mt-32">
        <Influencers />
    </section>

    <!-- seccion de nosotros-->
    <section id="aboutUs" class="w-full scroll-mt-32">
        <AboutUs/>
    </section>

    <section id="contact" class="w-full scroll-mt-32 max-w-full">
        <Contact/>
    </section>
</section>

<!-- Botón de volver arriba -->
{#if showScrollButton()}
    <button
        onclick={scrollToTop}
        class="fixed md:bottom-20 md:right-10 bottom-20 right-2 z-1000 bg-white/15 backdrop-blur-md hover:bg-white/25 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Volver arriba"
    >
       <ArrowUpIcon />
    </button>
{/if}


