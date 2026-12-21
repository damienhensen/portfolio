<script setup lang="ts">
const { nl, t, menu } = useRetro();
const route = useRoute();
const section = computed(() =>
  menu.value.find(
    ([, path]) =>
      route.path === path || (path !== "/" && route.path.startsWith(path)),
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
      <svg
        preserveAspectRatio="xMaxYMid slice"
        viewBox="0 0 814 143"
        aria-hidden="true"
      >
        <circle
          v-for="i in 100"
          :key="i"
          :cx="(i * 257) % 814"
          :cy="(i * i * 17 + i) % 143"
          :r="i % 7 === 0 ? 1.3 : 0.6"
          fill="white"
        />
        <g
          transform="translate(644 74)"
          fill="none"
          stroke="#93eaff"
          stroke-width=".8"
        >
          <circle r="105" fill="#125bbb" fill-opacity=".52" />
          <g v-for="i in 8" :key="i" opacity=".55">
            <ellipse :rx="12.5 * i" ry="105" />
            <ellipse rx="105" :ry="12.5 * i" />
          </g>
          <ellipse
            v-for="i in 3"
            :key="i"
            rx="190"
            :ry="32 + i * 4"
            transform="rotate(-17)"
          />
          <circle
            v-for="i in 9"
            :key="i"
            cx="-162"
            cy="-40"
            :r="i * 3"
            :opacity="1 - i / 10"
          />
          <circle cx="-162" cy="-40" r="5" fill="white" />
        </g>
      </svg>
      <small>{{ t("Personal homepage", "Persoonlijke homepage") }}</small>
      <h1>damienhensen.nl</h1>
      <strong
        >Software engineer • {{ t("The Netherlands", "Nederland") }}</strong
      >
    </div>
    <nav class="flex">
      <NuxtLink
        v-for="[label, url] in menu"
        :key="url"
        :to="url"
        :class="{ 'router-link-exact-active': section?.[1] === url }"
        class="bar flex-1"
        >{{ label }}</NuxtLink
      >
    </nav>
    <div class="strip flex items-center gap-3">
      <span class="mr-auto"
        >» {{ t("You are here", "Je bent hier") }} / {{ section?.[0] }}</span
      >
      <time>{{
        new Date(today).toLocaleDateString(t("en-GB", "nl-NL"), {
          dateStyle: "full",
          timeZone: "Europe/Amsterdam",
        })
      }}</time>
      <div>
        <button
          v-for="lang in ['NL', 'EN']"
          :key="lang"
          :aria-pressed="nl === (lang === 'NL')"
          @click="nl = lang === 'NL'"
        >
          {{ lang }}
        </button>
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
  background: linear-gradient(#040e29, #123c80, #176abe, #061d45);
  color: white;
}
svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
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
  background: linear-gradient(white 33%, #80ceff 54%, #fff 80%);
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
  background: linear-gradient(#fff, #bcd4eb, #95aac2);
  color: #061632;
}
.strip {
  background: #edf3fa;
  padding: 2px 10px;
  font-size: 11px;
  height: 23px;
}
button {
  width: 44px;
  background: #ccd8e7;
  border: 1px solid #829aba;
}
button[aria-pressed="true"] {
  background: var(--ink);
  color: white;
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
    font-size: 9px;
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
