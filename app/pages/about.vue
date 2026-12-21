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
  title: "About | Damien Hensen",
  description:
    "Learn more about Damien Hensen, a software engineering student with professional experience building full-stack web applications using Laravel, Nuxt, Docker, and Linux.",
  ogTitle: "About | Damien Hensen",
  ogDescription:
    "Professional background, experience, education, and the journey behind the projects.",
  ogType: "profile",
  ogUrl: `https://damienhensen.nl${route.path}`,
  twitterCard: "summary_large_image",
});
import { journey } from "~/constants/journey";
import { experiences } from "~/constants/experiences";
const milestones = [
  "Ik begon aan Media Development. Mijn interesse in games leidde me uiteindelijk naar webontwikkeling.",
  "Bij 80s Interactive bouwde ik tijdens mijn eerste stage een websitebouwer met Laravel en jQuery.",
  "Bij Brick Zero werkte ik aan front-ends, WordPress-sites en webshops.",
  "Ik rondde Media Development af aan het Mediacollege Amsterdam.",
  "Na een uitstapje naar fysiotherapie koos ik voor softwareontwikkeling.",
  "Ik begon met HBO-ICT Software Engineering aan de Hogeschool van Amsterdam.",
  "Naast mijn studie werkte ik bij 80s Interactive aan Laravel, Nuxt en API-koppelingen.",
  "Tijdens mijn DevOps-stage automatiseerde ik serverconfiguratie en deployments met Ansible en GitLab CI/CD.",
  "In de minor AI werkte ik met Python aan machine learning en spraakherkenning.",
  "Ik volgde een cursus Russisch.",
  "Ik startte mijn eigen softwarebedrijf Hensen Technologies.",
  "Bij Sogeti onderzocht ik de verschillen tussen traditionele deployments en containers voor Java-microservices.",
];
</script>
<template>
  <RetroPanel :title="t('About me', 'Over mij')">
    <div class="copy flow-root">
      <img
        class="float-right ml-3 w-1/4"
        src="/images/damien.jpg"
        alt="Damien Hensen"
      />
      <h2>Damien Hensen</h2>
      <p>
        {{
          t(
            "I’m a software engineering student from the Netherlands. I first got interested in programming through games. These days I build web apps and APIs, manage Linux servers and automate deployments.",
            "Ik studeer Software Engineering aan de Hogeschool van Amsterdam. Games maakten me nieuwsgierig naar programmeren. Inmiddels bouw ik webapps en API’s, beheer ik Linux-servers en automatiseer ik deployments.",
          )
        }}
      </p>
      <NuxtLink to="/contact/"
        >{{ t("Get in touch", "Neem contact op") }} <RetroArrow icon="next" /></NuxtLink
      >
    </div></RetroPanel
  >
  <RetroPanel :title="t('My journey', 'Mijn achtergrond')">
    <div v-for="(item, i) in journey" :key="item.title" class="copy">
      <small>{{ item.year }}</small>
      <p>{{ t(item.description, milestones[i] ?? item.description) }}</p>
    </div>
  </RetroPanel>
  <RetroPanel :title="t('Work history', 'Werkervaring')">
    <div class="copy" v-for="job in experiences" :key="job.start">
      <h3>{{ job.company }}</h3>
      <small
        >{{ t(job.role, job.roleNl) }} / {{ job.start }} –
        {{ job.end === "Present" ? t("Present", "heden") : job.end }}</small
      >
      <p>{{ t(job.description, job.descriptionNl) }}</p>
    </div>
  </RetroPanel>
</template>
