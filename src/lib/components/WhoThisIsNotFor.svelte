<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let headlineEl: HTMLElement;
	let listEls: HTMLElement[] = $state([]);
	let closerEl: HTMLElement;

	let ctx: gsap.Context | null = null;

	const items = [
		'Transactional networking',
		'Self-promotion',
		'Influencer culture',
		'Loud luxury',
		'Performative status'
	];

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			const allTargets = [eyebrowEl, headlineEl, ...listEls, closerEl];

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
							stagger: 0.05
						});
					}
				});
				return;
			}

			gsap.set(eyebrowEl, { opacity: 0, y: 8 });
			gsap.set(headlineEl, { opacity: 0, y: 12 });
			gsap.set(listEls, { opacity: 0, y: 8 });
			gsap.set(closerEl, { opacity: 0, y: 12 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(headlineEl, { opacity: 1, y: 0, duration: 0.6 }, 0.2)
						.to(listEls, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, 0.7)
						.to(closerEl, { opacity: 1, y: 0, duration: 0.6 }, 1.4);
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="not-for" aria-labelledby="not-for-headline">
	<div class="inner">
		<p bind:this={eyebrowEl} class="eyebrow">Who this is not for</p>

		<h2 bind:this={headlineEl} id="not-for-headline" class="headline">
			<em>Some rooms</em> are not built for performance.
		</h2>

		<ul class="list">
			{#each items as item, i (i)}
				<li bind:this={listEls[i]} class="item">{item}</li>
			{/each}
		</ul>

		<p bind:this={closerEl} class="closer">
			<em>The room matters. So does the energy within it.</em>
		</p>
	</div>
</section>

<style>
	.not-for {
		padding: var(--space-10) var(--gutter-mobile);
		background: var(--color-bg);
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
		color: var(--color-text-muted);
	}

	.headline {
		font-family: var(--font-display);
		font-style: normal;
		font-weight: 400;
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		line-height: 1.15;
		letter-spacing: -0.01em;
		color: var(--color-text);
		max-width: 22ch;
	}

	.headline em {
		font-style: italic;
	}

	.list {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		margin-top: var(--space-3);
	}

	.item {
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(1.25rem, 2.5vw, 1.5rem);
		line-height: 1.3;
		color: var(--color-text);
	}

	.closer {
		margin-top: var(--space-5);
		font-family: var(--font-display);
		font-size: var(--text-lg);
		line-height: var(--leading-headline);
		color: var(--color-text);
		max-width: 36ch;
	}

	@media (min-width: 768px) {
		.not-for {
			padding: var(--space-11) var(--gutter-tablet);
		}

		.inner {
			gap: var(--space-7);
		}

		.list {
			gap: var(--space-4);
		}
	}

	@media (min-width: 1200px) {
		.not-for {
			padding-inline: var(--gutter-desktop);
		}
	}
</style>
