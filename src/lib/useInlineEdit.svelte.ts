export function useInlineEdit<T extends Record<string, any>>(
  initial: T,
  onSave: (value: T) => Promise<void> | void
) {
  let draft = $state({ ...initial });
  let original = $state({ ...initial });

  const isDirty = $derived(
    () => JSON.stringify(draft) !== JSON.stringify(original)
  );

  async function save() {
    await onSave({ ...draft });
    original = { ...draft };
  }

  function cancel() {
    draft = { ...original };
  }

  function reset(newValue: T) {
    draft = { ...newValue };
    original = { ...newValue };
  }

  return {
    get draft() {
      return draft;
    },
    get isDirty() {
      return isDirty;
    },
    save,
    cancel,
    reset
  };
}