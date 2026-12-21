<script setup lang="ts">
const { t } = useRetro();
const {
  tracks,
  index,
  track,
  position,
  volume,
  playing,
  eq,
  play,
  pause,
  stop,
  select,
  seek,
} = useRetroPlayer();
const playlist = ref(true);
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
        <div class="meter">
          <i
            v-for="i in 34"
            :key="i"
            :style="{
              height:
                (playing
                  ? 20 + Math.abs(Math.sin(i * 12 + position * 6)) * 80
                  : 15) + '%',
            }"
          />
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
      <div class="flex gap-1">
        <button
          :aria-label="t('Previous', 'Vorige')"
          @click="select(index - 1)"
        >
          |◀
        </button>
        <button :aria-label="t('Play', 'Afspelen')" @click="play">▶</button>
        <button :aria-label="t('Pause', 'Pauzeren')" @click="pause">Ⅱ</button>
        <button aria-label="Stop" @click="stop">■</button>
        <button :aria-label="t('Next', 'Volgende')" @click="select(index + 1)">
          ▶|
        </button>
      </div>
      <div class="my-1 flex items-center gap-1">
        <label>
          VOL
          <input
            v-model.number="volume"
            type="range"
            class="w-16 align-middle"
          />
        </label>
        <button
          :aria-pressed="eq"
          :aria-label="t('Bright tone', 'Heldere klank')"
          @click="eq = !eq"
        >
          EQ
        </button>
        <button
          :aria-pressed="playlist"
          :aria-label="t('Playlist', 'Afspeellijst')"
          @click="playlist = !playlist"
        >
          PL
        </button>
      </div>
      {{ t("PLAYLIST", "AFSPEELLIJST") }} {{ pad(index + 1) }} /
      {{ pad(tracks.length) }}
    </div>
  </RetroPanel>
  <RetroPanel v-show="playlist" :title="t('On the playlist', 'Afspeellijst')">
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
  </RetroPanel>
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
i {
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
.deck button[aria-pressed="true"] {
  border-style: inset;
  background: #84d849;
}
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
</style>
