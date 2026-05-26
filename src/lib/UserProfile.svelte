<script lang="ts">
  import InlineField from './InlineField.svelte';
  import { useInlineEdit } from './useInlineEdit.svelte';

  const user = {
    name: "Jane Doe",
    email: "jane@example.com",
    bio: "Frontend developer who loves Svelte."
  };

  function saveProfile(updatedUser: typeof user) {
    console.log("Saved profile:", updatedUser);
  }

  const edit = useInlineEdit(user, saveProfile);
</script>

<div class="profile">
  <h1>User Profile</h1>

  <InlineField
    label="Name"
    bind:value={edit.draft.name}
  />

  <InlineField
    label="Email"
    type="email"
    bind:value={edit.draft.email}
  />

  <InlineField
    label="Bio"
    type="textarea"
    bind:value={edit.draft.bio}
  />

  {#if edit.isDirty}
    <div class="actions">
      <button type="button" onclick={edit.save}>Save</button>
      <button type="button" onclick={edit.cancel}>Cancel</button>
    </div>
  {/if}
</div>

<style>
  .profile {
    max-width: 500px;
    margin: 2rem auto;
    padding: 1rem;
  }

  .actions {
    display: flex;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  button {
    padding: 0.5rem 0.75rem;
    cursor: pointer;
  }
</style>