/**
 * Subtle tactile card sound engine using CC0 Kenney Casino Audio clips.
 * - Plays softly with slight pitch & volume variation so it never sounds mechanical.
 * - Respects mute toggle, prefers-reduced-motion, and stays completely silent until user interaction.
 */

type SoundKind = 'boxOpen' | 'fan' | 'slide' | 'place' | 'discard' | 'shuffle';

const SOUND_FILES: Record<SoundKind, string[]> = {
  boxOpen: ['/sfx/box-open.mp3'],
  fan: ['/sfx/fan-1.mp3', '/sfx/fan-2.mp3'],
  slide: ['/sfx/slide-1.mp3', '/sfx/slide-2.mp3', '/sfx/slide-3.mp3', '/sfx/slide-4.mp3'],
  place: ['/sfx/place-1.mp3', '/sfx/place-2.mp3', '/sfx/place-3.mp3', '/sfx/place-4.mp3'],
  discard: ['/sfx/discard-1.mp3', '/sfx/discard-2.mp3'],
  shuffle: ['/sfx/shuffle.mp3'],
};

const GAIN_BASE: Record<SoundKind, number> = {
  boxOpen: 0.24,
  fan: 0.2,
  slide: 0.16,
  place: 0.22,
  discard: 0.16,
  shuffle: 0.22,
};

class CardSoundEngine {
  private ctx: AudioContext | null = null;
  private cache = new Map<string, AudioBuffer>();
  private loading = new Map<string, Promise<AudioBuffer | null>>();
  private enabled = true;
  private lastIndex: Partial<Record<SoundKind, number>> = {};

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('groove_sfx');
      if (saved === 'off') this.enabled = false;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        this.enabled = false;
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('groove_sfx', next ? 'on' : 'off');
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private async loadBuffer(url: string, ctx: AudioContext): Promise<AudioBuffer | null> {
    if (this.cache.has(url)) return this.cache.get(url)!;
    if (this.loading.has(url)) return this.loading.get(url)!;

    const promise = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => (buf ? ctx.decodeAudioData(buf) : null))
      .then((decoded) => {
        if (decoded) this.cache.set(url, decoded);
        return decoded;
      })
      .catch(() => null);

    this.loading.set(url, promise);
    return promise;
  }

  public play(kind: SoundKind): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const variants = SOUND_FILES[kind];
    let idx = Math.floor(Math.random() * variants.length);
    if (variants.length > 1 && idx === this.lastIndex[kind]) {
      idx = (idx + 1) % variants.length;
    }
    this.lastIndex[kind] = idx;
    const url = variants[idx];

    this.loadBuffer(url, ctx).then((buffer) => {
      if (!buffer || !this.enabled) return;
      try {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        // Subtle organic pitch jitter (0.94 to 1.06)
        source.playbackRate.value = 0.94 + Math.random() * 0.12;

        const gain = ctx.createGain();
        const base = GAIN_BASE[kind];
        gain.gain.value = base * (0.88 + Math.random() * 0.24);

        source.connect(gain);
        gain.connect(ctx.destination);
        source.start(0);
      } catch {
        // Ignore audio playback errors in locked/headless environments
      }
    });
  }
}

export const sfx = new CardSoundEngine();
