// Web Audio API 8-bit Famicom synthesizer (zero external audio assets)

type SoundKind = 'select' | 'insert' | 'eject' | 'jump' | 'coin' | 'warp' | 'flag';

const STORAGE_KEY = 'fc16_sfx_enabled';

let audioCtx: AudioContext | null = null;
let enabled = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
})();

const listeners = new Set<(val: boolean) => void>();

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSfxEnabled(): boolean {
  return enabled;
}

export function setSfxEnabled(next: boolean): void {
  enabled = next;
  try {
    localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // ignore storage errors
  }
  listeners.forEach((fn) => fn(next));
  if (next) {
    playSfx('select');
  }
}

export function subscribeSfx(fn: (val: boolean) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function tone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'square',
  gainPeak = 0.055,
  endFreq?: number,
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.015);
}

export function playSfx(kind: SoundKind): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  switch (kind) {
    case 'select':
      tone(ctx, 587.33, 0, 0.045, 'square', 0.035);
      tone(ctx, 880, 0.035, 0.055, 'square', 0.03);
      break;
    case 'insert':
      // Mechanical clack + FC power-on arpeggio
      tone(ctx, 130, 0, 0.06, 'triangle', 0.09, 65);
      tone(ctx, 523.25, 0.09, 0.07, 'square', 0.045);
      tone(ctx, 659.25, 0.15, 0.07, 'square', 0.045);
      tone(ctx, 783.99, 0.21, 0.07, 'square', 0.045);
      tone(ctx, 1046.5, 0.27, 0.16, 'square', 0.05);
      break;
    case 'eject':
      tone(ctx, 783.99, 0, 0.06, 'square', 0.04);
      tone(ctx, 523.25, 0.06, 0.09, 'square', 0.04);
      tone(ctx, 110, 0.12, 0.08, 'triangle', 0.07, 55);
      break;
    case 'jump':
      tone(ctx, 220, 0, 0.13, 'square', 0.04, 580);
      break;
    case 'coin':
      tone(ctx, 987.77, 0, 0.065, 'square', 0.045);
      tone(ctx, 1318.51, 0.065, 0.22, 'square', 0.045);
      break;
    case 'warp':
      tone(ctx, 392, 0, 0.05, 'triangle', 0.07, 196);
      tone(ctx, 349.23, 0.06, 0.05, 'triangle', 0.07, 174);
      tone(ctx, 329.63, 0.12, 0.08, 'triangle', 0.07, 130);
      break;
    case 'flag':
      tone(ctx, 523.25, 0, 0.08, 'square', 0.04);
      tone(ctx, 659.25, 0.08, 0.08, 'square', 0.04);
      tone(ctx, 783.99, 0.16, 0.08, 'square', 0.04);
      tone(ctx, 1046.5, 0.24, 0.22, 'square', 0.05);
      break;
  }
}
