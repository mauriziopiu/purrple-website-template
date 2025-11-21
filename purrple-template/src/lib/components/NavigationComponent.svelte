<script lang="ts">
    import { Library, BadgeInfo, House } from '@lucide/svelte';
	import type { NavItem } from '../types';
    
    let navigationItems: NavItem[] = [
        {
            name: "Home",
            href: "/",
            icon: House
        },
        {
            name: 'Pages',
            href: "/pages", //'/projects',
            icon: Library
        },
        {
            name: 'About',
            href: "/pages/about", //'/projects',
            icon: BadgeInfo
        }
    ]
</script>
 

{#each navigationItems as navItem}
    {@const Icon = navItem.icon}
    <a href={navItem.href}>
        <Icon />
        <span>{navItem.name}</span>
    </a>
{/each}

<style>
    a {
        display: flex;
        flex-direction: column;
        gap: .2rem;
        align-items: center;
        padding: .25rem;
        margin: .5rem;
        width: 8ch;
        text-decoration: none;
        background-color: var(--color-mono-bright);
        color: var(--color-mono-dark);
        border-radius: 10%;
        box-shadow: 1px 1px 2px black; /* x | y | blur-radius | spread-radius | color */
    }
    a:hover {
        color: var(--color-mono-bright);
        background-color: var(--color-mono-dark);
    }
</style>