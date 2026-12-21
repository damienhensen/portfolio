<script setup lang="ts">
definePageMeta({ layout: "retro" });
const { t } = useRetro();

const title = () => t("Projects", "Projecten") + " | Damien Hensen";
const description = () =>
  t(
    "My web apps, mobile apps and APIs, with screenshots and notes on how I built them.",
    "Mijn webapps, mobiele apps en API’s, met screenshots en uitleg over hoe ik ze heb gebouwd.",
  );
usePortfolioSeo(() => ({
  type: "CollectionPage",
  title: title(),
  description: description(),
}));

// Projects data

const { data: projects } = await useAsyncData("projects", () =>
  queryCollection("projects")
    .select("title", "path", "description", "tags", "type", "date", "cover")
    .all(),
);

const { tags, activeTags, filtered: filteredProjects } = useTagFilter(projects);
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
      <small>
        {{ projectType(project.type) }} · {{ project.date.slice(0, 4) }}
      </small>
      <h2>
        <NuxtLinkLocale :to="project.path + '/'">{{ project.title }}</NuxtLinkLocale>
      </h2>
      <p>{{ summary }}</p>
      <NuxtLinkLocale
        v-if="project.cover?.src"
        class="block"
        :to="project.path + '/'"
      >
        <img
          loading="lazy"
          :src="project.cover.src"
          :alt="caption(project.cover)"
        />
      </NuxtLinkLocale>
      <small>{{ project.tags.join(" · ") }}</small>
    </article>
  </RetroPanel>
</template>
