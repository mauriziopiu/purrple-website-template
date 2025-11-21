<script module>
  // module-level named export, readable by import.meta.glob(..., { eager: true })
  export const metadata = { 
        name: "Directory Template",
        description: "This is an example directory. Here you can see all of the stuff that is collected in this directory." ,
        isVisible: true,
        addedDate: "2025-11-02"
    };
</script>
<script lang="ts">
  // server load data is available as `data`
  export let data: { routes: { name: string; href: string; description: string; isVisible: boolean; addedDate: string}[] };
</script>

<main>
    <h2>{metadata.name}</h2>
    <p>{metadata.description}</p>
    
    <p>A collection of things is found below:</p>

    <div class="pages-container">
        {#each data.routes as r}
            {#if r.isVisible}
                <article>
                    <a href={r.href}>
                        <h3>{r.name}</h3>
                        <p>{r.description}</p>
                    </a>
                </article>
            {/if}            
        {/each}
    </div>
</main>

<style>
    main {
        border: 4px ridge var(--color-purple-medium);
        background-color: var(--color-mono-bright-80);
        padding: 1rem;
        margin: .5rem;
    }
  
    article {
        border: 4px solid var(--color-mono-dark);
        border-radius: 5%;
        background-color: var(--color-mono-bright-80);
        padding: 1rem;
        margin: .5rem auto;
        max-width: 32ch;
    }
    a {
        text-decoration: none;
        display: flex;
        flex-direction: column;
    }
    a > h3 {
        text-decoration: underline;
    }
    p {
        margin: 0;
        margin-bottom: 1rem;
        color: var(--color-mono-dark);
        text-align: justify;
    }
    h3 {
        font-family: 'Bricolage Grotesque', sans-serif;
        font-optical-sizing: auto;
        font-weight: normal;
        font-style: bold;
        font-variation-settings: 'wdth' 100;
        text-transform: lowercase;
        color: var(--color-mono-dark);
    }

    /* Desktop */
    @media screen and (width >= 800px) {
        main {
            max-width: 80%;
            margin: .5rem auto;
        }
        .pages-container {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
        }
    }
</style>