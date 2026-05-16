<script lang="ts">
	import { Info } from '@lucide/svelte';
	import { t } from '$lib/stores/language';
</script>

<div class="p-6">
	<!-- Header -->
	<div class="flex items-end gap-6 mb-8">
		<div class="w-56 h-56 rounded shadow-2xl flex items-center justify-center overflow-hidden bg-[#282828]">
			<img 
				src="https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=400&h=400&fit=crop" 
				alt="About" 
				class="w-full h-full object-cover"
			/>
		</div>
		<div>
			<p class="text-xs font-bold uppercase tracking-wider mb-2">About</p>
			<h1 class="text-6xl font-bold text-white mb-4">
				{t('aboutTitle')}
			</h1>
			<p class="text-[#b3b3b3] text-sm">
				{t('aboutDesc')}
			</p>
		</div>
	</div>

	<!-- Mission Section -->
	<div class="max-w-4xl mb-8">
		<div class="bg-[#181818] hover:bg-[#282828] rounded-md p-6 transition-all duration-300">
			<h2 class="text-2xl font-bold text-white mb-4">Our Mission</h2>
			<p class="text-[#b3b3b3]">
				To spread the message of hope, love, and faith through Christian radio programming in multiple languages, reaching communities across Kenya and beyond.
			</p>
		</div>
	</div>

	<!-- Features Grid -->
	<div class="max-w-6xl mb-8">
		<h2 class="text-2xl font-bold text-white mb-4">What We Offer</h2>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
			<div class="bg-[#181818] hover:bg-[#282828] rounded-md p-6 transition-all duration-300">
				<h3 class="text-white font-semibold text-lg mb-2">Live Streaming</h3>
				<p class="text-[#b3b3b3] text-sm">
					Listen to your favorite Christian radio stations 24/7 with crystal clear audio quality.
				</p>
			</div>

			<div class="bg-[#181818] hover:bg-[#282828] rounded-md p-6 transition-all duration-300">
				<h3 class="text-white font-semibold text-lg mb-2">Multiple Languages</h3>
				<p class="text-[#b3b3b3] text-sm">
					Enjoy programming in English, Swahili, Kikuyu, and other local languages.
				</p>
			</div>

			<div class="bg-[#181818] hover:bg-[#282828] rounded-md p-6 transition-all duration-300">
				<h3 class="text-white font-semibold text-lg mb-2">Accessible Anywhere</h3>
				<p class="text-[#b3b3b3] text-sm">
					Access our platform from any device - mobile, tablet, or desktop.
				</p>
			</div>
		</div>
	</div>

	<!-- Contact Section -->
	<div class="max-w-4xl">
		<div class="bg-[#1DB954] rounded-md p-6">
			<h2 class="text-2xl font-bold text-black mb-4">Get in Touch</h2>
			<p class="text-black/80 mb-6">
				Have questions or suggestions? We'd love to hear from you.
			</p>
			<a
				href="mailto:info@kanisaradio.ke"
				class="inline-flex items-center gap-2 px-6 py-3 bg-black hover:bg-black/80 text-white font-semibold rounded-full transition-all duration-200"
			>
				Contact Us
			</a>
		</div>
	</div>
</div>
