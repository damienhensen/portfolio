<script setup lang="ts">
const { t } = useRetro();
const tracks = [
  {
    name: "Midnight Orbit",
    duration: 222,
    notes: [48, 55, 60, 63, 58, 55, 51, 55],
  },
  { name: "Dial Tone", duration: 177, notes: [50, 57, 62, 69, 65, 57, 60, 64] },
  {
    name: "After Hours",
    duration: 256,
    notes: [45, 52, 55, 59, 64, 59, 55, 52],
  },
];
const index = ref(0);
const track = computed(() => tracks[index.value]!);
const position = ref(0);
const volume = ref(25);
const playing = ref(false);
const playlist = ref(true);
const eq = ref(true);
let context: AudioContext | undefined;
let timer: number | undefined;
let start = 0;
let beat = -1;
let output: GainNode | undefined;
const pad = (n: number) => String(n).padStart(2, "0");
const clock = (n: number) =>
  pad(Math.floor(n / 60)) + ":" + pad(Math.floor(n % 60));
function pause() {
  clearInterval(timer);
  output?.disconnect();
  playing.value = false;
}
function stop() {
  pause();
  position.value = 0;
}
function select(i: number) {
  stop();
  index.value = (i + tracks.length) % tracks.length;
  play();
}
function tick(): void {
  if (!context || !output) return;
  const now = context.currentTime;
  position.value = now - start;
  if (position.value >= track.value.duration) return select(index.value + 1);
  const step = Math.floor(position.value / (0.29 - index.value * 0.035));
  if (step === beat) return;
  beat = step;
  const note =
    track.value.notes[step % 8]! + [0, -5, 3, -2][Math.floor(step / 16) % 4]!;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = eq.value ? "triangle" : "sine";
  osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.32, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
  osc.connect(gain).connect(output);
  osc.start();
  osc.stop(now + 0.8);
}
function play() {
  if (playing.value) return;
  context ??= new AudioContext();
  void context.resume();
  output = context.createGain();
  output.gain.value = volume.value / 100;
  output.connect(context.destination);
  start = context.currentTime - position.value;
  playing.value = true;
  beat = -1;
  timer = window.setInterval(tick, 40);
}
watch(volume, (v) => {
  if (output) output.gain.value = v / 100;
});
function seek(e: Event) {
  position.value = Number((e.target as HTMLInputElement).value);
  if (context) start = context.currentTime - position.value;
}
onUnmounted(() => {
  pause();
  void context?.close();
});
</script>
<template>
  <RetroPanel :title="t('Music player', 'Muziekspeler')">
    <div class="deck">
      <b>D A M P 1 . 0</b>
      <div class="lcd">
        <div class="flex items-center justify-between">
          <strong>{{ clock(position) }}</strong
          ><span>128 kbps 44 kHz<br />S T E R E O</span>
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
        @input="seek"
      />
      <div class="flex gap-1">
        <button
          :aria-label="t('Previous', 'Vorige')"
          @click="select(index - 1)"
        >
          |◀</button
        ><button :aria-label="t('Play', 'Afspelen')" @click="play">▶</button
        ><button :aria-label="t('Pause', 'Pauzeren')" @click="pause">Ⅱ</button
        ><button aria-label="Stop" @click="stop">■</button
        ><button :aria-label="t('Next', 'Volgende')" @click="select(index + 1)">
          ▶|
        </button>
      </div>
      <div class="my-1 flex items-center gap-1">
        <label
          >VOL
          <input v-model.number="volume" type="range" class="w-16 align-middle"
        /></label>
        <button
          :aria-pressed="eq"
          :aria-label="t('Bright tone', 'Heldere klank')"
          @click="eq = !eq"
        >
          EQ</button
        ><button
          :aria-pressed="playlist"
          :aria-label="t('Playlist', 'Afspeellijst')"
          @click="playlist = !playlist"
        >
          PL
        </button>
      </div>
      {{ t("PLAYLIST", "AFSPEELLIJST") }} {{ pad(index + 1) }} / 03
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
        {{ pad(i + 1) }}. {{ item.name
        }}<span>{{ clock(item.duration).slice(1) }}</span>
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
