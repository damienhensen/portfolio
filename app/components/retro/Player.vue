<script setup lang="ts">
const { t } = useRetro();
const {
  tracks,
  index,
  track,
  position,
  volume,
  meter,
  bandCount,
  bands,
  play,
  pause,
  stop,
  select,
  seek,
} = useRetroPlayer();
const panel = ref<"eq" | "playlist" | null>("playlist");
function toggle(name: "eq" | "playlist") {
  panel.value = panel.value === name ? null : name;
}
const labels = computed(() => [
  t("Bass", "Laag"), t("Mid", "Midden"), t("Treble", "Hoog"),
]);
function onSeek(event: Event) {
  if (event.target instanceof HTMLInputElement)
    seek(event.target.valueAsNumber);
}
const pad = (n: number) => String(n).padStart(2, "0");
const clock = (n: number) =>
  pad(Math.floor(n / 60)) + ":" + pad(Math.floor(n % 60));
</script>
<template>
  <RetroPanel :title="t('Music player', 'Muziekspeler')">
    <div class="deck">
      <b>D A M P 1 . 0</b>
      <div class="lcd">
        <div class="flex items-center justify-between">
          <strong>{{ clock(position) }}</strong>
          <span>
            256 kbps {{ track.rate }} kHz
            <br />
            S T E R E O
          </span>
        </div>
        <div ref="meter" class="meter" aria-hidden="true">
          <i v-for="i in bandCount" :key="i" />
        </div>
        {{ pad(index + 1) }}. {{ track.name }} {{ clock(track.duration) }}
      </div>
      <input
        class="w-full"
        type="range"
        :aria-label="t('Seek', 'Spoelen')"
        :value="position"
        :max="track.duration"
        @input="onSeek"
      />
      <div class="transport flex gap-1">
        <button
          :aria-label="t('Previous', 'Vorige')"
          @click="select(index - 1)"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" class="mx-auto">
            <path d="M2 2h2v12H2zM14 2v12L5 8z" />
          </svg>
        </button>
        <button :aria-label="t('Play', 'Afspelen')" @click="play">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" class="mx-auto">
            <path d="M4 2v12l10-6z" />
          </svg>
        </button>
        <button :aria-label="t('Pause', 'Pauzeren')" @click="pause">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" class="mx-auto">
            <path d="M3 2h4v12H3zM9 2h4v12H9z" />
          </svg>
        </button>
        <button aria-label="Stop" @click="stop">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" class="mx-auto">
            <path d="M3 3h10v10H3z" />
          </svg>
        </button>
        <button :aria-label="t('Next', 'Volgende')" @click="select(index + 1)">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" class="mx-auto">
            <path d="M12 2h2v12h-2zM2 2v12l9-6z" />
          </svg>
        </button>
      </div>
      <div class="settings my-1 flex items-center gap-1">
        <label>
          VOL
          <input
            v-model.number="volume"
            aria-label="Volume"
            :aria-valuetext="volume + '%'"
            type="range"
            class="w-16 align-middle"
          />
        </label>
        <button
          :aria-expanded="panel === 'eq'"
          aria-label="EQ — Equalizer"
          @click="toggle('eq')"
        >
          EQ
        </button>
        <button
          :aria-expanded="panel === 'playlist'"
          :aria-label="t('PL — Playlist', 'PL — Afspeellijst')"
          @click="toggle('playlist')"
        >
          PL
        </button>
      </div>
      {{ t("PLAYLIST", "AFSPEELLIJST") }} {{ pad(index + 1) }} /
      {{ pad(tracks.length) }}
    </div>
  </RetroPanel>
  <section v-if="panel === 'eq'" class="panel equalizer" aria-label="Equalizer">
    <div class="bar">Equalizer</div>
    <div class="deck">
      <label v-for="(band, i) in bands" :key="band.type">
        {{ labels[i] }}
        <input v-model.number="band.gain" type="range" min="-12" max="12"
          :aria-label="labels[i]" :aria-valuetext="band.gain + ' dB'" />
        <span>{{ band.gain > 0 ? "+" : "" }}{{ band.gain }} dB</span>
      </label>
      <button @click="bands.forEach(band => band.gain = 0)">
        {{ t("Flat", "Neutraal") }}
      </button>
    </div>
  </section>
  <section v-else-if="panel === 'playlist'" class="panel playlist">
    <div class="bar">{{ t('On the playlist', 'Afspeellijst') }}</div>
    <div class="list">
      <button
        v-for="(item, i) in tracks"
        :key="item.name"
        :aria-pressed="i === index"
        @click="select(i)"
      >
        {{ pad(i + 1) }}. {{ item.name }}
        <span>{{ clock(item.duration).slice(1) }}</span>
      </button>
    </div>
  </section>
</template>
<style scoped>
.deck {
  margin: 5px;
  padding: 4px 7px;
  background: linear-gradient(125deg, #535d79, #24243b);
  border: 3px ridge #798399;
  color: white;
  text-align: center;
  font: 10px/16px monospace;
  min-height: 204px;
}
.lcd {
  background: #050c10;
  color: #9aff52;
  text-align: left;
  border: 2px inset #798399;
  padding: 4px;
  font-size: 11px;
}
strong {
  font: 23px monospace;
}
.meter {
  height: 17px;
  display: flex;
  align-items: end;
  gap: 2px;
  margin: 3px 0;
}
.meter i {
  height: 2px;
  transition: height 65ms linear;
  flex: 1;
  background: linear-gradient(#ff8934, #ffeb51, #48ed25);
}
input {
  accent-color: #84d849;
  height: 13px;
}
.deck button {
  flex: 1;
  background: #b1bed8;
  border: 2px outset #ddd;
  color: #172d49;
  font: bold 11px/18px Arial;
}
.deck button:active,
.deck button[aria-expanded="true"] {
  border-style: inset;
  background: #84d849;
}
.playlist, .equalizer {
  background: var(--paper);
  border: 1px solid #061632;
}
.playlist .bar, .equalizer .bar { padding: 5px 8px; }
.equalizer .deck { min-height: 0; }
.equalizer label {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) 44px;
  align-items: center;
  min-height: 26px;
}
.equalizer input { width: 100%; }
.equalizer button { width: 100%; }
.list {
  padding: 10px;
}
.list button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  line-height: 32px;
  border-bottom: 1px dotted #b3c4d6;
}
.list button[aria-pressed="true"] {
  font-weight: bold;
  color: var(--ink);
}
@media (max-width: 1024px), (any-pointer: coarse) {
  .deck {
    container-type: inline-size;
  }
  .transport, .settings {
    flex-wrap: wrap;
  }
  .settings label {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 2 1 98px;
  }
  .settings input {
    flex: 1;
  }
  @container (width < 236px) {
    .transport button {
      flex-basis: 30%;
    }
    .settings label {
      flex-basis: 100%;
    }
  }
}
</style>
