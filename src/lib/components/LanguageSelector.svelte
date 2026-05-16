<script lang="ts">
	import { Globe } from '@lucide/svelte';
	import { language, type Language } from '$lib/stores/language';
	import { t } from '$lib/stores/language';

	const languages: { code: Language; label: string; flag: string }[] = [
		{ code: 'en', label: 'English', flag: '🇬🇧' },
		{ code: 'sw', label: 'Swahili', flag: '🇰🇪' },
		{ code: 'ki', label: 'Kikuyu', flag: '🇰🇪' }
	];

	let isOpen = $state(false);

	function selectLanguage(lang: Language) {
		language.set(lang);
		isOpen = false;
	}
</script>

<div class="relative">
	<button
		onclick={() => (isOpen = !isOpen)}
		class="flex items-center gap-2 px-3 py-2 bg-[#282828] hover:bg-[#3E3E3E] text-white rounded-md transition-colors w-full"
	>
		<Globe class="w-5 h-5" />
		<span class="text-sm font-medium">{t('selectLanguage')}</span>
	</button>

	{#if isOpen}
		<div class="absolute left-0 mt-2 w-48 bg-[#282828] rounded-md shadow-xl overflow-hidden z-50">
			{#each languages as lang}
				<button
					onclick={() => selectLanguage(lang.code)}
					class="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-[#3E3E3E] transition-colors {$language === lang.code ? 'bg-[#3E3E3E]' : ''}"
				>
					<span class="text-xl">{lang.flag}</span>
					<span class="text-white text-sm">{lang.label}</span>
					{#if $language === lang.code}
						<span class="ml-auto text-[#1DB954]">✓</span>
					{/if}
				</button>
			{/each}
		</div>
	{/if}
</div>
