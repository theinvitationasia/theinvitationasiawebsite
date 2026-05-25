<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	let sectionEl: HTMLElement;
	let itemEls: HTMLElement[] = $state([]);

	let ctx: gsap.Context | null = null;

	const stats = [
		{ number: '14', label: 'guests' },
		{ number: '3', label: 'days' },
		{ number: '1', label: 'room' }
	];

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			if (prefersReducedMotion()) {
				gsap.set(itemEls, { opacity: 0 });
				ScrollTrigger.create({
					trigger: sectionEl,
					start: 'top 80%',
					once: true,
					onEnter: () => {
						gsap.to(itemEls, {
							opacity: 1,
							duration: 0.5,
							ease: 'power1.out',
							stagger: 0.12
						});
					}
				});
				return;
			}

			gsap.set(itemEls, { opacity: 0, y: 24 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 80%',
				once: true,
				onEnter: () => {
					gsap.to(itemEls, {
						opacity: 1,
						y: 0,
						duration: 1.0,
						ease: 'expo.out',
						stagger: 0.18
					});
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="stats" aria-label="Gathering at a glance">
	<dl class="inner">
		{#each stats as stat, i (i)}
			<div bind:this={itemEls[i]} class="stat">
				<dt class="number">{stat.number}</dt>
				<dd class="label">{stat.label}</dd>
			</div>
		{/each}
	</dl>
</section>

<style>
	.stats {
		padding: var(--space-9) var(--gutter-mobile);
		background: var(--color-bg);
		border-top: 1px solid var(--color-rule);
		border-bottom: 1px solid var(--color-rule);
	}

	.inner {
		max-width: var(--container-narrow);
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-7);
		justify-items: center;
	}

	.stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-2);
	}

	.number {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(4rem, 10vw, 7rem);
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--color-text);
	}

	.label {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		margin: 0;
	}

	@media (min-width: 768px) {
		.stats {
			padding: var(--space-10) var(--gutter-tablet);
		}

		.inner {
			grid-template-columns: repeat(3, 1fr);
			gap: var(--space-5);
		}
	}

	@media (min-width: 1200px) {
		.stats {
			padding-inline: var(--gutter-desktop);
		}
	}
</style>
