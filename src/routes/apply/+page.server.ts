import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { sendApplicationEmail } from '$lib/server/resend';
import { QUESTIONS, BASIC_INFO_FIELDS, type BasicInfo } from './questions';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const email = String(data.get('email') ?? '').trim();

		if (!email || !EMAIL_RE.test(email)) {
			return fail(400, { invalidEmail: true });
		}

		const basicInfo: BasicInfo = {
			fullName: String(data.get('fullName') ?? '').trim(),
			preferredName: String(data.get('preferredName') ?? '').trim(),
			socials: String(data.get('socials') ?? '').trim(),
			location: String(data.get('location') ?? '').trim(),
			occupation: String(data.get('occupation') ?? '').trim(),
			website: String(data.get('website') ?? '').trim(),
			referrer: String(data.get('referrer') ?? '').trim()
		};

		const missingRequiredBasic = BASIC_INFO_FIELDS.filter((f) => f.required).some(
			(f) => !basicInfo[f.name]
		);
		if (missingRequiredBasic) {
			return fail(400, { incomplete: true });
		}

		const answers = QUESTIONS.map((question, i) => ({
			question,
			answer: String(data.get(`q${i}`) ?? '').trim()
		}));

		if (answers.some((a) => !a.answer)) {
			return fail(400, { incomplete: true });
		}

		try {
			await sendApplicationEmail({
				type: 'application',
				payload: { email, basicInfo, answers }
			});
		} catch (err) {
			console.error('[TIA] Application submit failed', err);
			return fail(500, { serverError: true });
		}

		return { success: true };
	}
};
