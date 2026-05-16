<script lang="ts">
	import { Play, Pause, Volume2, VolumeX, Radio, SkipBack, SkipForward } from '@lucide/svelte';
	import { currentStation, isPlaying, volume, playStation, togglePlay, setVolume, type RadioStation, stations } from '$lib/stores/player';
	import { language, t } from '$lib/stores/language';

	let localVolume = $state(0.7);
	let isMuted = $state(false);

	$effect(() => {
		const unsubscribe = volume.subscribe(v => {
			localVolume = v;
			isMuted = v === 0;
		});
		return unsubscribe;
	});

	function handleVolumeChange(e: Event) {
		const target = e.target as HTMLInputElement;
		const newVolume = parseFloat(target.value);
		setVolume(newVolume);
		isMuted = newVolume === 0;
	}

	function toggleMute() {
		if (isMuted) {
			setVolume(0.7);
		} else {
			setVolume(0);
		}
	}

	function getStationName(station: RadioStation | null) {
		if (!station) return '';
		const lang = $language;
		if (lang === 'sw') return station.nameSw;
		if (lang === 'ki') return station.nameKi;
		return station.nameEn;
	}

	function playPrevious() {
		const currentIndex = stations.findIndex(s => s.id === $currentStation?.id);
		const prevIndex = currentIndex > 0 ? currentIndex - 1 : stations.length - 1;
		playStation(stations[prevIndex]);
	}

	function playNext() {
		const currentIndex = stations.findIndex(s => s.id === $currentStation?.id);
		const nextIndex = currentIndex < stations.length - 1 ? currentIndex + 1 : 0;
		playStation(stations[nextIndex]);
	}
</script>

<div class="fixed bottom-0 left-0 right-0 bg-black border-t border-[#282828] px-4 py-3 z-50">
	<div class="flex items-center justify-between">
		<!-- Station Info -->
		<div class="flex items-center gap-3 w-1/4">
			<div class="w-14 h-14 bg-[#282828] rounded flex items-center justify-center flex-shrink-0">
				<Radio class="w-7 h-7 text-[#1DB954]" />
			</div>
			<div class="min-w-0">
				<p class="text-white text-sm font-semibold truncate hover:underline cursor-pointer">
					{getStationName($currentStation)}
				</p>
				<div class="flex items-center gap-2">
					<p class="text-[#b3b3b3] text-xs truncate">
						{$currentStation?.genre || 'Christian Radio'}
					</p>
					<span class="px-1.5 py-0.5 bg-[#1DB954] text-black text-[10px] font-bold rounded">
						{t('live')}
					</span>
				</div>
			</div>
		</div>

		<!-- Controls -->
		<div class="flex flex-col items-center gap-2 w-2/4">
			<div class="flex items-center gap-6">
				<button
					onclick={playPrevious}
					class="text-[#b3b3b3] hover:text-white transition-colors"
					aria-label="Previous"
				>
					<SkipBack class="w-5 h-5" />
				</button>
				<button
					onclick={togglePlay}
					class="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
					aria-label={$isPlaying ? t('pause') : t('play')}
				>
					{#if $isPlaying}
						<Pause class="w-4 h-4 text-black" />
					{:else}
						<Play class="w-4 h-4 text-black ml-0.5" />
					{/if}
				</button>
				<button
					onclick={playNext}
					class="text-[#b3b3b3] hover:text-white transition-colors"
					aria-label="Next"
				>
					<SkipForward class="w-5 h-5" />
				</button>
			</div>
		</div>

		<!-- Volume -->
		<div class="flex items-center gap-3 w-1/4 justify-end">
			<button
				onclick={toggleMute}
				class="text-[#b3b3b3] hover:text-white transition-colors"
				aria-label={t('volume')}
			>
				{#if isMuted}
					<VolumeX class="w-5 h-5" />
				{:else}
					<Volume2 class="w-5 h-5" />
				{/if}
			</button>
			<div class="w-24 h-1 bg-[#4d4d4d] rounded-full group cursor-pointer">
				<div
					class="h-full bg-[#b3b3b3] group-hover:bg-[#1DB954] rounded-full transition-colors"
					style="width: {localVolume * 100}%"
				></div>
			</div>
		</div>
	</div>
</div>
