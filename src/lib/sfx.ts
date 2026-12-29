/**
 * Subtle tactile card acoustic & haptic engine using CC0 Kenney Casino Audio clips.
 * - Sets navigator.audioSession.type = 'ambient' when supported so iOS mute switch is respected.
 * - Defaults OFF on touch / coarse-pointer devices unless explicitly enabled in localStorage.
 * - Defaults ON on desktop at a calm, low gain with a 55ms debounce and 4-voice cap.
 * - Fires subtle optional haptic feedback on key card snaps when supported and not reduced-motion.
 */

export type SoundKind =
  | 'boxOpen'
  | 'fan'
  | 'slide'
  | 'place'
  | 'select'
  | 'stack'
  | 'discard'
  | 'shuffle';

const SOUND_FILES: Record<SoundKind, string[]> = {
  boxOpen: ['/sfx/box-open.mp3'],
  fan: ['/sfx/fan-1.mp3', '/sfx/fan-2.mp3'],
  slide: ['/sfx/slide-1.mp3', '/sfx/slide-2.mp3', '/sfx/slide-3.mp3', '/sfx/slide-4.mp3'],
  place: ['/sfx/place-1.mp3', '/sfx/place-2.mp3', '/sfx/place-3.mp3', '/sfx/place-4.mp3'],
  select: ['/sfx/place-1.mp3', '/sfx/place-2.mp3', '/sfx/place-3.mp3'],
  stack: ['/sfx/place-2.mp3', '/sfx/place-4.mp3'],
  discard: ['/sfx/discard-1.mp3', '/sfx/discard-2.mp3'],
  shuffle: ['/sfx/shuffle.mp3'],
};

const GAIN_BASE: Record<SoundKind, number> = {
  boxOpen: 0.42,
  fan: 0.36,
  slide: 0.32,
  place: 0.38,
  select: 0.36,
  stack: 0.4,
  discard: 0.32,
  shuffle: 0.38,
};

const HAPTIC_KINDS = new Set<SoundKind>(['place', 'select', 'stack']);
const MIN_GAP_MS = 55;
const MAX_ACTIVE_VOICES = 4;

type AudioSessionNavigator = Navigator & {
  audioSession?: {
    type: string;
  };
};

class CardSoundEngine {
  private ctx: AudioContext | null = null;
  private cache = new Map<string, AudioBuffer>();
  private loading = new Map<string, Promise<AudioBuffer | null>>();
  private enabled = true;
  private lastIndex: Partial<Record<SoundKind, number>> = {};
  private lastPlayAt = 0;
  private lastHapticAt = 0;
  private activeVoices = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      this.configureAudioSession();
      const saved = window.localStorage.getItem('groove_sfx');
      const prefersReduced = this.prefersReducedMotion();
      const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;

      if (saved === 'on') {
        this.enabled = true;
      } else if (saved === 'off') {
        this.enabled = false;
      } else if (prefersReduced || isCoarsePointer) {
        this.enabled = false;
      } else {
        this.enabled = true;
      }
    }
  }

  private prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }

  private configureAudioSession(): void {
    if (typeof navigator === 'undefined') return;
    const nav = navigator as AudioSessionNavigator;
    if (nav.audioSession && 'type' in nav.audioSession) {
      try {
        nav.audioSession.type = 'ambient';
      } catch {
        // Ignore browsers that expose audioSession as read-only
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('groove_sfx', next ? 'on' : 'off');
      } catch {
        // Ignore storage quota / private-browsing errors
      }
    }
    if (next) {
      this.unlock();
    }
  }

  public toggle(): boolean {
    const next = !this.enabled;
    this.setEnabled(next);
    return next;
  }

  public unlock(): void {
    this.configureAudioSession();
    this.ensureContext();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    this.configureAudioSession();
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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

  private triggerHaptic(kind: SoundKind, now: number): void {
    if (!HAPTIC_KINDS.has(kind)) return;
    if (this.prefersReducedMotion()) return;
    if (now - this.lastHapticAt < MIN_GAP_MS) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      this.lastHapticAt = now;
      try {
        navigator.vibrate(10);
      } catch {
        // Ignore unsupported vibration environments
      }
    }
  }

  public play(kind: SoundKind): void {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this.triggerHaptic(kind, now);

    if (!this.enabled) return;
    if (now - this.lastPlayAt < MIN_GAP_MS) return;
    if (this.activeVoices >= MAX_ACTIVE_VOICES) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.lastPlayAt = now;

    const variants = SOUND_FILES[kind];
    let idx = Math.floor(Math.random() * variants.length);
    if (variants.length > 1 && idx === this.lastIndex[kind]) {
      idx = (idx + 1) % variants.length;
    }
    this.lastIndex[kind] = idx;
    const url = variants[idx];

    this.loadBuffer(url, ctx).then((buffer) => {
      if (!buffer || !this.enabled) return;
      if (this.activeVoices >= MAX_ACTIVE_VOICES) return;

      try {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.playbackRate.value = 0.95 + Math.random() * 0.1;

        const gain = ctx.createGain();
        const base = GAIN_BASE[kind];
        gain.gain.value = base * (0.9 + Math.random() * 0.18);

        source.connect(gain);
        gain.connect(ctx.destination);

        this.activeVoices += 1;
        source.onended = () => {
          this.activeVoices = Math.max(0, this.activeVoices - 1);
        };

        source.start(0);
      } catch {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
      }
    });
  }
}

export const sfx = new CardSoundEngine();
