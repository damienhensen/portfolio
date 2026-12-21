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
  () => queryCollection("projects").path(contentPath.value).first(),
);

if (!project.value)
  throw createError({ statusCode: 404, statusMessage: "Project not found" });
// SEO
useSeoMeta({
  title: `${project.value?.title} | Damien Hensen`,
  description: project.value?.description,

  ogTitle: project.value?.title,
  ogDescription: project.value?.description,
  ogType: "article",
  ogUrl: `https://damienhensen.nl${route.path}`,
  twitterCard: "summary_large_image",

  // Add if every project has a cover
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
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.value?.title,
        description: project.value?.description,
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
  <div v-if="project" class="flex flex-col gap-2">
    <RetroPanel
      :title="t('Project file', 'Projectdossier') + ' / ' + project.title"
    >
      <div class="copy">
        <h2>{{ project.title }}</h2>
        <small
          >{{ project.date.slice(0, 10) }} /
          {{ project.tags.join(" · ") }}</small
        >
        <p lang="en">{{ project.description }}</p>
        <img
          v-if="project.cover?.src"
          :src="project.cover.src"
          :alt="project.cover.alt"
        /></div
    ></RetroPanel>
    <RetroPanel
      v-for="(section, i) in [project.problem, project.solution]"
      :key="i"
      :title="
        i ? t('The solution', 'De oplossing') : t('The problem', 'Het probleem')
      "
    >
      <div class="copy" lang="en">
        <p>{{ section.text }}</p>
        <ul v-if="section.points?.length">
          <li v-for="point in section.points" :key="point">{{ point }}</li>
        </ul>
      </div></RetroPanel
    >
    <RetroPanel
      v-if="project.architecture"
      :title="t('How it works', 'Hoe het werkt')"
      ><div class="copy">
        <p lang="en">{{ project.architecture.description }}</p>
        <small>{{ project.architecture.tags?.join(" → ") }}</small>
      </div></RetroPanel
    >
    <RetroPanel v-if="project.screenshots?.length" title="Screenshots"
      ><div class="copy flex snap-x gap-3 overflow-x-auto">
        <a
          v-for="image in project.screenshots"
          :key="image.src"
          :href="image.src"
          class="max-w-full shrink-0 snap-start"
          target="_blank"
          rel="noopener noreferrer"
          ><img :src="image.src" :alt="image.alt" loading="lazy"
        /></a></div
    ></RetroPanel>
    <RetroPanel
      v-if="project.technicalAnalysis"
      :title="t('Technical decisions', 'Technische keuzes')"
      ><div
        class="copy"
        lang="en"
        v-for="item in project.technicalAnalysis.decisions"
        :key="item.title"
      >
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div></RetroPanel
    >
    <RetroPanel
      v-if="project.code"
      :title="project.code.filename + ' / ' + project.code.language"
      ><div class="copy">
        <pre><code>{{project.code.content}}</code></pre>
      </div></RetroPanel
    >
    <RetroPanel
      v-if="project.challenge"
      :title="t('What went wrong', 'Wat ging er mis?')"
      ><div class="copy" lang="en">
        {{ project.challenge.description }}
      </div></RetroPanel
    >
    <RetroPanel
      v-if="project.lessons"
      :title="t('What I learned', 'Wat ik heb geleerd')"
      ><div
        class="copy"
        lang="en"
        v-for="item in project.lessons.items"
        :key="item.title"
      >
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div></RetroPanel
    >
    <RetroPanel title="Links"
      ><div class="copy flex flex-wrap gap-4">
        <a
          v-if="project.demo?.source"
          :href="project.demo.source"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub ↗</a
        >
        <a
          v-if="project.demo?.live"
          :href="project.demo.live"
          target="_blank"
          rel="noopener noreferrer"
          >Demo ↗</a
        >
        <NuxtLink to="/projects/"
          >« {{ t("All projects", "Alle projecten") }}</NuxtLink
        >
      </div></RetroPanel
    >
  </div>
</template>
