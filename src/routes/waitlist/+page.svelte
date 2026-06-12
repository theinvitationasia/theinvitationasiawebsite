<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Waitlist, The Invitation Asia</title>
	<meta name="description" content="Join the waitlist for future gatherings of The Invitation Asia." />
</svelte:head>

<main class="page">
	<div class="inner">
		<p class="eyebrow">Waitlist</p>
		<h1 class="title">Not this gathering. <em>Perhaps the next.</em></h1>

		{#if form?.success}
			<p class="confirm">
				<em>You are on the list.</em> We will be in touch when the next gathering opens.
			</p>
			<p class="footnote">
				<a class="back-link" href="/">Return home</a>
			</p>
		{:else}
			<p class="lede">
				Some gatherings reach capacity quickly. Others are curated for specific room dynamics.
				Joining the waitlist ensures you will receive early consideration for future
				experiences, salons, dinners, and private gatherings across Asia.
			</p>

			<form
				method="POST"
				class="form"
				use:enhance={() => {
					submitting = true;
					return async ({ update }) => {
						await update({ reset: false });
						submitting = false;
					};
				}}
			>
				<label class="field">
					<span class="field-label">Your name</span>
					<input
						class="field-input"
						type="text"
						name="name"
						autocomplete="name"
						placeholder="First and last name"
					/>
				</label>

				<label class="field">
					<span class="field-label">Your email</span>
					<input
						class="field-input"
						type="email"
						name="email"
						required
						autocomplete="email"
						placeholder="hello@example.com"
						value={form?.email ?? ''}
						aria-invalid={form?.invalid ? 'true' : undefined}
						aria-describedby={form?.invalid || form?.serverError ? 'waitlist-error' : undefined}
					/>
				</label>

				{#if form?.invalid}
					<p id="waitlist-error" class="error" role="alert">
						Please enter a valid email address.
					</p>
				{:else if form?.serverError}
					<p id="waitlist-error" class="error" role="alert">
						Something went wrong on our end. Please try again in a moment.
					</p>
				{/if}

				<button class="submit" type="submit" disabled={submitting}>
					{submitting ? 'Submitting' : 'Join the waitlist'}
				</button>
			</form>
		{/if}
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
		max-width: 480px;
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		text-align: center;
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
		font-size: clamp(2.5rem, 6vw, 4rem);
		line-height: 1.05;
		letter-spacing: -0.015em;
		color: var(--color-text);
	}

	.title em {
		font-style: italic;
	}

	.lede {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text);
		max-width: 38ch;
		margin-inline: auto;
	}

	.form {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		margin-top: var(--space-4);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		text-align: left;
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

	.field-input[aria-invalid='true'] {
		border-bottom-color: var(--color-olive);
	}

	.error {
		font-family: var(--font-body);
		font-size: var(--text-sm);
		color: var(--color-olive);
		text-align: left;
	}

	.submit {
		align-self: center;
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

	.submit:hover:not(:disabled) {
		color: var(--color-olive);
		border-bottom-color: var(--color-olive);
		letter-spacing: 0.2em;
	}

	.submit:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	.submit:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.confirm {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		line-height: var(--leading-headline);
		color: var(--color-text);
		max-width: 36ch;
		margin-inline: auto;
	}

	.confirm em {
		font-style: italic;
	}

	.footnote {
		margin-top: var(--space-5);
	}

	.back-link {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		min-height: var(--height-md);
		display: inline-flex;
		align-items: center;
		padding: var(--space-3) var(--space-2);
		border-bottom: 1px solid var(--color-rule);
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.back-link:hover {
		color: var(--color-text);
		border-bottom-color: var(--color-text);
	}
</style>
