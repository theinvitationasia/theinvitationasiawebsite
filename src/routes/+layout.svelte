<script lang="ts">
	import '../app.css';
	import { onMount, onDestroy } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { browser } from '$app/environment';
	import { initSmoothScroll, destroySmoothScroll } from '$lib/scroll/lenis';
	import ScrollProgress from '$lib/components/ScrollProgress.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import LoadingScreen from '$lib/components/LoadingScreen.svelte';
	import LangToggle from '$lib/components/LangToggle.svelte';

	let { children } = $props();

	// Show loading screen only on the very first visit of a session
	let showLoader = $state(browser ? !sessionStorage.getItem('tia-loaded') : false);

	function onLoaderComplete() {
		showLoader = false;
	}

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
	<meta property="og:url" content="https://www.theinvitationasia.com" />
	<meta property="og:image" content="https://www.theinvitationasia.com/brand/tia-mark-black.png" />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="The Invitation Asia" />
	<meta
		name="twitter:description"
		content="A private, application-only gathering for founders, creatives, investors, and tastemakers shaping culture across Asia. Da Nang, 2026."
	/>
	<meta name="twitter:image" content="https://www.theinvitationasia.com/brand/tia-mark-black.png" />

	<link rel="canonical" href="https://www.theinvitationasia.com" />

	{@html `<script type="text/javascript">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","wwlhpk2mcl");</script>`}

	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': 'https://www.theinvitationasia.com/#organization',
				name: 'The Invitation Asia',
				alternateName: 'TIA',
				url: 'https://www.theinvitationasia.com',
				logo: 'https://www.theinvitationasia.com/brand/tia-mark-black.png',
				description:
					'A curated, application-only private gathering for founders, creatives, investors, operators, and tastemakers shaping culture across Asia.',
				email: 'hello@theinvitationasia.com',
				areaServed: 'Asia'
			},
			{
				'@type': 'WebSite',
				'@id': 'https://www.theinvitationasia.com/#website',
				url: 'https://www.theinvitationasia.com',
				name: 'The Invitation Asia',
				publisher: { '@id': 'https://www.theinvitationasia.com/#organization' },
				inLanguage: 'en'
			},
			{
				'@type': 'Event',
				'@id': 'https://www.theinvitationasia.com/#event-da-nang-2026',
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
				organizer: { '@id': 'https://www.theinvitationasia.com/#organization' },
				offers: {
					'@type': 'Offer',
					availability: 'https://schema.org/InviteOnly',
					url: 'https://www.theinvitationasia.com/apply'
				}
			}
		]
	})}</script>`}
</svelte:head>

{#if showLoader}
	<LoadingScreen onComplete={onLoaderComplete} />
{/if}

<ScrollProgress />

<div class="app" class:content-hidden={showLoader}>
	<SiteHeader />
	<div class="app-body">
		{@render children()}
	</div>
	<SiteFooter />
</div>

<LangToggle />

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
	}

	.content-hidden {
		visibility: hidden;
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
