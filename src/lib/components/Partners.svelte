<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { t } from '$lib/i18n/store';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let headlineEl: HTMLElement;
	let bodyEl: HTMLElement;
	let logoEls: HTMLElement[] = $state([]);

	let ctx: gsap.Context | null = null;

	const logos = [
		{ src: '/images/sponsors/Siluna.png', alt: 'Siluna', tall: false },
		{ src: '/images/sponsors/ConnectBetter1.png', alt: 'ConnectBetter', tall: true },
		{ src: '/images/sponsors/WalkaboutPathways.png', alt: 'Walkabout Pathways', tall: true },
		{ src: '/images/sponsors/OysterPalace.png', alt: 'Oyster Palace', tall: false },
		{ src: '/images/sponsors/Sonder_Logo.png', alt: 'Sonder Digital', tall: false }
	];

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			const allTargets = [eyebrowEl, headlineEl, bodyEl, ...logoEls];

			if (prefersReducedMotion()) {
				gsap.set(allTargets, { opacity: 0 });
				ScrollTrigger.create({
					trigger: sectionEl,
					start: 'top 80%',
					once: true,
					onEnter: () => {
						gsap.to(allTargets, { opacity: 1, duration: 0.4, ease: 'power1.out', stagger: 0.05 });
					}
				});
				return;
			}

			gsap.set([eyebrowEl, headlineEl, bodyEl], { opacity: 0, y: 10 });
			gsap.set(logoEls, { opacity: 0, y: 8 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 80%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(headlineEl, { opacity: 1, y: 0, duration: 0.6 }, 0.15)
						.to(bodyEl, { opacity: 1, y: 0, duration: 0.6 }, 0.35)
						.to(logoEls, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 0.6);
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="partners" aria-labelledby="partners-headline">
	<div class="inner">
		<div class="text">
			<p bind:this={eyebrowEl} class="eyebrow">{$t.partners.eyebrow}</p>
			<h2 bind:this={headlineEl} id="partners-headline" class="headline">
				{$t.partners.headline}
			</h2>
			<p bind:this={bodyEl} class="body">{$t.partners.body}</p>
		</div>

		<ul class="logos" aria-label="Partners">
			{#each logos as logo, i (logo.src)}
				<li bind:this={logoEls[i]} class="logo-item">
					<img src={logo.src} alt={logo.alt} class="logo-img" class:logo-img--tall={logo.tall} />
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.partners {
		padding: var(--space-10) var(--gutter-mobile);
		border-top: 1px solid var(--color-rule);
		background: var(--color-bg);
	}

	.inner {
		max-width: var(--container-narrow);
		margin-inline: auto;
		display: flex;
		flex-direction: column;
		gap: var(--space-9);
		align-items: center;
		text-align: center;
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		align-items: center;
		max-width: 52ch;
	}

	.eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.headline {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		line-height: 1.15;
		letter-spacing: -0.015em;
		color: var(--color-text);
	}

	.body {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text-muted);
		max-width: 52ch;
	}

	.logos {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: var(--space-8) var(--space-9);
		width: 100%;
	}

	.logo-item {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.logo-img {
		display: block;
		height: 28px;
		width: auto;
		max-width: 140px;
		object-fit: contain;
		/* Render grayscale at low opacity — present but not loud */
		filter: grayscale(1) opacity(0.35);
		transition: filter 400ms var(--ease-standard);
	}

	.logo-img--tall {
		height: 44px;
		max-width: 44px;
	}

	.logo-item:hover .logo-img {
		filter: grayscale(1) opacity(0.65);
	}

	@media (min-width: 768px) {
		.partners {
			padding: var(--space-11) var(--gutter-tablet);
		}

		.logos {
			gap: var(--space-7) var(--space-10);
		}

		.logo-img {
			height: 32px;
			max-width: 160px;
		}

		.logo-img--tall {
			height: 52px;
			max-width: 52px;
		}
	}

	@media (min-width: 1200px) {
		.partners {
			padding-inline: var(--gutter-desktop);
		}

		.inner {
			max-width: var(--container-max);
		}

		.logos {
			gap: var(--space-7) var(--space-11);
		}

		.logo-img {
			height: 36px;
			max-width: 180px;
		}

		.logo-img--tall {
			height: 58px;
			max-width: 58px;
		}
	}
</style>
