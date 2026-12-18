<script lang="ts">
	import { onMount } from 'svelte';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';

	let preference = $state<'accepted' | 'rejected' | null>(null);

	onMount(() => {
		preference = localStorage.getItem('cookie-preference') as 'accepted' | 'rejected' | null;
		if (preference === 'accepted') {
			injectAnalytics({ mode: dev ? 'development' : 'production' });
		}
	});

	function acceptCookies() {
		localStorage.setItem('cookie-preference', 'accepted');
		preference = 'accepted';
		injectAnalytics({ mode: dev ? 'development' : 'production' });
	}

	function rejectCookies() {
		localStorage.setItem('cookie-preference', 'rejected');
		preference = 'rejected';
	}
</script>

{#if preference === null}
	<aside
		class="theme-dark fixed bottom-4 left-1/2 z-[10000] flex w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 flex-col gap-4 rounded-2xl bg-gray-900 p-5 text-white shadow-2xl md:flex-row md:items-center"
		aria-label="Configuración de cookies"
	>
		<p class="flex-1 text-sm leading-relaxed">
			Usamos cookies técnicas y analíticas, solo activamos las analíticas si aceptas.
			<a href="/PrivacyPolicy" class="underline text-cyan-300">Más información</a>.
		</p>
		<div class="flex gap-3">
			<button type="button" onclick={rejectCookies} class="cursor-pointer rounded-lg border border-gray-400 px-4 py-2 text-sm hover:bg-gray-700">
				Rechazar
			</button>
			<button type="button" onclick={acceptCookies} class="cursor-pointer rounded-lg bg-cyan-600 px-4 py-2 text-sm font-bold text-white hover:bg-cyan-700">
				Aceptar
			</button>
		</div>
	</aside>
{/if}
