<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	let sectionEl: HTMLElement;
	let frameEl: HTMLElement;
	let imageEl: HTMLImageElement;
	let captionEl: HTMLElement;

	let ctx: gsap.Context | null = null;

	const prefersReducedMotion = () =>
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		ctx = gsap.context(() => {
			if (prefersReducedMotion()) {
				gsap.set(frameEl, { clipPath: 'inset(0 0 0 0)' });
				gsap.set(imageEl, { scale: 1, y: 0 });
				gsap.set(captionEl, { opacity: 0 });
				ScrollTrigger.create({
					trigger: sectionEl,
					start: 'top 75%',
					once: true,
					onEnter: () => {
						gsap.to(captionEl, { opacity: 1, duration: 0.6, ease: 'power2.out' });
					}
				});
				return;
			}

			gsap.set(frameEl, { clipPath: 'inset(0 0 100% 0)' });
			gsap.set(imageEl, { scale: 1.06, y: '3%' });
			gsap.set(captionEl, { opacity: 0, y: 8 });

			// Scrubbed clip-path wipe tied to scroll position.
			// Wipe runs across roughly the first 80% of viewport scroll over the section.
			gsap.to(frameEl, {
				clipPath: 'inset(0 0 0 0)',
				ease: 'none',
				scrollTrigger: {
					trigger: sectionEl,
					start: 'top 90%',
					end: 'top 10%',
					scrub: 0.6
				}
			});

			// Ken Burns: subtle scale and Y drift during the same scroll window.
			gsap.to(imageEl, {
				scale: 1,
				y: '0%',
				ease: 'none',
				scrollTrigger: {
					trigger: sectionEl,
					start: 'top 90%',
					end: 'top 10%',
					scrub: 0.6
				}
			});

			// Caption fades in once the wipe is mostly complete.
			ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top 25%',
				once: true,
				onEnter: () => {
					gsap.to(captionEl, {
						opacity: 1,
						y: 0,
						duration: 0.8,
						ease: 'power2.out'
					});
				}
			});
		});
	});

	onDestroy(() => {
		ctx?.revert();
	});
</script>

<section bind:this={sectionEl} class="cinematic" aria-label="The room">
	<figure bind:this={frameEl} class="frame">
		<picture>
			<source type="image/avif" srcset="/images/hero.avif" />
			<source type="image/webp" srcset="/images/hero.webp" />
			<img
				bind:this={imageEl}
				class="image"
				src="/images/hero.jpg"
				alt="A long communal table set for many in a candlelit Vietnamese courtyard, deep olive linen runner down the center, brass lanterns glowing, no guests yet seated."
				width="2752"
				height="1536"
				loading="lazy"
				decoding="async"
			/>
		</picture>
		<figcaption bind:this={captionEl} class="caption">
			<em>A table set for the room.</em>
		</figcaption>
	</figure>
</section>

<style>
	.cinematic {
		position: relative;
		width: 100%;
		background: var(--color-bg);
	}

	.frame {
		position: relative;
		width: 100%;
		height: 80vh;
		margin: 0;
		overflow: hidden;
		clip-path: inset(0 0 100% 0);
		will-change: clip-path;
		background: var(--color-obsidian);
	}

	.image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 60%;
		display: block;
		will-change: transform;
	}

	/* Subtle vignette at the bottom to ground the caption without darkening the whole image */
	.frame::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 40%;
		background: linear-gradient(to top, rgba(11, 11, 11, 0.6), rgba(11, 11, 11, 0));
		pointer-events: none;
	}

	.caption {
		position: absolute;
		left: var(--gutter-mobile);
		bottom: var(--space-6);
		z-index: 2;
		max-width: 30ch;
		font-family: var(--font-display);
		font-style: italic;
		font-size: var(--text-xl);
		line-height: var(--leading-headline);
		color: var(--color-bone);
		text-shadow: 0 1px 24px rgba(0, 0, 0, 0.55);
		opacity: 0;
		pointer-events: none;
	}

	.caption em {
		font-style: italic;
	}

	@media (min-width: 768px) {
		.frame {
			height: 88vh;
		}

		.image {
			object-position: 50% 55%;
		}

		.caption {
			left: var(--gutter-tablet);
			bottom: var(--space-7);
			font-size: var(--text-2xl);
			max-width: 36ch;
		}
	}

	@media (min-width: 1200px) {
		.frame {
			height: 90vh;
		}

		.caption {
			left: var(--gutter-desktop);
			font-size: var(--text-3xl);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.frame {
			clip-path: inset(0 0 0 0);
		}
		.image {
			transform: none;
		}
	}
</style>
