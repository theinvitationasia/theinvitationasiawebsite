<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';

	let screenEl: HTMLElement;
	let logoEl: HTMLElement;
	let line1El: HTMLElement;
	let line2El: HTMLElement;
	let line3El: HTMLElement;

	// Fires once per session only
	const SESSION_KEY = 'tia-loaded';

	let { onComplete }: { onComplete: () => void } = $props();

	onMount(() => {
		// Skip on subsequent navigations within the same session
		if (sessionStorage.getItem(SESSION_KEY)) {
			onComplete();
			return;
		}

		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (prefersReducedMotion) {
			sessionStorage.setItem(SESSION_KEY, '1');
			onComplete();
			return;
		}

		const tl = gsap.timeline({
			onComplete: () => {
				sessionStorage.setItem(SESSION_KEY, '1');
				// Fade out the whole screen
				gsap.to(screenEl, {
					opacity: 0,
					duration: 0.7,
					ease: 'power2.inOut',
					onComplete: onComplete
				});
			}
		});

		// Logo draws in
		tl.fromTo(logoEl, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.1, ease: 'expo.out' }, 0)
			// Lines stagger in
			.fromTo(line1El, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0.9)
			.fromTo(line2El, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.15)
			.fromTo(line3El, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.4)
			// Hold
			.to({}, { duration: 1.4 });
	});
</script>

<div bind:this={screenEl} class="screen" aria-hidden="true">
	<div class="inner">
		<div bind:this={logoEl} class="logo">
			<img src="/images/TIA_Black.svg" alt="The Invitation Asia" class="logo-svg" />
		</div>
		<div class="lines">
			<p bind:this={line1El} class="line line-1">By invitation only.</p>
			<p bind:this={line2El} class="line line-2">Asia, 2026.</p>
			<p bind:this={line3El} class="line line-3">Are you on the list?</p>
		</div>
	</div>
</div>

<style>
	.screen {
		position: fixed;
		inset: 0;
		z-index: 9999;
		background: var(--color-obsidian);
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: all;
	}

	.inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-8);
		padding: var(--space-7);
		text-align: center;
	}

	.logo {
		width: 80px;
		height: 80px;
	}

	.logo-svg {
		width: 100%;
		height: 100%;
		object-fit: contain;
		/* Invert so the black SVG shows white on dark background */
		filter: invert(1);
	}

	.lines {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.line {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-bone);
		opacity: 0;
	}

	.line-2 {
		color: color-mix(in srgb, var(--color-bone) 50%, transparent);
	}

	.line-3 {
		color: var(--color-smoke);
		font-style: italic;
		text-transform: none;
		letter-spacing: 0.02em;
		font-family: var(--font-display);
		font-size: var(--text-sm);
	}

	@media (min-width: 768px) {
		.logo {
			width: 112px;
			height: 112px;
		}

		.line {
			font-size: var(--text-sm);
		}
	}
</style>
