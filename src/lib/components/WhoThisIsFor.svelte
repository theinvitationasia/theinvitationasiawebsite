<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { SplitText } from 'gsap/SplitText';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let headlineEl: HTMLHeadingElement;
	let ledeEl: HTMLParagraphElement;
	let audienceEls: HTMLElement[] = $state([]);
	let closingEl: HTMLParagraphElement;

	let split: SplitText | null = null;
	let ctx: gsap.Context | null = null;

	const audiences = [
		'A founder building something meaningful',
		'A creative with taste and substance',
		'An investor seeking exceptional people',
		'An operator connecting industries and ideas',
		'A culturally curious individual who values depth over performance',
		'Someone who understands that energy matters as much as achievement'
	];

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger, SplitText);

		ctx = gsap.context(() => {
			const allTargets = [eyebrowEl, headlineEl, ledeEl, ...audienceEls, closingEl];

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
							stagger: 0.04
						});
					}
				});
				return;
			}

			split = SplitText.create(headlineEl, { type: 'words', wordsClass: 'word' });

			gsap.set(eyebrowEl, { opacity: 0, y: 8 });
			gsap.set(split.words, { opacity: 0, y: '0.4em' });
			gsap.set(ledeEl, { opacity: 0, y: 12 });
			gsap.set(audienceEls, { opacity: 0, y: 12 });
			gsap.set(closingEl, { opacity: 0, y: 12 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(
							split!.words,
							{ opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'expo.out' },
							0.2
						)
						.to(ledeEl, { opacity: 1, y: 0, duration: 0.6 }, 0.9)
						.to(
							audienceEls,
							{ opacity: 1, y: 0, duration: 0.4, stagger: 0.08 },
							1.3
						)
						.to(closingEl, { opacity: 1, y: 0, duration: 0.6 }, 2.1);
				}
			});
		});
	});

	onDestroy(() => {
		split?.revert();
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="who" aria-labelledby="who-headline">
	<div class="who-inner">
		<p bind:this={eyebrowEl} class="eyebrow">Who this is for</p>

		<h2 bind:this={headlineEl} id="who-headline" class="headline">
			For the people the room needs.
		</h2>

		<p bind:this={ledeEl} class="lede">
			This may be for you if you are someone who values depth over performance, presence over
			polish, and conversation over networking.
		</p>

		<ul class="audience">
			{#each audiences as label, i}
				<li bind:this={audienceEls[i]} class="audience-item">
					<span class="audience-label">{label}</span>
				</li>
			{/each}
		</ul>

		<p bind:this={closingEl} class="closing">
			<em>Curated intentionally. Not publicly.</em>
		</p>
	</div>
</section>

<style>
	.who {
		padding: var(--space-9) var(--gutter-mobile);
		background: var(--color-bg);
	}

	.who-inner {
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
		color: var(--color-text);
	}

	.headline {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(2rem, 5vw, 3.5rem);
		line-height: 1.08;
		letter-spacing: -0.015em;
		color: var(--color-text);
		max-width: 18ch;
	}

	.headline :global(.word) {
		display: inline-block;
		will-change: transform, opacity;
	}

	.lede {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text);
		max-width: 56ch;
	}

	.audience {
		display: flex;
		flex-direction: column;
		width: 100%;
		max-width: 56ch;
		margin-top: var(--space-2);
	}

	.audience-item {
		border-top: 1px solid var(--color-rule);
		padding: var(--space-5) 0;
		display: flex;
		justify-content: center;
	}

	.audience-item:last-child {
		border-bottom: 1px solid var(--color-rule);
	}

	.audience-label {
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(1.125rem, 2vw, 1.375rem);
		line-height: 1.3;
		color: var(--color-text);
		max-width: 36ch;
	}

	.closing {
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 2.5vw, 1.75rem);
		line-height: var(--leading-headline);
		color: var(--color-text);
		max-width: 32ch;
	}

	/* Tablet */
	@media (min-width: 768px) {
		.who {
			padding: var(--space-10) var(--gutter-tablet);
		}

		.who-inner {
			gap: var(--space-8);
		}

		.audience-item {
			padding: var(--space-6) 0;
		}
	}

	/* Desktop: shift to left-aligned editorial composition */
	@media (min-width: 1200px) {
		.who {
			padding-inline: var(--gutter-desktop);
		}

		.who-inner {
			max-width: var(--container-max);
			align-items: stretch;
			text-align: left;
			display: grid;
			grid-template-columns: 1fr 2fr;
			column-gap: var(--space-9);
			row-gap: var(--space-7);
		}

		.eyebrow {
			grid-column: 1;
			grid-row: 1;
			padding-top: var(--space-3);
		}

		.headline {
			grid-column: 2;
			grid-row: 1;
			max-width: 16ch;
		}

		.lede {
			grid-column: 2;
			grid-row: 2;
			font-size: var(--text-lg);
			max-width: 60ch;
		}

		.audience {
			grid-column: 2;
			grid-row: 3;
			max-width: 60ch;
		}

		.audience-item {
			justify-content: flex-start;
		}

		.closing {
			grid-column: 2;
			grid-row: 4;
			text-align: right;
			justify-self: end;
			max-width: 32ch;
		}
	}
</style>
