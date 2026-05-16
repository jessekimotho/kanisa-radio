<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navigation from '$lib/components/Navigation.svelte';
	import RadioPlayer from '$lib/components/RadioPlayer.svelte';
	import { language } from '$lib/stores/language';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{$language === 'en' ? 'Kanisa Radio - Christian Radio Kenya' : $language === 'sw' ? 'Redio ya Kanisa - Redio ya Kikristo Kenya' : 'Redio ya Kanisa - Redio ya Kikristo Kenya'}</title>
</svelte:head>

<div class="min-h-screen bg-[#121212]">
	<Navigation />
	
	<main class="ml-64 pb-24">
		{@render children()}
	</main>

	<RadioPlayer />
</div>
