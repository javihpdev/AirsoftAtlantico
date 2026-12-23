<script lang="ts">
	import Footer from '$lib/components/web/common/Footer/Footer.svelte';
	import NavBar from '$lib/components/web/common/NavBar.svelte';
	import CookieBanner from '$lib/components/web/common/CookieBanner.svelte';
	import ChatBot from '$lib/components/web/common/ChatBot.svelte';
	import '../app.css';
	let { children } = $props();
</script>

<svelte:head>
	<meta name="description" content="Asociación de Airsoft del Atlántico: eventos, reglas, modalidades y comunidad de airsoft en Canarias." />
	<meta name="robots" content="index, follow" />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="es_ES" />
	<meta property="og:site_name" content="Asociación de Airsoft del Atlántico" />
	<meta property="og:title" content="Asociación de Airsoft del Atlántico" />
	<meta property="og:description" content="Descubre eventos, reglas y modalidades de la Asociación de Airsoft del Atlántico." />
	<meta property="og:image" content="https://www.airsoftatlantico.com/images/logo.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="theme-color" content="#111827" />
	<link rel="canonical" href="https://www.airsoftatlantico.com/" />
	<link rel="icon" type="image/png" href="/images/logo.png" />
	<link rel="apple-touch-icon" href="/images/logo.png" />
	<title>Asociación de Airsoft del Atlántico | Eventos y reglas de airsoft</title>
</svelte:head>

<NavBar/>

{@render children()}

<Footer/>
<CookieBanner />
<ChatBot />