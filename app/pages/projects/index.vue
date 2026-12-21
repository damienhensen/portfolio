<script setup lang="ts">
definePageMeta({ layout: "retro" });
const { t } = useRetro();
const route = useRoute();

useHead({
  link: [
    {
      rel: "canonical",
      href: `https://damienhensen.nl${route.path}`,
    },
  ],
});

const title = () => t("Projects", "Projecten") + " | Damien Hensen";
const description = () =>
  t(
    "My web apps, mobile apps and APIs, with screenshots and notes on how I built them.",
    "Mijn webapps, mobiele apps en API’s, met screenshots en uitleg over hoe ik ze heb gebouwd.",
  );
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: `https://damienhensen.nl${route.path}`,
  twitterCard: "summary_large_image",
});

// Projects data
const activeTags = ref<string[]>([]);

const { data: projects } = await useAsyncData("projects", () =>
  queryCollection("projects")
    .select("title", "path", "description", "tags", "type", "date", "cover")
    .all(),
);

const tags = computed(() => {
  const allTags =
    projects.value?.flatMap((project) => project.tags ?? []) ?? [];
  return [...new Set(allTags)].sort();
});

const filteredProjects = computed(() => {
  const all = projects.value ?? [];

  if (!activeTags.value.length) return all;

  return all.filter((project) =>
    project.tags?.some((tag) => activeTags.value.includes(tag)),
  );
});

const { describe, projectType } = useProjectText();
const rows = computed(() =>
  filteredProjects.value
    .map((project) => ({ project, ...describe(project) }))
    .sort((a, b) => a.order - b.order),
);
</script>
<template>
  <RetroPanel :title="t('Projects', 'Projecten') + ' / ' + rows.length">
    <div class="copy">
      <p>
        {{
          t(
            "I built some of these for my courses and others to answer a question I kept coming back to. Pick a technology to narrow the list.",
            "Sommige projecten bouwde ik voor mijn studie. Andere begonnen met een vraag die ik zelf wilde uitzoeken. Je kunt filteren op techniek.",
          )
        }}
      </p>
      <RetroTags v-model="activeTags" :tags="tags" />
    </div>
    <article
      class="copy"
      v-for="{ project, summary, caption } in rows"
      :key="project.path"
    >
      <small
        >{{ projectType(project.type) }} · {{ project.date.slice(0, 4) }}</small
      >
      <h2>
        <NuxtLink :to="project.path + '/'">{{ project.title }}</NuxtLink>
      </h2>
      <p>{{ summary }}</p>
      <NuxtLink v-if="project.cover?.src" class="block" :to="project.path + '/'"
        ><img
          loading="lazy"
          :src="project.cover.src"
          :alt="caption(project.cover)"
      /></NuxtLink>
      <small>{{ project.tags.join(" · ") }}</small>
    </article></RetroPanel
  >
</template>
