export async function getFaviconUrl(url: string): Promise<string> {
	try {
		const urlObj = new URL(url);

		// Use Google's favicon service
		return `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`;
	} catch (error) {
		// Invalid URL - return a default icon
		console.warn(error);
		return 'DEFAULT';
	}
}
