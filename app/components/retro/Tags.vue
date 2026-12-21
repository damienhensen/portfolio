<script setup lang="ts">
defineProps<{ tags: string[] }>();
const selected = defineModel<string[]>({ required: true });
const { t } = useRetro();
</script>
<template>
  <div class="flex flex-wrap gap-1">
    <button :aria-pressed="!selected.length" @click="selected = []">
      {{ t("All", "Alles") }}
    </button>
    <button
      v-for="tag in tags"
      :key="tag"
      :aria-pressed="selected.includes(tag)"
      @click="
        selected = selected.includes(tag)
          ? selected.filter((v) => v !== tag)
          : [...selected, tag]
      "
    >
      {{ tag }}
    </button>
  </div>
</template>
<style scoped>
button {
  background: #dde7f1;
  border: 2px outset #cad8ea;
  padding: 1px 5px;
  font-size: 12px;
}
button[aria-pressed="true"] {
  background: var(--ink);
  color: white;
  border-style: inset;
}
</style>
