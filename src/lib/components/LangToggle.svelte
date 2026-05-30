<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { locale } from '$lib/i18n/store';
	import { getLenis } from '$lib/scroll/lenis';
	import type { Locale } from '$lib/i18n/translations';

	let theme = $state<'dark' | 'light'>('dark');
	let pollTimer: ReturnType<typeof setInterval> | null = null;

	function setLocale(l: Locale) {
		locale.set(l);
	}

	function detectTheme(scrollY: number) {
		if (!browser) return;
		// Sample the theme at the bottom-right corner of the viewport
		const x = window.innerWidth - 1;
		const y = window.innerHeight - 60;
		const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
		let matched: 'dark' | 'light' = 'light';
		sections.forEach((el) => {
			const rect = el.getBoundingClientRect();
			if (rect.top <= y && rect.bottom > y) {
				matched = (el.dataset.headerTheme as 'dark' | 'light') ?? 'light';
			}
		});
		theme = matched;
	}

	function onLenisScroll({ scroll }: { scroll: number }) {
		detectTheme(scroll);
	}

	onMount(() => {
		// Poll until Lenis is ready, then attach
		pollTimer = setInterval(() => {
			const lenis = getLenis();
			if (lenis) {
				clearInterval(pollTimer!);
				pollTimer = null;
				detectTheme(lenis.scroll);
				lenis.on('scroll', onLenisScroll);
			}
		}, 50);
	});

	onDestroy(() => {
		if (pollTimer) clearInterval(pollTimer);
		getLenis()?.off('scroll', onLenisScroll);
	});
</script>

<div class="lang-toggle" class:is-dark={theme === 'dark'} class:is-light={theme === 'light'} aria-label="Language selection">
	<button
		class="lang-btn"
		class:active={$locale === 'en'}
		onclick={() => setLocale('en')}
		aria-pressed={$locale === 'en'}
		lang="en"
	>
		EN
	</button>
	<span class="lang-sep" aria-hidden="true">/</span>
	<button
		class="lang-btn"
		class:active={$locale === 'vi'}
		onclick={() => setLocale('vi')}
		aria-pressed={$locale === 'vi'}
		lang="vi"
	>
		VI
	</button>
</div>

<style>
	.lang-toggle {
		position: fixed;
		bottom: var(--space-6);
		right: var(--space-6);
		z-index: 100;
		display: flex;
		align-items: center;
		gap: 2px;
		backdrop-filter: blur(16px) saturate(1.4);
		-webkit-backdrop-filter: blur(16px) saturate(1.4);
		border-radius: 999px;
		padding: 4px 10px;
		transition:
			background 300ms var(--ease-standard),
			border-color 300ms var(--ease-standard);
	}

	/* Dark background sections: light glass pill with bone text */
	.lang-toggle.is-dark {
		background: rgba(11, 11, 11, 0.25);
		border: 1px solid rgba(255, 255, 255, 0.12);
	}

	/* Light background sections: dark glass pill with obsidian text */
	.lang-toggle.is-light {
		background: rgba(245, 242, 235, 0.55);
		border: 1px solid rgba(11, 11, 11, 0.08);
	}

	.lang-sep {
		font-family: var(--font-wordmark);
		font-size: 10px;
		line-height: 1;
		margin-inline: 2px;
		transition: color 300ms var(--ease-standard);
	}

	.is-dark .lang-sep {
		color: rgba(245, 242, 235, 0.3);
	}

	.is-light .lang-sep {
		color: rgba(11, 11, 11, 0.25);
	}

	.lang-btn {
		font-family: var(--font-wordmark);
		font-size: 10px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		line-height: 1;
		padding: 4px 2px;
		min-height: 24px;
		transition: color 300ms var(--ease-standard);
	}

	/* Dark theme button colours */
	.is-dark .lang-btn {
		color: rgba(245, 242, 235, 0.45);
	}

	.is-dark .lang-btn.active {
		color: var(--color-bone);
	}

	.is-dark .lang-btn:hover:not(.active) {
		color: rgba(245, 242, 235, 0.7);
	}

	/* Light theme button colours */
	.is-light .lang-btn {
		color: rgba(11, 11, 11, 0.4);
	}

	.is-light .lang-btn.active {
		color: var(--color-obsidian);
	}

	.is-light .lang-btn:hover:not(.active) {
		color: rgba(11, 11, 11, 0.7);
	}

	.lang-btn:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	@media (min-width: 768px) {
		.lang-toggle {
			bottom: var(--space-7);
			right: var(--space-7);
		}
	}
</style>
