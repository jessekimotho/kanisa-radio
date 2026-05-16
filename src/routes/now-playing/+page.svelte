<script lang="ts">
	import { Radio, Heart, Play, Pause, Volume2, SkipBack, SkipForward } from '@lucide/svelte';
	import { currentStation, isPlaying, playStation, togglePlay, toggleFavorite, isFavorite } from '$lib/stores/player';
	import { language, t } from '$lib/stores/language';
	import { page } from '$app/stores';

	let station = $state($currentStation);
	let volume = $state(0.7);

	$effect(() => {
		const unsubscribe = currentStation.subscribe(s => station = s);
		return unsubscribe;
	});

	function handlePlay() {
		if (station) {
			playStation(station);
		}
	}

	function handleFavorite(e: Event) {
		e.stopPropagation();
		if (station) {
			toggleFavorite(station.id);
		}
	}

	function getStationName() {
		if (!station) return '';
		const lang = $language;
		if (lang === 'sw') return station.nameSw;
		if (lang === 'ki') return station.nameKi;
		return station.nameEn;
	}

	function getGenre() {
		if (!station) return '';
		const lang = $language;
		if (lang === 'sw') return station.genreSw;
		if (lang === 'ki') return station.genreKi;
		return station.genreEn;
	}

	function getDescription() {
		if (!station) return '';
		const lang = $language;
		if (lang === 'sw') return station.descriptionSw;
		if (lang === 'ki') return station.descriptionKi;
		return station.descriptionEn;
	}
</script>

{#if station}
	<div class="p-6">
		<!-- Header -->
		<div class="flex items-start gap-8 mb-12">
			<div class="w-80 h-80 rounded-lg shadow-2xl flex-shrink-0 overflow-hidden bg-[#282828]">
				{#if station.image}
					<img 
						src={station.image} 
						alt={getStationName()} 
						class="w-full h-full object-cover"
					/>
				{:else}
					<div class="w-full h-full bg-gradient-to-br from-[#1DB954] to-[#169c46] flex items-center justify-center">
						<Radio class="w-32 h-32 text-white" />
					</div>
				{/if}
			</div>
			<div class="flex-1 min-w-0">
				<span class="text-[#1DB954] text-sm font-semibold uppercase tracking-wider mb-2 block">
					{t('nowPlaying')}
				</span>
				<h1 class="text-5xl font-bold text-white mb-4">
					{getStationName()}
				</h1>
				<p class="text-[#b3b3b3] text-lg mb-2">
					{getGenre()}
				</p>
				{#if getDescription()}
					<p class="text-[#b3b3b3] text-base mb-4 line-clamp-3">
						{getDescription()}
					</p>
				{/if}
				<div class="flex items-center gap-4 mt-6">
					<button
						onclick={handlePlay}
						class="w-14 h-14 bg-[#1DB954] rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-xl"
						aria-label={$isPlaying ? 'Pause' : 'Play'}
					>
						{#if $isPlaying}
							<Pause class="w-6 h-6 text-black ml-0.5" />
						{:else}
							<Play class="w-6 h-6 text-black ml-0.5" />
						{/if}
					</button>
					<button
						onclick={handleFavorite}
						class="w-14 h-14 bg-[#282828] rounded-full flex items-center justify-center hover:bg-[#3E3E3E] transition-colors"
						aria-label="Favorite"
					>
						<Heart class="w-6 h-6 {isFavorite(station.id) ? 'fill-[#1DB954] text-[#1DB954]' : 'text-white'}" />
					</button>
				</div>
			</div>
		</div>

		<!-- Station Details -->
		<div class="max-w-4xl">
			<h2 class="text-2xl font-bold text-white mb-6">Station Details</h2>
			<div class="grid grid-cols-2 gap-4 mb-8">
				<div class="bg-[#181818] rounded-lg p-4">
					<p class="text-[#b3b3b3] text-sm mb-1">Language</p>
					<p class="text-white font-semibold">{station.language}</p>
				</div>
				{#if station.listeners}
					<div class="bg-[#181818] rounded-lg p-4">
						<p class="text-[#b3b3b3] text-sm mb-1">Listeners</p>
						<p class="text-white font-semibold">{station.listeners}</p>
					</div>
				{/if}
			</div>

			<div class="bg-[#181818] rounded-lg p-6">
				<h3 class="text-white font-semibold text-lg mb-2">About this station</h3>
				{#if getDescription()}
					<p class="text-[#b3b3b3]">
						{getDescription()}
					</p>
				{:else}
					<p class="text-[#b3b3b3]">
						{getStationName()} is a Christian radio station broadcasting in {station.language}. 
						Tune in for uplifting music, inspirational messages, and spiritual programming.
					</p>
				{/if}
			</div>
		</div>
	</div>
{:else}
	<div class="p-6">
		<div class="text-center py-24">
			<Radio class="w-24 h-24 text-[#b3b3b3] mx-auto mb-6" />
			<h2 class="text-2xl font-bold text-white mb-4">No Station Selected</h2>
			<p class="text-[#b3b3b3] text-lg">
				Select a station from the home page to start listening
			</p>
		</div>
	</div>
{/if}
