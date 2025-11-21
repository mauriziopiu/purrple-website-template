<script module>
  // module-level named export, readable by import.meta.glob(..., { eager: true })
  export const metadata = { 
        name: "Content Example",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil non expedita possimus maxime culpa est consequatur dolores deserunt commodi eos magni veniam, aliquid, quasi fuga nulla suscipit! Quibusdam, deleniti eaque!" ,
        isVisible: true,
        addedDate: "1970-01-01"
    };
</script>
<script lang="ts">
	// instance-level logic goes here
</script>

<main>
    <h2>{metadata.name}</h2>
    <p>{metadata.description}</p>
    
</main>

<style>
    main {
        border: 4px ridge var(--color-purple-medium);
        background-color: var(--color-mono-bright-80);
        padding: 1rem;
        margin: .5rem;
    }
  @media screen and (width >= 800px) {
    main {
        max-width: 80%;
        margin: .5rem auto;
    }
  }
</style>