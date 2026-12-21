<script setup lang="ts">
import { experiences } from "~/constants/experiences";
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
