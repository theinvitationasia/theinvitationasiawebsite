<script lang="ts">
	import { locale } from '$lib/i18n/store';
	import type { Locale } from '$lib/i18n/translations';

	function toggle() {
		locale.update((l) => (l === 'en' ? 'vi' : 'en'));
	}

	function setLocale(l: Locale) {
		locale.set(l);
	}
</script>

<div class="lang-toggle" aria-label="Language selection">
	<button
		class="lang-btn"
		class:active={$locale === 'en'}
		onclick={() => setLocale('en')}
		aria-pressed={$locale === 'en'}
		lang="en"
	>
		EN
	</button>
	<span class="lang-sep" aria-hidden="true">/</span>
	<button
		class="lang-btn"
		class:active={$locale === 'vi'}
		onclick={() => setLocale('vi')}
		aria-pressed={$locale === 'vi'}
		lang="vi"
	>
		VI
	</button>
</div>

<style>
	.lang-toggle {
		position: fixed;
		bottom: var(--space-6);
		right: var(--space-6);
		z-index: 100;
		display: flex;
		align-items: center;
		gap: 2px;
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(16px) saturate(1.4);
		-webkit-backdrop-filter: blur(16px) saturate(1.4);
		border: 1px solid rgba(255, 255, 255, 0.12);
		border-radius: 999px;
		padding: 4px 10px;
	}

	.lang-sep {
		font-family: var(--font-wordmark);
		font-size: 10px;
		color: color-mix(in srgb, currentColor 30%, transparent);
		line-height: 1;
		margin-inline: 2px;
	}

	.lang-btn {
		font-family: var(--font-wordmark);
		font-size: 10px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		line-height: 1;
		padding: 4px 2px;
		min-height: 24px;
		color: color-mix(in srgb, var(--color-bone) 45%, transparent);
		transition: color 200ms var(--ease-standard);
	}

	.lang-btn.active {
		color: var(--color-bone);
	}

	.lang-btn:hover:not(.active) {
		color: color-mix(in srgb, var(--color-bone) 70%, transparent);
	}

	.lang-btn:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring-inverse);
	}

	@media (min-width: 768px) {
		.lang-toggle {
			bottom: var(--space-7);
			right: var(--space-7);
		}
	}
</style>
