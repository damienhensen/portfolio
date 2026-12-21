import type { Ref } from "vue";

export function useSpectrum(playing: Ref<boolean>) {
  const meter = ref<HTMLElement>();
  const bandCount = 34;
  let frame = 0;
  let render: FrameRequestCallback | undefined;

  function connectSpectrum(context: AudioContext, input: AudioNode) {
    const analyser = context.createAnalyser();
    analyser.fftSize = 4096;
    analyser.smoothingTimeConstant = 0.55;
    analyser.minDecibels = -85;
    analyser.maxDecibels = -18;
    input.connect(analyser);

    const bins = new Uint8Array(analyser.frequencyBinCount);
    const binHz = context.sampleRate / analyser.fftSize;
    const high = Math.min(16000, context.sampleRate / 2);
    // Logarithmic bands, with at least one distinct FFT bin per bass bar.
    const edges = [Math.max(1, Math.round(35 / binHz))];
    for (let i = 1; i <= bandCount; i++) {
      const hz = 35 * (high / 35) ** (i / bandCount);
      edges.push(Math.max(edges[i - 1]! + 1, Math.round(hz / binHz)));
    }

    render = () => {
      if (!playing.value || !meter.value) return;
      analyser.getByteFrequencyData(bins);
      const bars = meter.value.children;
      for (let i = 0; i < bandCount; i++) {
        let peak = 0;
        for (let j = edges[i]!; j < edges[i + 1]!; j++) {
          peak = Math.max(peak, bins[j]!);
        }
        const bar = bars[i] as HTMLElement;
        bar.style.height = Math.max(2, Math.round((17 * peak) / 255)) + "px";
      }
      frame = requestAnimationFrame(render!);
    };
  }

  function reset() {
    cancelAnimationFrame(frame);
    meter.value
      ?.querySelectorAll("i")
      .forEach((bar) => bar.style.removeProperty("height"));
  }

  watch(
    playing,
    (active) => {
      reset();
      if (active && render) frame = requestAnimationFrame(render);
    },
    { flush: "sync" },
  );
  onBeforeUnmount(reset);

  return { meter, bandCount, connectSpectrum };
}
