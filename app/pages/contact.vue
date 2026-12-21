<script setup lang="ts">
import { profiles } from "~/constants/profiles";
definePageMeta({ layout: "retro" });
const { t } = useRetro();
usePortfolioSeo(() => ({
  type: "ContactPage",
  title: "Contact | Damien Hensen",
  description: t(
    "Contact Damien Hensen about a project or job opportunity by email or via LinkedIn. Find the source code for my projects on GitHub.",
    "Mail Damien Hensen over een project of vacature, neem contact op via LinkedIn of bekijk de broncode van mijn projecten op GitHub.",
  ),
}));
const { data: projects } = await useAsyncData("contact-repos", () =>
  queryCollection("projects").select("title", "demo").all(),
);
</script>
<template>
  <RetroPanel title="Contact / E-mail"
    ><div class="copy">
      <h2>{{ t("Send me an email", "Stuur me een mail") }}</h2>
      <p>
        {{
          t(
            "Have a question about a project or a job opening? Email is the easiest way to reach me.",
            "Een vraag over een project of een interessante vacature? Je bereikt me het makkelijkst per mail.",
          )
        }}
      </p>
      <small class="border bg-white p-2"
        >{{ t("TO", "AAN") }}: damhen80@gmail.com</small
      >
      <a class="block w-fit" href="mailto:damhen80@gmail.com"
        >{{ t("Open email client", "Open je mailprogramma") }} <RetroArrow icon="next" /></a
      >
    </div></RetroPanel
  >
  <RetroPanel :title="t('Address book', 'Adresboek')">
    <div class="copy" v-for="[name, url] in profiles" :key="name">
      <h3>{{ name }}</h3>
      <a :href="url" target="_blank" rel="noopener noreferrer"
        >{{ url.replace("https://", "") }} <RetroArrow icon="external" /></a
      >
    </div>
  </RetroPanel>
  <RetroPanel :title="t('Project questions', 'Vragen over projecten')"
    ><div class="copy">
      <p>
        {{
          t(
            "Found a bug? Include the project name, what you tried and what happened. A screenshot helps too.",
            "Een fout gevonden? Vermeld het project, wat je probeerde en wat er gebeurde. Een screenshot helpt ook.",
          )
        }}
      </p>
      <NuxtLinkLocale to="/projects/"
        >{{ t("Browse projects", "Bekijk de projecten") }} <RetroArrow icon="next" /></NuxtLinkLocale
      >
    </div></RetroPanel
  >
  <RetroPanel :title="t('Project repositories', 'Broncode')"
    ><div class="copy">
      <template v-for="project in projects" :key="project.title"
        ><a
          v-if="project.demo?.source"
          class="block"
          :href="project.demo.source"
          target="_blank"
          rel="noopener noreferrer"
          >{{ project.title }} / GitHub <RetroArrow icon="external" /></a
        ></template
      >
    </div></RetroPanel
  >
</template>
