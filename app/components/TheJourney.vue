<script setup lang="ts">
import type { JourneyItem } from "~/types/JourneyItem";

const journey: JourneyItem[] = [
  {
    year: "2018",
    title: "Started MBO Media Development",
    description:
      "Originally wanted to become a game developer, but shifted towards web development after learning more about the industry.",
  },
  {
    year: "2020",
    title: "First Internship at 80s Interactive",
    description:
      "Built a website builder with Laravel and jQuery and gained my first experience working as a developer.",
  },
  {
    year: "2020",
    title: "Front-end Internship at Brick Zero",
    description:
      "Built frontend components from designs using HTML, CSS, and JavaScript, and maintained WordPress websites and webshops.",
  },
  {
    year: "2021",
    title: "Graduated from MBO",
    description:
      "Completed the Media Development program at Mediacollege Amsterdam.",
  },
  {
    year: "2021",
    title: "Tried Physiotherapy",
    description:
      "Tried a different direction before deciding that software development was a better fit for me.",
  },
  {
    year: "2022",
    title: "Started HBO Software Engineering",
    description:
      "Started HBO-ICT Software Engineering at the Amsterdam University of Applied Sciences to build on my development experience.",
  },
  {
    year: "2022",
    title: "Full-stack Developer at 80s Interactive",
    description:
      "Developed Laravel and Nuxt.js applications, built API integrations, and maintained Magento and WordPress projects alongside my studies.",
  },
  {
    year: "2024",
    title: "Cloud & DevOps Internship",
    description:
      "Automated server setup and deployments at 80s Interactive using Ansible, DigitalOcean, and GitLab CI/CD.",
  },
  {
    year: "2025",
    title: "Completed an AI Minor",
    description:
      "Worked with Python and JupyterLab to train and evaluate machine learning models, analyse data, and explore speech recognition and speaker diarization.",
  },
  {
    year: "2025",
    title: "Studied Russian",
    description:
      "Explored an interest in Russian through a university course before returning my focus to Software Engineering.",
  },
  {
    year: "2026",
    title: "Started Hensen Technologies",
    description:
      "Started setting up my own software business, including the website, administration, and bookkeeping.",
  },
  {
    year: "2026",
    title: "Graduation Internship at Sogeti",
    description:
      "Researching traditional and containerized deployments of Java microservices, using Spring Boot, AWS, and k6 to compare their behaviour.",
  },
];
</script>

<template>
  <section class="border-border border-y py-12">
    <h2 class="text-text font-heading mb-8 text-2xl font-bold">The Journey</h2>

    <div class="relative">
      <!-- Desktop center line -->
      <div
        class="bg-border absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 lg:block"
      />

      <!-- Mobile left line -->
      <div class="bg-border absolute top-0 bottom-0 left-2 w-px lg:hidden" />

      <JourneyItem
        v-for="(item, index) in journey"
        :key="item.title"
        :item="item"
        :index="index"
        :isLast="index === journey.length - 1"
      />
    </div>
  </section>
</template>
