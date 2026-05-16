<script lang="ts">
	import { Play, Radio, Heart } from '@lucide/svelte';
	import { playStation, toggleFavorite, isFavorite, type RadioStation } from '$lib/stores/player';
	import { language, t } from '$lib/stores/language';

	interface Props {
		station: RadioStation;
	}

	let { station }: Props = $props();

	function getStationName() {
		const lang = $language;
		if (lang === 'sw') return station.nameSw;
		if (lang === 'ki') return station.nameKi;
		return station.nameEn;
	}

	function getGenre() {
		const lang = $language;
		if (lang === 'sw') return station.genreSw;
		if (lang === 'ki') return station.genreKi;
		return station.genreEn;
	}

	function getDescription() {
		const lang = $language;
		if (lang === 'sw') return station.descriptionSw;
		if (lang === 'ki') return station.descriptionKi;
		return station.descriptionEn;
	}

	function handleFavoriteClick(e: Event) {
		e.stopPropagation();
		toggleFavorite(station.id);
	}
</script>

<div
	class="w-full bg-[#181818] hover:bg-[#282828] rounded-lg p-4 transition-all duration-300 group cursor-pointer text-left"
	onclick={() => playStation(station)}
	onkeydown={(e) => e.key === 'Enter' && playStation(station)}
	role="button"
	tabindex="0"
>
	<div class="relative mb-4">
		<div class="w-full aspect-square rounded-md overflow-hidden shadow-lg bg-[#282828]">
			{#if station.image}
				<img 
					src={station.image} 
					alt={getStationName()} 
					class="w-full h-full object-cover"
					loading="lazy"
				/>
			{:else}
				<div class="w-full h-full bg-gradient-to-br from-[#1DB954] to-[#169c46] flex items-center justify-center">
					<Radio class="w-12 h-12 text-white" />
				</div>
			{/if}
		</div>
		<div class="absolute bottom-2 right-2 w-12 h-12 bg-[#1DB954] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
			<Play class="w-5 h-5 text-black ml-0.5" />
		</div>
	</div>

	<h3 class="text-white font-bold text-base mb-1 truncate group-hover:underline">
		{getStationName()}
	</h3>

	<p class="text-[#b3b3b3] text-sm truncate mb-2">
		{getGenre()}
	</p>

	{#if getDescription()}
		<p class="text-[#b3b3b3] text-xs line-clamp-2 mb-2">
			{getDescription()}
		</p>
	{/if}

	<div class="flex items-center justify-between">
		{#if station.listeners}
			<span class="text-[#b3b3b3] text-xs">
				{station.listeners} {t('listeners')}
			</span>
		{/if}
		<button
			onclick={handleFavoriteClick}
			class="text-[#b3b3b3] hover:text-[#1DB954] transition-colors"
			aria-label="Favorite"
		>
			<Heart class="w-4 h-4 {isFavorite(station.id) ? 'fill-[#1DB954] text-[#1DB954]' : ''}" />
		</button>
	</div>
</div>
