<script lang="ts">
	import { onMount } from "svelte";
	import type { NavItem } from "$lib/types";

  let loading = true;
    
  onMount(async () => {
    loading = false;
  });
    
	// instance-level logic goes here
  let navigationItems: NavItem[] = [
      {
          name: 'Glossary',
          href: "/pages/glossary",
      },
      {
          name: 'About',
          href: "/pages/about",
      },
  ]
</script>

<footer>
  {#if loading}
    <p>Loading...</p>
  {:else}
    <ul>
      {#each navigationItems as navItem}
          <li><a href={navItem.href}>{navItem.name}</a></li>
      {/each}
    </ul>
  {/if}
  
</footer>

<style>
    footer {
      background-color: var(--color-mono-darker);
      padding: 1rem 2rem 6rem 2rem;
      margin: 6rem 0 0 0;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    p, li, a {
      /* Typography */
      font-family: 'Bricolage Grotesque', sans-serif;
      font-optical-sizing: auto;
      font-weight: normal;
      font-style: normal;
      font-variation-settings: 'wdth' 100;
      color: var(--color-mono-bright-st);
      text-decoration: none;
      /* List Styling */
      margin: .5rem auto;
    }
    a:hover {
      color: var(--color-mono-bright);
    }
  
</style>