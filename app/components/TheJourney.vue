<script setup lang="ts">
import { journey } from "~/constants/journey";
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
