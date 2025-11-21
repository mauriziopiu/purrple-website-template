<script lang="ts">
    import { ArrowRight } from '@lucide/svelte';

    let messages = [
        {
            date: "1970-01-01",
            message: "Hello, this is a template entry",
        },
        {
            date: "1970-01-02",
            message: "Hello, this is a template entry with a link to the about page.",
            href: '/pages/about/',
            linkTitle: 'about'
        },
    ];

    messages.sort((a, b) => {
		const da = new Date(a.date);
		const db = new Date(b.date);
		return db.valueOf() - da.valueOf();
	});
</script>



<main>
    <h2>Home</h2>
    <p>Hi, welcome to my corner of the internet! While you're visiting, why don't you take a look through the <a href="/pages/">pages</a> I added so far? Maybe you find something of interest there :)</p>

    <section>
        <h3>Recently Updated Pages</h3>
        <p>Here are some pages, that I've recently updated if you want to go have a look:</p>
        <ul>
            <li><a href="/pages/about">About</a></li>
            <li><a href="/pages/template">Template</a></li>
            <li><a href="/pages/glossary">Glossary</a></li>
        </ul>
    </section>

    <section class="log">
        <h3>Update Log</h3>
        <div class="log-content">
            {#each messages as msg}
                <article>
                    <h4>{msg.date}</h4>
                    <p>{msg.message}</p>
                    {#if msg.href && msg.linkTitle}
                    <span>
                        <ArrowRight />
                        <a href={msg.href}>{msg.linkTitle}</a>
                    </span>
                    {/if}
                </article>
            {/each}
        </div>
    </section>
</main>


<style>

    main {
        border: 4px ridge var(--color-purple-medium);
        background-color: var(--color-mono-bright-80);
        padding: 1rem;
        margin: .5rem;
    }

    ul {
        padding-left: 1.5rem;
    }
    li {
        list-style: disc;
        color: var(--color-mono-dark);
        margin-bottom: .5rem;
    }
    a {
        text-decoration: none;
    }
    a:hover {
        text-decoration: underline;
    }

    .log-content {
        background-color: var(--color-mono-bright);
        border-radius: 10px;
    }

    .log-content > article {
        padding: 1rem 1rem 1rem 1rem;
    }

    h4, p {
        margin: .5rem auto;
    }
    article {
        border-bottom: 1px solid var(--color-purple-medium);
        margin: auto 0;
    }
    article:nth-last-child(-n+1) {
        border-bottom: none;
    }
    p {
        text-align: justify;
    }
    span {
        display: flex;
        height: fit-content;
        align-items: center;
        gap: 1rem;
    }
  @media screen and (width >= 800px) {
    main {
        max-width: 80%;
        margin: .5rem auto;
    }
  }
</style>