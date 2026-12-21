<script setup lang="ts">
definePageMeta({ layout: "retro" });
const blogText = useBlogText();
const { t } = useRetro();

usePortfolioSeo(() => ({
  type: "CollectionPage",
  title: "Weblog | Damien Hensen",
  description: t(
    "Notes on software development by Damien Hensen. Read how I built my portfolio with Nuxt Content and why I use Markdown.",
    "Artikelen over softwareontwikkeling van Damien Hensen. Lees hoe ik mijn portfolio met Nuxt Content bouwde en waarom ik Markdown gebruik.",
  ),
}));

// Blog data

const { data: posts } = await useAsyncData("blog-posts", () =>
  queryCollection("blog")
    .select("path", "title", "description", "date", "tags")
    .order("date", "DESC")
    .all(),
);

const { tags, activeTags, filtered: filteredPosts } = useTagFilter(posts);
const latest = computed(() => filteredPosts.value[0]);
const archive = computed(() => {
  const groups = new Map<string, typeof filteredPosts.value>();
  for (const post of filteredPosts.value) {
    const year = post.date.slice(0, 4);
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(post);
  }
  return groups;
});
</script>
<template>
  <RetroPanel :title="t('Weblog / Latest entry', 'Weblog / Laatste bericht')">
    <div class="copy">
      <h2>{{ t("What I’m working on", "Waar ik aan werk") }}</h2>
      <RetroTags v-model="activeTags" :tags="tags" />
      <template v-if="latest">
        <small>
          {{ latest.date.slice(0, 10) }} / {{ latest.tags.join(", ") }}
        </small>
        <h3>
          <NuxtLinkLocale :to="latest.path + '/'">
            {{ blogText(latest).title }}
          </NuxtLinkLocale>
        </h3>
        <p>{{ blogText(latest).description }}</p>
        <NuxtLinkLocale :to="latest.path + '/'">
          {{ t("Read full entry", "Lees het hele artikel") }} <RetroArrow icon="next" />
        </NuxtLinkLocale>
      </template>
    </div>
  </RetroPanel>
  <RetroPanel
    v-for="[year, entries] in archive"
    :key="year"
    :title="t('Archive', 'Archief') + ' / ' + year"
  >
    <div class="copy" v-for="post in entries" :key="post.path">
      <small>{{ post.date.slice(0, 10) }}</small>
      <NuxtLinkLocale :to="post.path + '/'">{{ blogText(post).title }}</NuxtLinkLocale>
    </div>
  </RetroPanel>
  <RetroPanel :title="t('Subscribe', 'Abonneren')">
    <div class="copy">
      <p>
        {{
          t(
            "Follow new posts in your feed reader.",
            "Volg nieuwe berichten met je RSS-lezer.",
          )
        }}
      </p>
      <a href="/rss.xml">https://damienhensen.nl/rss.xml</a>
    </div>
  </RetroPanel>
</template>
