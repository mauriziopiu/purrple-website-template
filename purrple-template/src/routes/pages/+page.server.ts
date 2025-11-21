// +page.server.ts
import type { PageServerLoad } from './$types';

type PageModule = {
	// `default` is the Svelte component; other named exports may exist
	default?: unknown;
	metadata?: { description?: string; isVisible?: boolean; addedDate?: string };
};

export const load: PageServerLoad = ({ url }) => {
	// Eagerly import each child +page.svelte so we can read its named exports (description)
	const modules = import.meta.glob('./*/+page.svelte', {
		eager: true
	}) as Record<string, PageModule>;

	// Build routes with name, href and description (falling back to empty string)
	const base = url.pathname.replace(/\/$/, ''); // no trailing slash
	const routes = Object.entries(modules)
		.map(([path, mod]) => {
			const m = path.match(/^\.\/*([^/]+)\//);
			if (!m) return null;
			const name = m[1];

			// Prefer `description` named export; fall back to metadata.description if provided
			const description = (mod && mod.metadata?.description) ?? '';
			const isVisible = (mod && mod.metadata?.isVisible) ?? false;
			const addedDate = (mod && mod.metadata?.addedDate) ?? '1970-01-01';

			return {
				name: name.replaceAll('_', ' '),
				href: `${base}/${name}`,
				description,
				isVisible,
				addedDate
			};
		})
		.filter(Boolean) as {
		name: string;
		href: string;
		description: string;
		isVisible: boolean;
		addedDate: string;
	}[];

	routes.sort((a, b) => {
		const da = new Date(a.addedDate);
		const db = new Date(b.addedDate);
		return db.valueOf() - da.valueOf();
	});

	return { routes };
};
