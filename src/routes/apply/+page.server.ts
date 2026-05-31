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
			dob: String(data.get('dob') ?? '').trim(),
			city: String(data.get('city') ?? '').trim(),
			contact: String(data.get('contact') ?? '').trim(),
			company: String(data.get('company') ?? '').trim(),
			role: String(data.get('role') ?? '').trim(),
			website: String(data.get('website') ?? '').trim(),
			linkedin: String(data.get('linkedin') ?? '').trim(),
			facebook: String(data.get('facebook') ?? '').trim(),
			instagram: String(data.get('instagram') ?? '').trim(),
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

		// Last question (anything else) is optional — only require the first 9
		if (answers.slice(0, 9).some((a) => !a.answer)) {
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
