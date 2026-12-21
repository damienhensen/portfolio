<script setup lang="ts">
import { experiences } from "~/constants/experiences";
const { t } = useRetro();
const { data: post } = await useAsyncData("retro-post", () =>
  queryCollection("blog").order("date", "DESC").first(),
);
</script>
<template>
  <RetroPanel :title="t('Welcome to my homepage!', 'Welkom op mijn homepage!')">
    <div class="intro">
      <h2>{{ t("Hi, I’m Damien.", "Hoi, ik ben Damien.") }}</h2>
      {{
        t(
          "I’m a software engineer from the Netherlands. I build web apps with Laravel and Nuxt, run Linux servers and automate the bits I get tired of doing by hand.",
          "Ik ben software engineer uit Nederland. Ik bouw webapps met Laravel en Nuxt, beheer Linux-servers en automatiseer terugkerende taken.",
        )
      }}
    </div></RetroPanel
  >
  <RetroDirectory />
  <RetroPanel
    v-if="post"
    :title="t('Latest weblog entry', 'Nieuwste blogbericht')"
  >
    <div class="post">
      <small
        >{{
          new Date(post.date).toLocaleDateString(t("en-GB", "nl-NL"), {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "Europe/Amsterdam",
          })
        }}
        / {{ post.tags?.[0] }}</small
      >
      <NuxtLink :to="post.path + '/'">{{ post.title }}</NuxtLink>
      {{
        post.path.endsWith("building-my-portfolio")
          ? t(
              "How I chose the stack and organised my projects and posts with Nuxt Content.",
              "Hoe ik de techniek koos en mijn projecten en artikelen met Nuxt Content indeelde.",
            )
          : post.description
      }}
    </div></RetroPanel
  >
  <RetroPanel :title="t('A bit about me', 'Even voorstellen')">
    <div>
      <p>
        {{
          t(
            "Outside of software development, I enjoy gaming, anime, and working on personal projects that help me learn something new.",
            "In mijn vrije tijd game ik graag, kijk ik anime en werk ik aan eigen projecten waar ik iets van leer.",
          )
        }}
      </p>
      <p>
        {{
          t(
            "Whether it’s building applications, automating workflows, or experimenting with new technologies, I enjoy creating things and understanding how they work.",
            "Of ik nu applicaties bouw, werk automatiseer of nieuwe technologie uitprobeer, ik maak graag dingen en zoek uit hoe ze werken.",
          )
        }}
      </p>
      <NuxtLink to="/about/"
        >{{
          t("My journey and work history", "Mijn achtergrond en werkervaring")
        }}
        »</NuxtLink
      >
    </div></RetroPanel
  >
  <RetroPanel :title="t('Experience', 'Ervaring')">
    <div v-for="job in experiences" :key="job.start">
      <strong class="block">{{ job.company }}</strong
      >{{ job.role }} / {{ job.start }} –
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
