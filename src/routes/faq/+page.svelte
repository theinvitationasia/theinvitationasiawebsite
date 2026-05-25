<script lang="ts">
	const FAQS = [
		{
			q: 'Is this a public event?',
			a: 'No. The Invitation Asia operates through a curated application and invitation system. Attendance is intentionally selective to preserve intimacy, chemistry, and experience quality.'
		},
		{
			q: 'How are guests selected?',
			a: 'Guests are selected based on a combination of alignment, energy, curiosity, professional background, social intelligence, and overall room balance. We intentionally curate across industries and perspectives.'
		},
		{
			q: 'Is there a ticket price?',
			a: 'Certain gatherings may require a contribution depending on venue, experience format, or collaboration partners. Selected guests will receive full details privately.'
		},
		{
			q: 'Can I nominate someone?',
			a: 'Yes. Thoughtful referrals are welcome. Exceptional people often know exceptional people.'
		},
		{
			q: 'What is the dress code?',
			a: 'Elegant. Understated. Intentional. We encourage guests to dress in a way that feels refined, effortless, and aligned with the evening’s atmosphere.'
		},
		{
			q: 'Can I bring a guest?',
			a: 'Attendance is individually curated. If you would like someone to be considered, please submit their information separately for review.'
		},
		{
			q: 'Will photography be present?',
			a: 'Yes, selectively. Our visual documentation prioritises atmosphere, architecture, movement, and emotional realism rather than intrusive coverage.'
		},
		{
			q: 'Is this networking?',
			a: 'Not in the traditional sense. The Invitation Asia is designed around meaningful social environments where connection happens naturally. The room is the program.'
		}
	];
</script>

<svelte:head>
	<title>Questions, The Invitation Asia</title>
	<meta
		name="description"
		content="Answers to common questions about The Invitation Asia. Who attends, how selection works, where and when, and what attendance involves."
	/>
</svelte:head>

<main class="page">
	<section class="content">
		<p class="eyebrow">Questions</p>
		<h1 class="title"><em>Frequent</em> questions.</h1>

		<div class="faq-list">
			{#each FAQS as item, i (i)}
				<details class="faq-item" name="faq">
					<summary class="faq-summary">
						<span class="faq-question">{item.q}</span>
						<span class="faq-mark" aria-hidden="true">+</span>
					</summary>
					<div class="faq-answer">
						<p>{item.a}</p>
					</div>
				</details>
			{/each}
		</div>

		<p class="footnote">
			For anything else, write to us at
			<a class="mailto" href="mailto:hello@theinvitationasia.com">hello@theinvitationasia.com</a>.
		</p>
	</section>
</main>

<style>
	.page {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		padding: var(--space-5) var(--gutter-mobile) var(--space-9);
		background: var(--color-bg);
	}

	.content {
		flex: 1;
		max-width: var(--container-narrow);
		margin-inline: auto;
		width: 100%;
		padding-top: var(--space-8);
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	.eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.title {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2.25rem, 5vw, 3.75rem);
		line-height: 1.05;
		letter-spacing: -0.015em;
		color: var(--color-text);
		max-width: 16ch;
		margin-bottom: var(--space-5);
	}

	.title em {
		font-style: italic;
	}

	.faq-list {
		display: flex;
		flex-direction: column;
	}

	.faq-item {
		border-top: 1px solid var(--color-rule);
	}

	.faq-item:last-of-type {
		border-bottom: 1px solid var(--color-rule);
	}

	.faq-summary {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-5);
		padding: var(--space-6) 0;
		cursor: pointer;
		list-style: none;
		min-height: var(--height-md);
		transition: color var(--duration-fast) var(--ease-standard);
	}

	/* Remove default disclosure triangle */
	.faq-summary::-webkit-details-marker {
		display: none;
	}
	.faq-summary::marker {
		content: '';
	}

	.faq-summary:hover {
		color: var(--color-olive);
	}

	.faq-summary:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	.faq-question {
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(1.5rem, 3vw, 2rem);
		line-height: 1.2;
		letter-spacing: -0.01em;
		color: inherit;
	}

	.faq-mark {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		color: var(--color-text-muted);
		transition:
			transform var(--duration-base) var(--ease-standard),
			color var(--duration-fast) var(--ease-standard);
		flex-shrink: 0;
	}

	.faq-item[open] .faq-mark {
		transform: rotate(45deg);
		color: var(--color-text);
	}

	.faq-answer {
		padding-bottom: var(--space-6);
		max-width: 56ch;
		animation: faq-reveal var(--duration-base) var(--ease-standard);
	}

	.faq-answer p {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text);
	}

	@keyframes faq-reveal {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.footnote {
		margin-top: var(--space-7);
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text-muted);
		max-width: 56ch;
	}

	.mailto {
		color: var(--color-text);
		border-bottom: 1px solid var(--color-rule);
		padding-bottom: 1px;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.mailto:hover {
		color: var(--color-olive);
		border-bottom-color: var(--color-olive);
	}

	.mailto:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	@media (min-width: 768px) {
		.page {
			padding: var(--space-6) var(--gutter-tablet) var(--space-10);
		}

		.content {
			padding-top: var(--space-9);
			gap: var(--space-7);
		}
	}

	@media (min-width: 1200px) {
		.page {
			padding-inline: var(--gutter-desktop);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.faq-answer {
			animation: none;
		}
		.faq-mark {
			transition: color var(--duration-fast) var(--ease-standard);
		}
	}
</style>
