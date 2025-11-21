<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import NavigationComponent from '$lib/components/NavigationComponent.svelte';
	import { innerWidth, outerWidth } from 'svelte/reactivity/window';
	import FooterComponent from '../lib/components/FooterComponent.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />

    <!-- here you can add your socials, allowing you to use indieauth with your website -->
	<link href="https://bsky.app/profile/" rel="me">
    <link href="https://github.com/" rel="me">
    <link href="mailto:" rel="me">

</svelte:head>

<div class="background">
    <h1>Purrple Template</h1>
</div>


{#if innerWidth.current && (innerWidth.current >= 800)}
    <!-- Desktop Environment -->
     <nav>
        <NavigationComponent/>
    </nav>
{/if}

<div class="page-wrapper">
    {@render children?.()}  
</div>

<FooterComponent/>

{#if innerWidth.current && (innerWidth.current < 800)}
    <!-- Mobile Environment -->
     <nav>
        <NavigationComponent/>
    </nav>
{/if}

<style>
    div.background {
        background-color: hsla(183, 49%, 22%, 0.5);
        border-radius: 10px;
        width: fit-content;
        margin: 2rem auto;
        padding: .5rem;
    }
    h1 {
        max-width: fit-content;
        margin: 0;
        color: var(--color-mono-bright);
    }

    nav {
        position: fixed;
        bottom: 0px;
        width: 100%;
        max-height: 5rem;
        display: flex;
        flex-direction: row;
        justify-content: center;
        gap: 1rem;
        background-color: var(--color-mono-bright-st);
    }

    div.page-wrapper {
        min-height: 100vh;
    }

    /* Desktop */
    @media screen and (width >= 800px) {
        nav {
            position: static;
        }
    }
</style>