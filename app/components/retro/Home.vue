<script setup lang="ts">
import { experiences } from "~/constants/experiences";
const blogText = useBlogText();
const { t } = useRetro();
const { data: post } = await useAsyncData("retro-post", () =>
  queryCollection("blog")
    .select("path", "title", "description", "date", "tags")
    .order("date", "DESC")
    .first(),
);
</script>
<template>
  <RetroPanel :title="t('Welcome', 'Welkom')">
    <div class="intro">
      <h2>{{ t("Hi, I’m Damien.", "Hoi, ik ben Damien.") }}</h2>
      {{
        t(
          "I build web apps with Laravel and Nuxt. Lately I’ve been testing what happens when a hundred people order the same item, and how often a language model misreads an invoice.",
          "Ik bouw webapps met Laravel en Nuxt. De laatste tijd zoek ik uit wat er gebeurt als honderd mensen tegelijk hetzelfde product bestellen en hoe vaak een taalmodel een factuur verkeerd leest.",
        )
      }}
    </div>
  </RetroPanel>
  <RetroDirectory />
  <RetroPanel
    v-if="post"
    :title="t('Latest weblog entry', 'Nieuwste blogbericht')"
  >
    <div class="post">
      <small>
        {{
          new Date(post.date).toLocaleDateString(t("en-GB", "nl-NL"), {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "Europe/Amsterdam",
          })
        }}
        / {{ post.tags?.[0] }}
      </small>
      <NuxtLinkLocale :to="post.path + '/'">{{ blogText(post).title }}</NuxtLinkLocale>
      {{ blogText(post).description }}
    </div>
  </RetroPanel>
  <RetroPanel :title="t('A bit about me', 'Even voorstellen')">
    <div>
      <p>
        {{
          t(
            "I like gaming, although my list of games to play grows faster than I get through it. That’s where the idea for Game Backlog came from.",
            "Ik game graag, maar mijn lijstje met games groeit harder dan ik ze uitspeel. Daar kwam het idee voor Game Backlog vandaan.",
          )
        }}
      </p>
      <NuxtLinkLocale to="/about/">
        {{
          t("My journey and work history", "Mijn achtergrond en werkervaring")
        }}
        <RetroArrow icon="next" />
      </NuxtLinkLocale>
    </div>
  </RetroPanel>
  <RetroPanel :title="t('Experience', 'Ervaring')">
    <div v-for="job in experiences" :key="job.start">
      <strong class="block">{{ job.company }}</strong>
      {{ t(job.role, job.roleNl) }} / {{ job.start }} –
      {{ job.end === "Present" ? t("Present", "heden") : job.end }}
    </div>
  </RetroPanel>
</template>
<style scoped>
div {
  padding: 11px 13px;
}
div + div {
  border-top: 1px dotted #b3c4d6;
}
h2 {
  font:
    bold 19px/23px Arial,
    sans-serif;
  margin-bottom: 6px;
  color: var(--ink);
}
.intro {
  min-height: 107px;
}
.post {
  min-height: 100px;
}
small {
  font: 11px monospace;
  text-transform: uppercase;
}
a {
  display: block;
  font-weight: bold;
  margin: 5px 0;
}
.post a {
  font-size: 14px;
}
p + p {
  margin: 10px 0;
}
@media (min-width: 960px) {
  h2 {
    font-size: 23px;
    line-height: 28px;
  }
  .post a {
    font-size: 16px;
  }
  small {
    font-size: 12px;
  }
}
</style>
