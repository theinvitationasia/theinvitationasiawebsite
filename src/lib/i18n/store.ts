import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';
import { translations, type Locale } from './translations';

const STORAGE_KEY = 'tia-locale';

function getInitialLocale(): Locale {
	if (!browser) return 'en';
	const stored = localStorage.getItem(STORAGE_KEY);
	if (stored === 'en' || stored === 'vi') return stored;
	// Default to Vietnamese if browser language preference is Vietnamese
	if (navigator.language.startsWith('vi')) return 'vi';
	return 'en';
}

export const locale = writable<Locale>(getInitialLocale());

// Persist locale changes
if (browser) {
	locale.subscribe((val) => {
		localStorage.setItem(STORAGE_KEY, val);
		document.documentElement.lang = val;
	});
}

export const t = derived(locale, ($locale) => translations[$locale]);
