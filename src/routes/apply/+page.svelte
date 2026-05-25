<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';
	import { QUESTIONS, BASIC_INFO_FIELDS, type BasicInfo } from './questions';

	let { form }: { form: ActionData } = $props();

	// Step layout:
	//   0                            = basic information (single screen, multiple fields)
	//   1..QUESTIONS.length          = curated questions (one per screen)
	//   QUESTIONS.length + 1         = email
	const BASIC_INFO_STEP = 0;
	const FIRST_QUESTION_STEP = 1;
	const EMAIL_STEP = QUESTIONS.length + 1;
	const TOTAL_STEPS = QUESTIONS.length + 2;

	let step = $state(0);
	let basicInfo: BasicInfo = $state({
		fullName: '',
		preferredName: '',
		socials: '',
		location: '',
		occupation: '',
		website: '',
		referrer: ''
	});
	let answers: string[] = $state(QUESTIONS.map(() => ''));
	let email = $state('');
	let submitting = $state(false);
	let transitioning = $state(false);

	let formEl: HTMLFormElement | undefined = $state();
	let activeInputEl: HTMLTextAreaElement | HTMLInputElement | undefined = $state();

	const isBasicInfoStep = $derived(step === BASIC_INFO_STEP);
	const isQuestionStep = $derived(step >= FIRST_QUESTION_STEP && step < EMAIL_STEP);
	const isEmailStep = $derived(step === EMAIL_STEP);
	const currentQuestionIndex = $derived(step - FIRST_QUESTION_STEP);

	const basicInfoComplete = $derived(
		BASIC_INFO_FIELDS.filter((f) => f.required).every((f) => basicInfo[f.name].trim().length > 0)
	);

	const canAdvance = $derived(
		isBasicInfoStep
			? basicInfoComplete
			: isEmailStep
				? email.trim().length > 0
				: answers[currentQuestionIndex].trim().length > 0
	);

	function next() {
		if (!canAdvance || transitioning) return;
		if (isEmailStep) {
			formEl?.requestSubmit();
			return;
		}
		transitioning = true;
		setTimeout(() => {
			step = step + 1;
			transitioning = false;
			queueMicrotask(() => activeInputEl?.focus());
		}, 280);
	}

	function back() {
		if (step === 0 || transitioning) return;
		transitioning = true;
		setTimeout(() => {
			step = step - 1;
			transitioning = false;
			queueMicrotask(() => activeInputEl?.focus());
		}, 280);
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey && isQuestionStep) {
			event.preventDefault();
			next();
		}
	}
</script>

<svelte:head>
	<title>Request Consideration, The Invitation Asia</title>
	<meta
		name="description"
		content="Apply to The Invitation Asia. Attendance is intentionally limited. Every application is reviewed carefully."
	/>
</svelte:head>

<main class="page">
	{#if form?.success !== true}
		<header class="page-meta">
			<p class="progress" aria-live="polite">
				{Math.min(step + 1, TOTAL_STEPS)} <span class="progress-sep">/</span> {TOTAL_STEPS}
			</p>
		</header>
	{/if}

	<section class="content">
		{#if form?.success}
			<div class="success">
				<p class="success-eyebrow">Received</p>
				<h1 class="success-headline">
					<em>We have received</em> your application.
				</h1>
				<p class="success-body">
					Applications are reviewed on a rolling basis. Due to limited capacity, not all
					applicants will receive invitations. Selected guests will receive a personal
					confirmation message with additional event details.
				</p>
				<p class="success-foot">
					<a class="back-link inline" href="/">Return home</a>
				</p>
			</div>
		{:else}
			<p class="intro-eyebrow">Request Consideration</p>
			<h1 class="intro-title"><em>Apply</em> to attend.</h1>
			<p class="intro">
				Attendance is intentionally limited. Every application is reviewed carefully to create
				balanced room chemistry across industries, backgrounds, perspectives, and personalities.
				Selection is not based solely on titles or achievements. Presence matters. Curiosity matters.
				Conversation matters.
			</p>

			<form
				bind:this={formEl}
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
				<!-- All values are sent in one submit at the end. Hidden inputs stay in sync. -->
				{#each BASIC_INFO_FIELDS as field (field.name)}
					<input type="hidden" name={field.name} value={basicInfo[field.name]} />
				{/each}
				{#each answers as answer, i (i)}
					<input type="hidden" name={`q${i}`} value={answer} />
				{/each}
				<input type="hidden" name="email" value={email} />

				<div
					class="step"
					class:is-out={transitioning}
					aria-live="polite"
					aria-atomic="true"
				>
					{#if isBasicInfoStep}
						<div class="basic-info">
							<h2 class="step-title"><em>First,</em> a little about you.</h2>
							<div class="basic-fields">
								{#each BASIC_INFO_FIELDS as field, i (field.name)}
									<label class="basic-field">
										<span class="basic-label">{field.label}</span>
										{#if i === 0}
											<input
												class="basic-input"
												type={field.type}
												name={`${field.name}-edit`}
												required={field.required}
												autocomplete={field.autocomplete as never}
												placeholder={field.placeholder ?? ''}
												bind:value={basicInfo[field.name]}
												bind:this={activeInputEl as HTMLInputElement}
											/>
										{:else}
											<input
												class="basic-input"
												type={field.type}
												name={`${field.name}-edit`}
												required={field.required}
												autocomplete={field.autocomplete as never}
												placeholder={field.placeholder ?? ''}
												bind:value={basicInfo[field.name]}
											/>
										{/if}
									</label>
								{/each}
							</div>
						</div>
					{:else if isQuestionStep}
						<label class="field">
							<span class="question">{QUESTIONS[currentQuestionIndex]}</span>
							<textarea
								class="answer"
								rows="3"
								name={`q${currentQuestionIndex}-edit`}
								bind:value={answers[currentQuestionIndex]}
								bind:this={activeInputEl as HTMLTextAreaElement}
								onkeydown={onKeydown}
								placeholder="Take your time."
							></textarea>
						</label>
					{:else}
						<label class="field">
							<span class="question">Where can we reach you?</span>
							<input
								class="answer answer-email"
								type="email"
								name="email-edit"
								bind:value={email}
								bind:this={activeInputEl as HTMLInputElement}
								onkeydown={onKeydown}
								required
								autocomplete="email"
								placeholder="hello@example.com"
							/>
						</label>
					{/if}
				</div>

				{#if form?.invalidEmail}
					<p class="error" role="alert">Please enter a valid email so we can reach you.</p>
				{:else if form?.incomplete}
					<p class="error" role="alert">A few answers are missing. Please scroll back and complete them.</p>
				{:else if form?.serverError}
					<p class="error" role="alert">Something went wrong on our end. Please try again in a moment.</p>
				{/if}

				<div class="controls">
					<button
						type="button"
						class="control control-back"
						onclick={back}
						disabled={step === 0 || transitioning || submitting}
						aria-label="Previous question"
					>
						Back
					</button>
					<button
						type="button"
						class="control control-next"
						onclick={next}
						disabled={!canAdvance || transitioning || submitting}
					>
						{#if submitting}
							Submitting
						{:else if isEmailStep}
							Submit application
						{:else}
							Continue
						{/if}
					</button>
				</div>
			</form>
		{/if}
	</section>
</main>

<style>
	.page {
		display: flex;
		flex-direction: column;
		padding: var(--space-3) var(--gutter-mobile) var(--space-9);
		background: var(--color-bg);
	}

	.page-meta {
		display: flex;
		justify-content: flex-end;
		max-width: var(--container-narrow);
		margin-inline: auto;
		width: 100%;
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

	.progress {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.progress-sep {
		opacity: 0.5;
		margin-inline: var(--space-1);
	}

	.content {
		flex: 1;
		max-width: var(--container-narrow);
		margin-inline: auto;
		width: 100%;
		padding-top: var(--space-8);
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.intro-eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.intro-title {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2.25rem, 5vw, 3.5rem);
		line-height: 1.05;
		letter-spacing: -0.015em;
		color: var(--color-text);
	}

	.intro-title em {
		font-style: italic;
	}

	.intro {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text);
		max-width: 60ch;
		margin-bottom: var(--space-7);
	}

	.form {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	.step {
		min-height: 180px;
		transition:
			opacity var(--duration-base) var(--ease-standard),
			transform var(--duration-base) var(--ease-standard);
	}

	.step.is-out {
		opacity: 0;
		transform: translateY(-6px);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.basic-info {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	.step-title {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(1.5rem, 3vw, 2.25rem);
		line-height: 1.2;
		letter-spacing: -0.01em;
		color: var(--color-text);
	}

	.step-title em {
		font-style: italic;
	}

	.basic-fields {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-5);
	}

	.basic-field {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.basic-label {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.basic-input {
		width: 100%;
		min-height: 48px;
		padding: var(--space-3) 0;
		font-family: var(--font-body);
		font-size: var(--text-base);
		font-weight: 300;
		color: var(--color-text);
		border-bottom: 1px solid var(--color-rule);
		transition: border-color var(--duration-fast) var(--ease-standard);
	}

	.basic-input::placeholder {
		color: var(--color-smoke);
		font-weight: 300;
	}

	.basic-input:focus-visible {
		outline: none;
		box-shadow: none;
		border-bottom-color: var(--color-text);
	}

	@media (min-width: 768px) {
		.basic-fields {
			grid-template-columns: 1fr 1fr;
			gap: var(--space-5) var(--space-7);
		}

		/* Single-column rows: socials (full width), website (full width), referrer (full width) */
		.basic-field:nth-child(3),
		.basic-field:nth-child(6),
		.basic-field:nth-child(7) {
			grid-column: 1 / -1;
		}
	}

	.question {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 400;
		font-size: clamp(1.5rem, 3vw, 2.25rem);
		line-height: 1.2;
		letter-spacing: -0.01em;
		color: var(--color-text);
		max-width: 28ch;
	}

	.answer {
		width: 100%;
		min-height: 64px;
		padding: var(--space-3) 0;
		font-family: var(--font-body);
		font-size: var(--text-base);
		font-weight: 300;
		line-height: var(--leading-body);
		color: var(--color-text);
		border-bottom: 1px solid var(--color-rule);
		resize: vertical;
		transition: border-color var(--duration-fast) var(--ease-standard);
	}

	.answer::placeholder {
		color: var(--color-smoke);
		font-weight: 300;
	}

	.answer:focus-visible {
		outline: none;
		box-shadow: none;
		border-bottom-color: var(--color-text);
	}

	.answer-email {
		min-height: 48px;
	}

	.error {
		font-family: var(--font-body);
		font-size: var(--text-sm);
		color: var(--color-olive);
	}

	.controls {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: var(--space-5);
		border-top: 1px solid var(--color-rule);
	}

	.control {
		display: inline-flex;
		align-items: center;
		min-height: var(--height-md);
		padding: var(--space-3) var(--space-2);
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text);
		border-bottom: 1px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard),
			letter-spacing var(--duration-base) var(--ease-standard);
	}

	.control-back {
		color: var(--color-text-muted);
	}

	.control-back:hover:not(:disabled) {
		color: var(--color-text);
	}

	.control-next {
		border-bottom-color: var(--color-text);
	}

	.control-next:hover:not(:disabled) {
		color: var(--color-olive);
		border-bottom-color: var(--color-olive);
		letter-spacing: 0.2em;
	}

	.control:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	.control:disabled {
		opacity: 0.35;
		cursor: not-allowed;
	}

	/* Success state */
	.success {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		max-width: 48ch;
	}

	.success-eyebrow {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.success-headline {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2rem, 4.5vw, 3rem);
		line-height: 1.1;
		letter-spacing: -0.015em;
		color: var(--color-text);
	}

	.success-headline em {
		font-style: italic;
	}

	.success-body {
		font-family: var(--font-body);
		font-size: var(--text-base);
		line-height: var(--leading-body);
		color: var(--color-text);
	}

	.success-foot {
		margin-top: var(--space-5);
	}

	/* Tablet */
	@media (min-width: 768px) {
		.page {
			padding: var(--space-4) var(--gutter-tablet) var(--space-10);
		}

		.content {
			padding-top: var(--space-9);
		}

		.intro {
			margin-bottom: var(--space-8);
		}

		.step {
			min-height: 220px;
		}
	}

	@media (min-width: 1200px) {
		.page {
			padding-inline: var(--gutter-desktop);
		}
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.step {
			transition: none;
		}
	}
</style>
