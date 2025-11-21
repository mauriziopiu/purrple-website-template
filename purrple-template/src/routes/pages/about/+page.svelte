<script module>
  // module-level named export, readable by import.meta.glob(..., { eager: true })
  export const metadata = { 
    name: "about",
    description: "This is the about page. On here you can find information about this site and about its creator (me).",
    isVisible: true,
    addedDate: "2025-10-20"
  };
</script>
<script lang="ts">
	import { onMount } from "svelte";
	import { getFaviconUrl } from "../../../lib/faviconUtil";
	import { Mail } from "@lucide/svelte";

  let bsky_favicon = $state('');
  
  onMount(async () => {
    bsky_favicon = await getFaviconUrl("https://bsky.app/");
  });
</script>

<main>
    <h2>{metadata.name}</h2>
    <p>{metadata.description}</p>

    <article>
      <section>
        <h3>about this site</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur illo ipsam maxime incidunt voluptate eligendi dolor, nulla sit cum ullam cumque eaque, consequatur odio magnam et assumenda labore omnis! Repellendus?</p>
      </section>

      <section>
        <h3>about me</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat omnis distinctio totam tempore impedit aperiam molestiae qui quasi eum eligendi, dignissimos, ullam commodi quis est. Dignissimos asperiores porro commodi possimus.</p>
        <p>Here are some ways to contact me:</p>
        <ul>
          <li><span>
            <Mail />
            <a href="mailto:mail@mail.com">email</a>
          </span>
            </li>
          <li><span>
            {#if bsky_favicon !== ''}
            <img src={bsky_favicon} alt="favicon" width="24px">
            {/if}
            <a target="_blank" href="https://bsky.app/profile/">bluesky</a>
          </span></li>
        </ul>
      </section>
    </article>

    
</main>

<style>
  main {
        border: 4px ridge var(--color-purple-medium);
        background-color: var(--color-mono-bright-80);
        padding: 1rem;
        margin: .5rem;
    }
    article {
      text-align: justify;
      margin: 2rem auto;
    }
    ul {
      padding-left: 0;
    }
    li {
      list-style: none;
    }

    li > span {
      display: flex;
      flex-direction: row;
      gap: 1ch;
      align-items: center;
      justify-content: start;
      margin-bottom: .4rem;
    }
    a {
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  @media screen and (width >= 800px) {
    main {
        max-width: 80%;
        margin: .5rem auto;
    }

    article {
      max-width: 80ch;
    }
  }
</style>
