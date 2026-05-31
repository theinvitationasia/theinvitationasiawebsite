<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { t } from '$lib/i18n/store';

	let sectionEl: HTMLElement;
	let itemEls: HTMLElement[] = $state([]);

	let ctx: gsap.Context | null = null;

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

<section bind:this={sectionEl} class="stats" aria-label="Gathering at a glance" data-header-theme="dark">
	<div class="bg-image" aria-hidden="true">
		<picture>
			<source srcset="/images/DiningLandscape.png" type="image/png" media="(min-width: 768px)" />
			<source srcset="/images/Dining.avif" type="image/avif" />
			<source srcset="/images/Dining.webp" type="image/webp" />
			<img src="/images/Dining.jpg" alt="" />
		</picture>
	</div>
	<dl class="inner">
		{#each ([['20', $t.stats.guests], ['1', $t.stats.nights], ['1', $t.stats.room]] as const) as [num, label], i (i)}
			<div bind:this={itemEls[i]} class="stat">
				<dt class="number">{num}</dt>
				<dd class="label">{label}</dd>
			</div>
		{/each}
	</dl>
</section>

<style>
	.stats {
		position: relative;
		min-height: 130vw;
		display: flex;
		align-items: center;
		padding: var(--space-10) var(--gutter-mobile);
		border-top: 1px solid var(--color-rule);
		border-bottom: 1px solid var(--color-rule);
		overflow: hidden;
	}

	.bg-image {
		position: absolute;
		inset: 0;
		z-index: 0;
	}

	.bg-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		/* Focus on the table / centre of the hero image */
		object-position: center center;
		display: block;
		filter: brightness(0.4) saturate(0.65);
	}

	.inner {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: var(--container-narrow);
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-8);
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
		font-size: clamp(6rem, 22vw, 10rem);
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--color-bone);
	}

	.label {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: color-mix(in srgb, var(--color-bone) 65%, transparent);
		margin: 0;
	}

	@media (min-width: 768px) {
		.stats {
			min-height: 60vh;
			padding: var(--space-10) var(--gutter-tablet);
		}

		.bg-image img {
			object-position: center 40%;
		}

		.inner {
			flex-direction: row;
			justify-content: space-around;
			gap: var(--space-5);
		}
	}

	@media (min-width: 1200px) {
		.stats {
			padding-inline: var(--gutter-desktop);
		}
	}
</style>
