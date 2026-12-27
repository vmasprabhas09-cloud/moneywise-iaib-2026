/**
 * Sparse, zero-dependency procedural UI sound effects via Web Audio API.
 * - Unlocks AudioContext strictly inside user gesture handlers.
 * - Persists user mute preference in localStorage ('moneywise:v1:sound').
 * - Honors prefers-reduced-motion until the user explicitly enables sound.
 * - Uses tiny one-shot synthesized envelopes at low gain (~0.06–0.16) so
 *   sounds confirm actions cleanly without clipping or external assets.
 */

export type SoundEffectId =
  | 'click'
  | 'toggle'
  | 'coin'
  | 'spend'
  | 'edit'
  | 'delete'
  | 'error'
  | 'jar'
  | 'celebrate';

export type SoundPreference = 'on' | 'off';

export const SOUND_PREF_KEY = 'moneywise:v1:sound';

let audioCtx: AudioContext | null = null;
let initializedPref: SoundPreference | null = null;
const lastPlayedAt = new Map<SoundEffectId, number>();

const COOLDOWN_MS: Record<SoundEffectId, number> = {
  click: 35,
  toggle: 40,
  coin: 80,
  spend: 80,
  edit: 80,
  delete: 60,
  error: 140,
  jar: 110,
  celebrate: 300,
};

function getSafeLocalStorage(): Storage | undefined {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      return globalThis.localStorage;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function getAudioContextCtor(): typeof AudioContext | undefined {
  if (typeof window === 'undefined') return undefined;
  const win = window as Window & {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function readStoredSoundPreference(
  storage: Pick<Storage, 'getItem'> | undefined = getSafeLocalStorage()
): SoundPreference | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(SOUND_PREF_KEY);
    if (raw === 'on' || raw === 'off') return raw;
    return null;
  } catch {
    return null;
  }
}

/**
 * Returns true if sounds are currently enabled.
 * Explicit user preference always wins; when unset, follows OS reduced-motion
 * preference (enabled on standard settings, muted under reduced motion).
 */
export function isSoundEnabled(
  storage: Pick<Storage, 'getItem'> | undefined = getSafeLocalStorage(),
  reducedMotion: boolean = prefersReducedMotion()
): boolean {
  const stored =
    storage === getSafeLocalStorage() && initializedPref !== null
      ? initializedPref
      : readStoredSoundPreference(storage);
  if (stored === 'on') return true;
  if (stored === 'off') return false;
  return !reducedMotion;
}

export function setSoundEnabled(
  enabled: boolean,
  storage: Pick<Storage, 'setItem'> | undefined = getSafeLocalStorage()
): boolean {
  const pref: SoundPreference = enabled ? 'on' : 'off';
  initializedPref = pref;
  if (storage) {
    try {
      storage.setItem(SOUND_PREF_KEY, pref);
    } catch {
      // Ignore quota / privacy mode errors cleanly
    }
  }
  if (enabled) {
    unlockAudio();
  }
  return enabled;
}

/**
 * Must only be invoked inside a user gesture handler (click, pointerdown, keydown).
 */
export function unlockAudio(): AudioContext | null {
  try {
    if (!audioCtx) {
      const Ctor = getAudioContextCtor();
      if (!Ctor) return null;
      audioCtx = new Ctor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {
        // Ignore autoplay restriction errors on locked environments
      });
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function scheduleTone(
  ctx: AudioContext,
  opts: {
    freq: number;
    endFreq?: number;
    type?: OscillatorType;
    startOffset: number;
    duration: number;
    peakGain: number;
    attack?: number;
  }
): void {
  const t0 = ctx.currentTime + opts.startOffset;
  const attack = Math.min(opts.attack ?? 0.005, opts.duration * 0.4);
  const tEnd = t0 + opts.duration;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = opts.type ?? 'triangle';
  osc.frequency.setValueAtTime(opts.freq, t0);
  if (opts.endFreq !== undefined && opts.endFreq > 0) {
    osc.frequency.exponentialRampToValueAtTime(opts.endFreq, tEnd);
  }

  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(opts.peakGain, t0 + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(t0);
  osc.stop(tEnd + 0.015);
}

function scheduleNoiseClick(
  ctx: AudioContext,
  startOffset: number,
  duration: number,
  filterFreq: number,
  peakGain: number
): void {
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    const decay = 1 - i / sampleCount;
    data[i] = (Math.random() * 2 - 1) * decay * decay;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(filterFreq, ctx.currentTime + startOffset);
  filter.Q.setValueAtTime(1.8, ctx.currentTime + startOffset);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(peakGain, ctx.currentTime + startOffset);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(ctx.currentTime + startOffset);
}

/**
 * Plays a single short procedural UI sound effect if audio is enabled and unlocked.
 * Safe to call anywhere — swallows unsupported-browser/context errors silently.
 */
export function playSfx(
  id: SoundEffectId,
  options?: { force?: boolean }
): boolean {
  if (!options?.force && !isSoundEnabled()) {
    return false;
  }

  const now = Date.now();
  const prev = lastPlayedAt.get(id) ?? 0;
  if (now - prev < COOLDOWN_MS[id]) {
    return false;
  }
  lastPlayedAt.set(id, now);

  const ctx = unlockAudio();
  if (!ctx || ctx.state === 'closed') {
    return false;
  }

  try {
    switch (id) {
      case 'click':
        // Soft tactile mechanical key tick
        scheduleNoiseClick(ctx, 0, 0.018, 2600, 0.055);
        scheduleTone(ctx, {
          freq: 760,
          endFreq: 420,
          type: 'triangle',
          startOffset: 0,
          duration: 0.032,
          peakGain: 0.07,
          attack: 0.002,
        });
        break;

      case 'toggle':
        // Crisp two-stage switch snap
        scheduleTone(ctx, {
          freq: 620,
          endFreq: 940,
          type: 'sine',
          startOffset: 0,
          duration: 0.04,
          peakGain: 0.065,
          attack: 0.003,
        });
        scheduleNoiseClick(ctx, 0.008, 0.014, 3200, 0.035);
        break;

      case 'coin':
        // Bright editorial coin chime (C6 -> G6)
        scheduleTone(ctx, {
          freq: 1046.5,
          type: 'sine',
          startOffset: 0,
          duration: 0.14,
          peakGain: 0.11,
          attack: 0.004,
        });
        scheduleTone(ctx, {
          freq: 1568,
          type: 'sine',
          startOffset: 0.055,
          duration: 0.21,
          peakGain: 0.12,
          attack: 0.004,
        });
        scheduleTone(ctx, {
          freq: 2093,
          type: 'triangle',
          startOffset: 0.055,
          duration: 0.12,
          peakGain: 0.035,
          attack: 0.004,
        });
        break;

      case 'spend':
        // Warm soft wooden drop (E4 -> B3)
        scheduleTone(ctx, {
          freq: 330,
          endFreq: 247,
          type: 'triangle',
          startOffset: 0,
          duration: 0.11,
          peakGain: 0.11,
          attack: 0.005,
        });
        scheduleNoiseClick(ctx, 0, 0.02, 950, 0.045);
        break;

      case 'edit':
        // Satisfying save confirmation (E5 -> A5)
        scheduleTone(ctx, {
          freq: 659.25,
          type: 'triangle',
          startOffset: 0,
          duration: 0.075,
          peakGain: 0.085,
          attack: 0.004,
        });
        scheduleTone(ctx, {
          freq: 880,
          type: 'sine',
          startOffset: 0.055,
          duration: 0.12,
          peakGain: 0.095,
          attack: 0.004,
        });
        break;

      case 'delete':
        // Gentle paper swipe descending pop
        scheduleNoiseClick(ctx, 0, 0.045, 1400, 0.06);
        scheduleTone(ctx, {
          freq: 390,
          endFreq: 175,
          type: 'sine',
          startOffset: 0,
          duration: 0.095,
          peakGain: 0.085,
          attack: 0.004,
        });
        break;

      case 'error':
        // Low muted double bump
        scheduleTone(ctx, {
          freq: 196,
          endFreq: 165,
          type: 'sawtooth',
          startOffset: 0,
          duration: 0.07,
          peakGain: 0.045,
          attack: 0.005,
        });
        scheduleTone(ctx, {
          freq: 165,
          endFreq: 138,
          type: 'triangle',
          startOffset: 0.08,
          duration: 0.095,
          peakGain: 0.075,
          attack: 0.005,
        });
        break;

      case 'jar':
        // Glassy jar clink & harmonic ring
        scheduleTone(ctx, {
          freq: 880,
          endFreq: 865,
          type: 'sine',
          startOffset: 0,
          duration: 0.18,
          peakGain: 0.075,
          attack: 0.002,
        });
        scheduleTone(ctx, {
          freq: 1318.5,
          type: 'sine',
          startOffset: 0.025,
          duration: 0.22,
          peakGain: 0.065,
          attack: 0.002,
        });
        scheduleNoiseClick(ctx, 0, 0.015, 4200, 0.04);
        break;

      case 'celebrate':
        // Warm 4-note milestone arpeggio (C5-E5-G5-C6)
        scheduleTone(ctx, {
          freq: 523.25,
          type: 'triangle',
          startOffset: 0,
          duration: 0.14,
          peakGain: 0.09,
        });
        scheduleTone(ctx, {
          freq: 659.25,
          type: 'triangle',
          startOffset: 0.07,
          duration: 0.14,
          peakGain: 0.095,
        });
        scheduleTone(ctx, {
          freq: 783.99,
          type: 'sine',
          startOffset: 0.14,
          duration: 0.18,
          peakGain: 0.1,
        });
        scheduleTone(ctx, {
          freq: 1046.5,
          type: 'sine',
          startOffset: 0.22,
          duration: 0.28,
          peakGain: 0.11,
        });
        break;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Resets cached in-memory preference & cooldowns (useful for unit tests).
 */
export function __resetSoundStateForTests(): void {
  initializedPref = null;
  lastPlayedAt.clear();
}
