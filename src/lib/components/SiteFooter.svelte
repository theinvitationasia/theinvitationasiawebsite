<script lang="ts">
	import { t } from '$lib/i18n/store';
	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="inner">
		<a class="wordmark" href="/">
			<img src="/images/TIA_Black.svg" alt={$t.nav.brand} class="wordmark-logo" />
			<span class="wordmark-text">{$t.nav.brand}</span>
		</a>

		<nav aria-label="Footer">
			<ul class="links">
				<li><a class="link" href="/apply">{$t.nav.apply}</a></li>
				<li><a class="link" href="/waitlist">{$t.nav.waitlist}</a></li>
				<li><a class="link" href="/faq">{$t.nav.questions}</a></li>
			</ul>
		</nav>

		<ul class="social-links" aria-label="Social media">
			<li>
				<a class="social-link" href="https://www.facebook.com/profile.php?id=61590163395049" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
					<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
					</svg>
				</a>
			</li>
			<li>
				<a class="social-link" href="https://www.instagram.com/theinvitationasia/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
					<svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
						<circle cx="12" cy="12" r="4"/>
						<circle cx="17.5" cy="6.5" r="0.01" fill="currentColor" stroke="currentColor" stroke-width="2"/>
					</svg>
				</a>
			</li>
		</ul>

		<p class="colophon">
			<span class="colophon-line">{$t.footer.subline}</span>
			<span class="colophon-line">{$t.footer.copyright(year)}</span>
			<a
				class="colophon-line colophon-credit"
				href="https://sonder-digital.com"
				target="_blank"
				rel="noopener noreferrer"
			>Designed by Sonder Digital</a>
		</p>
	</div>
</footer>

<style>
	.site-footer {
		padding: var(--space-9) var(--gutter-mobile) var(--space-7);
		background: var(--color-bg);
		border-top: 1px solid var(--color-rule);
	}

	.inner {
		max-width: var(--container-max);
		margin-inline: auto;
		display: flex;
		flex-direction: column;
		gap: var(--space-7);
		align-items: center;
		text-align: center;
	}

	.wordmark {
		display: inline-flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-2);
		min-height: var(--height-md);
		padding-block: var(--space-2);
	}

	.wordmark-logo {
		width: 28px;
		height: 28px;
		object-fit: contain;
	}

	.wordmark-text {
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
	}

	.wordmark:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	.links {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-3);
	}

	.link {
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
			border-color var(--duration-fast) var(--ease-standard);
	}

	.link:hover {
		color: var(--color-olive);
		border-bottom-color: var(--color-olive);
	}

	.link:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	.colophon {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		font-family: var(--font-wordmark);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-label);
		color: var(--color-text-muted);
		max-width: none;
	}

	.colophon-line {
		display: block;
	}

	.social-links {
		display: flex;
		align-items: center;
		gap: var(--space-5);
	}

	.social-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		color: var(--color-text-muted);
		transition: color var(--duration-fast) var(--ease-standard);
	}

	.social-link:hover {
		color: var(--color-text);
	}

	.social-link:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
		border-radius: 4px;
	}

	.social-icon {
		width: 18px;
		height: 18px;
	}

	.colophon-credit {
		color: var(--color-text-muted);
		border-bottom: 1px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.colophon-credit:hover {
		color: var(--color-text);
		border-bottom-color: var(--color-text-muted);
	}

	.colophon-credit:focus-visible {
		outline: none;
		box-shadow: var(--focus-ring);
	}

	@media (min-width: 768px) {
		.site-footer {
			padding: var(--space-9) var(--gutter-tablet) var(--space-8);
		}

		.inner {
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
			text-align: left;
			gap: var(--space-5);
		}

		.wordmark {
			flex-direction: row;
			align-items: center;
			gap: var(--space-3);
		}

		.links {
			flex-direction: row;
			gap: var(--space-7);
		}

		.colophon {
			align-items: flex-end;
			text-align: right;
		}
	}

	@media (min-width: 1200px) {
		.site-footer {
			padding-inline: var(--gutter-desktop);
		}
	}
</style>
