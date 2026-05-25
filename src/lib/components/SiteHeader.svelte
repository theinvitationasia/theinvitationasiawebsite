<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { getLenis } from '$lib/scroll/lenis';
	import { t } from '$lib/i18n/store';

	const isHome = $derived(page.url.pathname === '/');
	const isCurrent = (path: string) => page.url.pathname === path;

	const links = $derived([
		{ href: '/apply', label: $t.nav.apply },
		{ href: '/waitlist', label: $t.nav.waitlist },
		{ href: '/faq', label: $t.nav.questions }
	]);

	let theme = $state<'dark' | 'light'>('dark');
	let visible = $state(false);

	const SCROLL_THRESHOLD = 80;

	function onLenisScroll({ scroll }: { scroll: number }) {
		visible = scroll > SCROLL_THRESHOLD;

		// Derive theme by checking which section the header is over
		const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
		let matched: 'dark' | 'light' = 'light';
		sections.forEach((el) => {
			const rect = el.getBoundingClientRect();
			// Section is currently behind the header (top edge above 80px, bottom edge below 0)
			if (rect.top <= 80 && rect.bottom > 0) {
				matched = (el.dataset.headerTheme as 'dark' | 'light') ?? 'light';
			}
		});
		theme = matched;
	}

	onMount(() => {
		if (!browser || !isHome) return;

		// Lenis may not be ready immediately — poll briefly then attach
		let attempts = 0;
		const interval = setInterval(() => {
			const lenis = getLenis();
			if (lenis) {
				clearInterval(interval);
				lenis.on('scroll', onLenisScroll);
				// Run once immediately in case page loaded mid-scroll
				onLenisScroll({ scroll: window.scrollY });
			} else if (++attempts > 20) {
				clearInterval(interval);
				// Fallback to native scroll event
				const handler = () => onLenisScroll({ scroll: window.scrollY });
				window.addEventListener('scroll', handler, { passive: true });
			}
		}, 50);

		return () => {
			clearInterval(interval);
			getLenis()?.off('scroll', onLenisScroll);
		};
	});

	onDestroy(() => {
		getLenis()?.off('scroll', onLenisScroll);
	});
</script>

<header
	class="site-header"
	class:is-home={isHome}
	class:visible={!isHome || visible}
	class:theme-dark={isHome ? theme === 'dark' : false}
	class:theme-light={isHome ? theme === 'light' : true}
>
	<div class="inner">
		<a class="wordmark" href="/">
			<img src="/images/TIA_Black.svg" alt={$t.nav.brand} class="wordmark-logo" />
			<span class="wordmark-text">{$t.nav.brand}</span>
		</a>
		<nav aria-label="Primary">
			<ul class="links">
				{#each links as link (link.href)}
					<li>
						<a
							class="link"
							href={link.href}
							aria-current={isCurrent(link.href) ? 'page' : undefined}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<style>
	/* ---- Base (inner pages) ---- */
	.site-header {
		position: relative;
		z-index: 50;
		padding: var(--space-4) var(--gutter-mobile);
		background: var(--color-bg);
	}

	/* ---- Home: fixed, hidden by default ---- */
	.site-header.is-home {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background: transparent;
		opacity: 0;
		pointer-events: none;
		transform: translateY(-8px);
		transition:
			opacity 350ms var(--ease-standard),
			transform 350ms var(--ease-standard);
	}

	.site-header.is-home.visible {
		opacity: 1;
		pointer-events: auto;
		transform: translateY(0);
	}

	/* ---- Glass pill ---- */
	.inner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		max-width: var(--container-max);
		margin-inline: auto;
		width: 100%;
	}

	.is-home .inner {
		backdrop-filter: blur(16px) saturate(1.4);
		-webkit-backdrop-filter: blur(16px) saturate(1.4);
		border-radius: 999px;
		padding: var(--space-1) var(--space-5);
		margin-inline: var(--gutter-mobile);
		width: auto;
		transition: background 400ms var(--ease-standard), border-color 400ms var(--ease-standard);
		border: 1px solid rgba(255, 255, 255, 0.12);
	}

	.is-home.theme-dark .inner {
		background: rgba(11, 11, 11, 0.25);
		border-color: rgba(255, 255, 255, 0.1);
	}

	.is-home.theme-light .inner {
		background: rgba(245, 242, 235, 0.55);
		border-color: rgba(11, 11, 11, 0.08);
	}

	/* ---- Logo ---- */
	.wordmark {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 32px;
		padding-block: 4px;
		text-decoration: none;
	}

	.wordmark-logo {
		width: 24px;
		height: 24px;
		object-fit: contain;
		transition: filter 400ms var(--ease-standard);
	}

	.theme-dark .wordmark-logo {
		filter: invert(1);
	}

	.theme-light .wordmark-logo {
		filter: none;
	}

	/* ---- Wordmark text ---- */
	.wordmark-text {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		transition: color 400ms var(--ease-standard);
	}

	.theme-light .wordmark-text {
		color: var(--color-text-muted);
	}

	.theme-dark .wordmark-text {
		color: color-mix(in srgb, var(--color-bone) 65%, transparent);
	}

	.theme-light .wordmark:hover .wordmark-text {
		color: var(--color-text);
	}

	.theme-dark .wordmark:hover .wordmark-text {
		color: var(--color-bone);
	}

	.wordmark:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	/* ---- Nav links ---- */
	.links {
		display: flex;
		align-items: center;
		gap: var(--space-5);
	}

	.link {
		display: inline-flex;
		align-items: center;
		min-height: 32px;
		padding: 4px 0;
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		border-bottom: 1px solid transparent;
		transition:
			color 400ms var(--ease-standard),
			border-color 400ms var(--ease-standard);
	}

	.theme-light .link {
		color: var(--color-text-muted);
	}

	.theme-dark .link {
		color: color-mix(in srgb, var(--color-bone) 65%, transparent);
	}

	.theme-light .link:hover {
		color: var(--color-text);
	}

	.theme-dark .link:hover {
		color: var(--color-bone);
	}

	.theme-light .link[aria-current='page'] {
		color: var(--color-text);
		border-bottom-color: var(--color-text);
	}

	.theme-dark .link[aria-current='page'] {
		color: var(--color-bone);
		border-bottom-color: color-mix(in srgb, var(--color-bone) 50%, transparent);
	}

	.link:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	/* ---- Responsive ---- */
	@media (max-width: 767px) {
		.wordmark-text {
			display: none;
		}

		.links {
			gap: var(--space-3);
		}

		.is-home .inner {
			margin-inline: var(--space-4);
			padding: var(--space-2) var(--space-4);
		}
	}

	@media (min-width: 768px) {
		.site-header {
			padding: var(--space-5) var(--gutter-tablet);
		}

		.is-home .inner {
			margin-inline: var(--gutter-tablet);
		}
	}

	@media (min-width: 1200px) {
		.site-header {
			padding-inline: var(--gutter-desktop);
		}

		.is-home .inner {
			margin-inline: var(--gutter-desktop);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.site-header.is-home,
		.wordmark-logo,
		.wordmark-text,
		.link {
			transition: none;
		}
	}
</style>
