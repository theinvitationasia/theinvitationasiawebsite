const SITE = 'https://www.theinvitationasia.com';

const pages = [
	{ path: '/', priority: '1.0', changefreq: 'monthly' },
	{ path: '/apply', priority: '0.9', changefreq: 'monthly' },
	{ path: '/waitlist', priority: '0.7', changefreq: 'monthly' },
	{ path: '/faq', priority: '0.5', changefreq: 'monthly' }
];

export async function GET() {
	const lastmod = new Date().toISOString().split('T')[0];
	const urls = pages
		.map(
			({ path, priority, changefreq }) => `
	<url>
		<loc>${SITE}${path}</loc>
		<lastmod>${lastmod}</lastmod>
		<changefreq>${changefreq}</changefreq>
		<priority>${priority}</priority>
	</url>`
		)
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/0.9">${urls}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'public, max-age=3600'
		}
	});
}
