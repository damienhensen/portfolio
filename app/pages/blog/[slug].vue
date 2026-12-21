<script setup lang="ts">
definePageMeta({ layout: "retro" });
const { t, nl } = useRetro();
const route = useRoute();

// Blog data
const contentPath = computed(() =>
  route.path !== "/" && route.path.endsWith("/")
    ? route.path.slice(0, -1)
    : route.path,
);

const { data: original } = await useAsyncData(`blog-${contentPath.value}`, () =>
  queryCollection("blog").path(contentPath.value).first(),
);

if (!original.value) {
  throw createError({
    status: 404,
    statusText: "Page Not Found",
  });
}

const { data: translation } = await useAsyncData(
  "nl-" + contentPath.value,
  () =>
    queryCollection("blogNl")
      .path("/nl" + contentPath.value)
      .first(),
);
const post = computed(() =>
  nl.value && translation.value
    ? {
        ...original.value!,
        title: translation.value.title,
        description: translation.value.description,
        body: translation.value.body,
      }
    : original.value!,
);
const formattedDate = computed(() =>
  new Date(post.value.date).toLocaleDateString(t("en-GB", "nl-NL"), {
    dateStyle: "long",
    timeZone: "Europe/Amsterdam",
  }),
);
const readingTime = computed(() =>
  calculateReadingTime(JSON.stringify(post.value?.body)),
);

usePortfolioSeo(() => ({
  type: "BlogPosting",
  title: post.value.title + " | Damien Hensen",
  description: post.value.description,
  published: post.value.date,
  modified: post.value.updated || undefined,
  tags: post.value.tags,
}));

const sections = computed(() => {
  const body = post.value!.body;
  const result: { title: string; body: typeof body }[] = [];
  for (const node of body.value) {
    const heading = Array.isArray(node) && node[0] === "h2";
    if (!result.length || heading)
      result.push({
        title: heading ? String(node[2]) : "",
        body: { ...body, value: [] },
      });
    if (!heading) result[result.length - 1]!.body.value.push(node);
  }
  return result;
});
</script>
<template>
  <article v-if="post" class="flex flex-col gap-2">
    <RetroPanel
      v-for="(section, i) in sections"
      :key="i"
      :title="section.title || 'Weblog / ' + formattedDate"
    >
      <div class="copy" :lang="nl && translation ? 'nl' : 'en'">
        <template v-if="i === 0"
          ><h2>{{ post.title }}</h2>
          <small
            >{{ readingTime }} min / {{ post.tags.join(" · ") }}</small
          ></template
        >
        <ContentRenderer
          :value="{ ...post, body: section.body }"
          class="article-text"
        /></div
    ></RetroPanel>
    <NuxtLink class="panel copy" to="/blog/"
      ><RetroArrow icon="back" /> {{ t("Back to weblog", "Terug naar de weblog") }}</NuxtLink
    >
  </article>
</template>
<style scoped>
.article-text :deep(p + p) {
  margin-top: 1em;
}
.article-text :deep(h3) {
  margin-block: 1em 0.5em;
}
</style>
