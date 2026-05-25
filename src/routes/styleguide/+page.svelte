<script lang="ts">
	const palette = [
		{ name: 'Bone Ivory', token: '--color-bone', value: '#F5F2EB' },
		{ name: 'Obsidian', token: '--color-obsidian', value: '#0B0B0B' },
		{ name: 'Deep Olive', token: '--color-olive', value: '#4A5244' },
		{ name: 'Stone', token: '--color-stone', value: '#D7D1C7' },
		{ name: 'Smoke', token: '--color-smoke', value: '#A7A29B' }
	];

	const typeScale = [
		{ token: '--text-7xl', label: '7xl, hero display', sample: 'Da Nang. 2026.' },
		{ token: '--text-6xl', label: '6xl, signature headline', sample: 'The room' },
		{ token: '--text-5xl', label: '5xl, section heading', sample: 'Curated intentionally.' },
		{ token: '--text-4xl', label: '4xl, sub-headline', sample: 'A quiet institution.' },
		{ token: '--text-3xl', label: '3xl, callout', sample: 'Room chemistry.' },
		{ token: '--text-xl', label: 'xl, lede paragraph', sample: 'For founders, creatives, investors.' },
		{ token: '--text-base', label: 'base, body', sample: 'The Invitation Asia is a curated, application-only gathering for ambitious, globally-minded individuals shaping culture across Asia.' },
		{ token: '--text-sm', label: 'sm, secondary' },
		{ token: '--text-xs', label: 'xs, tracked labels' }
	];
</script>

<svelte:head>
	<title>Style guide, The Invitation Asia</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<header class="header">
	<a class="back-link" href="/">Back</a>
	<p class="kicker">The Invitation Asia, design tokens</p>
	<h1 class="title"><em>Style</em> guide</h1>
	<p class="lede">
		Phase 1 deliverable. Every primitive used across the site is defined here first. New patterns
		extend this file, they do not improvise their own.
	</p>
</header>

<section class="section">
	<p class="section-label">Palette</p>
	<div class="palette">
		{#each palette as swatch}
			<div class="swatch">
				<div class="chip" style="background-color: {swatch.value};"></div>
				<p class="swatch-name">{swatch.name}</p>
				<p class="swatch-token">{swatch.token}</p>
				<p class="swatch-value">{swatch.value}</p>
			</div>
		{/each}
	</div>
</section>

<hr class="rule" />

<section class="section">
	<p class="section-label">Type scale</p>
	<div class="type-list">
		{#each typeScale as item}
			<div class="type-row">
				<p class="type-meta">{item.label} <span class="type-token">{item.token}</span></p>
				{#if item.sample}
					<p class="type-sample" style="font-size: var({item.token});">
						{#if item.token === '--text-base' || item.token.includes('xl') === false}
							{item.sample}
						{:else}
							<em>{item.sample}</em>
						{/if}
					</p>
				{:else}
					<p class="type-sample" style="font-size: var({item.token}); font-family: var(--font-wordmark); letter-spacing: var(--tracking-label); text-transform: uppercase;">
						The room
					</p>
				{/if}
			</div>
		{/each}
	</div>
</section>

<hr class="rule" />

<section class="section">
	<p class="section-label">Type stacks</p>
	<div class="stack-list">
		<div class="stack-row">
			<p class="stack-token">--font-logo (TAN Pearl)</p>
			<p class="stack-sample stack-sample-logo">tiA</p>
		</div>
		<div class="stack-row">
			<p class="stack-token">--font-display (Cormorant Garamond)</p>
			<p class="stack-sample stack-sample-display">The room everyone wishes they were invited into.</p>
		</div>
		<div class="stack-row">
			<p class="stack-token">--font-wordmark (Aileron, tracked)</p>
			<p class="stack-sample stack-sample-wordmark">The Invitation Asia</p>
		</div>
		<div class="stack-row">
			<p class="stack-token">--font-body (Inter)</p>
			<p class="stack-sample">
				Attendance is intentionally limited. Every application is reviewed carefully to create
				balanced room chemistry across industries, backgrounds, perspectives, and personalities.
			</p>
		</div>
	</div>
</section>

<hr class="rule" />

<section class="section">
	<p class="section-label">CTAs (ghost links only, no buttons)</p>
	<div class="cta-list">
		<a class="cta-primary" href="/apply">Request Consideration</a>
		<a class="cta-secondary" href="/waitlist">Join the Waitlist</a>
		<a class="cta-inline" href="/faq">Read more</a>
	</div>
	<p class="footnote">Every CTA hits a 44px minimum tap height. No border radius. No fill button.</p>
</section>

<hr class="rule" />

<section class="section section-inverse">
	<p class="section-label section-label-inverse">CTAs on dark surface</p>
	<div class="cta-list">
		<a class="cta-primary cta-inverse" href="/apply">Request Consideration</a>
		<a class="cta-secondary cta-inverse" href="/waitlist">Join the Waitlist</a>
	</div>
</section>

<hr class="rule" />

<section class="section">
	<p class="section-label">Form input</p>
	<form class="form-demo" onsubmit={(e) => e.preventDefault()}>
		<label class="field">
			<span class="field-label">Your email</span>
			<input class="field-input" type="email" placeholder="hello@example.com" />
		</label>
		<label class="field">
			<span class="field-label">What kind of conversations energize you most?</span>
			<textarea class="field-input field-textarea" rows="3"></textarea>
		</label>
		<a class="cta-secondary" href="/apply">Submit application</a>
	</form>
</section>

<hr class="rule" />

<section class="section">
	<p class="section-label">Ghost rule (used as section divider and animated draw)</p>
	<hr class="rule" />
	<hr class="rule rule-thick" />
</section>

<footer class="footer">
	<p class="footer-text">The Invitation Asia, Phase 1 style guide. Da Nang, 2026.</p>
</footer>

<style>
	.header,
	.section,
	.footer {
		padding-inline: var(--gutter-mobile);
		max-width: var(--container-max);
		margin-inline: auto;
	}

	.header {
		padding-block: var(--space-9) var(--space-8);
	}

	.back-link {
		display: inline-block;
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		padding-block: var(--space-3);
		min-height: var(--height-md);
		line-height: calc(var(--height-md) - var(--space-3) * 2);
		margin-bottom: var(--space-7);
		transition: color var(--duration-fast) var(--ease-standard);
	}

	.back-link:hover {
		color: var(--color-text);
	}

	.kicker {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		margin-bottom: var(--space-4);
	}

	.title {
		font-size: var(--text-6xl);
		font-weight: 400;
		font-family: var(--font-display);
	}

	.title em {
		font-style: italic;
	}

	.lede {
		font-size: var(--text-lg);
		max-width: 52ch;
		margin-top: var(--space-5);
		color: var(--color-text);
	}

	.section {
		padding-block: var(--space-8);
	}

	.section-label {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		margin-bottom: var(--space-6);
	}

	.section-inverse {
		background: var(--color-bg-inverse);
		color: var(--color-text-on-inverse);
		max-width: none;
		padding-inline: var(--gutter-mobile);
		margin-block: var(--space-8);
	}

	.section-inverse > * {
		max-width: var(--container-max);
		margin-inline: auto;
	}

	.section-label-inverse {
		color: var(--color-bone);
		opacity: 0.6;
	}

	/* Palette */
	.palette {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-5);
	}

	.swatch {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.chip {
		width: 100%;
		height: 80px;
		border: 1px solid var(--color-rule);
	}

	.swatch-name {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		color: var(--color-text);
	}

	.swatch-token,
	.swatch-value {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	/* Type scale */
	.type-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	.type-row {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		padding-bottom: var(--space-5);
		border-bottom: 1px solid var(--color-rule);
	}

	.type-meta {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.type-token {
		opacity: 0.6;
	}

	.type-sample {
		font-family: var(--font-display);
		line-height: var(--leading-headline);
		letter-spacing: var(--tracking-display);
		max-width: none;
	}

	/* Type stacks */
	.stack-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	.stack-row {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-bottom: var(--space-5);
		border-bottom: 1px solid var(--color-rule);
	}

	.stack-token {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.stack-sample {
		font-family: var(--font-body);
		font-size: var(--text-base);
	}

	.stack-sample-logo {
		font-family: var(--font-logo);
		font-size: var(--text-6xl);
		line-height: 1;
	}

	.stack-sample-display {
		font-family: var(--font-display);
		font-style: italic;
		font-size: var(--text-3xl);
		line-height: var(--leading-headline);
	}

	.stack-sample-wordmark {
		font-family: var(--font-wordmark);
		font-size: var(--text-sm);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
	}

	/* CTAs */
	.cta-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		align-items: flex-start;
	}

	.cta-primary,
	.cta-secondary,
	.cta-inline {
		display: inline-flex;
		align-items: center;
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		min-height: var(--height-md);
		padding-inline: var(--space-2);
		color: var(--color-text);
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.cta-primary {
		border-bottom: 1px solid var(--color-text);
		padding-block: var(--space-3);
	}

	.cta-primary:hover {
		color: var(--color-olive);
		border-bottom-color: var(--color-olive);
	}

	.cta-secondary {
		color: var(--color-text-muted);
		border-bottom: 1px solid transparent;
		padding-block: var(--space-3);
	}

	.cta-secondary:hover {
		color: var(--color-text);
		border-bottom-color: var(--color-text);
	}

	.cta-inline {
		text-transform: none;
		font-family: var(--font-display);
		font-style: italic;
		font-size: var(--text-lg);
		letter-spacing: var(--tracking-body);
		border-bottom: 1px solid var(--color-rule);
		padding-block: var(--space-2);
	}

	.cta-inline:hover {
		border-bottom-color: var(--color-text);
	}

	.cta-inverse {
		color: var(--color-bone);
	}

	.cta-primary.cta-inverse {
		border-bottom-color: var(--color-bone);
	}

	.cta-primary.cta-inverse:hover {
		color: var(--color-stone);
		border-bottom-color: var(--color-stone);
	}

	.cta-secondary.cta-inverse {
		color: var(--color-smoke);
	}

	.cta-secondary.cta-inverse:hover {
		color: var(--color-bone);
		border-bottom-color: var(--color-bone);
	}

	/* Form */
	.form-demo {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		max-width: 480px;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.field-label {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.field-input {
		width: 100%;
		min-height: 48px;
		padding: var(--space-3) 0;
		font-family: var(--font-body);
		font-size: var(--text-base);
		color: var(--color-text);
		border-bottom: 1px solid var(--color-rule);
		transition: border-color var(--duration-fast) var(--ease-standard);
	}

	.field-input:focus-visible {
		outline: none;
		box-shadow: none;
		border-bottom-color: var(--color-text);
	}

	.field-textarea {
		resize: vertical;
		min-height: 80px;
	}

	/* Rules */
	.rule {
		border: none;
		height: 1px;
		background: var(--color-rule);
		margin-block: var(--space-7);
	}

	.rule-thick {
		height: 2px;
		background: var(--color-text);
	}

	.footnote {
		margin-top: var(--space-5);
		font-size: var(--text-sm);
		color: var(--color-text-muted);
		max-width: 60ch;
	}

	.footer {
		padding-block: var(--space-9);
		border-top: 1px solid var(--color-rule);
		margin-top: var(--space-9);
	}

	.footer-text {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	/* Tablet and desktop */
	@media (min-width: 768px) {
		.header,
		.section,
		.footer {
			padding-inline: var(--gutter-tablet);
		}

		.section-inverse {
			padding-inline: var(--gutter-tablet);
		}

		.palette {
			grid-template-columns: repeat(5, 1fr);
		}

		.chip {
			height: 120px;
		}

		.cta-list {
			flex-direction: row;
			align-items: center;
			gap: var(--space-7);
		}
	}

	@media (min-width: 1200px) {
		.header,
		.section,
		.footer {
			padding-inline: var(--gutter-desktop);
		}

		.section-inverse {
			padding-inline: var(--gutter-desktop);
		}
	}
</style>
