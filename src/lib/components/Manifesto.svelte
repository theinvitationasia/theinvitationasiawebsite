<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { t } from '$lib/i18n/store';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let body1El: HTMLElement;
	let body2El: HTMLElement;
	let listEls: HTMLElement[] = $state([]);
	let body3El: HTMLElement;
	let quoteEl: HTMLElement;
	let body4El: HTMLElement;
	let body5El: HTMLElement;
	let closingEl: HTMLElement;

	let ctx: gsap.Context | null = null;

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			const bodyTargets = [eyebrowEl, body1El, body2El, ...listEls, body3El, body4El, body5El, closingEl];

			if (prefersReducedMotion()) {
				gsap.set([...bodyTargets, quoteEl], { opacity: 0 });
				ScrollTrigger.create({
					trigger: sectionEl,
					start: 'top 80%',
					once: true,
					onEnter: () => {
						gsap.to([...bodyTargets, quoteEl], { opacity: 1, duration: 0.4, stagger: 0.04, ease: 'power1.out' });
					}
				});
				return;
			}

			gsap.set(bodyTargets, { opacity: 0, y: 16 });
			gsap.set(quoteEl, { opacity: 0, y: 24 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(body1El, { opacity: 1, y: 0, duration: 0.6 }, 0.2)
						.to(body2El, { opacity: 1, y: 0, duration: 0.6 }, 0.5)
						.to(listEls, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 }, 0.9)
						.to(body3El, { opacity: 1, y: 0, duration: 0.5 }, 1.4)
						.to(quoteEl, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, 1.9)
						.to(body4El, { opacity: 1, y: 0, duration: 0.6 }, 2.8)
						.to(body5El, { opacity: 1, y: 0, duration: 0.6 }, 3.2)
						.to(closingEl, { opacity: 1, y: 0, duration: 0.6 }, 3.7);
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="manifesto" aria-labelledby="manifesto-eyebrow">
	<div class="inner">
		<p bind:this={eyebrowEl} id="manifesto-eyebrow" class="eyebrow">{$t.manifesto.eyebrow}</p>

		<div class="body-col">
			<p bind:this={body1El} class="body-text">{$t.manifesto.body1}</p>
			<p bind:this={body2El} class="body-text">{$t.manifesto.body2}</p>

			<ul class="manifesto-list">
				{#each $t.manifesto.list as line, i (i)}
					<li bind:this={listEls[i]} class="manifesto-list-item">{line}</li>
				{/each}
			</ul>

			<p bind:this={body3El} class="body-text">{$t.manifesto.body3}</p>
		</div>
	</div>

	<div class="quote-wrap" aria-label="Key statement">
		<blockquote bind:this={quoteEl} class="quote">
			{$t.manifesto.quote}
		</blockquote>
	</div>

	<div class="inner inner-lower">
		<div class="body-col body-col-offset">
			<p bind:this={body4El} class="body-text body-text-preformatted">{$t.manifesto.body4}</p>
			<p bind:this={body5El} class="body-text body-text-preformatted">{$t.manifesto.body5}</p>
			<p bind:this={closingEl} class="closing">{$t.manifesto.closing}</p>
		</div>
	</div>
</section>

<style>
	.manifesto {
		padding-block: var(--space-10);
		background: var(--color-bg);
		border-top: 1px solid var(--color-rule);
	}

	.inner {
		max-width: var(--container-narrow);
		margin-inline: auto;
		padding-inline: var(--gutter-mobile);
		display: flex;
		flex-direction: column;
		gap: var(--space-7);
	}

	.eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.body-col {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
		max-width: 60ch;
	}

	.body-text {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text);
	}

	.body-text-preformatted {
		white-space: pre-line;
	}

	.manifesto-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-left: var(--space-5);
		border-left: 1px solid var(--color-rule);
		margin-block: var(--space-2);
	}

	.manifesto-list-item {
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(1.125rem, 2vw, 1.375rem);
		line-height: 1.3;
		color: var(--color-text);
	}

	/* The isolated quote */
	.quote-wrap {
		padding-block: var(--space-10);
		display: flex;
		justify-content: center;
		align-items: center;
		text-align: center;
		background: var(--color-bg);
		border-top: 1px solid var(--color-rule);
		border-bottom: 1px solid var(--color-rule);
		margin-block: var(--space-9);
	}

	.quote {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(2.25rem, 6vw, 5rem);
		line-height: 1.1;
		letter-spacing: -0.02em;
		color: var(--color-text);
		max-width: 18ch;
		padding-inline: var(--gutter-mobile);
	}

	.inner-lower {
		margin-top: 0;
	}

	.body-col-offset {
		gap: var(--space-6);
	}

	.closing {
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(1.25rem, 2.5vw, 1.75rem);
		line-height: var(--leading-headline);
		color: var(--color-text);
		margin-top: var(--space-5);
	}

	@media (min-width: 768px) {
		.manifesto {
			padding-block: var(--space-11);
		}

		.inner {
			padding-inline: var(--gutter-tablet);
		}

		.quote-wrap {
			padding-block: var(--space-11);
		}

		.quote {
			padding-inline: var(--gutter-tablet);
		}

		.body-text {
			font-size: var(--text-lg);
		}
	}

	@media (min-width: 1200px) {
		.inner {
			padding-inline: var(--gutter-desktop);
			max-width: var(--container-max);
		}

		.body-col {
			max-width: 64ch;
		}

		.quote-wrap {
			padding-block: var(--space-12);
		}

		.quote {
			padding-inline: var(--gutter-desktop);
		}
	}
</style>
