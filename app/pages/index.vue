<script setup lang="ts">
definePageMeta({ layout: "retro" });
useHead({
  link: [
    {
      rel: "canonical",
      href: `https://damienhensen.nl`,
    },
  ],
});

const { t } = useRetro();
const description = () =>
  t(
    "Full-stack projects, technical articles and work experience of Damien Hensen, a software engineer in the Netherlands.",
    "Projecten, technische artikelen en werkervaring van Damien Hensen, software engineer uit Nederland.",
  );
useSeoMeta({
  title: "Damien Hensen | Software Engineer",
  description,
  ogTitle: "Damien Hensen | Software Engineer",
  ogDescription: description,
  ogType: "website",
  ogUrl: "https://damienhensen.nl",
  twitterCard: "summary_large_image",
});
</script>

<template><RetroHome /></template>
