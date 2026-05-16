import { writable } from 'svelte/store';

export type Language = 'en' | 'sw' | 'ki';

export const language = writable<Language>('en');

export type TranslationKey = 
	| 'appName' 
	| 'home' 
	| 'schedule' 
	| 'about' 
	| 'nowPlaying' 
	| 'stations' 
	| 'play' 
	| 'pause' 
	| 'volume' 
	| 'live' 
	| 'selectLanguage' 
	| 'english' 
	| 'swahili' 
	| 'kikuyu' 
	| 'welcome' 
	| 'welcomeDesc' 
	| 'aboutTitle' 
	| 'aboutDesc' 
	| 'scheduleTitle' 
	| 'noSchedule' 
	| 'next' 
	| 'previous' 
	| 'search' 
	| 'all' 
	| 'recentlyPlayed' 
	| 'yourFavorites' 
	| 'showAll' 
	| 'noStationsFound' 
	| 'tryAdjusting' 
	| 'listeners';

export const translations: Record<Language, Record<TranslationKey, string>> = {
	en: {
		appName: 'Kanisa Radio',
		home: 'Home',
		schedule: 'Schedule',
		about: 'About',
		nowPlaying: 'Now Playing',
		stations: 'Stations',
		play: 'Play',
		pause: 'Pause',
		volume: 'Volume',
		live: 'LIVE',
		selectLanguage: 'Select Language',
		english: 'English',
		swahili: 'Swahili',
		kikuyu: 'Kikuyu',
		welcome: 'Welcome to Kanisa Radio',
		welcomeDesc: 'Your source for Christian radio in Kenya',
		aboutTitle: 'About Kanisa Radio',
		aboutDesc: 'Bringing Christian messages and music to Kenya in multiple languages.',
		scheduleTitle: 'Program Schedule',
		noSchedule: 'No programs scheduled at this time.',
		next: 'Next',
		previous: 'Previous',
		search: 'Search stations...',
		all: 'All',
		recentlyPlayed: 'Recently Played',
		yourFavorites: 'Your Favorites',
		showAll: 'Show all',
		noStationsFound: 'No stations found matching your search',
		tryAdjusting: 'Try adjusting your search or filter',
		listeners: 'listeners'
	},
	sw: {
		appName: 'Redio ya Kanisa',
		home: 'Nyumbani',
		schedule: 'Ratiba',
		about: 'Kuhusu',
		nowPlaying: 'Inacheza Sasa',
		stations: 'Vituo',
		play: 'Cheza',
		pause: 'Sitisha',
		volume: 'Sauti',
		live: 'LIVE',
		selectLanguage: 'Chagua Lugha',
		english: 'Kiingereza',
		swahili: 'Kiswahili',
		kikuyu: 'Kikuyu',
		welcome: 'Karibu kwa Redio ya Kanisa',
		welcomeDesc: 'Chanzo chako cha redio ya Kikristo nchini Kenya',
		aboutTitle: 'Kuhusu Redio ya Kanisa',
		aboutDesc: 'Kuleta ujumbe na muziki wa Kikristo Kenya kwa lugha nyingi.',
		scheduleTitle: 'Ratiba ya Programu',
		noSchedule: 'Hakuna programu zilizopangwa kwa wakati huu.',
		next: 'Ifuatayo',
		previous: 'Iliyopita',
		search: 'Tafuta vituo...',
		all: 'Yote',
		recentlyPlayed: 'Zilizochezwa Hivi Karibini',
		yourFavorites: 'Vituo Vipendwa Vyako',
		showAll: 'Onesha yote',
		noStationsFound: 'Hakuna vituo vilivyopatikana',
		tryAdjusting: 'Jaribu kurekebisha utafutaji wako',
		listeners: 'wasikilizaji'
	},
	ki: {
		appName: 'Redio ya Kanisa',
		home: 'Nyumba',
		schedule: 'Ratiba',
		about: 'Kuhusu',
		nowPlaying: 'Inacheza Sasa',
		stations: 'Vituo',
		play: 'Tamba',
		pause: 'Hotwo',
		volume: 'ĩgũrũ',
		live: 'LIVE',
		selectLanguage: 'Hũraga Rũrũrĩ',
		english: 'Gĩthũngũ',
		swahili: 'Gĩswahili',
		kikuyu: 'Gĩkũyũ',
		welcome: 'Nimukira wa Redio ya Kanisa',
		welcomeDesc: 'Watho waku wa redio ya Kikristu wa Kenya',
		aboutTitle: 'Kuhusu Redio ya Kanisa',
		aboutDesc: 'Gũthoya maithĩ na mucii wa Kikristu Kenya mĩrĩro-inĩ',
		scheduleTitle: 'Ratiba ya Matũmĩ',
		noSchedule: 'Haitana matũmĩ maigua kwa thutha wa.',
		next: 'Kĩrĩa',
		previous: 'Kĩrĩa Kĩrĩa',
		search: 'Tũhura vituo...',
		all: 'Yote',
		recentlyPlayed: 'Zĩrĩa Zitagwo Mũthenya',
		yourFavorites: 'Vituo Vĩagwo Wĩra',
		showAll: 'Nyerera Yote',
		noStationsFound: 'Haitana vituo vĩtagwo',
		tryAdjusting: 'Gũthũkũra wothe wothe',
		listeners: 'andũ a gutũra'
	}
};

export function t(key: TranslationKey): string {
	let lang: Language = 'en';
	language.subscribe(l => lang = l)();
	return translations[lang]?.[key] || translations.en[key] || key;
}
