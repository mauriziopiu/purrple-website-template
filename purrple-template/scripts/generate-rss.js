// scripts/generate-rss.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Site configuration
const SITE_CONFIG = {
	title: '',
	description: '',
	siteUrl: '',
	author: {
		name: '',
		email: ''
	},
	feedPath: '/rss.xml'
};

// Escape XML special characters
function escapeXml(unsafe) {
	return unsafe
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

// add a leading 0 to a number if it is only one digit
function addLeadingZero(num) {
	num = num.toString();
	while (num.length < 2) num = '0' + num;
	return num;
}

// Builds RFC-822 compliant datestring
// by Salma Alam-Naylor (https://github.com/whitep4nth3r/rfc-822)
function buildRFC822Date(dateString) {
	const dayStrings = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
	const monthStrings = [
		'Jan',
		'Feb',
		'Mar',
		'Apr',
		'May',
		'Jun',
		'Jul',
		'Aug',
		'Sep',
		'Oct',
		'Nov',
		'Dec'
	];

	const timeStamp = Date.parse(dateString);
	const date = new Date(timeStamp);

	const day = dayStrings[date.getDay()];
	const dayNumber = addLeadingZero(date.getDate());
	const month = monthStrings[date.getMonth()];
	const year = date.getFullYear();
	const time = `${addLeadingZero(date.getHours())}:${addLeadingZero(date.getMinutes())}:00`;
	const timezone = date.getTimezoneOffset() === 0 ? 'GMT' : 'BST';

	//Wed, 02 Oct 2002 13:00:00 GMT
	return `${day}, ${dayNumber} ${month} ${year} ${time} ${timezone}`;
}

// Recursively find all +page.svelte files
function findPageFiles(dir, fileList = []) {
	const files = fs.readdirSync(dir);

	files.forEach((file) => {
		const filePath = path.join(dir, file);
		const stat = fs.statSync(filePath);

		if (stat.isDirectory()) {
			findPageFiles(filePath, fileList);
		} else if (file === '+page.svelte') {
			fileList.push(filePath);
		}
	});

	return fileList;
}

// Extract metadata from Svelte file
function extractMetadata(fileContent) {
	// Match the <script module> block
	const moduleScriptRegex = /<script\s+module>([\s\S]*?)<\/script>/;
	const match = fileContent.match(moduleScriptRegex);

	if (!match) return null;

	const scriptContent = match[1];

	// Match the metadata export
	const metadataRegex = /export\s+const\s+metadata\s+=\s+({[\s\S]*?});/;
	const metadataMatch = scriptContent.match(metadataRegex);

	if (!metadataMatch) return null;

	try {
		// Use Function constructor to safely evaluate the object literal
		// This is safer than eval but still requires trusted input
		const metadataString = metadataMatch[1];
		const metadata = new Function(`return ${metadataString}`)();
		return metadata;
	} catch (error) {
		console.warn('Failed to parse metadata:', error.message);
		return null;
	}
}

// Convert file path to route path
function filePathToRoute(filePath, routesDir) {
	const relativePath = path.relative(routesDir, filePath);
	const routePath =
		'/' +
		relativePath
			.replace(/\+page\.svelte$/, '')
			.replace(/\(.*?\)\//g, '') // Remove route groups
			.replace(/\\/g, '/') // Normalize Windows paths
			.replace(/\/$/, ''); // Remove trailing slash

	return routePath === '/' ? '/' : routePath || '/';
}

// Collect all page metadata
// Customise for page-specific metadata (that you use)
async function collectPageMetadata() {
	const routesDir = path.join(__dirname, '../src/routes');
	const pageFiles = findPageFiles(routesDir);

	const items = [];

	for (const filePath of pageFiles) {
		const fileContent = fs.readFileSync(filePath, 'utf-8');
		const metadata = extractMetadata(fileContent);

		if (!metadata || !metadata.isVisible || metadata.status != 'published')
			continue;

		const routePath = filePathToRoute(filePath, routesDir);

		items.push({
			metadata,
			path: routePath
		});
	}

	// Sort by date, newest first
	return items.sort(
		(a, b) =>
			new Date(b.metadata.addedDate).getTime() -
			new Date(a.metadata.addedDate).getTime()
	);
}

// Generate RSS XML
function generateRssXml(items) {
	const latestDate =
		items.length > 0
			? buildRFC822Date(items[0].metadata.addedDate)
			: new Date().toUTCString();

	const itemsXml = items
		.map(({ metadata, path }) => {
			const title = escapeXml(metadata.title || metadata.name);
			const description = escapeXml(metadata.description);
			const link = `${SITE_CONFIG.siteUrl}${path}.html`;
			const pubDate = buildRFC822Date(metadata.addedDate);

			return `
    <item>
      <title>${title}</title>
      <description>${description}</description>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
    </item>`;
		})
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.title)}</title>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <link>${SITE_CONFIG.siteUrl}</link>
    <atom:link href="${SITE_CONFIG.siteUrl}${SITE_CONFIG.feedPath}" rel="self" type="application/rss+xml" />
    <language>en</language>
    <lastBuildDate>${latestDate}</lastBuildDate>
    <managingEditor>${SITE_CONFIG.author.email} (${escapeXml(SITE_CONFIG.author.name)})</managingEditor>
    <webMaster>${SITE_CONFIG.author.email} (${escapeXml(SITE_CONFIG.author.name)})</webMaster>
${itemsXml}
  </channel>
</rss>`;
}

// Main execution
async function main() {
	try {
		console.log('🔍 Collecting page metadata...');
		const items = await collectPageMetadata();
		console.log(`✅ Found ${items.length} visible pages`);

		console.log('📝 Generating RSS feed...');
		const rssXml = generateRssXml(items);

		// Write to static directory (will be copied to build)
		const staticDir = path.join(__dirname, '../static');
		const outputPath = path.join(staticDir, 'rss.xml');

		if (!fs.existsSync(staticDir)) {
			fs.mkdirSync(staticDir, { recursive: true });
		}

		fs.writeFileSync(outputPath, rssXml, 'utf-8');
		console.log(`✅ RSS feed generated at ${outputPath}`);
	} catch (error) {
		console.error('❌ Error generating RSS feed:', error);
		process.exit(1);
	}
}

main();
