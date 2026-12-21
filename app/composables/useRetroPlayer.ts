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
const offsets = [0, -5, 3, -2];

export function useRetroPlayer() {
  const index = ref(0);
  const track = computed(() => tracks[index.value]!);
  const position = ref(0);
  const volume = ref(25);
  const playing = ref(false);

  const eq = ref(true);
  let context: AudioContext | undefined;
  let timer: number | undefined;
  let start = 0;
  let beat = -1;
  let output: GainNode | undefined;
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
    const notes = track.value.notes;
    const phrase = Math.floor(step / 16) % offsets.length;
    const note = notes[step % notes.length]! + offsets[phrase]!;
    playNote(context, output, note);
  }
  function playNote(context: AudioContext, output: GainNode, note: number) {
    const now = context.currentTime;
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
  function seek(seconds: number) {
    position.value = seconds;
    if (context) start = context.currentTime - position.value;
  }
  onUnmounted(() => {
    pause();
    void context?.close();
  });
  return {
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
  };
}
