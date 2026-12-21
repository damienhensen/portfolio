<script setup lang="ts">
const { nl, skin, t } = useRetro();
onMounted(() => {
  try {
    nl.value = localStorage.getItem("retro-language") !== "en";
  } catch {
    /* Storage can be disabled. Keep the session preference. */
  }
});
watch(nl, (value) => {
  try {
    localStorage.setItem("retro-language", value ? "nl" : "en");
  } catch {
    /* Keep the in-memory selection. */
  }
});
const center = ref<HTMLElement>();
useHead(() => ({
  htmlAttrs: { lang: nl.value ? "nl" : "en", class: "retro-page" },
  meta: [{ name: "theme-color", content: "#061632" }],
  link: [{ rel: "alternate", type: "application/rss+xml", href: "/rss.xml" }],
}));
const route = useRoute();
watch(
  () => route.path,
  () => center.value?.scrollTo(0, 0),
  { flush: "post" },
);
function top() {
  center.value?.scrollTo(0, 0);
  window.scrollTo(0, 0);
}
</script>
<template>
  <div class="retro" :class="skin">
    <div class="shell">
      <RetroMasthead />
      <div class="columns">
        <RetroSidebar />
        <main ref="center" tabindex="0"><slot /></main>
        <aside><RetroPlayer /><RetroButtons /></aside>
      </div>
      <footer class="bar flex flex-wrap justify-between px-3 py-1">
        <span
          >© 2026 Damien Hensen | {{ t("The Netherlands", "Nederland") }}</span
        ><span
          ><button @click="top">{{ t("Back to top", "Naar boven") }} <RetroArrow icon="up" /></button>
          | <a href="/rss.xml">RSS</a></span
        >
      </footer>
    </div>
  </div>
</template>
<style>
html.retro-page {
  background-color: #061632;
  background-image: repeating-linear-gradient(45deg, #061632 0 3px, #10264a 3px 4px);
}
.retro {
  --ink: #103c77;
  --paper: #edf3fa;
  --bar: linear-gradient(#5999d7, #2264a6, #0a386f, #24599a);
  font:
    12px/17px Arial,
    sans-serif;
  color: #172d49;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 4px;
}
.retro.silver {
  --bar: linear-gradient(#8594a6, #3a4757, #213042, #617384);
  --paper: #f6f7fa;
  --ink: #303d52;
}
.retro.green {
  --bar: linear-gradient(#368054, #104227, #042313, #186637);
  --paper: #e7f6ec;
  --ink: #005429;
}
.retro:is(.green, .silver) header > div:first-child {
  filter: grayscale(1);
}
.retro.green header > div:first-child {
  filter: hue-rotate(270deg);
}
.retro .shell {
  margin: auto;
  max-width: 1040px;
  border: 3px ridge #adc2de;
  background: #a5bad2;
  box-shadow: 0 6px 24px #0009;
}
.retro .columns {
  display: grid;
  grid-template-columns: 162px minmax(0, 1fr) 219px;
  gap: 8px;
  padding: 8px 6px;
}
.retro :is(main, aside) {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.retro main {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #6084ab #dae6f5;
}
.retro main > * {
  flex: none;
}
.retro .bar {
  background: var(--bar);
  color: white;
  font-weight: bold;
  box-shadow: inset 0 1px #90c8ff;
}
.retro button {
  cursor: pointer;
}
.retro a:not(.bar) {
  color: #0754ad;
  text-decoration: underline;
}
.retro a:hover:not(.bar) {
  color: #ae3300;
}
.retro footer {
  min-height: 50px;
  align-items: center;
  font-size: 11px;
}
.retro footer a:not(.bar) {
  color: white;
}
@media (min-width: 960px) {
  .retro {
    font-size: 14px;
    line-height: 20px;
  }
  .retro .columns {
    grid-template-columns: 196px minmax(0, 1fr) 248px;
  }
}
@media (min-width: 1025px) and (min-height: 886px) and (not (any-pointer: coarse)) {
  .retro {
    --gutter: clamp(4px, (100dvh - 878px) / 2, 26px);
    padding-block: var(--gutter);
  }
  .retro .columns {
    /* Reserve the header, footer, frame and grid padding. */
    grid-template-rows: clamp(586px, 100dvh - 271px - 2 * var(--gutter), 760px);
  }
}
@media (max-width: 827px) {
  .retro .columns {
    grid-template-columns: minmax(0, 1fr) 219px;
  }
  .retro main {
    grid-column: 1/-1;
    grid-row: 1;
  }
}
@media (max-width: 520px) {
  .retro .columns {
    grid-template-columns: minmax(0, 1fr);
  }
}

.retro main {
  min-width: 0;
  overflow-wrap: anywhere;
}
.retro main .panel {
  min-width: 0;
}
.retro .copy {
  padding: 13px 15px;
}
.retro .copy > * + * {
  margin-top: 10px;
}
.retro .copy :is(h2, h3) {
  font-weight: bold;
  color: var(--ink);
  line-height: 1.2;
}
.retro .copy h2 {
  font-size: 1.55em;
}
.retro .copy h3 {
  font-size: 1.1em;
}
.retro .copy :is(ul, ol) {
  padding-left: 20px;
  list-style: disc;
}
.retro .copy li + li {
  margin-top: 5px;
}
.retro .copy pre {
  overflow: auto;
  background: #061632;
  color: #c9ebff;
  padding: 12px;
  font: 12px/1.6 monospace;
  tab-size: 2;
}
.retro .copy small {
  display: block;
  font: 12px/1.5 monospace;
  color: var(--ink);
}
.retro .copy img {
  max-height: 300px;
  object-fit: contain;
  margin-inline: auto;
  border: 1px solid #879bb7;
}
.retro .copy + .copy {
  border-top: 1px dotted #879bb7;
}
</style>
