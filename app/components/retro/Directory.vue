<script setup lang="ts">
const { describe } = useProjectText();
const { t } = useRetro();
const { data: projects } = await useAsyncData("retro-directory", () =>
  queryCollection("projects").select("title", "path", "description").all(),
);
const rows = computed(() =>
  (projects.value ?? [])
    .map((project) => ({ ...project, ...describe(project) }))
    .sort((a, b) => a.order - b.order),
);
</script>
<template>
  <RetroPanel :title="t('Project directory', 'Projecten')">
    <article v-for="row in rows" :key="row.path">
      <span :style="{ backgroundColor: row.color }">{{ row.initials }}</span>
      <div>
        <NuxtLinkLocale :to="row.path + '/'">{{ row.title }}</NuxtLinkLocale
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
