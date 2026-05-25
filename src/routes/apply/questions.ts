export const QUESTIONS: readonly string[] = [
	'What kind of conversations energize you most?',
	'What do you value in the rooms you choose to enter?',
	'What makes someone unforgettable to you?',
	'What are you currently building, exploring, or becoming?',
	'What draws you to The Invitation Asia?',
	'What type of people do you naturally connect well with?',
	'Tell us something about yourself that cannot be understood through your resume or social media.',
	'How do you hope people feel after meeting you?'
] as const;

export type BasicInfo = {
	fullName: string;
	preferredName: string;
	socials: string;
	location: string;
	occupation: string;
	website: string;
	referrer: string;
};

export const BASIC_INFO_FIELDS: ReadonlyArray<{
	name: keyof BasicInfo;
	label: string;
	type: 'text' | 'url';
	required: boolean;
	autocomplete?: string;
	placeholder?: string;
}> = [
	{ name: 'fullName', label: 'Full name', type: 'text', required: true, autocomplete: 'name' },
	{
		name: 'preferredName',
		label: 'Preferred name',
		type: 'text',
		required: false,
		autocomplete: 'nickname'
	},
	{
		name: 'socials',
		label: 'Instagram or LinkedIn',
		type: 'text',
		required: true,
		placeholder: '@yourhandle or linkedin.com/in/you'
	},
	{
		name: 'location',
		label: 'City and country',
		type: 'text',
		required: true,
		autocomplete: 'address-level2',
		placeholder: 'Da Nang, Vietnam'
	},
	{
		name: 'occupation',
		label: 'Occupation or industry',
		type: 'text',
		required: true,
		autocomplete: 'organization-title'
	},
	{
		name: 'website',
		label: 'Website or portfolio (optional)',
		type: 'url',
		required: false,
		autocomplete: 'url',
		placeholder: 'https://'
	},
	{
		name: 'referrer',
		label: 'Who referred you? (optional)',
		type: 'text',
		required: false
	}
];
