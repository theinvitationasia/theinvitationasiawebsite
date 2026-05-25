<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { SplitText } from 'gsap/SplitText';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let pullquoteEl: HTMLElement;
	let paragraphEls: HTMLElement[] = $state([]);

	let split: SplitText | null = null;
	let ctx: gsap.Context | null = null;

	const paragraphs = [
		'Across Asia, there are extraordinary individuals building quietly. Founders creating meaningful companies. Creatives shaping culture. Investors seeking depth. Operators building ecosystems. Globally-minded people searching for conversations that feel increasingly rare.',
		'Most events optimize for scale. We optimize for resonance. Every gathering is intentionally curated to create an atmosphere that feels elegant, emotionally intelligent, and naturally magnetic.',
		'The Invitation Asia exists somewhere between a cultural salon, a private dinner, a modern members club, and a cinematic social experience. Not everyone is meant for the room. And that is precisely the point.'
	];

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger, SplitText);

		ctx = gsap.context(() => {
			const allTargets = [eyebrowEl, pullquoteEl, ...paragraphEls];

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

			split = SplitText.create(pullquoteEl, { type: 'words', wordsClass: 'word' });

			gsap.set(eyebrowEl, { opacity: 0, y: 8 });
			gsap.set(split.words, { opacity: 0, y: '0.4em' });
			gsap.set(paragraphEls, { opacity: 0, y: 12 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(
							split!.words,
							{ opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'expo.out' },
							0.2
						)
						.to(
							paragraphEls,
							{ opacity: 1, y: 0, duration: 0.6, stagger: 0.18 },
							1.2
						);
				}
			});
		});
	});

	onDestroy(() => {
		split?.revert();
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="about" aria-labelledby="about-pullquote">
	<div class="inner">
		<p bind:this={eyebrowEl} class="eyebrow">A simple belief</p>

		<h2 bind:this={pullquoteEl} id="about-pullquote" class="pullquote">
			The right room can change the trajectory of a life.
		</h2>

		<div class="body">
			{#each paragraphs as paragraph, i (i)}
				<p bind:this={paragraphEls[i]} class="paragraph">{paragraph}</p>
			{/each}
		</div>
	</div>
</section>

<style>
	.about {
		padding: var(--space-10) var(--gutter-mobile);
		background: var(--color-bg);
	}

	.inner {
		max-width: var(--container-narrow);
		margin-inline: auto;
		display: flex;
		flex-direction: column;
		gap: var(--space-7);
		align-items: center;
		text-align: center;
	}

	.eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.pullquote {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(2rem, 5vw, 3.5rem);
		line-height: 1.1;
		letter-spacing: -0.015em;
		color: var(--color-text);
		max-width: 22ch;
	}

	.pullquote :global(.word) {
		display: inline-block;
		will-change: transform, opacity;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		max-width: 60ch;
	}

	.paragraph {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text);
		max-width: none;
	}

	@media (min-width: 768px) {
		.about {
			padding: var(--space-11) var(--gutter-tablet);
		}

		.inner {
			gap: var(--space-8);
		}

		.paragraph {
			font-size: var(--text-lg);
		}
	}

	@media (min-width: 1200px) {
		.about {
			padding-inline: var(--gutter-desktop);
		}
	}
</style>
