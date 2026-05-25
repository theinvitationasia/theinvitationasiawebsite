import { Resend } from 'resend';
import { env } from '$env/dynamic/private';

type WaitlistPayload = {
	email: string;
};

type BasicInfo = {
	fullName: string;
	preferredName: string;
	socials: string;
	location: string;
	occupation: string;
	website: string;
	referrer: string;
};

type ApplicationPayload = {
	email: string;
	basicInfo: BasicInfo;
	answers: Array<{ question: string; answer: string }>;
};

type SendArgs =
	| { type: 'waitlist'; payload: WaitlistPayload }
	| { type: 'application'; payload: ApplicationPayload };

const FROM_DEFAULT = 'TIA Applications <hello@theinvitationasia.com>';

export async function sendApplicationEmail(args: SendArgs): Promise<{ ok: true }> {
	const apiKey = env.RESEND_API_KEY;
	const to = env.TO_EMAIL ?? 'hello@theinvitationasia.com';
	const from = env.RESEND_FROM ?? FROM_DEFAULT;

	const subject =
		args.type === 'waitlist'
			? 'New waitlist signup'
			: `New application from ${args.payload.basicInfo.fullName || args.payload.email}`;

	const body = formatBody(args);

	// Fire Slack notification in parallel; we never want it to block the user response.
	notifySlack(args, subject).catch((err) =>
		console.error('[TIA] Slack notify failed (non-fatal):', err)
	);

	if (!apiKey) {
		console.log('[TIA] RESEND_API_KEY not set, logging submission instead.');
		console.log('[TIA] To:', to);
		console.log('[TIA] Subject:', subject);
		console.log('[TIA] Body:\n' + body);
		return { ok: true };
	}

	const resend = new Resend(apiKey);
	const result = await resend.emails.send({
		from,
		to: [to],
		subject,
		text: body,
		replyTo: args.payload.email
	});

	if (result.error) {
		console.error('[TIA] Resend error', result.error);
		throw new Error('Email send failed');
	}

	return { ok: true };
}

async function notifySlack(args: SendArgs, subject: string): Promise<void> {
	const webhook = env.SLACK_WEBHOOK_URL;
	if (!webhook) return;

	const blocks =
		args.type === 'waitlist'
			? buildWaitlistBlocks(args.payload, subject)
			: buildApplicationBlocks(args.payload, subject);

	const response = await fetch(webhook, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ text: subject, blocks })
	});

	if (!response.ok) {
		const text = await response.text().catch(() => '<unreadable>');
		throw new Error(`Slack webhook returned ${response.status}: ${text}`);
	}
}

function buildWaitlistBlocks(payload: WaitlistPayload, subject: string) {
	return [
		{ type: 'header', text: { type: 'plain_text', text: subject, emoji: false } },
		{
			type: 'section',
			fields: [
				{ type: 'mrkdwn', text: `*Email*\n${payload.email}` },
				{ type: 'mrkdwn', text: `*Submitted*\n${new Date().toISOString()}` }
			]
		}
	];
}

function buildApplicationBlocks(payload: ApplicationPayload, subject: string) {
	const { basicInfo, email, answers } = payload;
	const blocks: Array<Record<string, unknown>> = [
		{ type: 'header', text: { type: 'plain_text', text: subject, emoji: false } },
		{
			type: 'section',
			fields: [
				{ type: 'mrkdwn', text: `*Full name*\n${basicInfo.fullName}` },
				{ type: 'mrkdwn', text: `*Preferred name*\n${basicInfo.preferredName || '_(none)_'}` },
				{ type: 'mrkdwn', text: `*Email*\n${email}` },
				{ type: 'mrkdwn', text: `*Location*\n${basicInfo.location}` },
				{ type: 'mrkdwn', text: `*Occupation*\n${basicInfo.occupation}` },
				{ type: 'mrkdwn', text: `*Socials*\n${basicInfo.socials}` }
			]
		}
	];

	if (basicInfo.website || basicInfo.referrer) {
		blocks.push({
			type: 'section',
			fields: [
				{ type: 'mrkdwn', text: `*Website*\n${basicInfo.website || '_(none)_'}` },
				{ type: 'mrkdwn', text: `*Referrer*\n${basicInfo.referrer || '_(none)_'}` }
			]
		});
	}

	blocks.push({ type: 'divider' });

	for (const { question, answer } of answers) {
		blocks.push({
			type: 'section',
			text: { type: 'mrkdwn', text: `*${question}*\n${answer}` }
		});
	}

	return blocks;
}

function formatBody(args: SendArgs): string {
	if (args.type === 'waitlist') {
		return `New waitlist signup\n\nEmail: ${args.payload.email}\nSubmitted: ${new Date().toISOString()}\n`;
	}

	const { email, basicInfo, answers } = args.payload;
	const lines = [
		'New application',
		'',
		`Submitted: ${new Date().toISOString()}`,
		'',
		'Basic information:',
		`  Full name: ${basicInfo.fullName}`,
		`  Preferred name: ${basicInfo.preferredName || '(none)'}`,
		`  Email: ${email}`,
		`  Socials: ${basicInfo.socials}`,
		`  Location: ${basicInfo.location}`,
		`  Occupation: ${basicInfo.occupation}`,
		`  Website: ${basicInfo.website || '(none)'}`,
		`  Referrer: ${basicInfo.referrer || '(none)'}`,
		'',
		'Answers:',
		''
	];
	for (const { question, answer } of answers) {
		lines.push(`Q: ${question}`);
		lines.push(`A: ${answer}`);
		lines.push('');
	}
	return lines.join('\n');
}
