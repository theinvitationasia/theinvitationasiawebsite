<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { SplitText } from 'gsap/SplitText';
	import { t } from '$lib/i18n/store';

	let logoEl: HTMLElement;
	let headlineEl: HTMLHeadingElement;
	let sublineEl: HTMLElement;
	let microEl: HTMLElement;
	let ruleEl: HTMLElement;
	let ctaEl: HTMLElement;
	let scrollCueEl: HTMLElement;

	let split: SplitText | null = null;
	let ctx: gsap.Context | null = null;

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(SplitText);

		ctx = gsap.context(() => {
			if (prefersReducedMotion()) {
				gsap.set([logoEl, headlineEl, sublineEl, microEl, ruleEl, ctaEl, scrollCueEl], { opacity: 0 });
				gsap.to([logoEl, headlineEl, sublineEl, microEl, ruleEl, ctaEl, scrollCueEl], {
					opacity: 1,
					duration: 0.4,
					ease: 'power1.out',
					stagger: 0.05
				});
				return;
			}

			split = SplitText.create(headlineEl, { type: 'words,lines', wordsClass: 'word' });

			gsap.set(logoEl, { opacity: 0, y: -8 });
			gsap.set(split.words, { opacity: 0, y: '0.4em' });
			gsap.set([sublineEl, microEl, ctaEl, scrollCueEl], { opacity: 0, y: 12 });
			gsap.set(ruleEl, { scaleX: 0, transformOrigin: 'left center', opacity: 1 });

			const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

			tl.to(logoEl, { opacity: 1, y: 0, duration: 0.6 }, 0.2)
				.to(
					split.words,
					{
						opacity: 1,
						y: 0,
						duration: 0.9,
						stagger: 0.14,
						ease: 'expo.out'
					},
					1.2
				)
				.to(sublineEl, { opacity: 1, y: 0, duration: 0.6 }, 2.6)
				.to(microEl, { opacity: 1, y: 0, duration: 0.5 }, 3.1)
				.to(ruleEl, { scaleX: 1, duration: 0.4, ease: 'power3.inOut' }, 3.4)
				.to(ctaEl, { opacity: 1, y: 0, duration: 0.6 }, 3.8)
				.to(scrollCueEl, { opacity: 1, y: 0, duration: 0.6 }, 4.4)
				.to(
					scrollCueEl.querySelector('.scroll-cue-line'),
					{
						scaleY: 0.4,
						transformOrigin: 'top center',
						duration: 1.2,
						ease: 'power2.inOut',
						repeat: -1,
						yoyo: true
					},
					4.8
				);
		});
	});

	onDestroy(() => {
		split?.revert();
		ctx?.revert();
	});
</script>

<section class="hero" aria-label="Arrival" data-header-theme="dark">
	<div class="video-bg" aria-hidden="true">
		<video autoplay muted loop playsinline>
			<source src="/images/TIA_Hero_2_web.webm" type="video/webm" />
			<source src="/images/TIA_Hero_2_web.mp4" type="video/mp4" />
		</video>
		<div class="video-overlay"></div>
	</div>

	<div class="hero-inner">
		<div bind:this={logoEl} class="logo" aria-hidden="true">
			<img src="/images/TIA_Black.svg" alt="" class="logo-svg" />
		</div>

		<h1 bind:this={headlineEl} class="headline">
			{$t.hero.headline}
		</h1>

		<p bind:this={sublineEl} class="subline">{$t.hero.subline}</p>

		<p bind:this={microEl} class="micro-detail">{$t.hero.microDetail}</p>

		<span bind:this={ruleEl} class="rule" aria-hidden="true"></span>

		<p bind:this={ctaEl} class="cta-wrap">
			<a class="cta" href="/apply">{$t.hero.cta}</a>
		</p>
	</div>

	<div bind:this={scrollCueEl} class="scroll-cue" aria-hidden="true">
		<span class="scroll-cue-label">{$t.hero.scroll}</span>
		<span class="scroll-cue-line"></span>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: var(--space-9) var(--gutter-mobile) var(--space-10);
		overflow: hidden;
	}

	.video-bg {
		position: absolute;
		inset: 0;
		z-index: 0;
	}

	.video-bg video {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center center;
		display: block;
	}

	.video-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			to bottom,
			rgba(11, 11, 11, 0.55) 0%,
			rgba(11, 11, 11, 0.45) 60%,
			rgba(11, 11, 11, 0.6) 100%
		);
	}

	.hero-inner {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-6);
		max-width: var(--container-narrow);
		text-align: center;
	}

	.logo {
		display: flex;
		justify-content: center;
		margin-bottom: var(--space-5);
	}

	.logo-svg {
		width: 72px;
		height: 72px;
		object-fit: contain;
		filter: invert(1);
	}

	.headline {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(2.25rem, 7vw, 4.5rem);
		line-height: 1.08;
		letter-spacing: -0.015em;
		color: var(--color-bone);
		max-width: 16ch;
	}

	/* Each split word becomes an inline-block so y-translation works cleanly */
	.headline :global(.word) {
		display: inline-block;
		will-change: transform, opacity;
	}

	.subline {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: color-mix(in srgb, var(--color-bone) 80%, transparent);
		max-width: 52ch;
		margin-top: var(--space-2);
	}

	.micro-detail {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: color-mix(in srgb, var(--color-bone) 55%, transparent);
	}

	.rule {
		display: block;
		width: 64px;
		height: 1px;
		background: color-mix(in srgb, var(--color-bone) 40%, transparent);
		margin-top: var(--space-2);
	}

	.cta-wrap {
		margin-top: var(--space-4);
	}

	.cta {
		display: inline-flex;
		align-items: center;
		min-height: var(--height-md);
		padding: var(--space-3) var(--space-2);
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-bone);
		border-bottom: 1px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard),
			letter-spacing var(--duration-base) var(--ease-standard);
	}

	.cta:hover {
		color: var(--color-bone);
		border-bottom-color: color-mix(in srgb, var(--color-bone) 60%, transparent);
		letter-spacing: 0.2em;
	}

	.cta:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	.scroll-cue {
		position: absolute;
		bottom: var(--space-6);
		left: 50%;
		transform: translateX(-50%);
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-3);
		pointer-events: none;
	}

	.scroll-cue-label {
		font-family: var(--font-wordmark);
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 0.24em;
		color: color-mix(in srgb, var(--color-bone) 50%, transparent);
	}

	.scroll-cue-line {
		display: block;
		width: 1px;
		height: 32px;
		background: color-mix(in srgb, var(--color-bone) 40%, transparent);
		transform-origin: top center;
	}

	/* Tablet */
	@media (min-width: 768px) {
		.hero {
			padding-inline: var(--gutter-tablet);
		}

		.logo-svg {
			width: 96px;
			height: 96px;
		}

		.headline {
			line-height: 1.06;
			max-width: 18ch;
		}

		.rule {
			width: 96px;
		}

		.scroll-cue {
			bottom: var(--space-7);
		}

		.scroll-cue-line {
			height: 48px;
		}
	}

	/* Desktop */
	@media (min-width: 1200px) {
		.hero {
			padding-inline: var(--gutter-desktop);
		}

		.logo-svg {
			width: 120px;
			height: 120px;
		}

		.headline {
			max-width: 20ch;
		}

		.rule {
			width: 120px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.scroll-cue-line {
			animation: none;
		}

		.video-bg video {
			display: none;
		}

		.video-bg {
			background: var(--color-obsidian);
		}
	}
</style>
