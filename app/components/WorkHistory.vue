<script setup lang="ts">
import type { Experience } from "~/types/Experience";

const experiences: Experience[] = [
  {
    company: "Hensen Technologies",
    role: "Owner",
    start: "Aug 2026",
    end: "Present",
    description:
      "Setting up my own software business, including the website, business administration, and bookkeeping.",
  },
  {
    company: "Sogeti",
    role: "Cloud & Development Graduation Intern",
    start: "Sep 2026",
    end: "Present",
    description:
      "Researching traditional and containerized deployments of Java microservices. Set up AWS test infrastructure with EC2 and RDS for Spring Boot services and designed test scenarios to compare response times, resource usage, and deployment behaviour using k6.",
  },
  {
    company: "80s Interactive",
    role: "Full-stack Developer",
    start: "Sep 2022",
    end: "Feb 2026",
    description:
      "Developed and maintained Laravel and Nuxt.js applications based on functional requirements and feedback. Built REST APIs and integrations, including Exact Online, and worked with MySQL and MariaDB. Set up GitLab CI/CD pipelines, configured PHP servers, and maintained Magento 2 and WordPress websites and webshops.",
  },
  {
    company: "80s Interactive",
    role: "Cloud & DevOps Intern",
    start: "Feb 2024",
    end: "Jul 2024",
    description:
      "Automated Linux and web server setup on DigitalOcean using Ansible, including users, PHP versions, extensions, and SSL certificates. Connected Ansible to GitLab CI/CD for configuration updates and deployments, and used DigitalOcean Load Balancers when deploying a WordPress environment.",
  },
  {
    company: "Brick Zero",
    role: "Front-end Developer Intern",
    start: "Sep 2020",
    end: "Feb 2021",
    description:
      "Built frontend components from designs using HTML, CSS, and JavaScript. Updated and maintained WordPress websites and webshops.",
  },
  {
    company: "80s Interactive",
    role: "Full-stack Developer Intern",
    start: "Feb 2020",
    end: "Jul 2020",
    description:
      "Built a website builder with Laravel for the backend and jQuery for interactive frontend features.",
  },
];
</script>

<template>
  <section class="py-12">
    <h2 class="text-text font-heading mb-8 text-2xl font-bold">Work History</h2>

    <div class="flex flex-col">
      <ExperienceItem
        v-for="(experience, idx) in experiences"
        :experience="experience"
        :isFirst="idx == 0"
        :isLast="experiences.length - 1 == idx"
      />
    </div>
  </section>
</template>
