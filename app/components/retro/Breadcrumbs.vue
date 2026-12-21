<script setup lang="ts">
const props = defineProps<{ section: readonly [string, string] }>();
const { t } = useRetro();
const route = useRoute();
const path = route.path.replace(/^\/en(?=\/)/, "").replace(/\/$/, "");
const detail = path !== props.section[1].replace(/\/$/, "");
const { data: titles } = await useAsyncData("breadcrumb-" + path, async () => {
  if (!detail) return { en: "", nl: "" };
  if (props.section[1] === "/blog/") {
    const [post, translation] = await Promise.all([
      queryCollection("blog").path(path).select("title").first(),
      queryCollection("blogNl")
        .path("/nl" + path)
        .select("title")
        .first(),
    ]);
    return { en: post?.title, nl: translation?.title };
  }
  const project = await queryCollection("projects")
    .path(path)
    .select("title")
    .first();
  return { en: project?.title, nl: project?.title };
});
const crumbs = computed(() => {
  const items = [{ label: "Home", url: "/" }];
  const [label, url] = props.section;
  if (url !== "/") items.push({ label, url });
  if (detail) {
    const en = titles.value?.en ?? String(route.params.slug);
    items.push({ label: t(en, titles.value?.nl ?? en), url: route.path });
  }
  return items;
});
</script>
<template>
  <nav :aria-label="t('Breadcrumbs', 'Kruimelpad')" class="mr-auto min-w-0">
    <ol class="flex items-center">
      <li
        v-for="({ label, url }, i) in crumbs"
        :key="url"
        class="flex items-center"
      >
        <RetroArrow :icon="i ? 'step' : 'next'" class="mr-1" />
        <NuxtLinkLocale v-if="i < crumbs.length - 1" :to="url" class="mr-1">{{
          label
        }}</NuxtLinkLocale>
        <span
          v-else
          aria-current="page"
          class="truncate font-bold"
          :title="label"
          >{{ label }}</span
        >
      </li>
    </ol>
  </nav>
</template>
<style scoped>
li:last-child {
  min-width: 0;
}
li:not(:last-child) {
  flex: none;
}
</style>
