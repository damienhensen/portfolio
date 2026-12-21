<script setup lang="ts">
const { t } = useRetro();
const links = [
  ["GitHub", "https://github.com/damienhensen", "#272727"],
  ["LinkedIn", "https://www.linkedin.com/in/damien-hensen/", "#075b98"],
  ["Hensen Technologies", "https://hensentech.nl", "#164894"],
  ["E-mail", "mailto:damhen80@gmail.com", "#006746"],
] as const;
</script>
<template>
  <RetroPanel :title="t('Find me online', 'Contact en profielen')"
    ><div>
      <a
        v-for="[label, url, color] in links"
        :key="label"
        :href="url"
        :target="url.startsWith('https://') ? '_blank' : undefined"
        :rel="url.startsWith('https://') ? 'noopener noreferrer' : undefined"
        :style="{ backgroundColor: color }"
        >{{ label }}</a
      >
    </div></RetroPanel
  >
</template>
<style scoped>
div {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  justify-content: center;
  gap: 12px 8px;
  padding: 16px 10px;
}
a[href="https://hensentech.nl"],
a[href^="mailto:"] {
  grid-column: 1/-1;
}
div a:not(.bar) {
  background-image: linear-gradient(
    #fff5,
    transparent 50%,
    #0004 51%,
    transparent
  );
  border: 3px ridge #b3c4d6;
  color: white;
  text-align: center;
  text-decoration: none;
  font: bold 12px/25px monospace;
  text-shadow: 1px 1px black;
}
div a:not(.bar):hover {
  color: white;
  filter: brightness(1.25);
}
</style>
