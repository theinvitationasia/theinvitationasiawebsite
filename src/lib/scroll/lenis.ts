import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenis: Lenis | null = null;

export function initSmoothScroll(): Lenis {
	if (lenis) return lenis;

	gsap.registerPlugin(ScrollTrigger);

	lenis = new Lenis({
		autoRaf: false,
		anchors: true,
		duration: 1.4,
		easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
	});

	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((time) => {
		lenis?.raf(time * 1000);
	});
	gsap.ticker.lagSmoothing(0);

	return lenis;
}

export function destroySmoothScroll(): void {
	lenis?.destroy();
	lenis = null;
}

export function getLenis(): Lenis | null {
	return lenis;
}
