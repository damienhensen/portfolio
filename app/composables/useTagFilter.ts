export function useTagFilter<T extends { tags: string[] }>(
  items: Ref<T[] | undefined | null>,
) {
  const activeTags = ref<string[]>([]);
  const tags = computed(() => {
    const allTags = items.value?.flatMap((item) => item.tags) ?? [];
    return [...new Set(allTags)].sort();
  });

  const filtered = computed(() => {
    const all = items.value ?? [];
    if (!activeTags.value.length) return all;
    return all.filter((item) =>
      item.tags.some((tag) => activeTags.value.includes(tag)),
    );
  });

  return { activeTags, tags, filtered };
}
