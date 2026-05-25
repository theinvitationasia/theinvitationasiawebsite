<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let lineEls: HTMLElement[] = $state([]);

	let ctx: gsap.Context | null = null;

	const lines = [
		'Three days in Da Nang.',
		'Intimate dinners. Long conversations.',
		'Light programming. No phones in the room.'
	];

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			const allTargets = [eyebrowEl, ...lineEls];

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

			gsap.set(eyebrowEl, { opacity: 0, y: 8 });
			gsap.set(lineEls, { opacity: 0, y: 16 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(
							lineEls,
							{
								opacity: 1,
								y: 0,
								duration: 0.8,
								stagger: 0.3,
								ease: 'expo.out'
							},
							0.3
						);
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="what" aria-labelledby="what-eyebrow">
	<div class="inner">
		<p bind:this={eyebrowEl} id="what-eyebrow" class="eyebrow">What to expect</p>
		<div class="lines">
			{#each lines as line, i (i)}
				<p bind:this={lineEls[i]} class="line">
					<em>{line}</em>
				</p>
			{/each}
		</div>
	</div>
</section>

<style>
	.what {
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

	.lines {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.line {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		line-height: 1.2;
		letter-spacing: -0.01em;
		color: var(--color-text);
		max-width: 22ch;
	}

	@media (min-width: 768px) {
		.what {
			padding: var(--space-11) var(--gutter-tablet);
		}

		.inner {
			gap: var(--space-8);
		}

		.lines {
			gap: var(--space-6);
		}
	}

	@media (min-width: 1200px) {
		.what {
			padding-inline: var(--gutter-desktop);
		}

		.line {
			max-width: 28ch;
		}
	}
</style>
