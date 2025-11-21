<script module>
  // module-level named export, readable by import.meta.glob(..., { eager: true })
  export const metadata = { 
        name: "Glossary",
        description: "This is a glossary: essentially a collection of terms that I use and what I mean by them." ,
        isVisible: true,
        addedDate: "1970-01-02"
    };
</script>
<script lang="ts">
	// instance-level logic goes here
</script>

<main>
    <h2>{metadata.name}</h2>
    <p>{metadata.description}</p>

    <article>
      <section>
        <h3>Overview</h3>
        <p>Here below you can find an overview:</p>
        <ul>
          <li>coming soon</li>
        </ul>
      </section>

      <section>
        <h3>Glossary</h3>
        <div class="glossary-items">
          <!--           
          <p class="glossary-term">Term</p>
          <p class="glossary-explanation">Explanation</p> 
          -->
          <p class="glossary-term"><em>Term</em></p>
          <p class="glossary-explanation">Explanation Text</p>
        </div>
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

    div.glossary-items {
      display: grid;
      grid-template-columns: 1fr 3fr;
      gap: .5rem;
    }
  @media screen and (width >= 800px) {
    main {
        max-width: 80%;
        margin: .5rem auto;
    }
  }
</style>