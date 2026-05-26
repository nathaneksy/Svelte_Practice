<script lang="ts">
  let {
    label,
    value = $bindable(),
    type = "text"
  } = $props<{
    label: string;
    value: string;
    type?: "text" | "email" | "textarea";
  }>();

  let isEditing = $state(false);
  let originalValue = value;
  let buttonRef: HTMLButtonElement | null = null;

  function startEdit() {
    originalValue = value;
    isEditing = true;
  }

  function commitEdit() {
    isEditing = false;
    buttonRef?.focus();
  }

  function cancelEdit() {
    value = originalValue;
    isEditing = false;
    buttonRef?.focus();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Enter" && type !== "textarea") {
      e.preventDefault();
      commitEdit();
    }

    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  }
</script>

<div class="field">
  <div class="label">{label}</div>

  {#if isEditing}
    {#if type === "textarea"}
      <textarea
        bind:value
        aria-label={label}
        autofocus
        onblur={commitEdit}
        onkeydown={handleKeydown}
      ></textarea>
    {:else}
      <input
        {type}
        bind:value
        aria-label={label}
        autofocus
        onblur={commitEdit}
        onkeydown={handleKeydown}
      />
    {/if}
  {:else}
    <button
      type="button"
      class="value"
      aria-label={`Edit ${label}`}
      bind:this={buttonRef}
      onclick={startEdit}
    >
      {value}
    </button>
  {/if}
</div>

<style>
  .field {
    margin-bottom: 1rem;
  }

  .label {
    font-size: 0.75rem;
    color: #666;
    margin-bottom: 0.25rem;
  }

  .value {
    display: block;
    width: 100%;
    text-align: left;
    cursor: pointer;
    padding: 0.5rem;
    border: none;
    background: transparent;
    font: inherit;
    border-radius: 4px;
  }

  .value:hover,
  .value:focus {
    background: #f5f5f5;
    outline: 2px solid #999;
  }

  input,
  textarea {
    width: 100%;
    padding: 0.5rem;
    font: inherit;
  }

  textarea {
    min-height: 100px;
  }
</style>