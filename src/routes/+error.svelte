<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Not found, The Invitation Asia</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="page">
	<div class="inner">
		<p class="status" aria-hidden="true">{page.status}</p>
		<h1 class="headline">
			<em>This page</em> was not meant for you.
		</h1>
		<p class="body">But the room is still open.</p>
		<p class="back-wrap">
			<a class="back-link" href="/">Return to The Invitation Asia</a>
		</p>
	</div>
</main>

<style>
	.page {
		min-height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-9) var(--gutter-mobile);
		background: var(--color-bg);
	}

	.inner {
		max-width: 36ch;
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		align-items: center;
		text-align: center;
	}

	.status {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.headline {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2rem, 4.5vw, 3rem);
		line-height: 1.1;
		letter-spacing: -0.015em;
		color: var(--color-text);
	}

	.headline em {
		font-style: italic;
	}

	.body {
		font-family: var(--font-display);
		font-style: italic;
		font-size: var(--text-lg);
		color: var(--color-text);
		max-width: none;
	}

	.back-wrap {
		margin-top: var(--space-5);
		max-width: none;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		min-height: var(--height-md);
		padding: var(--space-3) var(--space-2);
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text);
		border-bottom: 1px solid var(--color-text);
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard),
			letter-spacing var(--duration-base) var(--ease-standard);
	}

	.back-link:hover {
		color: var(--color-olive);
		border-bottom-color: var(--color-olive);
		letter-spacing: 0.2em;
	}

	.back-link:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}
</style>
