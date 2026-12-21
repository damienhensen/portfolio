<script setup lang="ts">
definePageMeta({ layout: "retro" });
const { t, nl } = useRetro();
const route = useRoute();

useHead({
  link: [
    {
      rel: "canonical",
      href: `https://damienhensen.nl${route.path}`,
    },
  ],
});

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

useSeoMeta({
  title: () => `${post.value?.title} | Damien Hensen`,
  description: () => post.value?.description,
  ogTitle: () => post.value?.title,
  ogDescription: () => post.value?.description,
  ogType: "article",
  ogUrl: `https://damienhensen.nl${route.path}`,
  twitterCard: "summary_large_image",

  // TODO: Add these once you have cover images
  // ogImage: `https://damienhensen.nl${post.value.cover.src}`,
  // twitterImage: `https://damienhensen.nl${post.value.cover.src}`,
});

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: () =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.value?.title,
          description: post.value?.description,
          datePublished: post.value?.date,
          dateModified: post.value?.updated ?? post.value?.date,
          author: {
            "@type": "Person",
            name: "Damien Hensen",
            url: "https://damienhensen.nl/about/",
          },
          mainEntityOfPage: `https://damienhensen.nl${route.path}`,
        }),
    },
  ],
});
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
