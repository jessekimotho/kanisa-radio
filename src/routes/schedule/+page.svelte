<script lang="ts">
	import { Clock } from '@lucide/svelte';
	import { t, language } from '$lib/stores/language';

	const programs = [
		{ time: '06:00', name: 'Morning Devotion', nameSw: 'Maombi ya Asubuhi', nameKi: 'Maombi ya Maitho', station: 'Hope FM Kenya' },
		{ time: '08:00', name: 'Gospel Music Hour', nameSw: 'Saa ya Muziki wa Injili', nameKi: 'Saa ya Muziki wa Injili', station: 'Family Media' },
		{ time: '10:00', name: 'Bible Study', nameSw: 'Masomo ya Biblia', nameKi: 'Masomo ya Bibilia', station: 'Radio Waumini' },
		{ time: '12:00', name: 'Midday Praise', nameSw: 'Sifa ya Mchana', nameKi: 'Sifa ya Mchana', station: 'Kameme FM' },
		{ time: '14:00', name: 'Christian Talk', nameSw: 'Mazungumzo ya Kikristo', nameKi: 'Mazungumzo ya Kikristo', station: 'Citizen TV Radio' },
		{ time: '16:00', name: 'Youth Program', nameSw: 'Mpango wa Vijana', nameKi: 'Mpango wa Vijana', station: 'Sayare Radio' },
		{ time: '18:00', name: 'Evening Worship', nameSw: 'Ibada ya Jioni', nameKi: 'Ibada ya Jioni', station: 'Hope FM Kenya' },
		{ time: '20:00', name: 'Night Prayer', nameSw: 'Maombi ya Usiku', nameKi: 'Maombi ya Usiku', station: 'Radio Waumini' },
		{ time: '22:00', name: 'Late Night Gospel', nameSw: 'Injili ya Usiku', nameKi: 'Injili ya Usiku', station: 'Family Media' }
	];
</script>

<div class="p-6">
	<!-- Header -->
	<div class="flex items-end gap-6 mb-8">
		<div class="w-56 h-56 rounded shadow-2xl flex items-center justify-center overflow-hidden bg-[#282828]">
			<img 
				src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop" 
				alt="Schedule" 
				class="w-full h-full object-cover"
			/>
		</div>
		<div>
			<p class="text-xs font-bold uppercase tracking-wider mb-2">Schedule</p>
			<h1 class="text-6xl font-bold text-white mb-4">
				{t('scheduleTitle')}
			</h1>
			<p class="text-[#b3b3b3] text-sm">
				Daily program schedule
			</p>
		</div>
	</div>

	<!-- Schedule List -->
	<div class="max-w-4xl">
		<div class="space-y-2">
			{#each programs as program}
				<div class="bg-[#181818] hover:bg-[#282828] rounded-md p-4 transition-all duration-300">
					<div class="flex items-center gap-4">
						<div class="flex-shrink-0">
							<div class="w-12 h-12 bg-[#282828] rounded flex items-center justify-center">
								<span class="text-[#1DB954] font-mono text-sm font-semibold">
									{program.time}
								</span>
							</div>
						</div>
						<div class="flex-1 min-w-0">
							<h3 class="text-white font-semibold text-base">
								{$language === 'sw' ? program.nameSw : $language === 'ki' ? program.nameKi : program.name}
							</h3>
							<p class="text-[#b3b3b3] text-sm">
								{program.station}
							</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>
