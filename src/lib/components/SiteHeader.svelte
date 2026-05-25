<script lang="ts">
	import { page } from '$app/state';

	let { delayMs = 0 }: { delayMs?: number } = $props();

	const isHome = $derived(page.url.pathname === '/');
	const isCurrent = (path: string) => page.url.pathname === path;

	const links = [
		{ href: '/apply', label: 'Apply' },
		{ href: '/waitlist', label: 'Waitlist' },
		{ href: '/faq', label: 'Questions' }
	];
</script>

<header
	class="site-header"
	class:is-home={isHome}
	style={isHome ? `--delay: ${delayMs}ms` : '--delay: 0ms'}
>
	<div class="inner">
		<a class="wordmark" href="/">
			<span class="wordmark-mark" aria-hidden="true">tiA</span>
			<span class="wordmark-text">The Invitation Asia</span>
			<span class="sr-only">The Invitation Asia, home</span>
		</a>
		<nav aria-label="Primary">
			<ul class="links">
				{#each links as link (link.href)}
					<li>
						<a
							class="link"
							href={link.href}
							aria-current={isCurrent(link.href) ? 'page' : undefined}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<style>
	.site-header {
		position: relative;
		z-index: 50;
		padding: var(--space-4) var(--gutter-mobile);
		background: var(--color-bg);
	}

	/* On the home page, the header overlays the hero so the 100dvh composition stays intact. */
	.site-header.is-home {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		background: transparent;
	}

	.inner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		max-width: var(--container-max);
		margin-inline: auto;
		width: 100%;
	}

	.wordmark {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-3);
		min-height: var(--height-md);
		padding-block: var(--space-2);
		text-decoration: none;
	}

	.wordmark-mark {
		font-family: var(--font-logo);
		font-size: var(--text-xl);
		line-height: 1;
		color: var(--color-text);
	}

	.wordmark-text {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		transition: color var(--duration-fast) var(--ease-standard);
	}

	.wordmark:hover .wordmark-text {
		color: var(--color-text);
	}

	.wordmark:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	.links {
		display: flex;
		align-items: center;
		gap: var(--space-5);
	}

	.link {
		display: inline-flex;
		align-items: center;
		min-height: var(--height-md);
		padding: var(--space-3) 0;
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		border-bottom: 1px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.link:hover {
		color: var(--color-text);
	}

	.link[aria-current='page'] {
		color: var(--color-text);
		border-bottom-color: var(--color-text);
	}

	.link:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	/* Mobile: hide the wordmark text, keep the logo mark; tighten link spacing */
	@media (max-width: 767px) {
		.wordmark-text {
			display: none;
		}
		.links {
			gap: var(--space-4);
		}
		.wordmark-mark {
			font-size: var(--text-lg);
		}
	}

	@media (min-width: 768px) {
		.site-header {
			padding: var(--space-5) var(--gutter-tablet);
		}
	}

	@media (min-width: 1200px) {
		.site-header {
			padding-inline: var(--gutter-desktop);
		}
	}

	/* Home-page fade-in (after hero arrival), other pages render immediately */
	.site-header.is-home {
		animation: header-fade-in 800ms var(--ease-standard) both;
		animation-delay: var(--delay);
	}

	@keyframes header-fade-in {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.site-header.is-home {
			animation: none;
		}
	}
</style>
