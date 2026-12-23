<script lang="ts">
	import { tick } from 'svelte';

	type Message = { role: 'user' | 'assistant'; content: string };

	let open = $state(false);
	let input = $state('');
	let loading = $state(false);
	let messages = $state<Message[]>([
		{ role: 'assistant', content: '¡Hola! Pregúntame lo que quieras sobre la asociación, los eventos, las reglas o las modalidades de juego.' }
	]);
	let list: HTMLDivElement | undefined = $state();

	async function scrollDown() {
		await tick();
		list?.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
	}

	async function send(event: SubmitEvent) {
		event.preventDefault();
		const text = input.trim();
		if (!text || loading) return;
		messages.push({ role: 'user', content: text });
		input = '';
		loading = true;
		scrollDown();
		try {
			const res = await fetch('/server/chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				// El saludo inicial no se envía: solo el historial real (últimos 10 mensajes)
				body: JSON.stringify({ messages: messages.slice(1).slice(-10) })
			});
			const data = await res.json();
			messages.push({ role: 'assistant', content: data.reply ?? data.error ?? 'Ha ocurrido un error.' });
		} catch {
			messages.push({ role: 'assistant', content: 'No he podido conectar. Inténtalo de nuevo.' });
		} finally {
			loading = false;
			scrollDown();
		}
	}
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<!-- z por encima del aviso de cookies (z-[10000]) para que nunca tape el campo de escribir -->
<div class="fixed right-2 bottom-4 z-[10001] flex flex-col items-end gap-3 md:right-10">
	{#if open}
		<div
			id="chatbot-panel"
			role="dialog"
			aria-label="Asistente de Airsoft Atlántico"
			class="flex h-[min(32rem,calc(100vh-8rem))] w-[calc(100vw-1rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 text-white shadow-2xl"
		>
			<header class="flex items-center justify-between border-b border-white/10 px-4 py-3">
				<p class="font-semibold">Asistente Airsoft Atlántico</p>
				<button type="button" onclick={() => (open = false)} aria-label="Cerrar chat" class="cursor-pointer rounded-full p-1 text-neutral-400 hover:bg-white/10 hover:text-white">
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
				</button>
			</header>

			<div bind:this={list} class="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
				{#each messages as m, i (i)}
					<p class={`max-w-[85%] rounded-2xl px-4 py-2 text-sm whitespace-pre-line ${m.role === 'user' ? 'self-end bg-white text-black' : 'self-start bg-white/10'}`}>
						{m.content}
					</p>
				{/each}
				{#if loading}
					<p class="self-start rounded-2xl bg-white/10 px-4 py-2 text-sm text-neutral-400">Escribiendo…</p>
				{/if}
			</div>

			<form onsubmit={send} class="flex gap-2 border-t border-white/10 p-3">
				<label for="chatbot-input" class="sr-only">Escribe tu pregunta</label>
				<input
					id="chatbot-input"
					bind:value={input}
					maxlength="1000"
					autocomplete="off"
					placeholder="Escribe tu pregunta…"
					class="flex-1 rounded-full border-0 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-white/40"
				/>
				<button type="submit" disabled={loading || !input.trim()} class="btn-primary px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50">
					Enviar
				</button>
			</form>
		</div>
	{/if}

	<button
		type="button"
		onclick={() => (open = !open)}
		aria-label={open ? 'Cerrar chat' : 'Abrir chat con el asistente'}
		aria-expanded={open}
		aria-controls="chatbot-panel"
		class="cursor-pointer rounded-full bg-white p-4 text-black shadow-lg transition-all duration-300 hover:scale-110 hover:bg-neutral-300"
	>
		<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<path stroke-linecap="round" stroke-linejoin="round" d="M8 10h8M8 14h5m-9 6l2.5-3H19a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h1" />
		</svg>
	</button>
</div>
