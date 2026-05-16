import { writable, derived } from 'svelte/store';

export interface RadioStation {
	id: string;
	name: string;
	nameEn: string;
	nameSw: string;
	nameKi: string;
	streamUrl: string;
	genre: string;
	genreEn: string;
	genreSw: string;
	genreKi: string;
	language: string;
	description?: string;
	descriptionEn?: string;
	descriptionSw?: string;
	descriptionKi?: string;
	image?: string;
	listeners?: string;
}

export const stations: RadioStation[] = [
	{
		id: '1',
		name: 'Hope FM Kenya',
		nameEn: 'Hope FM Kenya',
		nameSw: 'Hope FM Kenya',
		nameKi: 'Hope FM Kenya',
		streamUrl: 'https://stream.zeno.fm/0r0xa792kwzuv',
		genre: 'Christian Contemporary',
		genreEn: 'Christian Contemporary',
		genreSw: 'Muziki wa Kikristo wa Kisasa',
		genreKi: 'Mucii wa Kikristu wa Kinyakare',
		language: 'English',
		descriptionEn: 'Your favorite contemporary Christian music and inspiring messages',
		descriptionSw: 'Muziki wako wa kipendwa wa Kikristo wa kisasa na ujumbe wa kuhamasisha',
		descriptionKi: 'Mucii wako wa Kikristu wa kinyakare na uthondekano wa kuiga',
		image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop',
		listeners: '125K'
	},
	{
		id: '2',
		name: 'Family Media',
		nameEn: 'Family Media',
		nameSw: 'Family Media',
		nameKi: 'Family Media',
		streamUrl: 'https://stream.zeno.fm/f3wvbbqmdg8uv',
		genre: 'Christian Talk & Music',
		genreEn: 'Christian Talk & Music',
		genreSw: 'Mazungumzo na Muziki wa Kikristo',
		genreKi: 'Matumat na Mucii wa Kikristu',
		language: 'English',
		descriptionEn: 'Family-focused programming with uplifting music and discussions',
		descriptionSw: 'Programu zinazolenga familia pamoja na muziki wa kuinua na mazungumzo',
		descriptionKi: 'Mathina maitho na mucii wa kuiga na matumat',
		image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
		listeners: '98K'
	},
	{
		id: '3',
		name: 'Radio Waumini',
		nameEn: 'Radio Waumini',
		nameSw: 'Radio Waumini',
		nameKi: 'Radio Waumini',
		streamUrl: 'https://stream.zeno.fm/v7s6z8q9y2zuv',
		genre: 'Christian Swahili',
		genreEn: 'Christian Swahili',
		genreSw: 'Kikristo cha Kiswahili',
		genreKi: 'Kikristu cha Gikuyu',
		language: 'Swahili',
		descriptionEn: 'Swahili Christian programming for believers across East Africa',
		descriptionSw: 'Programu za Kikristo za Kiswahili kwa waamini katika Afrika Mashariki',
		descriptionKi: 'Programu cia Kikristu cia Gikuyu kira waamini wa Afrika',
		image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
		listeners: '87K'
	},
	{
		id: '4',
		name: 'Kameme FM',
		nameEn: 'Kameme FM',
		nameSw: 'Kameme FM',
		nameKi: 'Kameme FM',
		streamUrl: 'https://stream.zeno.fm/s5y0m9n4k0zuv',
		genre: 'Christian Kikuyu',
		genreEn: 'Christian Kikuyu',
		genreSw: 'Kikristo cha Kikuyu',
		genreKi: 'Kikristu wa Gikuyu',
		language: 'Kikuyu',
		descriptionEn: 'Kikuyu language Christian radio serving the Central Kenya community',
		descriptionSw: 'Redio ya Kikristo ya lugha ya Kikuyu inayohudumia jamii ya Kenya ya Kati',
		descriptionKi: 'Redio ya Kikristu ya ruruma ya Gikuyu irathitaga mbari ya Kenya ya Gatharuru',
		image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=400&fit=crop',
		listeners: '156K'
	},
	{
		id: '5',
		name: 'Citizen TV Radio',
		nameEn: 'Citizen TV Radio',
		nameSw: 'Radio ya Citizen',
		nameKi: 'Radio ya Citizen',
		streamUrl: 'https://stream.zeno.fm/yn6f8y2x7z1zuv',
		genre: 'Christian & News',
		genreEn: 'Christian & News',
		genreSw: 'Kikristo na Habari',
		genreKi: 'Kikristu na Ngeni',
		language: 'Multilingual',
		descriptionEn: 'Mix of Christian programming and current affairs',
		descriptionSw: 'Mchanganyiko wa programu za Kikristo na mambo ya sasa',
		descriptionKi: 'Gucokia cia programu cia Kikristu na mambo maigua',
		image: 'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=400&h=400&fit=crop',
		listeners: '234K'
	},
	{
		id: '6',
		name: 'Sayare Radio',
		nameEn: 'Sayare Radio',
		nameSw: 'Radio ya Sayare',
		nameKi: 'Radio ya Sayare',
		streamUrl: 'https://stream.zeno.fm/p9r2n6m5k3zuv',
		genre: 'Christian Gospel',
		genreEn: 'Christian Gospel',
		genreSw: 'Injili ya Kikristo',
		genreKi: 'Injili ya Kikristu',
		language: 'Swahili',
		descriptionEn: 'Gospel music and worship programs',
		descriptionSw: 'Muziki wa Injili na programu za ibada',
		descriptionKi: 'Mucii wa Injili na programu cia gukia',
		image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop',
		listeners: '76K'
	},
	{
		id: '7',
		name: 'Kiss 100 Kenya',
		nameEn: 'Kiss 100 Kenya',
		nameSw: 'Kiss 100 Kenya',
		nameKi: 'Kiss 100 Kenya',
		streamUrl: 'https://stream.zeno.fm/6453s9n2k1zuv',
		genre: 'Contemporary Christian',
		genreEn: 'Contemporary Christian',
		genreSw: 'Kikristo wa Kisasa',
		genreKi: 'Kikristu wa Kinyakare',
		language: 'English',
		descriptionEn: 'Modern Christian hits and youth programs',
		descriptionSw: 'Vibonge vya Kikristo vya kisasa na programu za vijana',
		descriptionKi: 'Vibonge vya Kikristu vya kinyakare na programu cia cia cia',
		image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop',
		listeners: '312K'
	},
	{
		id: '8',
		name: 'Radio Jambo',
		nameEn: 'Radio Jambo',
		nameSw: 'Radio Jambo',
		nameKi: 'Radio Jambo',
		streamUrl: 'https://stream.zeno.fm/7821s4n3k2zuv',
		genre: 'Gospel & Worship',
		genreEn: 'Gospel & Worship',
		genreSw: 'Injili na Ibada',
		genreKi: 'Injili na Gukia',
		language: 'Swahili',
		descriptionEn: 'Dedicated gospel music and worship sessions',
		descriptionSw: 'Muziki wa Injili na vipindi vya ibada',
		descriptionKi: 'Mucii wa Injili na mathina ma gukia',
		image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
		listeners: '145K'
	},
	{
		id: '9',
		name: 'Musyi FM',
		nameEn: 'Musyi FM',
		nameSw: 'Musyi FM',
		nameKi: 'Musyi FM',
		streamUrl: 'https://stream.zeno.fm/8912s5n4k3zuv',
		genre: 'Christian Kamba',
		genreEn: 'Christian Kamba',
		genreSw: 'Kikristo cha Kamba',
		genreKi: 'Kikristu wa Kamba',
		language: 'Kamba',
		descriptionEn: 'Kamba language Christian radio for Eastern Kenya',
		descriptionSw: 'Redio ya Kikristo ya lugha ya Kamba kwa Kenya ya Mashariki',
		descriptionKi: 'Redio ya Kikristu ya ruruma ya Kamba kira Kenya ya Mbugi',
		image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400&h=400&fit=crop',
		listeners: '89K'
	},
	{
		id: '10',
		name: 'Egesa FM',
		nameEn: 'Egesa FM',
		nameSw: 'Egesa FM',
		nameKi: 'Egesa FM',
		streamUrl: 'https://stream.zeno.fm/9123s6n5k4zuv',
		genre: 'Christian Luo',
		genreEn: 'Christian Luo',
		genreSw: 'Kikristo cha Luo',
		genreKi: 'Kikristu wa Luo',
		language: 'Luo',
		descriptionEn: 'Luo language Christian programming from Western Kenya',
		descriptionSw: 'Programu za Kikristo za lugha ya Luo kutoka Kenya ya Magharibi',
		descriptionKi: 'Programu cia Kikristu cia ruruma ya Luo kira Kenya wa Magharibu',
		image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=400&fit=crop',
		listeners: '112K'
	},
	{
		id: '11',
		name: 'Ramogi FM',
		nameEn: 'Ramogi FM',
		nameSw: 'Ramogi FM',
		nameKi: 'Ramogi FM',
		streamUrl: 'https://stream.zeno.fm/0234s7n6k5zuv',
		genre: 'Christian Luo',
		genreEn: 'Christian Luo',
		genreSw: 'Kikristo cha Luo',
		genreKi: 'Kikristu wa Luo',
		language: 'Luo',
		descriptionEn: 'Leading Luo Christian station with cultural programs',
		descriptionSw: 'Kituo kikuu cha Kikristo cha Luo na programu za kitamaduni',
		descriptionKi: 'Thutha wa Kikristu wa Luo na programu cia mabururi',
		image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop',
		listeners: '178K'
	},
	{
		id: '12',
		name: 'Bahati FM',
		nameEn: 'Bahati FM',
		nameSw: 'Bahati FM',
		nameKi: 'Bahati FM',
		streamUrl: 'https://stream.zeno.fm/1345s8n7k6zuv',
		genre: 'Christian Worship',
		genreEn: 'Christian Worship',
		genreSw: 'Ibada ya Kikristo',
		genreKi: 'Gukia kwa Kikristu',
		language: 'Swahili',
		descriptionEn: '24/7 worship and praise music',
		descriptionSw: 'Muziki wa sifa na ibada masaa 24 kila siku',
		descriptionKi: 'Mucii wa sifa na gukia thiiri 24 kira murimu',
		image: 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=400&h=400&fit=crop',
		listeners: '134K'
	}
];

export const stationsStore = writable(stations);
export const currentStation = writable<RadioStation | null>(stations[0]);
export const isPlaying = writable(false);
export const volume = writable(0.7);
export const currentTime = writable(0);
export const duration = writable(0);
export const recentlyPlayed = writable<RadioStation[]>([]);
export const favorites = writable<Set<string>>(new Set());

export const audio = typeof Audio !== 'undefined' ? new Audio() : null;

export function playStation(station: RadioStation) {
	if (!audio) return;
	
	currentStation.set(station);
	audio.src = station.streamUrl;
	audio.volume = 0.7;
	audio.play().then(() => {
		isPlaying.set(true);
		
		// Add to recently played
		recentlyPlayed.update(current => {
			const updated = [station, ...current.filter(s => s.id !== station.id)].slice(0, 10);
			return updated;
		});
	}).catch((err) => {
		console.error('Playback error:', err);
		isPlaying.set(false);
	});
}

export function togglePlay() {
	if (!audio) return;
	
	if (isPlaying) {
		audio.pause();
		isPlaying.set(false);
	} else {
		let station: RadioStation | null = null;
		currentStation.subscribe(s => station = s)();
		if (station) {
			playStation(station);
		}
	}
}

export function setVolume(vol: number) {
	if (!audio) return;
	audio.volume = vol;
	volume.set(vol);
}

export function toggleFavorite(stationId: string) {
	favorites.update(current => {
		const newSet = new Set(current);
		if (newSet.has(stationId)) {
			newSet.delete(stationId);
		} else {
			newSet.add(stationId);
		}
		return newSet;
	});
}

export function isFavorite(stationId: string): boolean {
	let result = false;
	favorites.subscribe(set => {
		result = set.has(stationId);
	})();
	return result;
}

export function stop() {
	if (!audio) return;
	audio.pause();
	audio.currentTime = 0;
	isPlaying.set(false);
}

export const genres = derived(stationsStore, $stations => {
	const uniqueGenres = new Set($stations.map((s: RadioStation) => s.genreEn));
	return Array.from(uniqueGenres);
});

export const languages = derived(stationsStore, $stations => {
	const uniqueLanguages = new Set($stations.map((s: RadioStation) => s.language));
	return Array.from(uniqueLanguages);
});
