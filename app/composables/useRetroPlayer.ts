const tracks = [
  { name: "Glass Bubbles", file: "glass-bubbles", duration: 138, rate: 44.1 },
  { name: "Glass Horizon", file: "glass-horizon", duration: 126, rate: 44.1 },
  { name: "Frutiger Aero", file: "frutiger-aero", duration: 160, rate: 48 },
];

export function useRetroPlayer() {
  const index = ref(0);
  const track = computed(() => tracks[index.value]!);
  const position = ref(0);
  const volume = ref(5);
  const playing = ref(false);
  const bands = reactive<{ type: BiquadFilterType; frequency: number; gain: number }[]>([
    { type: "lowshelf", frequency: 150, gain: 0 },
    { type: "peaking", frequency: 1000, gain: 0 },
    { type: "highshelf", frequency: 3500, gain: 3 },
  ]);
  const { meter, bandCount, connectSpectrum } = useSpectrum(playing);
  let output: GainNode | undefined;
  let audio: HTMLAudioElement | undefined;
  let context: AudioContext | undefined;


  function createPlayer() {
    const player = new Audio();

    player.ontimeupdate = () => (position.value = player.currentTime);
    player.onplaying = () => (playing.value = true);
    player.onpause = () => (playing.value = false);
    player.onended = () => select(index.value + 1);
    player.onerror = () => (playing.value = false);

    if (typeof AudioContext !== "undefined") {
      context = new AudioContext();
      let signal: AudioNode = context.createMediaElementSource(player);
      for (const band of bands) {
        const filter = context.createBiquadFilter();
        filter.type = band.type;
        filter.frequency.value = band.frequency;
        filter.gain.value = band.gain;
        signal = signal.connect(filter);
        watch(() => band.gain, (gain) => {
          filter.gain.setTargetAtTime(gain, filter.context.currentTime, 0.015);
        });
      }
      // Measure the EQ output before applying the listener's volume.
      output = context.createGain();
      output.gain.value = volume.value / 100;
      connectSpectrum(context, signal);
      signal.connect(output).connect(context.destination);
    } else {
      player.volume = volume.value / 100;
    }
    return player;
  }

  function cancelAutoplay() {
    window.removeEventListener("click", retryAutoplay);
    window.removeEventListener("keydown", retryAutoplay);
  }

  function retryAutoplay(event: Event) {
    if (event instanceof KeyboardEvent && (event.repeat || event.isComposing)) return;
    if (event.target instanceof Element && event.target.closest(".deck, .list")) return;
    play();
  }

  onMounted(() => {
    window.addEventListener("click", retryAutoplay);
    window.addEventListener("keydown", retryAutoplay);
    play();
  });

  function play() {
    audio ??= createPlayer();

    const src = "/music/" + track.value.file + ".mp3";
    if (audio.getAttribute("src") !== src) {
      audio.src = src;
      audio.currentTime = position.value;
    }
    // Start both operations during the same user gesture.
    void Promise.all([audio.play(), context?.resume()]).then(cancelAutoplay).catch((error) => {
      if (error.name === "NotAllowedError") {
        playing.value = false;
        return;
      }
      if (error.name !== "AbortError") {
        playing.value = false;
        console.warn("Audio playback failed", error);
      }
    });
  }

  function pause() {
    cancelAutoplay();
    audio?.pause();
    playing.value = false;
  }

  function seek(seconds: number) {
    position.value = seconds;
    if (audio) audio.currentTime = seconds;
  }

  function stop() {
    pause();
    seek(0);
  }

  function select(i: number) {
    stop();
    index.value = (i + tracks.length) % tracks.length;
    play();
  }

  watch(volume, (v) => {
    if (output) output.gain.value = v / 100;
    else if (audio) audio.volume = v / 100;
  });
  onUnmounted(() => {
    pause();
    if (audio) {
      audio.onended = null;
      audio.removeAttribute("src");
      audio.load();
    }
    void context?.close();
  });

  return { meter, bandCount, tracks, index, track, position, volume, playing, bands, play, pause, stop, select, seek };
}
