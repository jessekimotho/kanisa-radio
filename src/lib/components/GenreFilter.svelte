<script lang="ts">
	import { genres, type RadioStation } from '$lib/stores/player';
	import { language, t } from '$lib/stores/language';

	interface Props {
		selectedGenre: string | null;
		onGenreSelect: (genre: string | null) => void;
	}

	let { selectedGenre, onGenreSelect }: Props = $props();
</script>

<div class="flex gap-2 overflow-x-auto pb-2">
	<button
		onclick={() => onGenreSelect(null)}
		class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors {selectedGenre === null
			? 'bg-[#1DB954] text-black'
			: 'bg-[#282828] text-white hover:bg-[#3E3E3E]'}"
	>
		{t('all')}
	</button>
	{#each $genres as genre}
		<button
			onclick={() => onGenreSelect(genre)}
			class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors {selectedGenre === genre
				? 'bg-[#1DB954] text-black'
				: 'bg-[#282828] text-white hover:bg-[#3E3E3E]'}"
		>
			{genre}
		</button>
	{/each}
</div>
