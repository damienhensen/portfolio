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

useSeoMeta({
  title: "Projects | Damien Hensen",
  description:
    "Browse a collection of full-stack software engineering projects built with technologies such as Laravel, Nuxt, Spring Boot, Docker, MySQL, and more.",
  ogTitle: "Projects | Damien Hensen",
  ogDescription:
    "Explore portfolio projects covering web development, backend systems, deployment, and software architecture.",
  ogType: "website",
  ogUrl: `https://damienhensen.nl${route.path}`,
  twitterCard: "summary_large_image",
});

// Projects data
const activeTags = ref<string[]>([]);

const { data: projects } = await useAsyncData("projects", () =>
  queryCollection("projects").all(),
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

import { projectEntries } from "~/constants/projects";
const rows = computed(() =>
  projectEntries
    .flatMap((entry) => {
      const project = filteredProjects.value.find((p) => p.title === entry[0]);
      return project ? [{ project, summary: t(entry[3], entry[4]) }] : [];
    })
    .concat(
      filteredProjects.value
        .filter((p) => !projectEntries.some((e) => e[0] === p.title))
        .map((project) => ({ project, summary: project.description })),
    ),
);
</script>
<template>
  <RetroPanel
    :title="t('Project directory', 'Projecten') + ' / ' + rows.length"
  >
    <div class="copy">
      <h2>{{ t("Browse my projects", "Bekijk mijn projecten") }}</h2>
      <p>
        {{
          t(
            "Choose a project for screenshots, source code and development notes.",
            "Kies een project voor screenshots, broncode en technische keuzes.",
          )
        }}
      </p>
      <RetroTags v-model="activeTags" :tags="tags" /></div
  ></RetroPanel>
  <RetroPanel
    v-for="({ project, summary }, i) in rows"
    :key="project.path"
    :title="String(i + 1).padStart(2, '0') + ' / ' + project.title"
  >
    <div class="copy">
      <h2>
        <NuxtLink :to="project.path + '/'">{{ project.title }}</NuxtLink>
      </h2>
      <small
        >{{
          project.type === "Personal Project"
            ? t("Personal project", "Eigen project")
            : project.type
        }}
        / {{ project.date.slice(0, 10) }}</small
      >
      <p>{{ summary }}</p>
      <NuxtLink v-if="project.cover?.src" class="block" :to="project.path + '/'"
        ><img loading="lazy" :src="project.cover.src" :alt="project.cover.alt"
      /></NuxtLink>
      <small>{{ project.tags.join(" · ") }}</small>
      <NuxtLink :to="project.path + '/'"
        >{{ t("Open project", "Bekijk project") }} »</NuxtLink
      >
    </div></RetroPanel
  >
</template>
