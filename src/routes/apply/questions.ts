export const QUESTIONS: readonly string[] = [
	'What are you currently building, exploring, or becoming?',
	'What idea, question, or topic has been occupying your mind recently?',
	'What do you value in the rooms you choose to enter?',
	'What kind of conversations energize you most?',
	'What type of people do you naturally connect well with?',
	'What makes someone unforgettable to you?',
	'How do you hope people feel after meeting you?',
	'What draws you to The Invitation Asia?',
	'Tell us something about yourself that cannot be understood through your resume or social media.',
	'Is there anything else we should know, or do you have questions for us?'
] as const;

export type BasicInfo = {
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

export const BASIC_INFO_FIELDS: ReadonlyArray<{
	name: keyof BasicInfo;
	label: string;
	type: 'text' | 'url' | 'date';
	required: boolean;
	autocomplete?: string;
	placeholder?: string;
}> = [
	{ name: 'fullName', label: 'Full name', type: 'text', required: true, autocomplete: 'name' },
	{ name: 'preferredName', label: 'Preferred name', type: 'text', required: false, autocomplete: 'nickname' },
	{ name: 'dob', label: 'Date of birth', type: 'date', required: true },
	{ name: 'city', label: 'What city are you based in right now?', type: 'text', required: true, autocomplete: 'address-level2', placeholder: 'Da Nang, Vietnam' },
	{ name: 'contact', label: 'WhatsApp or Zalo', type: 'text', required: true, placeholder: '+84 912 345 678' },
	{ name: 'company', label: 'Company or Organization', type: 'text', required: true, autocomplete: 'organization' },
	{ name: 'role', label: 'Position / Role', type: 'text', required: true, autocomplete: 'organization-title' },
	{ name: 'website', label: 'Website or Portfolio', type: 'url', required: false, autocomplete: 'url', placeholder: 'https://' },
	{ name: 'linkedin', label: 'LinkedIn', type: 'text', required: false, placeholder: 'linkedin.com/in/you' },
	{ name: 'facebook', label: 'Facebook', type: 'text', required: false, placeholder: 'facebook.com/you' },
	{ name: 'instagram', label: 'Instagram', type: 'text', required: false, placeholder: '@yourhandle' },
	{ name: 'referrer', label: 'Who referred you? (optional)', type: 'text', required: false }
];
