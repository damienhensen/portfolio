<script setup lang="ts">
const { t, menu } = useRetro();
const route = useRoute();
const error = useError();
const switchLocalePath = useSwitchLocalePath();
const localePath = useLocalePath();
const languages = ["nl", "en"] as const;
const currentPath = computed(() => route.path.replace(/^\/en(?=\/)/, ""));
const section = computed(() =>
  menu.value.find(
    ([, path]) =>
      currentPath.value === path || (path !== "/" && currentPath.value.startsWith(path)),
  ),
);
const today = useState("retro-date", () => Date.now());
onMounted(() => {
  today.value = Date.now();
});
</script>
<template>
  <header>
    <div class="banner">
      <small>{{ t("Personal homepage", "Persoonlijke homepage") }}</small>
      <h1>damienhensen.nl</h1>
      <strong>
        Software engineer • {{ t("The Netherlands", "Nederland") }}
      </strong>
    </div>
    <nav class="flex">
      <NuxtLinkLocale
        v-for="[label, url] in menu"
        :key="url"
        :to="url"
        :class="{ 'router-link-exact-active': section?.[1] === url }"
        class="bar flex-1"
      >
        {{ label }}
      </NuxtLinkLocale>
    </nav>
    <div class="strip flex items-center gap-3">
      <nav v-if="error" class="mr-auto flex items-center gap-1" :aria-label="t('Breadcrumbs', 'Kruimelpad')">
        <RetroArrow icon="next" />
        <a :href="localePath('/')">Home</a>
        <RetroArrow icon="step" />
        <b aria-current="page">{{ error.statusCode }}</b>
      </nav>
      <RetroBreadcrumbs v-else-if="section" :key="route.path" :section="section" />
      <time class="shrink-0">
        {{
          new Date(today).toLocaleDateString(t("en-GB", "nl-NL"), {
            dateStyle: "full",
            timeZone: "Europe/Amsterdam",
          })
        }}
      </time>
      <div class="flex shrink-0">
        <NuxtLink
          v-for="lang in languages"
          :key="lang"
          class="language"
          :to="switchLocalePath(lang) || localePath('/', lang)"
          :hreflang="lang"
          :lang="lang"
          :aria-label="lang === 'nl' ? 'Nederlands' : 'English'"
        >
          {{ lang.toUpperCase() }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
<style scoped>
.banner {
  position: relative;
  isolation: isolate;
  height: 143px;
  padding: 18px 3%;
  background:
    url("/orbital.svg") right center / cover no-repeat,
    linear-gradient(#040e29, #123c80, #176abe, #061d45);
  color: white;
}
small,
strong {
  font-size: clamp(7px, 2vw, 10px);
  letter-spacing: 0.23em;
  text-transform: uppercase;
}
small {
  font-family: monospace;
  color: #a4eaff;
}
h1 {
  font:
    46px/1.45 Audiowide,
    Arial,
    sans-serif;
  background:
    url("/orbital.svg") right center / cover no-repeat,
    linear-gradient(white 33%, #80ceff 54%, #fff 80%);
  background-clip: text;
  color: transparent;
  filter: drop-shadow(2px 4px #061632);
}
nav a {
  line-height: 28px;
  text-transform: uppercase;
  text-align: center;
  border: 1px solid #061632;
  text-decoration: none;
}
nav a:hover,
nav a.router-link-exact-active {
  background:
    url("/orbital.svg") right center / cover no-repeat,
    linear-gradient(#fff, #bcd4eb, #95aac2);
  color: #061632;
}
.strip {
  background: #edf3fa;
  padding: 2px 10px;
  font-size: 11px;
  height: 23px;
}
.strip a.language {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: #172d49;
  width: 44px;
  background: #ccd8e7;
  border: 1px solid #829aba;
}
.strip a.language.router-link-exact-active {
  background: var(--ink);
  color: white;
}
@media (max-width: 1024px), (any-pointer: coarse) {
  .strip {
    height: auto;
  }
  nav a {
    line-height: 1.2;
    overflow-wrap: anywhere;
  }
}
@media (max-width: 650px) {
  time {
    display: none;
  }
  h1 {
    font-size: 9vw;
  }
  .banner {
    height: auto;
  }
  nav a {
    font-size: clamp(9px, 2.8vw, 12px);
  }
}
@media (min-width: 960px) {
  h1 {
    font-size: 54px;
    line-height: 1.2;
  }
  small,
  strong {
    font-size: 12px;
  }
  .strip {
    font-size: 13px;
  }
}
</style>
