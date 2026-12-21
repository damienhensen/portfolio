<script setup lang="ts">
definePageMeta({ layout: "retro" });
const { t } = useRetro();
const description = () =>
  t(
    "Full-stack projects, technical articles and work experience of Damien Hensen, a software engineer in the Netherlands.",
    "Projecten, technische artikelen en werkervaring van Damien Hensen, software engineer uit Nederland.",
  );
usePortfolioSeo(() => ({
  type: "WebSite",
  title: "Damien Hensen | Software Engineer",
  description: description(),
}));
</script>

<template><RetroHome /></template>
