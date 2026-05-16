<script lang="ts">
	import { Home, Calendar, Info, Radio as RadioIcon } from '@lucide/svelte';
	import { page } from '$app/stores';
	import { language, t } from '$lib/stores/language';
	import LanguageSelector from '$lib/components/LanguageSelector.svelte';
	import { currentStation } from '$lib/stores/player';

	const navItems = [
		{ href: '/', label: 'home' as const, icon: Home },
		{ href: '/schedule', label: 'schedule' as const, icon: Calendar },
		{ href: '/about', label: 'about' as const, icon: Info }
	];
</script>

<nav class="fixed left-0 top-0 bottom-24 w-64 bg-black p-6 flex flex-col z-40">
	<!-- Logo -->
	<a href="/" class="flex items-center gap-2 mb-8 px-2">
		<div class="w-10 h-10 bg-[#1DB954] rounded-full flex items-center justify-center">
			<span class="text-black font-bold text-xl">K</span>
		</div>
		<span class="text-white font-bold text-xl">
			{t('appName')}
		</span>
	</a>

	<!-- Navigation Links -->
	<div class="space-y-2 mb-8">
		{#each navItems as { href, label, icon: Icon }}
			<a
				href={href}
				class="flex items-center gap-4 px-3 py-3 rounded-md text-white font-semibold transition-colors {$page.url.pathname === href
					? 'bg-[#282828]'
					: 'hover:bg-[#282828]'}"
			>
				<Icon class="w-6 h-6" />
				<span>{t(label)}</span>
			</a>
		{/each}
		{#if $currentStation}
			<a
				href="/now-playing"
				class="flex items-center gap-4 px-3 py-3 rounded-md text-white font-semibold transition-colors {$page.url.pathname === '/now-playing'
					? 'bg-[#282828]'
					: 'hover:bg-[#282828]'}"
			>
				<RadioIcon class="w-6 h-6" />
				<span>Now Playing</span>
			</a>
		{/if}
	</div>

	<!-- Language Selector -->
	<div class="mt-auto">
		<LanguageSelector />
	</div>
</nav>
