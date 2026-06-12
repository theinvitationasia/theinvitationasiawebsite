import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { sendApplicationEmail } from '$lib/server/resend';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const email = String(data.get('email') ?? '').trim();
		const name = String(data.get('name') ?? '').trim();

		if (!email || !EMAIL_RE.test(email)) {
			return fail(400, { email, invalid: true });
		}

		try {
			await sendApplicationEmail({ type: 'waitlist', payload: { email, name } });
		} catch (err) {
			console.error('[TIA] Waitlist submit failed', err);
			return fail(500, { email, serverError: true });
		}

		return { success: true };
	}
};
