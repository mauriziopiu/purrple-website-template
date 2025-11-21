import { type Icon as IconType } from '@lucide/svelte';

export type NavItem = {
	name: string;
	href: string;
	icon?: typeof IconType;
	needAuth?: boolean;
};
