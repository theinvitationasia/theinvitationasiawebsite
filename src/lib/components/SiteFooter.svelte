<script lang="ts">
	const year = new Date().getFullYear();

	const links = [
		{ href: '/apply', label: 'Apply' },
		{ href: '/waitlist', label: 'Waitlist' },
		{ href: '/faq', label: 'Questions' }
	];
</script>

<footer class="site-footer">
	<div class="inner">
		<a class="wordmark" href="/">
			<span class="wordmark-mark" aria-hidden="true">tiA</span>
			<span class="wordmark-text">The Invitation Asia</span>
		</a>

		<nav aria-label="Footer">
			<ul class="links">
				{#each links as link (link.href)}
					<li>
						<a class="link" href={link.href}>{link.label}</a>
					</li>
				{/each}
			</ul>
		</nav>

		<p class="colophon">
			<span class="colophon-line">Da Nang. 2026.</span>
			<span class="colophon-line">© {year} The Invitation Asia.</span>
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

	.wordmark-mark {
		font-family: var(--font-logo);
		font-size: var(--text-3xl);
		line-height: 1;
		color: var(--color-text);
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
			align-items: baseline;
			gap: var(--space-3);
		}

		.wordmark-mark {
			font-size: var(--text-xl);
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
