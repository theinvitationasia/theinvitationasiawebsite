<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { SplitText } from 'gsap/SplitText';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let headlineEl: HTMLHeadingElement;
	let bodyEl: HTMLParagraphElement;
	let ctasEl: HTMLElement;
	let tertiaryEl: HTMLElement;

	let split: SplitText | null = null;
	let ctx: gsap.Context | null = null;

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger, SplitText);

		ctx = gsap.context(() => {
			const allTargets = [eyebrowEl, headlineEl, bodyEl, ctasEl, tertiaryEl];

			if (prefersReducedMotion()) {
				gsap.set(allTargets, { opacity: 0 });
				ScrollTrigger.create({
					trigger: sectionEl,
					start: 'top 75%',
					once: true,
					onEnter: () => {
						gsap.to(allTargets, {
							opacity: 1,
							duration: 0.4,
							ease: 'power1.out',
							stagger: 0.06
						});
					}
				});
				return;
			}

			split = SplitText.create(headlineEl, { type: 'words', wordsClass: 'word' });

			gsap.set(eyebrowEl, { opacity: 0, y: 8 });
			gsap.set(split.words, { opacity: 0, y: '0.4em' });
			gsap.set(bodyEl, { opacity: 0, y: 12 });
			gsap.set(ctasEl, { opacity: 0, y: 12 });
			gsap.set(tertiaryEl, { opacity: 0, y: 8 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(
							split!.words,
							{ opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'expo.out' },
							0.2
						)
						.to(bodyEl, { opacity: 1, y: 0, duration: 0.6 }, 1.1)
						.to(ctasEl, { opacity: 1, y: 0, duration: 0.6 }, 1.6)
						.to(tertiaryEl, { opacity: 1, y: 0, duration: 0.5 }, 2.1);
				}
			});
		});
	});

	onDestroy(() => {
		split?.revert();
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="cta-panel" aria-labelledby="cta-panel-headline" data-header-theme="dark">
	<div class="inner">
		<p bind:this={eyebrowEl} class="eyebrow">A first gathering</p>

		<h2 bind:this={headlineEl} id="cta-panel-headline" class="headline">
			Curated intentionally. Not publicly.
		</h2>

		<p bind:this={bodyEl} class="body">
			Attendance is intentionally limited. Every application is reviewed carefully to create
			balanced room chemistry across industries, backgrounds, perspectives, and personalities.
			Presence matters. Curiosity matters. Conversation matters.
		</p>

		<div bind:this={ctasEl} class="ctas">
			<a class="cta cta-primary" href="/apply">Request Consideration</a>
			<a class="cta cta-secondary" href="/waitlist">Join the Waitlist</a>
		</div>

		<p bind:this={tertiaryEl} class="tertiary">
			<a class="tertiary-link" href="/faq">Read frequent questions</a>
		</p>
	</div>
</section>

<style>
	.cta-panel {
		padding: var(--space-10) var(--gutter-mobile);
		background: var(--color-bg-inverse);
		color: var(--color-text-on-inverse);
	}

	.inner {
		max-width: var(--container-narrow);
		margin-inline: auto;
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
		align-items: center;
		text-align: center;
	}

	.eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-on-inverse);
		opacity: 0.7;
	}

	.headline {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(2rem, 5.5vw, 3.75rem);
		line-height: 1.06;
		letter-spacing: -0.015em;
		color: var(--color-text-on-inverse);
		max-width: 20ch;
	}

	.headline :global(.word) {
		display: inline-block;
		will-change: transform, opacity;
	}

	.body {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text-on-inverse);
		opacity: 0.85;
		max-width: 56ch;
	}

	.ctas {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		align-items: center;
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
		color: var(--color-text-on-inverse);
		border-bottom: 1px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard),
			letter-spacing var(--duration-base) var(--ease-standard);
	}

	.cta-primary {
		border-bottom-color: var(--color-bone);
	}

	.cta-primary:hover {
		color: var(--color-stone);
		border-bottom-color: var(--color-stone);
		letter-spacing: 0.2em;
	}

	.cta-secondary {
		color: var(--color-smoke);
	}

	.cta-secondary:hover {
		color: var(--color-bone);
		border-bottom-color: var(--color-bone);
	}

	.cta:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring-inverse);
	}

	.tertiary {
		margin-top: var(--space-3);
	}

	.tertiary-link {
		display: inline-flex;
		align-items: center;
		min-height: var(--height-md);
		padding: var(--space-2) var(--space-2);
		font-family: var(--font-display);
		font-style: italic;
		font-size: var(--text-base);
		color: var(--color-smoke);
		border-bottom: 1px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.tertiary-link:hover {
		color: var(--color-bone);
		border-bottom-color: var(--color-bone);
	}

	.tertiary-link:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring-inverse);
	}

	@media (min-width: 768px) {
		.cta-panel {
			padding: var(--space-10) var(--gutter-tablet);
		}

		.inner {
			gap: var(--space-7);
		}

		.ctas {
			flex-direction: row;
			gap: var(--space-8);
		}
	}

	@media (min-width: 1200px) {
		.cta-panel {
			padding-inline: var(--gutter-desktop);
			padding-block: var(--space-12);
		}
	}
</style>
