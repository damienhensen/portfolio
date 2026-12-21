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

// Project data
const contentPath = computed(() =>
  route.path !== "/" && route.path.endsWith("/")
    ? route.path.slice(0, -1)
    : route.path,
);

const { data: project } = await useAsyncData(
  `project-${contentPath.value}`,
  () =>
    queryCollection("projects")
      .select(
        "title",
        "path",
        "description",
        "tags",
        "date",
        "type",
        "demo",
        "cover",
        "screenshots",
      )
      .path(contentPath.value)
      .first(),
);

if (!project.value)
  throw createError({ statusCode: 404, statusMessage: "Project not found" });
const { describe, projectType } = useProjectText();
const story = computed(() => describe(project.value!));
const images = computed(() => {
  const item = project.value!;
  return item.screenshots?.length
    ? item.screenshots
    : item.cover?.src
      ? [item.cover]
      : [];
});
useSeoMeta({
  title: `${project.value?.title} | Damien Hensen`,
  description: () => story.value.summary,

  ogTitle: project.value?.title,
  ogDescription: () => story.value.summary,
  ogType: "article",
  ogUrl: `https://damienhensen.nl${route.path}`,
  twitterCard: "summary_large_image",

  ogImage: project.value?.cover?.src
    ? `https://damienhensen.nl${project.value?.cover.src}`
    : undefined,
  twitterImage: project.value?.cover?.src
    ? `https://damienhensen.nl${project.value?.cover.src}`
    : undefined,
});

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: () =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: project.value?.title,
          description: story.value.summary,
          codeRepository: project.value?.demo?.source,
          url: `https://damienhensen.nl${route.path}`,
          author: {
            "@type": "Person",
            name: "Damien Hensen",
            url: "https://damienhensen.nl/about",
          },
          programmingLanguage: project.value?.tags,
        }),
    },
  ],
});
</script>
<template>
  <article v-if="project" class="story">
    <header class="bar flex items-center justify-between gap-2 px-3 py-1">
      <NuxtLink to="/projects/">
        <RetroArrow icon="back" /> {{ t("All projects", "Alle projecten") }}
      </NuxtLink>
      <span>
        {{ projectType(project.type) }} · {{ project.date.slice(0, 4) }}
      </span>
    </header>
    <div class="copy">
      <h2>{{ project.title }}</h2>
      <small>{{ project.tags.join(" · ") }}</small>
      <p class="lead">{{ story.summary }}</p>
      <RetroGallery
        v-if="images.length"
        :images="images"
        :caption="story.caption"
      />
      <h3 v-if="story.paragraphs.length">
        {{ t("About this project", "Over dit project") }}
      </h3>
      <p v-for="paragraph in story.paragraphs" :key="paragraph">
        {{ paragraph }}
      </p>
      <table v-if="story.results">
        <caption>
          {{
            t(
              "Local k6 tests · 100 virtual users · three runs per scenario",
              "Lokale k6-tests · 100 virtuele gebruikers · drie runs per scenario",
            )
          }}
        </caption>
        <tbody>
          <tr v-for="result in story.results" :key="result.scenario">
            <th scope="row">{{ result.scenario }}</th>
            <td>{{ result.outcome }}</td>
          </tr>
        </tbody>
      </table>
      <nav class="flex flex-wrap justify-between gap-2">
        <a
          v-if="project.demo?.source"
          :href="project.demo.source"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t("Source on GitHub", "Broncode op GitHub") }} <RetroArrow icon="external" />
        </a>
        <a
          v-if="project.demo?.live"
          :href="project.demo.live"
          target="_blank"
          rel="noopener noreferrer"
        >
          Demo <RetroArrow icon="external" />
        </a>
        <a
          :href="
            'mailto:damhen80@gmail.com?subject=' +
            encodeURIComponent(
              t('Question about ', 'Vraag over ') + project.title,
            )
          "
        >
          {{ t("Ask about", "Vraag over") }} {{ project.title }} <RetroArrow icon="next" />
        </a>
      </nav>
    </div>
  </article>
</template>
<style scoped>
.story {
  background: var(--paper);
  border: 1px solid #061632;
  line-height: 1.55;
}
.story header a {
  color: white;
}
.story .copy h2 {
  font-size: 1.9em;
}
.story .copy h3 {
  margin-top: 1.25em;
  font-size: 1.25em;
}
.lead {
  font-size: 1.08em;
}
table {
  width: 100%;
  font-size: 0.94em;
}
th,
td,
caption {
  padding: 7px;
  border: 1px solid #879bb7;
  text-align: left;
}
caption {
  background: var(--ink);
  color: white;
}
.story nav {
  margin-top: 18px;
  border-top: 1px dotted #879bb7;
  padding-top: 12px;
}
</style>
