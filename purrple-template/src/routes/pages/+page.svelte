<script lang="ts">
    // task: read all current subdirectories

    // server load data is available as `data`
    export let data: { routes: { name: string; href: string; description: string; isVisible: boolean; addedDate: string}[] };

</script>

<main>
    <h2>Page Overview</h2>

    <article>
        <p>Here below you can find a list of individual pages on this site.</p>
    </article>

    <div class="pages-container">
        {#each data.routes as r}
            {#if r.isVisible}
                <section>
                    <a href={r.href}>
                        <h3>{r.name}</h3>
                        <p>{r.description}</p>
                    </a>
                </section>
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

    .pages-container {
        display: grid;
    }
    article {
        margin-bottom: 1rem;
    }
    section {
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

    @media screen and (width >= 1300px) {
        .pages-container {
            grid-template-columns: repeat(3, 1fr);
        }
    }
    
    
</style>