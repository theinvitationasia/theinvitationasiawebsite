import { Resend } from 'resend';
import { env } from '$env/dynamic/private';

type WaitlistPayload = {
	email: string;
	name?: string;
};

type BasicInfo = {
	fullName: string;
	preferredName: string;
	dob: string;
	city: string;
	contact: string;
	company: string;
	role: string;
	website: string;
	linkedin: string;
	facebook: string;
	instagram: string;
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
const SITE = 'https://www.theinvitationasia.com';
const LOGO = `${SITE}/brand/tia-mark-black.png`;

// Brand colours (matches tokens.css, resolved for email clients)
const C = {
	bone: '#f5f2eb',
	obsidian: '#0b0b0b',
	olive: '#4a5244',
	smoke: '#a7a29b',
	rule: 'rgba(11,11,11,0.18)',
	mutedText: '#4f4c47'
};

export async function sendApplicationEmail(args: SendArgs): Promise<{ ok: true }> {
	const apiKey = env.RESEND_API_KEY;
	const to = env.TO_EMAIL ?? 'hello@theinvitationasia.com';
	const from = env.RESEND_FROM ?? FROM_DEFAULT;

	const subject =
		args.type === 'waitlist'
			? 'New waitlist signup'
			: `New application from ${args.payload.basicInfo.fullName || args.payload.email}`;

	const html = buildHtml(args);
	const text = formatBody(args);

	// Fire Slack notify non-blocking
	notifySlack(args, subject).catch((err) =>
		console.error('[TIA] Slack notify failed (non-fatal):', err)
	);

	if (!apiKey) {
		console.log('[TIA] RESEND_API_KEY not set, logging submission instead.');
		console.log('[TIA] To:', to);
		console.log('[TIA] Subject:', subject);
		console.log('[TIA] Body:\n' + text);
		return { ok: true };
	}

	const resend = new Resend(apiKey);

	// Send internal notification and applicant confirmation in parallel.
	const [result] = await Promise.all([
		resend.emails.send({
			from,
			to: [to],
			subject,
			html,
			text,
			replyTo: args.payload.email
		}),
		args.type === 'application'
			? sendApplicationConfirmation(resend, from, args.payload).catch((err) =>
					console.error('[TIA] Confirmation email failed (non-fatal):', err)
				)
			: sendWaitlistConfirmation(resend, from, args.payload).catch((err) =>
					console.error('[TIA] Waitlist confirmation email failed (non-fatal):', err)
				)
	]);

	if (result.error) {
		console.error('[TIA] Resend error', result.error);
		throw new Error('Email send failed');
	}

	return { ok: true };
}

async function sendApplicationConfirmation(resend: Resend, from: string, payload: ApplicationPayload): Promise<void> {
	const firstName = payload.basicInfo.preferredName || payload.basicInfo.fullName.split(' ')[0];

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Invitation Asia</title>
</head>
<body style="margin:0;padding:0;background-color:${C.bone};font-family:Georgia,'Times New Roman',serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bone};">
  <tr>
    <td align="center" style="padding:40px 16px 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">

        <!-- Logo -->
        <tr>
          <td style="padding-bottom:48px;border-bottom:1px solid ${C.rule};">
            <a href="${SITE}" style="display:inline-block;text-decoration:none;">
              <img src="${LOGO}" width="36" height="36" alt="The Invitation Asia" style="display:block;width:36px;height:36px;" />
            </a>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:52px 0 48px;">
            <p style="margin:0 0 32px;font-family:Georgia,'Times New Roman',serif;font-size:13px;font-style:italic;letter-spacing:0.01em;color:${C.smoke};">Dear ${escHtml(firstName)},</p>
            <h1 style="margin:0 0 28px;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:400;line-height:1.2;letter-spacing:-0.015em;color:${C.obsidian};">Your consideration<br><em>has been received.</em></h1>
            <p style="margin:0 0 20px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:15px;font-weight:300;line-height:1.7;color:${C.mutedText};">We read every application with care. Attendance is intentionally limited, and selection is made with room chemistry in mind: industries, backgrounds, perspectives, and personalities that make for genuinely memorable conversation.</p>
            <p style="margin:0 0 20px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:15px;font-weight:300;line-height:1.7;color:${C.mutedText};">Applications are reviewed on a rolling basis. Selected guests receive a personal message with all event details. If you do not hear from us, we hope to consider you for a future gathering.</p>
            <p style="margin:40px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:15px;font-weight:400;font-style:italic;line-height:1.6;color:${C.obsidian};">Until then,<br>The Invitation Asia</p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:24px 0 48px;border-top:1px solid ${C.rule};">
            <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:${C.smoke};">
              <a href="${SITE}" style="color:${C.smoke};text-decoration:none;">${SITE.replace('https://', '')}</a>
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

	const text = `Dear ${firstName},\n\nYour consideration has been received.\n\nWe read every application with care. Attendance is intentionally limited, and selection is made with room chemistry in mind: industries, backgrounds, perspectives, and personalities that make for genuinely memorable conversation.\n\nApplications are reviewed on a rolling basis. Selected guests receive a personal message with all event details. If you do not hear from us, we hope to consider you for a future gathering.\n\nUntil then,\nThe Invitation Asia\n\n${SITE}`;

	await resend.emails.send({
		from,
		to: [payload.email],
		subject: 'Your application, The Invitation Asia',
		html,
		text
	});
}

async function sendWaitlistConfirmation(resend: Resend, from: string, payload: WaitlistPayload): Promise<void> {
	const firstName = payload.name?.trim().split(' ')[0] || '';
	const greeting = firstName
		? `<p style="margin:0 0 32px;font-family:Georgia,'Times New Roman',serif;font-size:13px;font-style:italic;letter-spacing:0.01em;color:${C.smoke};">Dear ${escHtml(firstName)},</p>`
		: '';

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Invitation Asia</title>
</head>
<body style="margin:0;padding:0;background-color:${C.bone};font-family:Georgia,'Times New Roman',serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bone};">
  <tr>
    <td align="center" style="padding:40px 16px 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">

        <!-- Logo -->
        <tr>
          <td style="padding-bottom:48px;border-bottom:1px solid ${C.rule};">
            <a href="${SITE}" style="display:inline-block;text-decoration:none;">
              <img src="${LOGO}" width="36" height="36" alt="The Invitation Asia" style="display:block;width:36px;height:36px;" />
            </a>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:52px 0 48px;">
            ${greeting}
            <h1 style="margin:0 0 28px;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:400;line-height:1.2;letter-spacing:-0.015em;color:${C.obsidian};">You are<br><em>on the list.</em></h1>
            <p style="margin:0 0 20px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:15px;font-weight:300;line-height:1.7;color:${C.mutedText};">Thank you for your interest in The Invitation Asia. You will be among the first to hear when our next gathering opens, and will receive early consideration for future experiences across Asia.</p>
            <p style="margin:0 0 20px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:15px;font-weight:300;line-height:1.7;color:${C.mutedText};">In the meantime, if you feel ready to apply for the current gathering, you are welcome to submit consideration at the link below.</p>
            <p style="margin:32px 0 0;">
              <a href="${SITE}/apply" style="font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;font-weight:400;letter-spacing:0.1em;text-transform:uppercase;color:${C.obsidian};border-bottom:1px solid ${C.obsidian};padding-bottom:2px;text-decoration:none;">Request Consideration</a>
            </p>
            <p style="margin:40px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:15px;font-weight:400;font-style:italic;line-height:1.6;color:${C.obsidian};">Until then,<br>The Invitation Asia</p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:24px 0 48px;border-top:1px solid ${C.rule};">
            <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:${C.smoke};">
              <a href="${SITE}" style="color:${C.smoke};text-decoration:none;">${SITE.replace('https://', '')}</a>
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

	const text = `You are on the list.\n\nThank you for your interest in The Invitation Asia. You will be among the first to hear when our next gathering opens, and will receive early consideration for future experiences across Asia.\n\nIn the meantime, if you feel ready to apply for the current gathering, you are welcome to submit consideration at ${SITE}/apply.\n\nUntil then,\nThe Invitation Asia\n\n${SITE}`;

	await resend.emails.send({
		from,
		to: [payload.email],
		subject: 'You are on the list, The Invitation Asia',
		html,
		text
	});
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
				{ type: 'mrkdwn', text: `*DOB*\n${basicInfo.dob}` },
				{ type: 'mrkdwn', text: `*City*\n${basicInfo.city}` },
				{ type: 'mrkdwn', text: `*Contact*\n${basicInfo.contact}` },
				{ type: 'mrkdwn', text: `*Company*\n${basicInfo.company}` },
				{ type: 'mrkdwn', text: `*Role*\n${basicInfo.role}` }
			]
		}
	];

	const socials = [
		basicInfo.website && `Website: ${basicInfo.website}`,
		basicInfo.linkedin && `LinkedIn: ${basicInfo.linkedin}`,
		basicInfo.facebook && `Facebook: ${basicInfo.facebook}`,
		basicInfo.instagram && `Instagram: ${basicInfo.instagram}`,
		basicInfo.referrer && `Referred by: ${basicInfo.referrer}`
	].filter(Boolean).join('\n') || '_(none)_';

	blocks.push({
		type: 'section',
		text: { type: 'mrkdwn', text: `*Links and referral*\n${socials}` }
	});

	blocks.push({ type: 'divider' });

	for (const { question, answer } of answers) {
		if (answer) {
			blocks.push({
				type: 'section',
				text: { type: 'mrkdwn', text: `*${question}*\n${answer}` }
			});
		}
	}

	return blocks;
}

function buildHtml(args: SendArgs): string {
	const isWaitlist = args.type === 'waitlist';
	const submitted = new Date().toLocaleString('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		timeZone: 'Asia/Ho_Chi_Minh',
		timeZoneName: 'short'
	});

	const bodyContent = isWaitlist
		? buildWaitlistHtmlBody(args.payload as WaitlistPayload, submitted)
		: buildApplicationHtmlBody(args.payload as ApplicationPayload, submitted);

	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Invitation Asia</title>
</head>
<body style="margin:0;padding:0;background-color:${C.bone};font-family:Georgia,'Times New Roman',serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bone};">
  <tr>
    <td align="center" style="padding:40px 16px 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">

        <!-- Logo header -->
        <tr>
          <td style="padding-bottom:32px;border-bottom:1px solid ${C.rule};">
            <a href="${SITE}" style="display:inline-block;text-decoration:none;">
              <img src="${LOGO}" width="36" height="36" alt="The Invitation Asia" style="display:block;width:36px;height:36px;" />
            </a>
          </td>
        </tr>

        <!-- Body -->
        ${bodyContent}

        <!-- Footer -->
        <tr>
          <td style="padding:32px 0 48px;border-top:1px solid ${C.rule};">
            <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:${C.smoke};">
              The Invitation Asia &nbsp;&middot;&nbsp; <a href="${SITE}" style="color:${C.smoke};text-decoration:none;">${SITE.replace('https://', '')}</a>
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function buildWaitlistHtmlBody(payload: WaitlistPayload, submitted: string): string {
	return `
    <tr>
      <td style="padding:36px 0 28px;">
        <p style="margin:0 0 8px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:${C.smoke};">Waitlist</p>
        <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:400;line-height:1.2;letter-spacing:-0.01em;color:${C.obsidian};">New signup</h1>
      </td>
    </tr>
    <tr>
      <td style="padding-bottom:32px;">
        ${htmlField('Email', escHtml(payload.email))}
        ${htmlField('Submitted', submitted)}
      </td>
    </tr>`;
}

function buildApplicationHtmlBody(payload: ApplicationPayload, submitted: string): string {
	const { basicInfo, email, answers } = payload;

	const infoRows = [
		htmlFieldRow('Full name', basicInfo.fullName, 'Preferred name', basicInfo.preferredName || 'None'),
		htmlFieldRow('Email', email, 'Date of birth', basicInfo.dob),
		htmlFieldRow('City', basicInfo.city, 'WhatsApp / Zalo', basicInfo.contact),
		htmlFieldRow('Company', basicInfo.company, 'Role', basicInfo.role),
		htmlFieldRow('Website', basicInfo.website || 'None', 'LinkedIn', basicInfo.linkedin || 'None'),
		htmlFieldRow('Facebook', basicInfo.facebook || 'None', 'Instagram', basicInfo.instagram || 'None'),
		htmlFieldRow('Referred by', basicInfo.referrer || 'None', 'Submitted', submitted),
	].join('');

	const answerRows = answers
		.filter(({ answer }) => answer)
		.map(({ question, answer }) => `
    <tr>
      <td style="padding:24px 0;border-bottom:1px solid ${C.rule};">
        <p style="margin:0 0 10px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:${C.smoke};">${escHtml(question)}</p>
        <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:16px;font-weight:400;line-height:1.6;color:${C.obsidian};">${escHtml(answer)}</p>
      </td>
    </tr>`).join('');

	return `
    <tr>
      <td style="padding:36px 0 28px;">
        <p style="margin:0 0 8px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:${C.smoke};">Application &nbsp;&middot;&nbsp; ${submitted}</p>
        <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:400;line-height:1.2;letter-spacing:-0.01em;color:${C.obsidian};">${escHtml(basicInfo.fullName)}</h1>
      </td>
    </tr>

    <!-- Basic info grid -->
    <tr>
      <td style="padding-bottom:8px;border-bottom:1px solid ${C.rule};">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${infoRows}
        </table>
      </td>
    </tr>

    <!-- Answers -->
    <tr>
      <td>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${answerRows}
        </table>
      </td>
    </tr>`;
}

function htmlField(label: string, value: string): string {
	return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
    <tr>
      <td>
        <p style="margin:0 0 4px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:${C.smoke};">${escHtml(label)}</p>
        <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:15px;font-weight:300;color:${C.obsidian};">${value}</p>
      </td>
    </tr>
  </table>`;
}

function htmlFieldRow(label1: string, value1: string, label2: string, value2: string): string {
	return `
  <tr>
    <td style="width:50%;padding:16px 24px 16px 0;border-bottom:1px solid ${C.rule};vertical-align:top;">
      <p style="margin:0 0 4px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:${C.smoke};">${escHtml(label1)}</p>
      <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:300;line-height:1.5;color:${C.obsidian};">${escHtml(value1)}</p>
    </td>
    <td style="width:50%;padding:16px 0 16px 0;border-bottom:1px solid ${C.rule};vertical-align:top;">
      <p style="margin:0 0 4px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:${C.smoke};">${escHtml(label2)}</p>
      <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:300;line-height:1.5;color:${C.obsidian};">${escHtml(value2)}</p>
    </td>
  </tr>`;
}

function escHtml(str: string): string {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/\n/g, '<br>');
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
		`  DOB: ${basicInfo.dob}`,
		`  City: ${basicInfo.city}`,
		`  Contact: ${basicInfo.contact}`,
		`  Company: ${basicInfo.company}`,
		`  Role: ${basicInfo.role}`,
		`  Website: ${basicInfo.website || '(none)'}`,
		`  LinkedIn: ${basicInfo.linkedin || '(none)'}`,
		`  Facebook: ${basicInfo.facebook || '(none)'}`,
		`  Instagram: ${basicInfo.instagram || '(none)'}`,
		`  Referrer: ${basicInfo.referrer || '(none)'}`,
		'',
		'Answers:',
		''
	];
	for (const { question, answer } of answers) {
		if (answer) {
			lines.push(`Q: ${question}`);
			lines.push(`A: ${answer}`);
			lines.push('');
		}
	}
	return lines.join('\n');
}
