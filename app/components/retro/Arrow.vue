<script setup lang="ts">
const paths = {
  external: "M3 13 13 3M5 3h8v8",
  up: "M8 14V2M3 7l5-5 5 5",
  next: "m2 4 4 4-4 4m7-8 4 4-4 4",
  back: "m14 4-4 4 4 4M7 4 3 8l4 4",
  step: "m6 4 4 4-4 4",
  previousImage: "M13 2 3 8l10 6Z",
  nextImage: "M3 2l10 6-10 6Z",
};
defineProps<{ icon: keyof typeof paths }>();
</script>

<template>
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 16 16"
    width="1em"
    height="1em"
    class="inline-block shrink-0 align-middle"
  >
    <path
      :d="paths[icon]"
      :fill="icon === 'previousImage' || icon === 'nextImage' ? 'currentColor' : 'none'"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linejoin="round"
    />
  </svg>
</template>
