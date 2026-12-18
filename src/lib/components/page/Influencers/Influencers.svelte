<script lang="ts">
	import TiktokIcon from "$lib/components/icons/TiktokIcon.svelte";
	import YoutubeIcon from "$lib/components/icons/YoutubeIcon.svelte";
	import { influencers } from "./influencers.svelte.js";



	// funcion para establecer el volumen del video al 10% por defecto
	function setVolume(event: Event) {
        const video = event.target as HTMLVideoElement;
        video.volume = 0.1;
    }


</script>

<div class="mx-auto flex w-full max-w-7xl flex-col px-6 py-12 text-center md:text-left">
	<h2 class="text-3xl font-bold tracking-tight md:text-4xl">Influencers</h2>
	<p class="mt-2 text-neutral-400">Vídeos de las partidas en RAID, realizados por nuestro equipo y creadores de contenido invitados</p>

	<div class="mt-8 flex flex-wrap justify-center gap-6">
		{#each influencers as influencer}
            <div class="flex w-72 flex-col overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10 transition duration-300 hover:scale-[1.02]">
                <!-- Video -->
                <div class="h-96 overflow-hidden bg-gray-900">
                    {#if influencer.src} 
                    <video
                        src={influencer.src}
                        controls
                        controlslist="nodownload"
                        onloadedmetadata={setVolume}
                        class="h-full w-full object-cover"
                    >
                        <track kind="captions" src="" label="Spanish" srclang="es" default />
                    </video>
                    {/if}
                    {#if influencer.img} 
                    <img src={influencer.img} alt="Retrato de {influencer.title}, influencer de airsoft"
                        class="h-full w-full object-cover"
                    />
                    {/if}

                </div>

                <!-- Info card debajo del video -->
                <div class="flex flex-col items-center justify-between gap-4 px-6 py-4">
                    <div>
                        <h3 class="text-xl font-bold text-white">{influencer.title}</h3>
                        <p class="text-sm text-neutral-500">{influencer.ocupacion}</p>
                    </div>
                    <div class="flex gap-4">
                    {#if influencer.instagram}
                        <a 
                            href={influencer.instagram} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            class="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 p-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
                            aria-label="Ver perfil de Instagram de {influencer.title}"
                        >
                            <img 
                                src="images/logoInstragram.png" 
                                alt=""
                                class="h-5 w-5"
                            >
                            Seguir
                        </a>
                        {/if}
                        {#if influencer.tiktok}
                        <a 
                            href={influencer.tiktok} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            class="flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-cyan-600 p-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
                            aria-label="Ver perfil de TikTok de {influencer.title}"
                        >
                            <TiktokIcon class="h-5 w-5" />
                            Tik Tok
                        </a>
                        {/if}
                        {#if influencer.youtube}
                        <a href={influencer.youtube} target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-red-700 p-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg" aria-label="Ver canal de YouTube de {influencer.title}">
                            <YoutubeIcon />
                            Ver canal
                        </a>
                        {/if}
                    </div>
                </div>
            </div>
        {/each}
	</div>
</div>
