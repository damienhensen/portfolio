<script setup lang="ts">
defineProps<{ title: string }>();
</script>
<template>
  <details open class="panel">
    <summary class="bar">{{ title }}</summary>
    <slot />
  </details>
</template>
<style scoped>
.panel {
  background: var(--paper);
  border: 1px solid #061632;
}
summary {
  display: flex;
  align-items: center;
  min-height: 23px;
  padding: 0 8px;
  cursor: pointer;
  list-style: none;
}
summary::-webkit-details-marker {
  display: none;
}
summary:before {
  content: "";
  width: 10px;
  height: 10px;
  margin-right: 7px;
  background: repeating-linear-gradient(
    90deg,
    #95deff 0 2px,
    transparent 2px 4px
  );
}
summary:after {
  content: "+";
  margin-left: auto;
  font-size: 14px;
}
details[open] > summary:after {
  content: "–";
}
@media (min-width: 960px) {
  summary {
    min-height: 27px;
  }
}
</style>
