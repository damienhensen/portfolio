<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const localePath = useLocalePath();
const { t } = useRetro();
const missing = computed(() => props.error.statusCode === 404);
const heading = computed(() =>
  missing.value
    ? t("Page not found", "Pagina niet gevonden")
    : t("Something went wrong", "Er ging iets mis"),
);

useSeoMeta({
  title: () => heading.value + " | Damien Hensen",
  robots: "noindex",
});
</script>

<template>
  <NuxtLayout name="retro">
    <RetroPanel
      class="response"
      :title="`Server response / ${error.statusCode} ${missing ? 'Not Found' : 'Error'}`"
    >
      <div class="screen" aria-hidden="true">
        <span>HTTP / 1.1</span>
        <strong>{{ error.statusCode }}</strong>
        <span>{{ missing ? "FILE NOT FOUND" : "REQUEST FAILED" }} _</span>
      </div>
      <div class="message">
        <h2>{{ heading }}</h2>
        <p>
          {{
            missing
              ? t(
                  "The page may have moved, or the link may be outdated. Check the address or try one of the links below.",
                  "Misschien is de pagina verplaatst of is de link verouderd. Controleer het adres of kies een van de links hieronder.",
                )
              : t(
                  "Please try again later or return to the homepage.",
                  "Probeer het later opnieuw of ga terug naar de homepage.",
                )
          }}
        </p>
        <div class="actions">
          <a class="bar" :href="localePath('/')">{{ t("Back to home", "Terug naar home") }}</a>
          <a class="bar secondary" :href="localePath('/projects/')">{{ t("Browse projects", "Bekijk projecten") }}</a>
        </div>
        <div class="report">
          {{ missing ? t("Found a broken link on this site?", "Een kapotte link gevonden op deze site?") : t("Still having trouble?", "Blijft het probleem zich voordoen?") }}
          <a :href="localePath('/contact/')">{{ t("Let me know", "Laat het me weten") }} <RetroArrow icon="next" /></a>
        </div>
      </div>
    </RetroPanel>
  </NuxtLayout>
</template>

<style scoped>
.response {
  flex: 1 0 auto;
}
.screen {
  display: grid;
  place-items: center;
  height: 215px;
  margin: 12px;
  padding: 14px 0;
  background:
    repeating-linear-gradient(#2974ac40 0 1px, transparent 1px 4px),
    radial-gradient(circle at 16% 25%, #64b8ff 0 1px, transparent 1.2px) 0 0 / 83px 47px,
    radial-gradient(circle at 70% 64%, #4089cf 0 1px, transparent 1.2px) 0 0 / 107px 73px,
    #04142f;
  font: 15px monospace;
  color: #a4ff64;
  container-type: inline-size;
}
.screen span:first-child {
  font-size: 12px;
  letter-spacing: 0.42em;
  color: #a4eaff;
}
.screen strong {
  font: 101px/1 Audiowide, sans-serif;
  font-size: min(101px, 30cqw);
  color: white;
  text-shadow: 3px 5px #145eab;
}
.message {
  margin: 24px auto 16px;
  padding: 0 21px;
  max-width: 520px;
  text-align: center;
  font: 14px/21px Arial, sans-serif;
}
h2 {
  font: bold 23px/1.2 Arial, sans-serif;
  color: var(--ink);
  margin-bottom: 12px;
}
.actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 128px), 1fr));
  gap: 10px;
  margin: 28px 0 32px;
}
.actions a, .report a {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 44px;
  font-weight: bold;
}
.actions a {
  border: 1px solid var(--ink);
  text-decoration: none;
}
.actions .secondary {
  background: linear-gradient(white, #a2b5ce 70%, #e0eafa);
  color: #061632;
}
.actions a:hover {
  filter: brightness(1.12);
}
.report {
  border-top: 1px solid #9db9d6;
  padding-top: 17px;
  font-size: 13px;
}
.report a {
  gap: 4px;
  font-size: 14px;
}
</style>
