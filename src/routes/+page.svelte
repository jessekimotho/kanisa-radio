<script lang="ts">
	import { Radio } from '@lucide/svelte';
	import StationCard from '$lib/components/StationCard.svelte';
	import SearchBar from '$lib/components/SearchBar.svelte';
	import GenreFilter from '$lib/components/GenreFilter.svelte';
	import { stations, type RadioStation } from '$lib/stores/player';
	import { t, language } from '$lib/stores/language';
	import { recentlyPlayed, favorites } from '$lib/stores/player';

	let searchQuery = $state('');
	let selectedGenre = $state<string | null>(null);
	let recentStations = $state<RadioStation[]>([]);
	let favSet = $state<Set<string>>(new Set());

	function handleSearch(query: string) {
		searchQuery = query;
	}

	function handleGenreSelect(genre: string | null) {
		selectedGenre = genre;
	}

	const filteredStations = $derived(stations.filter(station => {
		const matchesSearch = !searchQuery || 
			station.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
			station.nameSw.toLowerCase().includes(searchQuery.toLowerCase()) ||
			station.nameKi.toLowerCase().includes(searchQuery.toLowerCase()) ||
			station.genreEn.toLowerCase().includes(searchQuery.toLowerCase());
		
		const matchesGenre = !selectedGenre || station.genreEn === selectedGenre;
		
		return matchesSearch && matchesGenre;
	}));

	$effect(() => {
		const unsubscribe1 = recentlyPlayed.subscribe(set => recentStations = set);
		const unsubscribe2 = favorites.subscribe(set => favSet = set);
		return () => {
			unsubscribe1();
			unsubscribe2();
		};
	});

	const favoriteStations = $derived(stations.filter(station => favSet.has(station.id)));
</script>

<div class="p-6">
	<!-- Header -->
	<div class="flex items-end gap-6 mb-8">
		<div class="w-56 h-56 rounded shadow-2xl flex items-center justify-center overflow-hidden bg-[#282828]">
			<img 
				src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop" 
				alt="Christian Radio" 
				class="w-full h-full object-cover"
			/>
		</div>
		<div>
			<p class="text-xs font-bold uppercase tracking-wider mb-2">Christian Radio</p>
			<h1 class="text-6xl font-bold text-white mb-4">
				{t('welcome')}
			</h1>
			<p class="text-[#b3b3b3] text-sm">
				{t('welcomeDesc')}
			</p>
		</div>
	</div>

	<!-- Search and Filter -->
	<div class="mb-6 space-y-4">
		<SearchBar searchQuery={searchQuery} onSearch={handleSearch} />
		<GenreFilter selectedGenre={selectedGenre} onGenreSelect={handleGenreSelect} />
	</div>

	{#if recentStations.length > 0}
		<!-- Recently Played Section -->
		<div class="mb-8">
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold text-white">{t('recentlyPlayed')}</h2>
				<span class="text-[#b3b3b3] text-sm hover:underline cursor-pointer">{t('showAll')}</span>
			</div>
			<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
				{#each recentStations.slice(0, 5) as station}
					<StationCard {station} />
				{/each}
			</div>
		</div>
	{/if}

	{#if favoriteStations.length > 0}
		<!-- Favorites Section -->
		<div class="mb-8">
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold text-white">{t('yourFavorites')}</h2>
				<span class="text-[#b3b3b3] text-sm hover:underline cursor-pointer">{t('showAll')}</span>
			</div>
			<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
				{#each favoriteStations as station}
					<StationCard {station} />
				{/each}
			</div>
		</div>
	{/if}

	<!-- Stations Section -->
	<div class="mb-8">
		<div class="flex items-center justify-between mb-4">
			<h2 class="text-2xl font-bold text-white">{t('stations')}</h2>
			<span class="text-[#b3b3b3] text-sm">{filteredStations.length} {t('stations').toLowerCase()}</span>
		</div>
		{#if filteredStations.length > 0}
			<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
				{#each filteredStations as station}
					<StationCard {station} />
				{/each}
			</div>
		{:else}
			<div class="text-center py-12">
				<p class="text-[#b3b3b3] text-lg">{t('noStationsFound')}</p>
				<p class="text-[#b3b3b3] text-sm mt-2">{t('tryAdjusting')}</p>
			</div>
		{/if}
	</div>
</div>
