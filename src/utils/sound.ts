// Synthesized subtle paper page-turn & soft ambient dining pad via Web Audio API.
// Zero external audio dependencies — works reliably offline and on first user interaction.

let audioCtx: AudioContext | null = null;
let ambientNodes: {
  gain: GainNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
} | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay restrictions until next gesture
    });
  }
  return audioCtx;
}

/**
 * Plays a delicate, realistic heavy-stock paper page-turn rustle.
 */
export function playPageFlipSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const duration = 0.28;
    const sampleRate = ctx.sampleRate;
    const bufferSize = Math.floor(sampleRate * duration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      // Slightly softened white noise for warm cotton paper feel
      output[i] = (Math.random() * 2 - 1) * 0.65;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.1, ctx.currentTime);
    filter.frequency.setValueAtTime(900, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + duration * 0.55);
    filter.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.085, ctx.currentTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + duration * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + duration + 0.02);
  } catch {
    // Gracefully skip audio errors
  }
}

/**
 * Starts a very soft, warm ambient fine-dining harmonic drone.
 */
export function startAmbientMusic(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ambientNodes) return;

  try {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.028, ctx.currentTime + 1.8);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(420, ctx.currentTime);

    // Warm Fmaj7 chord voicings (F3, A3, C4, E4)
    const freqs = [174.61, 220.0, 261.63, 329.63];
    const oscillators: OscillatorNode[] = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const noteGain = ctx.createGain();
      noteGain.gain.setValueAtTime(0.28 / (idx + 1), ctx.currentTime);

      osc.connect(noteGain);
      noteGain.connect(lowpass);
      osc.start();
      return osc;
    });

    // Subtle slow breath modulation
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    lfoGain.gain.setValueAtTime(90, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start();

    lowpass.connect(masterGain);
    masterGain.connect(ctx.destination);

    ambientNodes = { gain: masterGain, oscillators, lfo };
  } catch {
    // Gracefully skip audio errors
  }
}

export function stopAmbientMusic(): void {
  if (!ambientNodes || !audioCtx) return;
  const { gain, oscillators, lfo } = ambientNodes;
  const now = audioCtx.currentTime;
  try {
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    setTimeout(() => {
      oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      try {
        lfo.stop();
        lfo.disconnect();
      } catch {
        // ignore
      }
      gain.disconnect();
    }, 650);
  } catch {
    // ignore
  }
  ambientNodes = null;
}
