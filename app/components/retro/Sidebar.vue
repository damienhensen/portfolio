<script setup lang="ts">
const { t, menu, skin } = useRetro();
const { data: count } = await useAsyncData("project-count", () =>
  queryCollection("projects").count(),
);
</script>
<template>
  <aside>
    <RetroPanel :title="t('Site menu', 'Sitemenu')">
      <nav>
        <NuxtLinkLocale v-for="[label, url] in menu" :key="url" :to="url"
          ><RetroArrow icon="next" /> {{ label }}
          {{ url === "/projects/" ? "(" + count + ")" : "" }}</NuxtLinkLocale
        ><a href="/rss.xml"><RetroArrow icon="next" /> RSS feed</a>
      </nav>
    </RetroPanel>
    <RetroPanel title="Toolbox">
      <div>
        <p
          v-for="tool in [
            'PHP / Laravel',
            'Vue / Nuxt',
            'Docker / Linux',
            'Ansible / GitLab',
          ]"
          :key="tool"
        >
          <b>&gt;_</b>{{ tool }}
        </p>
      </div>
    </RetroPanel>
    <RetroPanel :title="t('Site skin', 'Thema')"
      ><fieldset>
        <label
          v-for="(label, value) in {
            blue: t('Midnight blue', 'Nachtblauw'),
            silver: t('Silver', 'Zilver'),
            green: t('Matrix green', 'Matrixgroen'),
          }"
          :key="value"
          ><input v-model="skin" name="skin" type="radio" :value="value" />
          {{ label }}</label
        >
      </fieldset></RetroPanel
    >
  </aside>
</template>
<style scoped>
nav,
div,
fieldset {
  padding: 9px 10px;
}
a,
label {
  display: block;
  line-height: 24px;
}
nav {
  padding: 7px 10px;
}
nav a {
  font-weight: bold;
}
nav a + a {
  border-top: 1px dotted #b3c4d6;
  line-height: 23px;
}
p {
  line-height: 27px;
}
b {
  background: var(--ink);
  color: white;
  font: 11px monospace;
  padding: 2px;
  margin-right: 8px;
}
fieldset {
  padding: 12px;
}
input {
  vertical-align: middle;
  accent-color: var(--ink);
}
</style>
