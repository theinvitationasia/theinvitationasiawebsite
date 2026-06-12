<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { t } from '$lib/i18n/store';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let stepEls: HTMLElement[] = $state([]);

	let ctx: gsap.Context | null = null;

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			if (prefersReducedMotion()) {
				gsap.set([eyebrowEl, ...stepEls], { opacity: 0 });
				ScrollTrigger.create({
					trigger: sectionEl,
					start: 'top 80%',
					once: true,
					onEnter: () => {
						gsap.to([eyebrowEl, ...stepEls], { opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power1.out' });
					}
				});
				return;
			}

			gsap.set(eyebrowEl, { opacity: 0, y: 8 });
			gsap.set(stepEls, { opacity: 0, y: 20 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(stepEls, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 }, 0.3);
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="experience" aria-labelledby="experience-eyebrow">
	<div class="inner">
		<p bind:this={eyebrowEl} id="experience-eyebrow" class="eyebrow">{$t.experience.eyebrow}</p>

		<ol class="steps">
			{#each $t.experience.steps as step, i (i)}
				<li bind:this={stepEls[i]} class="step">
					<span class="step-number" aria-hidden="true">{step.number}</span>
					<div class="step-content">
						<h3 class="step-title">{step.title}</h3>
						<p class="step-body">{step.body}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.experience {
		padding: var(--space-10) var(--gutter-mobile);
		background: var(--color-bg);
		border-top: 1px solid var(--color-rule);
	}

	.inner {
		max-width: var(--container-narrow);
		margin-inline: auto;
		display: flex;
		flex-direction: column;
		gap: var(--space-9);
	}

	.eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.steps {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.step {
		display: grid;
		grid-template-columns: 56px 1fr;
		gap: var(--space-5);
		padding-block: var(--space-7);
		border-bottom: 1px solid var(--color-rule);
	}

	.step:first-child {
		border-top: 1px solid var(--color-rule);
	}

	.step-number {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		padding-top: 4px;
		flex-shrink: 0;
	}

	.step-content {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.step-title {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(1.375rem, 2.5vw, 1.75rem);
		line-height: 1.2;
		letter-spacing: -0.01em;
		color: var(--color-text);
	}

	.step-body {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text-muted);
		max-width: 56ch;
	}

	@media (min-width: 768px) {
		.experience {
			padding: var(--space-11) var(--gutter-tablet);
		}

		.step {
			grid-template-columns: 80px 1fr;
			gap: var(--space-7);
			padding-block: var(--space-8);
		}

		.step-body {
			font-size: var(--text-lg);
		}
	}

	@media (min-width: 1200px) {
		.experience {
			padding-inline: var(--gutter-desktop);
		}

		.inner {
			max-width: var(--container-max);
		}

		.step {
			grid-template-columns: 120px 1fr;
		}
	}
</style>
