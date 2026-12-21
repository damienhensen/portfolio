<script setup lang="ts">
const { t } = useRetro();
const { data: projects } = await useAsyncData("retro-directory", () =>
  queryCollection("projects").select("title", "path", "description").all(),
);
const entries = [
  [
    "InvoicePilot",
    "IP",
    "#328bdb",
    "Extract invoice data from PDFs with a local language model, then review the results before approval.",
    "Haal met een lokaal taalmodel factuurgegevens uit pdf’s en controleer ze voor goedkeuring.",
  ],
  [
    "FixMyCity",
    "FC",
    "#1954a3",
    "Report problems in your neighbourhood and track repairs on a map.",
    "Meld problemen in je buurt en volg reparaties op de kaart.",
  ],
  [
    "Game Backlog",
    "GB",
    "#7d499e",
    "Keep track of games, look up new titles and access your collection offline.",
    "Houd je games bij, zoek nieuwe titels en bekijk je collectie offline.",
  ],
  [
    "Receipt Splitter",
    "RS",
    "#289899",
    "Scan a receipt, split the bill and see who still owes what.",
    "Scan een bon, verdeel de rekening en bekijk wie nog moet betalen.",
  ],
  [
    "StockGuard",
    "SG",
    "#26654d",
    "Reserve stock safely when several orders arrive at once.",
    "Reserveer voorraad zonder dubbele boekingen als meerdere bestellingen tegelijk binnenkomen.",
  ],
] as const;
const rows = computed(() =>
  (projects.value ?? [])
    .map((project) => {
      const entry = entries.find((e) => e[0] === project.title);
      return {
        ...project,
        order: entry ? entries.indexOf(entry) : entries.length,
        initials: entry?.[1] ?? project.title.slice(0, 2),
        color: entry?.[2] ?? "#1954a3",
        summary: entry ? t(entry[3], entry[4]) : project.description,
      };
    })
    .sort((a, b) => a.order - b.order),
);
</script>
<template>
  <RetroPanel :title="t('Project directory', 'Projecten')">
    <article v-for="row in rows" :key="row.path">
      <span :style="{ backgroundColor: row.color }">{{ row.initials }}</span>
      <div>
        <NuxtLink :to="row.path">{{ row.title }}</NuxtLink
        >{{ row.summary }}
      </div>
    </article></RetroPanel
  >
</template>
<style scoped>
article {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 12px;
  padding: 7px 0;
  min-height: 72px;
  line-height: 16px;
}
article + article {
  border-top: 1px dotted #b3c4d6;
}
span {
  flex: none;
  width: 48px;
  color: white;
  font:
    18px/48px Audiowide,
    Arial,
    sans-serif;
  text-align: center;
  box-shadow:
    inset 0 0 0 1px #172d49,
    inset 0 0 0 3px #ffffff66;
}
a {
  display: block;
  font:
    bold 14px/20px Arial,
    sans-serif;
}
@media (min-width: 960px) {
  article {
    min-height: 82px;
    line-height: 20px;
    gap: 16px;
  }
  a {
    font-size: 16px;
    line-height: 22px;
  }
  span {
    width: 56px;
    line-height: 56px;
    font-size: 21px;
  }
}
</style>
