<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { getLenis } from '$lib/scroll/lenis';

	let barEl: HTMLElement;
	let listener: ((e: { progress: number }) => void) | null = null;
	let scrollCleanup: (() => void) | null = null;

	function update(progress: number) {
		if (!barEl) return;
		const safe = Math.min(1, Math.max(0, progress));
		barEl.style.transform = `scaleX(${safe})`;
	}

	onMount(() => {
		const lenis = getLenis();
		if (lenis) {
			listener = ({ progress }) => update(progress);
			lenis.on('scroll', listener);
			update(lenis.progress);
			return;
		}

		// Fallback: native scroll listener if Lenis is not initialised
		const onScroll = () => {
			const doc = document.documentElement;
			const max = doc.scrollHeight - doc.clientHeight;
			update(max > 0 ? window.scrollY / max : 0);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		scrollCleanup = () => window.removeEventListener('scroll', onScroll);
	});

	onDestroy(() => {
		const lenis = getLenis();
		if (lenis && listener) {
			lenis.off('scroll', listener);
		}
		scrollCleanup?.();
	});
</script>

<div class="track" aria-hidden="true">
	<div bind:this={barEl} class="bar"></div>
</div>

<style>
	.track {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		z-index: 100;
		pointer-events: none;
		mix-blend-mode: difference;
	}

	.bar {
		width: 100%;
		height: 100%;
		background: var(--color-bone);
		transform: scaleX(0);
		transform-origin: left center;
		will-change: transform;
	}

	@media (prefers-reduced-motion: reduce) {
		.bar {
			transition: none;
		}
	}
</style>
