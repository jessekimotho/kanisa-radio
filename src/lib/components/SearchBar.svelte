<script lang="ts">
	import { Search } from '@lucide/svelte';
	import { t } from '$lib/stores/language';

	interface Props {
		searchQuery: string;
		onSearch: (query: string) => void;
	}

	let { searchQuery, onSearch }: Props = $props();

	function handleInput(e: Event) {
		const target = e.target as HTMLInputElement;
		onSearch(target.value);
	}
</script>

<div class="relative">
	<Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
	<input
		type="text"
		placeholder={t('search')}
		oninput={handleInput}
		class="w-full pl-10 pr-4 py-2 bg-[#282828] text-white placeholder-[#b3b3b3] rounded-md border border-transparent focus:border-[#1DB954] focus:outline-none transition-colors"
	/>
</div>
