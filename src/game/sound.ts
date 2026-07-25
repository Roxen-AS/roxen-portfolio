let ctx: AudioContext | null = null;

export function playBeep(freq = 880, duration = 0.09) {
  try {
    if (!ctx) {
      const AudioCtor = window.AudioContext || (window as any).webkitAudioContext;
      ctx = new AudioCtor();
    }
    if (ctx.state === "suspended") ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // audio is a nice-to-have, never let it break the app
  }
}
