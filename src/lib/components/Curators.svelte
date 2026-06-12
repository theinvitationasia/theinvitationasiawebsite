<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { t } from '$lib/i18n/store';

	let sectionEl: HTMLElement;
	let eyebrowEl: HTMLElement;
	let introEl: HTMLElement;
	let cardEls: HTMLElement[] = $state([]);

	let ctx: gsap.Context | null = null;

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			const allTargets = [eyebrowEl, introEl, ...cardEls];

			if (prefersReducedMotion()) {
				gsap.set(allTargets, { opacity: 0 });
				ScrollTrigger.create({
					trigger: sectionEl,
					start: 'top 80%',
					once: true,
					onEnter: () => {
						gsap.to(allTargets, { opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power1.out' });
					}
				});
				return;
			}

			gsap.set([eyebrowEl, introEl], { opacity: 0, y: 12 });
			gsap.set(cardEls, { opacity: 0, y: 24 });

			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 75%',
				once: true,
				onEnter: () => {
					const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
					tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.4 }, 0)
						.to(introEl, { opacity: 1, y: 0, duration: 0.6 }, 0.2)
						.to(cardEls, { opacity: 1, y: 0, duration: 0.7, stagger: 0.15 }, 0.7);
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="curators" aria-labelledby="curators-eyebrow">
	<div class="inner">
		<div class="header">
			<p bind:this={eyebrowEl} id="curators-eyebrow" class="eyebrow">{$t.curators.eyebrow}</p>
			<p bind:this={introEl} class="intro">{$t.curators.intro}</p>
		</div>

		<ul class="team">
			{#each $t.curators.team as member, i (i)}
				<li bind:this={cardEls[i]} class="member">
					<!--
						PHOTO PLACEHOLDER — swap src to add team photo.
						Recommended: square or 3:4 portrait, black and white, min 800px wide.
						Example: src="/images/team/celeste.jpg"
					-->
					<div class="photo-placeholder" aria-hidden="true"></div>

					<div class="member-info">
						<h3 class="member-name">{member.name}</h3>
						<p class="member-title">{member.title}</p>
						<p class="member-bio">{member.bio}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.curators {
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

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
		max-width: 64ch;
	}

	.eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.intro {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text-muted);
	}

	.team {
		display: flex;
		flex-direction: column;
		gap: var(--space-9);
	}

	.member {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	/* Photo placeholder — bone stone rectangle, clearly marked for swap */
	.photo-placeholder {
		width: 100%;
		max-width: 280px;
		aspect-ratio: 3 / 4;
		background: color-mix(in srgb, var(--color-stone) 40%, var(--color-bone));
		border: 1px solid var(--color-rule);
	}

	.member-info {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.member-name {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(1.375rem, 2.5vw, 1.75rem);
		line-height: 1.15;
		letter-spacing: -0.01em;
		color: var(--color-text);
	}

	.member-title {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.member-bio {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text-muted);
		max-width: 52ch;
	}

	@media (min-width: 768px) {
		.curators {
			padding: var(--space-11) var(--gutter-tablet);
		}

		.team {
			gap: var(--space-10);
		}

		.member {
			flex-direction: row;
			align-items: flex-start;
			gap: var(--space-8);
		}

		.photo-placeholder {
			flex-shrink: 0;
			width: 200px;
			max-width: 200px;
		}

		.intro {
			font-size: var(--text-lg);
		}
	}

	@media (min-width: 1200px) {
		.curators {
			padding-inline: var(--gutter-desktop);
		}

		.inner {
			max-width: var(--container-max);
		}

		.photo-placeholder {
			width: 240px;
			max-width: 240px;
		}

		.team {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: var(--space-8);
			align-items: start;
		}

		.member {
			flex-direction: column;
			gap: var(--space-5);
		}

		.photo-placeholder {
			width: 100%;
			max-width: none;
		}
	}
</style>
