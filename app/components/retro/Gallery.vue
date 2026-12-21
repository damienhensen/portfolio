<script setup lang="ts">
import type { Screenshot } from "~/types/Screenshot";
const props = defineProps<{
  images: Screenshot[];
  caption: (image: Screenshot) => string;
}>();
const { t } = useRetro();
const current = ref(0);
const image = computed(() => props.images[current.value]);
function step(delta: number) {
  current.value =
    (current.value + delta + props.images.length) % props.images.length;
}
</script>
<template>
  <figure v-if="image">
    <a
      :href="image.src"
      target="_blank"
      rel="noopener noreferrer"
      :title="t('Open full size', 'Open op ware grootte')"
    >
      <img :src="image.src" :alt="caption(image)" />
    </a>
    <figcaption>
      <div v-if="images.length > 1" class="controls">
        <button
          :aria-label="t('Previous image', 'Vorige afbeelding')"
          @click="step(-1)"
        >
          <RetroArrow icon="previousImage" />
        </button>
        {{ current + 1 }} / {{ images.length }}
        <button
          :aria-label="t('Next image', 'Volgende afbeelding')"
          @click="step(1)"
        >
          <RetroArrow icon="nextImage" />
        </button>
      </div>
      <span aria-live="polite">{{ caption(image) }}</span>
    </figcaption>
  </figure>
</template>
<style scoped>
figure {
  background: #d6e2ef;
  border: 1px solid #879bb7;
  padding: 8px;
}
figcaption {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-top: 8px;
  font-size: 12px;
}
figcaption span {
  flex: 1 1 155px;
}
.controls {
  display: flex;
  align-items: center;
  gap: 6px;
}
button {
  border: 2px outset #c5d3e2;
  background: var(--paper);
  padding: 3px 8px;
}
button:active {
  border-style: inset;
}
</style>
