<script lang="ts">
	import '../app.css';
	import { onMount, onDestroy } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { initSmoothScroll, destroySmoothScroll } from '$lib/scroll/lenis';
	import ScrollProgress from '$lib/components/ScrollProgress.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';

	let { children } = $props();

	// Native View Transitions API for cross-route morphs.
	// Gracefully degrades in browsers that do not support it (currently Firefox).
	onNavigate((navigation) => {
		if (typeof document === 'undefined' || !document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	onMount(() => {
		initSmoothScroll();
	});

	onDestroy(() => {
		destroySmoothScroll();
	});
</script>

<svelte:head>
	<title>The Invitation Asia</title>
	<meta
		name="description"
		content="A private, application-only gathering for founders, creatives, investors, and tastemakers shaping culture across Asia. Da Nang, 2026."
	/>

	<meta property="og:type" content="website" />
	<meta property="og:title" content="The Invitation Asia" />
	<meta
		property="og:description"
		content="A private, application-only gathering for founders, creatives, investors, and tastemakers shaping culture across Asia. Da Nang, 2026."
	/>
	<meta property="og:url" content="https://theinvitation.asia" />
	<meta property="og:image" content="https://theinvitation.asia/brand/tia-mark-black.png" />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="The Invitation Asia" />
	<meta
		name="twitter:description"
		content="A private, application-only gathering for founders, creatives, investors, and tastemakers shaping culture across Asia. Da Nang, 2026."
	/>
	<meta name="twitter:image" content="https://theinvitation.asia/brand/tia-mark-black.png" />

	<link rel="canonical" href="https://theinvitation.asia" />

	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': 'https://theinvitation.asia/#organization',
				name: 'The Invitation Asia',
				alternateName: 'TIA',
				url: 'https://theinvitation.asia',
				logo: 'https://theinvitation.asia/brand/tia-mark-black.png',
				description:
					'A curated, application-only private gathering for founders, creatives, investors, operators, and tastemakers shaping culture across Asia.',
				email: 'hello@theinvitationasia.com',
				areaServed: 'Asia'
			},
			{
				'@type': 'WebSite',
				'@id': 'https://theinvitation.asia/#website',
				url: 'https://theinvitation.asia',
				name: 'The Invitation Asia',
				publisher: { '@id': 'https://theinvitation.asia/#organization' },
				inLanguage: 'en'
			},
			{
				'@type': 'Event',
				'@id': 'https://theinvitation.asia/#event-da-nang-2026',
				name: 'The Invitation Asia, Da Nang 2026',
				description:
					'The first gathering of The Invitation Asia. Three days of intimate dinners and considered conversation in Da Nang, Vietnam.',
				eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
				eventStatus: 'https://schema.org/EventScheduled',
				startDate: '2026',
				location: {
					'@type': 'Place',
					name: 'Da Nang',
					address: {
						'@type': 'PostalAddress',
						addressLocality: 'Da Nang',
						addressCountry: 'VN'
					}
				},
				organizer: { '@id': 'https://theinvitation.asia/#organization' },
				offers: {
					'@type': 'Offer',
					availability: 'https://schema.org/InviteOnly',
					url: 'https://theinvitation.asia/apply'
				}
			}
		]
	})}</script>`}
</svelte:head>

<ScrollProgress />

<div class="app">
	<SiteHeader delayMs={4400} />
	<div class="app-body">
		{@render children()}
	</div>
	<SiteFooter />
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
	}

	.app-body {
		flex: 1;
	}

	/* View Transitions: gentle 500ms crossfade, respects reduced motion natively */
	:global(::view-transition-old(root)),
	:global(::view-transition-new(root)) {
		animation-duration: 500ms;
		animation-timing-function: cubic-bezier(0.6, 0.01, 0.05, 1);
	}
</style>
