import type { MusicTrackId, StageTheme } from '../core/types.ts';

export type MusicTrack = MusicTrackId;

export function themeToBattleTrack(theme: StageTheme): MusicTrack {
  if (theme === 'sewer') return 'battle_sewer';
  if (theme === 'breezy') return 'battle_bridge';
  if (theme === 'sunset') return 'battle_altar';
  return 'battle_cliff';
}

// Local high-quality PeriTune orchestral MP3 tracks (works offline & file://).
// Synth remains as automatic fallback if an audio file cannot be loaded.
export const TRACK_AUDIO_URLS: Partial<Record<MusicTrack, string>> = {
  title: './assets/audio/title.mp3',
  worldmap: './assets/audio/worldmap.mp3',
  battle_sewer: './assets/audio/battle_esgoto_1.mp3',
  battle_esgoto_1: './assets/audio/battle_esgoto_1.mp3',
  battle_esgoto_2: './assets/audio/battle_esgoto_2.mp3',
  battle_esgoto_3: './assets/audio/battle_esgoto_3.mp3',
  battle_esgoto_4: './assets/audio/battle_esgoto_4.mp3',
  battle_esgoto_5: './assets/audio/battle_esgoto_5.mp3',
  battle_esgoto_6: './assets/audio/battle_esgoto_6.mp3',
  battle_cliff: './assets/audio/battle_cliff.mp3',
  battle_bridge: './assets/audio/battle_bridge.mp3',
  battle_altar: './assets/audio/battle_altar.mp3',
  battle_cidadela: './assets/audio/battle_cidadela.mp3',
  battle_santuario: './assets/audio/battle_santuario.mp3',
  battle_boss: './assets/audio/battle_boss.mp3',
  victory: './assets/audio/victory.mp3',
  defeat: './assets/audio/defeat.mp3',
};

interface TrackSession {
  id: number;
  track: MusicTrack;
  bus: GainNode;
  sources: Set<AudioScheduledSourceNode>;
  schedulerTimer: number | null;
  ambientTimers: number[];
  cleanupTimer: number | null;
  stopped: boolean;
}

interface ChordDef {
  root: number;
  notes: number[];
  bass?: number;
}

interface MelodyNote {
  step: number;
  midi: number;
  durSteps: number;
  gain?: number;
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

// Track musical definitions (MIDI note numbers).
// morning: G Major — sunlit plateau harp, lyrical flute lead, gentle breeze.
const MORNING_CHORDS: ChordDef[] = [
  { root: 43, notes: [55, 62, 66, 69, 71] }, // Gmaj9
  { root: 42, notes: [54, 62, 66, 69, 74] }, // D/F#
  { root: 40, notes: [52, 59, 62, 67, 71] }, // Em7
  { root: 48, notes: [55, 60, 64, 67, 71] }, // Cmaj9
  { root: 47, notes: [55, 59, 62, 67, 74] }, // G/B
  { root: 45, notes: [57, 60, 64, 67, 71] }, // Am9
  { root: 48, notes: [55, 60, 64, 67, 74] }, // Cmaj9
  { root: 38, notes: [50, 57, 62, 66, 69] }, // D
];

const MORNING_FLUTE: MelodyNote[] = [
  { step: 0, midi: 74, durSteps: 3, gain: 0.072 },
  { step: 3, midi: 78, durSteps: 1, gain: 0.056 },
  { step: 4, midi: 79, durSteps: 4, gain: 0.075 },
  { step: 8, midi: 78, durSteps: 2, gain: 0.068 },
  { step: 10, midi: 74, durSteps: 2, gain: 0.064 },
  { step: 12, midi: 71, durSteps: 4, gain: 0.068 },
  { step: 16, midi: 72, durSteps: 2, gain: 0.068 },
  { step: 18, midi: 74, durSteps: 2, gain: 0.07 },
  { step: 20, midi: 76, durSteps: 4, gain: 0.074 },
  { step: 26, midi: 74, durSteps: 2, gain: 0.062 },
  { step: 28, midi: 71, durSteps: 4, gain: 0.065 },
  { step: 32, midi: 74, durSteps: 3, gain: 0.074 },
  { step: 35, midi: 79, durSteps: 1, gain: 0.06 },
  { step: 36, midi: 81, durSteps: 4, gain: 0.078 },
  { step: 40, midi: 79, durSteps: 2, gain: 0.07 },
  { step: 42, midi: 76, durSteps: 2, gain: 0.065 },
  { step: 44, midi: 72, durSteps: 4, gain: 0.066 },
  { step: 48, midi: 74, durSteps: 2, gain: 0.066 },
  { step: 50, midi: 76, durSteps: 2, gain: 0.07 },
  { step: 52, midi: 79, durSteps: 3, gain: 0.074 },
  { step: 56, midi: 78, durSteps: 4, gain: 0.07 },
  { step: 60, midi: 74, durSteps: 4, gain: 0.06 },
];

// breezy: D Dorian — mysterious plucked motif, airy pad, mountain wind, distant thunder.
const BREEZY_CHORDS: ChordDef[] = [
  { root: 38, notes: [50, 57, 60, 64, 65] }, // Dm9
  { root: 38, notes: [50, 55, 59, 62, 67] }, // G/D
  { root: 40, notes: [52, 55, 59, 62, 67] }, // Em7
  { root: 41, notes: [53, 57, 60, 64, 69] }, // Fmaj7
  { root: 38, notes: [50, 57, 60, 62, 65] }, // Dm7
  { root: 45, notes: [57, 60, 64, 67, 69] }, // Am7
  { root: 43, notes: [55, 59, 62, 64, 67] }, // G6
  { root: 45, notes: [57, 62, 64, 67, 69] }, // Asus4/Am7
];

const BREEZY_MOTIF: MelodyNote[] = [
  { step: 0, midi: 69, durSteps: 2, gain: 0.062 },
  { step: 2, midi: 72, durSteps: 1, gain: 0.05 },
  { step: 3, midi: 74, durSteps: 2, gain: 0.064 },
  { step: 6, midi: 71, durSteps: 2, gain: 0.052 },
  { step: 8, midi: 69, durSteps: 3, gain: 0.058 },
  { step: 11, midi: 67, durSteps: 2, gain: 0.048 },
  { step: 14, midi: 64, durSteps: 2, gain: 0.05 },
  { step: 16, midi: 67, durSteps: 2, gain: 0.058 },
  { step: 19, midi: 71, durSteps: 2, gain: 0.056 },
  { step: 22, midi: 69, durSteps: 2, gain: 0.052 },
  { step: 24, midi: 65, durSteps: 3, gain: 0.06 },
  { step: 27, midi: 69, durSteps: 2, gain: 0.052 },
  { step: 30, midi: 72, durSteps: 2, gain: 0.054 },
  { step: 32, midi: 74, durSteps: 2, gain: 0.064 },
  { step: 34, midi: 72, durSteps: 1, gain: 0.048 },
  { step: 35, midi: 71, durSteps: 2, gain: 0.056 },
  { step: 38, midi: 67, durSteps: 2, gain: 0.052 },
  { step: 40, midi: 69, durSteps: 3, gain: 0.06 },
  { step: 43, midi: 64, durSteps: 2, gain: 0.048 },
  { step: 46, midi: 62, durSteps: 2, gain: 0.05 },
  { step: 48, midi: 67, durSteps: 2, gain: 0.056 },
  { step: 51, midi: 69, durSteps: 2, gain: 0.056 },
  { step: 54, midi: 71, durSteps: 2, gain: 0.058 },
  { step: 56, midi: 69, durSteps: 3, gain: 0.058 },
  { step: 60, midi: 64, durSteps: 4, gain: 0.048 },
];

const BREEZY_FLUTE_ECHO: MelodyNote[] = [
  { step: 12, midi: 76, durSteps: 5, gain: 0.038 },
  { step: 28, midi: 74, durSteps: 5, gain: 0.035 },
  { step: 44, midi: 79, durSteps: 5, gain: 0.036 },
  { step: 58, midi: 76, durSteps: 6, gain: 0.034 },
];

// sunset: A Harmonic/Natural Minor — heroic driving arpeggio, choir/brass pad, pulse bass.
const SUNSET_CHORDS: ChordDef[] = [
  { root: 33, notes: [57, 60, 64, 69] }, // Am
  { root: 29, notes: [53, 57, 60, 64] }, // Fmaj7
  { root: 38, notes: [50, 53, 57, 60] }, // Dm7
  { root: 40, notes: [52, 56, 59, 62] }, // E7 (harmonic minor pull)
  { root: 33, notes: [57, 60, 64, 72] }, // Am
  { root: 31, notes: [55, 59, 62, 67] }, // G
  { root: 29, notes: [53, 57, 60, 64] }, // Fmaj7
  { root: 40, notes: [52, 56, 59, 64] }, // E7
];

const SUNSET_LEAD: MelodyNote[] = [
  { step: 0, midi: 69, durSteps: 6, gain: 0.068 },
  { step: 6, midi: 72, durSteps: 2, gain: 0.062 },
  { step: 8, midi: 71, durSteps: 4, gain: 0.064 },
  { step: 12, midi: 69, durSteps: 4, gain: 0.06 },
  { step: 16, midi: 72, durSteps: 6, gain: 0.072 },
  { step: 22, midi: 74, durSteps: 2, gain: 0.066 },
  { step: 24, midi: 76, durSteps: 4, gain: 0.076 },
  { step: 28, midi: 71, durSteps: 4, gain: 0.068 }, // raised tension over E7
  { step: 32, midi: 76, durSteps: 6, gain: 0.074 },
  { step: 38, midi: 74, durSteps: 2, gain: 0.066 },
  { step: 40, midi: 72, durSteps: 4, gain: 0.066 },
  { step: 44, midi: 71, durSteps: 4, gain: 0.064 },
  { step: 48, midi: 69, durSteps: 4, gain: 0.066 },
  { step: 52, midi: 72, durSteps: 4, gain: 0.068 },
  { step: 56, midi: 76, durSteps: 4, gain: 0.078 },
  { step: 60, midi: 75, durSteps: 2, gain: 0.064 }, // dramatic chromatic approach
  { step: 62, midi: 76, durSteps: 2, gain: 0.072 },
];

export class MusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private duckGain: GainNode | null = null;
  private muteGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private canPan = false;

  public muted = false;
  private volume = 0.78;

  getVolume(): number {
    return this.volume;
  }
  private currentTrack: MusicTrack | null = null;
  private activeSession: TrackSession | null = null;
  private sessionSeq = 0;
  private activeAudio: HTMLAudioElement | null = null;
  private activeAudioTrack: MusicTrack | null = null;
  private audioFadeTimer: number | null = null;
  private audioFadeFactor = 1;
  private duckFactor = 1;
  private duckTimer: number | null = null;
  private failedAudioUrls = new Set<string>();
  private preloadedAudio = new Map<string, HTMLAudioElement>();

  unlock(): void {
    try {
      if (!this.ctx) {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.buildMasterGraph(this.ctx);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx
          .resume()
          .then(() => {
            if (
              this.currentTrack &&
              !this.activeAudio &&
              !this.activeSession &&
              !TRACK_AUDIO_URLS[this.currentTrack]
            ) {
              this.startTrack(this.currentTrack);
            }
          })
          .catch(() => {});
      } else if (
        this.currentTrack &&
        !this.activeAudio &&
        !this.activeSession &&
        !TRACK_AUDIO_URLS[this.currentTrack]
      ) {
        this.startTrack(this.currentTrack);
      }
    } catch {
      // Gracefully stay silent if Web Audio is blocked or unsupported.
    }
  }

  private buildMasterGraph(ctx: AudioContext): void {
    this.canPan = typeof ctx.createStereoPanner === 'function';

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, ctx.currentTime);
    compressor.knee.setValueAtTime(22, ctx.currentTime);
    compressor.ratio.setValueAtTime(4, ctx.currentTime);
    compressor.attack.setValueAtTime(0.015, ctx.currentTime);
    compressor.release.setValueAtTime(0.25, ctx.currentTime);

    const muteGain = ctx.createGain();
    muteGain.gain.setValueAtTime(this.muted ? 0.0001 : 1, ctx.currentTime);

    const duckGain = ctx.createGain();
    duckGain.gain.setValueAtTime(1, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume, ctx.currentTime);

    const dryBus = ctx.createGain();
    dryBus.gain.setValueAtTime(1, ctx.currentTime);

    // Crisp subtle stereo shimmer/delay bus (tightened so battles punch hard).
    const reverbSend = ctx.createGain();
    reverbSend.gain.setValueAtTime(0.28, ctx.currentTime);

    const preHP = ctx.createBiquadFilter();
    preHP.type = 'highpass';
    preHP.frequency.setValueAtTime(150, ctx.currentTime);

    const preLP = ctx.createBiquadFilter();
    preLP.type = 'lowpass';
    preLP.frequency.setValueAtTime(2900, ctx.currentTime);

    const delayL = ctx.createDelay(1.0);
    delayL.delayTime.setValueAtTime(0.29, ctx.currentTime);

    const delayR = ctx.createDelay(1.0);
    delayR.delayTime.setValueAtTime(0.43, ctx.currentTime);

    const delayC = ctx.createDelay(1.0);
    delayC.delayTime.setValueAtTime(0.17, ctx.currentTime);

    const dampL = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampL.frequency.setValueAtTime(2100, ctx.currentTime);

    const dampR = ctx.createBiquadFilter();
    dampR.type = 'lowpass';
    dampR.frequency.setValueAtTime(1950, ctx.currentTime);

    const fbLtoR = ctx.createGain();
    fbLtoR.gain.setValueAtTime(0.4, ctx.currentTime);

    const fbRtoL = ctx.createGain();
    fbRtoL.gain.setValueAtTime(0.36, ctx.currentTime);

    const fbC = ctx.createGain();
    fbC.gain.setValueAtTime(0.22, ctx.currentTime);

    const wetL = ctx.createGain();
    wetL.gain.setValueAtTime(0.44, ctx.currentTime);

    const wetR = ctx.createGain();
    wetR.gain.setValueAtTime(0.44, ctx.currentTime);

    const wetC = ctx.createGain();
    wetC.gain.setValueAtTime(0.24, ctx.currentTime);

    reverbSend.connect(preHP);
    preHP.connect(preLP);

    preLP.connect(delayL);
    preLP.connect(delayR);
    preLP.connect(delayC);

    delayL.connect(dampL);
    delayR.connect(dampR);

    // Cross-fed stereo feedback for lush shimmering width
    dampL.connect(fbLtoR);
    fbLtoR.connect(delayR);

    dampR.connect(fbRtoL);
    fbRtoL.connect(delayL);

    delayC.connect(fbC);
    fbC.connect(delayC);

    if (this.canPan) {
      const panL = ctx.createStereoPanner();
      panL.pan.setValueAtTime(-0.68, ctx.currentTime);
      const panR = ctx.createStereoPanner();
      panR.pan.setValueAtTime(0.68, ctx.currentTime);
      dampL.connect(wetL);
      wetL.connect(panL);
      panL.connect(masterGain);
      dampR.connect(wetR);
      wetR.connect(panR);
      panR.connect(masterGain);
    } else {
      dampL.connect(wetL);
      wetL.connect(masterGain);
      dampR.connect(wetR);
      wetR.connect(masterGain);
    }

    delayC.connect(wetC);
    wetC.connect(masterGain);

    dryBus.connect(masterGain);
    masterGain.connect(duckGain);
    duckGain.connect(muteGain);
    muteGain.connect(compressor);
    compressor.connect(ctx.destination);

    this.dryBus = dryBus;
    this.reverbSend = reverbSend;
    this.masterGain = masterGain;
    this.duckGain = duckGain;
    this.muteGain = muteGain;
    this.noiseBuffer = this.createNoiseBuffer(ctx, 4.0);
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    // Gentle pink-tinted noise for natural wind and distant thunder.
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = clamp((b0 + b1 + b2 + white * 0.18) * 1.4, -1, 1);
    }
    // Crossfade the loop seam cleanly so continuous wind beds never click.
    const fadeSamples = Math.min(2048, Math.floor(length / 8));
    for (let i = 0; i < fadeSamples; i++) {
      const t = i / fadeSamples;
      const tail = data[length - fadeSamples + i];
      data[i] = data[i] * t + tail * (1 - t);
    }
    return buf;
  }

  preload(track: MusicTrack): void {
    const url = TRACK_AUDIO_URLS[track];
    if (!url || typeof Audio === 'undefined' || this.failedAudioUrls.has(url)) return;
    if (this.preloadedAudio.has(url)) return;
    const el = new Audio();
    el.preload = 'auto';
    el.src = url;
    try {
      el.load();
    } catch {
      // Ignore preload errors on restricted browsers.
    }
    this.preloadedAudio.set(url, el);
  }

  private applyAudioVolume(): void {
    if (!this.activeAudio) return;
    if (this.muted) {
      this.activeAudio.volume = 0;
      return;
    }
    this.activeAudio.volume = clamp(this.volume * this.audioFadeFactor * this.duckFactor * 0.85, 0, 1);
  }

  private stopAudioElement(fadeMs = 260): void {
    if (this.audioFadeTimer !== null) {
      window.clearInterval(this.audioFadeTimer);
      this.audioFadeTimer = null;
    }
    const old = this.activeAudio;
    this.activeAudio = null;
    this.activeAudioTrack = null;
    if (!old) return;
    if (fadeMs <= 0 || old.paused || old.volume <= 0.01) {
      try {
        old.pause();
        old.currentTime = 0;
      } catch {
        // Ignore cleanup errors.
      }
      return;
    }
    const startVol = old.volume;
    const steps = 8;
    let i = 0;
    const t = window.setInterval(() => {
      i++;
      const frac = Math.max(0, 1 - i / steps);
      try {
        old.volume = startVol * frac;
      } catch {
        // Ignore.
      }
      if (i >= steps) {
        window.clearInterval(t);
        try {
          old.pause();
          old.currentTime = 0;
        } catch {
          // Ignore.
        }
      }
    }, Math.max(16, Math.round(fadeMs / steps)));
  }

  private playAudioFile(track: MusicTrack, url: string): boolean {
    if (typeof Audio === 'undefined') return false;
    if (this.failedAudioUrls.has(url)) return false;

    if (this.activeSession) {
      this.fadeOutSession(this.activeSession, 0.25);
      this.activeSession = null;
    }
    this.stopAudioElement(280);

    const cached = this.preloadedAudio.get(url);
    const el = cached ?? new Audio(url);
    if (cached) {
      try {
        el.pause();
        el.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata loads.
      }
    }
    el.loop = track !== 'victory' && track !== 'defeat';
    el.preload = 'auto';
    el.muted = this.muted;
    this.audioFadeFactor = 0.05;
    el.volume = 0;

    this.activeAudio = el;
    this.activeAudioTrack = track;

    const fallbackToSynth = () => {
      if (this.activeAudio !== el) return;
      this.failedAudioUrls.add(url);
      this.stopAudioElement(0);
      if (this.currentTrack === track) {
        this.unlock();
        if (this.ctx && this.ctx.state === 'running') {
          this.startTrack(track);
        }
      }
    };

    el.addEventListener('error', fallbackToSynth, { once: true });

    const p = el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // Autoplay blocked until next user gesture — keep activeAudioTrack null so next play() retries.
        if (this.activeAudio === el) {
          this.activeAudio = null;
          this.activeAudioTrack = null;
        }
      });
    }

    const fadeSteps = 10;
    let step = 0;
    this.audioFadeTimer = window.setInterval(() => {
      if (this.activeAudio !== el) {
        if (this.audioFadeTimer !== null) {
          window.clearInterval(this.audioFadeTimer);
          this.audioFadeTimer = null;
        }
        return;
      }
      step++;
      this.audioFadeFactor = clamp(step / fadeSteps, 0, 1);
      this.applyAudioVolume();
      if (step >= fadeSteps && this.audioFadeTimer !== null) {
        window.clearInterval(this.audioFadeTimer);
        this.audioFadeTimer = null;
      }
    }, 35);

    return true;
  }

  play(track: MusicTrack): void {
    this.currentTrack = track;
    const url = TRACK_AUDIO_URLS[track];
    if (url) {
      if (this.activeAudio && this.activeAudioTrack === track && !this.activeAudio.paused) {
        return;
      }
      if (this.playAudioFile(track, url)) {
        return;
      }
    } else {
      this.stopAudioElement(240);
    }

    if (!this.ctx) {
      this.unlock();
      if (!this.ctx) return;
    }
    if (this.ctx.state === 'closed') return;
    if (this.ctx.state === 'suspended') {
      this.ctx
        .resume()
        .then(() => {
          if (this.currentTrack === track && !this.activeAudio && (!this.activeSession || this.activeSession.track !== track)) {
            this.startTrack(track);
          }
        })
        .catch(() => {});
      return;
    }
    if (this.activeSession && !this.activeSession.stopped && this.activeSession.track === track) {
      return;
    }
    this.startTrack(track);
  }

  stop(): void {
    this.currentTrack = null;
    this.stopAudioElement(240);
    this.fadeOutSession(this.activeSession, 0.24);
    this.activeSession = null;
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.activeAudio) {
      this.activeAudio.muted = m;
      this.applyAudioVolume();
    }
    if (!this.ctx || !this.muteGain || this.ctx.state === 'closed') return;
    const now = this.ctx.currentTime;
    this.muteGain.gain.cancelScheduledValues(now);
    this.muteGain.gain.setValueAtTime(Math.max(0.0001, this.muteGain.gain.value), now);
    this.muteGain.gain.exponentialRampToValueAtTime(m ? 0.0001 : 1, now + 0.06);
  }

  setVolume(v: number): void {
    this.volume = clamp(v, 0, 1);
    this.applyAudioVolume();
    if (!this.ctx || !this.masterGain || this.ctx.state === 'closed') return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.08);
  }

  duckFor(seconds: number, factor = 0.25): void {
    const dur = Math.max(0.15, seconds);
    const target = clamp(factor, 0.02, 1);

    this.duckFactor = target;
    this.applyAudioVolume();
    if (this.duckTimer !== null) window.clearTimeout(this.duckTimer);
    this.duckTimer = window.setTimeout(() => {
      this.duckFactor = 1;
      this.applyAudioVolume();
      this.duckTimer = null;
    }, Math.round((dur + 0.25) * 1000));

    if (!this.ctx || !this.duckGain || this.ctx.state === 'closed') return;
    const now = this.ctx.currentTime;
    const param = this.duckGain.gain;
    param.cancelScheduledValues(now);
    param.setValueAtTime(Math.max(0.0001, param.value), now);
    param.exponentialRampToValueAtTime(target, now + 0.08);
    param.setValueAtTime(target, now + dur);
    param.exponentialRampToValueAtTime(1, now + dur + 0.45);
  }

  /** Smoothly lowers or restores music volume (used during narrative cutscenes). */
  setDuck(factor = 1, rampSec = 0.35): void {
    const target = clamp(factor, 0.05, 1);
    if (this.duckTimer !== null) {
      window.clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    this.duckFactor = target;
    this.applyAudioVolume();
    if (!this.ctx || !this.duckGain || this.ctx.state === 'closed') return;
    const now = this.ctx.currentTime;
    const param = this.duckGain.gain;
    param.cancelScheduledValues(now);
    param.setValueAtTime(Math.max(0.0001, param.value), now);
    param.linearRampToValueAtTime(target, now + Math.max(0.05, rampSec));
  }

  getCurrentTrack(): MusicTrack | null {
    return this.currentTrack;
  }

  private startTrack(track: MusicTrack): void {
    if (!this.ctx || !this.dryBus || !this.reverbSend || this.ctx.state === 'closed') return;
    if (this.activeSession) {
      this.fadeOutSession(this.activeSession, 0.35);
      this.activeSession = null;
    }

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, now);
    bus.gain.linearRampToValueAtTime(1, now + (track === 'victory' ? 0.08 : 0.45));

    const send = ctx.createGain();
    const highReverb =
      track === 'title' ||
      track === 'battle_santuario' ||
      track === 'battle_esgoto_1' ||
      track === 'battle_esgoto_2' ||
      track === 'battle_esgoto_3' ||
      track === 'battle_esgoto_6';
    send.gain.setValueAtTime(track === 'sunset' ? 0.34 : highReverb ? 0.62 : 0.48, now);

    bus.connect(this.dryBus);
    bus.connect(send);
    send.connect(this.reverbSend);

    const session: TrackSession = {
      id: ++this.sessionSeq,
      track,
      bus,
      sources: new Set(),
      schedulerTimer: null,
      ambientTimers: [],
      cleanupTimer: null,
      stopped: false,
    };
    this.activeSession = session;

    switch (track) {
      case 'title':
        this.runTitle(session);
        break;
      case 'worldmap':
        this.runWorldMap(session);
        break;
      case 'morning':
        this.runMorning(session);
        break;
      case 'breezy':
        this.runBreezy(session);
        break;
      case 'sunset':
        this.runSunset(session);
        break;
      case 'battle_sewer':
      case 'battle_esgoto_1':
        this.runBattleEsgoto1(session);
        break;
      case 'battle_esgoto_2':
        this.runBattleEsgoto2(session);
        break;
      case 'battle_esgoto_3':
        this.runBattleEsgoto3(session);
        break;
      case 'battle_esgoto_4':
        this.runBattleEsgoto4(session);
        break;
      case 'battle_esgoto_5':
        this.runBattleEsgoto5(session);
        break;
      case 'battle_esgoto_6':
        this.runBattleEsgoto6(session);
        break;
      case 'battle_cliff':
        this.runBattleCliff(session);
        break;
      case 'battle_bridge':
        this.runBattleBridge(session);
        break;
      case 'battle_altar':
        this.runBattleAltar(session);
        break;
      case 'battle_cidadela':
        this.runBattleCidadela(session);
        break;
      case 'battle_santuario':
        this.runBattleSantuario(session);
        break;
      case 'battle_boss':
        this.runBattleBoss(session);
        break;
      case 'victory':
        this.runVictory(session);
        break;
      case 'defeat':
        this.runDefeat(session);
        break;
    }
  }

  private fadeOutSession(session: TrackSession | null, fadeSec: number): void {
    if (!session || session.stopped) return;
    session.stopped = true;
    if (session.schedulerTimer !== null) {
      window.clearInterval(session.schedulerTimer);
      session.schedulerTimer = null;
    }
    for (const timer of session.ambientTimers) {
      window.clearTimeout(timer);
    }
    session.ambientTimers.length = 0;

    if (!this.ctx || this.ctx.state === 'closed') {
      session.sources.clear();
      return;
    }

    const now = this.ctx.currentTime;
    try {
      session.bus.gain.cancelScheduledValues(now);
      session.bus.gain.setValueAtTime(Math.max(0.0001, session.bus.gain.value), now);
      session.bus.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
    } catch {
      // Ignore audio param errors on closing contexts.
    }

    session.cleanupTimer = window.setTimeout(() => {
      for (const src of session.sources) {
        try {
          src.stop();
        } catch {
          // Already stopped.
        }
        try {
          src.disconnect();
        } catch {
          // Already disconnected.
        }
      }
      session.sources.clear();
      try {
        session.bus.disconnect();
      } catch {
        // Already disconnected.
      }
      session.cleanupTimer = null;
    }, Math.ceil((fadeSec + 0.08) * 1000));
  }

  private isSessionActive(session: TrackSession): boolean {
    return !session.stopped && this.activeSession === session && !!this.ctx && this.ctx.state === 'running';
  }

  private trackSource(session: TrackSession, src: AudioScheduledSourceNode): void {
    session.sources.add(src);
    src.onended = () => {
      session.sources.delete(src);
      try {
        src.disconnect();
      } catch {
        // Already disconnected.
      }
    };
  }

  private connectWithPan(session: TrackSession, node: AudioNode, pan = 0): AudioNode {
    if (!this.ctx || !this.canPan || pan === 0) {
      node.connect(session.bus);
      return node;
    }
    const panner = this.ctx.createStereoPanner();
    panner.pan.setValueAtTime(clamp(pan, -1, 1), this.ctx.currentTime);
    node.connect(panner);
    panner.connect(session.bus);
    return panner;
  }

  private startLookahead(
    session: TrackSession,
    stepDur: number,
    totalSteps: number,
    onStep: (step: number, time: number) => void
  ): void {
    if (!this.ctx) return;
    let step = 0;
    let nextTime = this.ctx.currentTime + 0.06;
    const lookahead = 0.28;

    const tick = (): void => {
      if (!this.isSessionActive(session) || !this.ctx) return;
      const now = this.ctx.currentTime;
      // Avoid burst-scheduling stale notes after background tab throttling.
      if (nextTime < now - 0.15) {
        nextTime = now + 0.05;
      }
      while (nextTime < now + lookahead) {
        onStep(step, nextTime);
        step = (step + 1) % totalSteps;
        nextTime += stepDur;
      }
    };

    tick();
    session.schedulerTimer = window.setInterval(tick, 90);
  }

  // --- Instruments ---

  private playHarp(
    session: TrackSession,
    midi: number,
    time: number,
    dur: number,
    peak = 0.065,
    pan = 0
  ): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    const harm = ctx.createOscillator();
    harm.type = 'sine';
    harm.frequency.setValueAtTime(freq * 2, time);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.24, time);
    harmGain.gain.exponentialRampToValueAtTime(0.01, time + Math.min(dur * 0.45, 0.55));

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(5200, freq * 6.5), time);
    lp.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.6), time + dur * 0.85);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.012);
    env.gain.exponentialRampToValueAtTime(peak * 0.32, time + Math.min(0.28, dur * 0.4));
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(lp);
    harm.connect(harmGain);
    harmGain.connect(lp);
    lp.connect(env);
    this.connectWithPan(session, env, pan);

    this.trackSource(session, osc);
    this.trackSource(session, harm);
    osc.start(time);
    harm.start(time);
    osc.stop(time + dur + 0.06);
    harm.stop(time + dur + 0.06);
  }

  private playPadChord(
    session: TrackSession,
    notes: number[],
    time: number,
    dur: number,
    peak = 0.032,
    bright = 720,
    attack = 0.55,
    choir = false
  ): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.setValueAtTime(choir ? 1.8 : 0.7, time);
    lp.frequency.setValueAtTime(Math.max(240, bright * 0.65), time);
    lp.frequency.linearRampToValueAtTime(bright, time + Math.min(dur * 0.45, 1.4));
    lp.frequency.linearRampToValueAtTime(Math.max(240, bright * 0.72), time + dur);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + Math.min(attack, dur * 0.4));
    env.gain.setValueAtTime(peak * 0.9, time + Math.max(attack, dur * 0.65));
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.25);

    lp.connect(env);
    env.connect(session.bus);

    notes.forEach((midi, idx) => {
      const freq = midiToFreq(midi);
      const detunes = choir ? [-8, 8] : [-4, 4];
      for (const detune of detunes) {
        const osc = ctx.createOscillator();
        osc.type = choir ? 'sawtooth' : idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(detune, time);

        const voiceGain = ctx.createGain();
        voiceGain.gain.setValueAtTime(1 / (notes.length * 1.6), time);
        osc.connect(voiceGain);
        voiceGain.connect(lp);

        this.trackSource(session, osc);
        osc.start(time);
        osc.stop(time + dur + 0.35);
      }
    });
  }

  private playFlute(
    session: TrackSession,
    midi: number,
    time: number,
    dur: number,
    peak = 0.068,
    pan = 0.08
  ): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 0.992, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.045);

    const air = ctx.createOscillator();
    air.type = 'sine';
    air.frequency.setValueAtTime(freq, time);

    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(0.42, time);

    // Subtle delayed vibrato
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(5.1, time);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(0.0001, time);
    lfoGain.gain.linearRampToValueAtTime(Math.min(7, freq * 0.008), time + Math.min(0.28, dur * 0.5));
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfoGain.connect(air.frequency);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(2600, freq * 3.1), time);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.065);
    env.gain.setValueAtTime(peak * 0.85, time + Math.max(0.08, dur * 0.72));
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.08);

    osc.connect(lp);
    air.connect(airGain);
    airGain.connect(lp);
    lp.connect(env);
    this.connectWithPan(session, env, pan);

    // Soft breath puff at note onset
    if (this.noiseBuffer) {
      const puff = ctx.createBufferSource();
      puff.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(Math.min(3200, freq * 2.2), time);
      bp.Q.setValueAtTime(3.2, time);
      const pg = ctx.createGain();
      pg.gain.setValueAtTime(0.0001, time);
      pg.gain.linearRampToValueAtTime(peak * 0.22, time + 0.02);
      pg.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
      puff.connect(bp);
      bp.connect(pg);
      this.connectWithPan(session, pg, pan);
      this.trackSource(session, puff);
      puff.start(time, Math.random() * 2.0, 0.11);
    }

    this.trackSource(session, osc);
    this.trackSource(session, air);
    this.trackSource(session, lfo);
    osc.start(time);
    air.start(time);
    lfo.start(time);
    osc.stop(time + dur + 0.14);
    air.stop(time + dur + 0.14);
    lfo.stop(time + dur + 0.14);
  }

  private playBell(
    session: TrackSession,
    midi: number,
    time: number,
    dur: number,
    peak = 0.036,
    pan = 0
  ): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const f1 = ctx.createOscillator();
    f1.type = 'sine';
    f1.frequency.setValueAtTime(freq, time);

    const f2 = ctx.createOscillator();
    f2.type = 'sine';
    f2.frequency.setValueAtTime(freq * 2.0, time);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, time);
    g1.gain.linearRampToValueAtTime(peak, time + 0.008);
    g1.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, time);
    g2.gain.linearRampToValueAtTime(peak * 0.28, time + 0.006);
    g2.gain.exponentialRampToValueAtTime(0.0001, time + dur * 0.45);

    f1.connect(g1);
    f2.connect(g2);
    this.connectWithPan(session, g1, pan);
    this.connectWithPan(session, g2, pan);

    this.trackSource(session, f1);
    this.trackSource(session, f2);
    f1.start(time);
    f2.start(time);
    f1.stop(time + dur + 0.06);
    f2.stop(time + dur + 0.06);
  }

  private playPluck(
    session: TrackSession,
    midi: number,
    time: number,
    dur: number,
    peak = 0.056,
    pan = 0,
    bright = 2400
  ): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    const sub = ctx.createOscillator();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(freq, time);

    const subG = ctx.createGain();
    subG.gain.setValueAtTime(0.6, time);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.setValueAtTime(1.4, time);
    lp.frequency.setValueAtTime(Math.min(4800, bright), time);
    lp.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.25), time + dur * 0.72);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.007);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(lp);
    sub.connect(subG);
    subG.connect(lp);
    lp.connect(env);
    this.connectWithPan(session, env, pan);

    this.trackSource(session, osc);
    this.trackSource(session, sub);
    osc.start(time);
    sub.start(time);
    osc.stop(time + dur + 0.05);
    sub.stop(time + dur + 0.05);
  }

  private playBass(
    session: TrackSession,
    midi: number,
    time: number,
    dur: number,
    peak = 0.075,
    punch = false
  ): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const osc = ctx.createOscillator();
    osc.type = punch ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(punch ? 620 : 280, time);
    if (punch) {
      lp.frequency.exponentialRampToValueAtTime(190, time + dur * 0.85);
    }

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(lp);
    lp.connect(env);
    env.connect(session.bus);

    this.trackSource(session, osc);
    osc.start(time);
    osc.stop(time + dur + 0.06);
  }

  private playBrassLead(
    session: TrackSession,
    midi: number,
    time: number,
    dur: number,
    peak = 0.068,
    pan = 0
  ): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.setValueAtTime(1.5, time);
    lp.frequency.setValueAtTime(Math.max(520, freq * 1.4), time);
    lp.frequency.linearRampToValueAtTime(Math.min(3400, freq * 4.2), time + 0.09);
    lp.frequency.exponentialRampToValueAtTime(Math.max(460, freq * 1.9), time + dur);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.055);
    env.gain.setValueAtTime(peak * 0.84, time + Math.max(0.08, dur * 0.72));
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.09);

    lp.connect(env);
    this.connectWithPan(session, env, pan);

    for (const detune of [-6, 6]) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, time);
      osc.detune.setValueAtTime(detune, time);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.45, time);
      osc.connect(g);
      g.connect(lp);
      this.trackSource(session, osc);
      osc.start(time);
      osc.stop(time + dur + 0.14);
    }
  }

  private playDrum(session: TrackSession, time: number, kind: 'kick' | 'brush' | 'snare' | 'hat' | 'tom', peak = 0.08): void {
    if (!this.ctx || session.stopped) return;
    const ctx = this.ctx;
    if (kind === 'kick') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(132, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(peak, time + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
      osc.connect(g);
      g.connect(session.bus);
      this.trackSource(session, osc);
      osc.start(time);
      osc.stop(time + 0.24);
    } else if (kind === 'tom') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(185, time);
      osc.frequency.exponentialRampToValueAtTime(76, time + 0.15);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(peak, time + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.19);
      osc.connect(g);
      g.connect(session.bus);
      this.trackSource(session, osc);
      osc.start(time);
      osc.stop(time + 0.22);
    } else if (kind === 'snare' && this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, time);
      bp.Q.setValueAtTime(0.85, time);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(peak, time + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);
      src.connect(bp);
      bp.connect(g);
      g.connect(session.bus);
      this.trackSource(session, src);
      src.start(time, Math.random() * 2.0, 0.15);
    } else if (kind === 'hat' && this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(5200, time);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(peak, time + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.048);
      src.connect(hp);
      hp.connect(g);
      g.connect(session.bus);
      this.trackSource(session, src);
      src.start(time, Math.random() * 2.5, 0.06);
    } else if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, time);
      bp.Q.setValueAtTime(1.1, time);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(peak, time + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
      src.connect(bp);
      bp.connect(g);
      g.connect(session.bus);
      this.trackSource(session, src);
      src.start(time, Math.random() * 2.5, 0.13);
    }
  }

  private startWindBed(session: TrackSession, baseGain: number, freqLow: number, freqHigh: number, pan = 0): void {
    if (!this.ctx || !this.noiseBuffer || session.stopped) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime((freqLow + freqHigh) * 0.5, now);
    bp.Q.setValueAtTime(1.8, now);

    const sway = ctx.createOscillator();
    sway.type = 'sine';
    sway.frequency.setValueAtTime(0.11 + Math.random() * 0.06, now);
    const swayAmt = ctx.createGain();
    swayAmt.gain.setValueAtTime((freqHigh - freqLow) * 0.5, now);
    sway.connect(swayAmt);
    swayAmt.connect(bp.frequency);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(baseGain, now + 1.8);

    // Gentle volume breathing on the wind
    const breath = ctx.createOscillator();
    breath.type = 'sine';
    breath.frequency.setValueAtTime(0.075 + Math.random() * 0.04, now);
    const breathAmt = ctx.createGain();
    breathAmt.gain.setValueAtTime(baseGain * 0.42, now);
    breath.connect(breathAmt);
    breathAmt.connect(env.gain);

    src.connect(bp);
    bp.connect(env);
    this.connectWithPan(session, env, pan);

    this.trackSource(session, src);
    this.trackSource(session, sway);
    this.trackSource(session, breath);
    src.start(now, Math.random() * 2.5);
    sway.start(now);
    breath.start(now);
  }

  private scheduleDistantThunder(session: TrackSession): void {
    const scheduleNext = (): void => {
      const waitMs = 13500 + Math.random() * 11000;
      const timer = window.setTimeout(() => {
        if (!this.isSessionActive(session) || !this.ctx || !this.noiseBuffer) return;
        const ctx = this.ctx;
        const now = ctx.currentTime;
        const dur = 3.8 + Math.random() * 1.6;
        const pan = (Math.random() - 0.5) * 0.9;

        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(210, now);
        lp.frequency.exponentialRampToValueAtTime(72, now + dur);

        const sub = ctx.createOscillator();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(54 + Math.random() * 10, now);
        sub.frequency.exponentialRampToValueAtTime(34, now + dur * 0.9);

        const subG = ctx.createGain();
        subG.gain.setValueAtTime(0.0001, now);
        subG.gain.linearRampToValueAtTime(0.036, now + 0.55);
        subG.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.075, now + 0.48);
        g.gain.linearRampToValueAtTime(0.032, now + 1.35);
        g.gain.linearRampToValueAtTime(0.052, now + 1.9);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        src.connect(lp);
        lp.connect(g);
        sub.connect(subG);
        this.connectWithPan(session, g, pan);
        this.connectWithPan(session, subG, pan);

        this.trackSource(session, src);
        this.trackSource(session, sub);
        src.start(now, Math.random() * 1.5, dur + 0.1);
        sub.start(now);
        sub.stop(now + dur + 0.1);

        scheduleNext();
      }, waitMs);
      session.ambientTimers.push(timer);
    };
    scheduleNext();
  }

  private scheduleWaterDrip(session: TrackSession, gain = 0.032): void {
    const scheduleNext = () => {
      if (!this.isSessionActive(session) || !this.ctx) return;
      const waitMs = 1400 + Math.random() * 2600;
      const timer = window.setTimeout(() => {
        if (!this.isSessionActive(session) || !this.ctx) return;
        const now = this.ctx.currentTime;
        const baseMidi = 78 + Math.floor(Math.random() * 14);
        const f0 = midiToFreq(baseMidi);
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f0 * 0.85, now);
        osc.frequency.exponentialRampToValueAtTime(f0 * 1.38, now + 0.045);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gain, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.connect(g);
        this.connectWithPan(session, g, (Math.random() - 0.5) * 1.1);
        this.trackSource(session, osc);
        osc.start(now);
        osc.stop(now + 0.24);
        scheduleNext();
      }, waitMs);
      session.ambientTimers.push(timer);
    };
    scheduleNext();
  }

  // --- Track Composers ---

  private runTitle(session: TrackSession): void {
    // 112 BPM Epic Orchestral Main Theme (16-bar A+B, F Lydian / D Minor heroic lift)
    const stepDur = 60 / 112 / 2;
    const barDur = stepDur * 8;
    const chordsA: ChordDef[] = [
      { root: 41, notes: [53, 60, 65, 69] }, // F
      { root: 48, notes: [55, 60, 64, 67] }, // C
      { root: 38, notes: [50, 57, 62, 65] }, // Dm
      { root: 46, notes: [53, 58, 62, 65] }, // Bb
      { root: 41, notes: [53, 60, 64, 69] }, // Fmaj7
      { root: 43, notes: [55, 59, 62, 67] }, // G (Lydian lift)
      { root: 45, notes: [57, 60, 64, 69] }, // Am
      { root: 48, notes: [55, 60, 64, 70] }, // C7
    ];
    const chordsB: ChordDef[] = [
      { root: 38, notes: [50, 57, 62, 65] }, // Dm
      { root: 46, notes: [53, 58, 62, 69] }, // Bbmaj7
      { root: 41, notes: [53, 60, 65, 72] }, // F
      { root: 48, notes: [55, 60, 67, 72] }, // C
      { root: 46, notes: [53, 58, 62, 65] }, // Bb
      { root: 45, notes: [57, 60, 64, 69] }, // Am
      { root: 43, notes: [55, 58, 62, 67] }, // Gm
      { root: 48, notes: [55, 60, 64, 67] }, // C -> resolves to F
    ];
    const fanfareA: MelodyNote[] = [
      { step: 0, midi: 65, durSteps: 2, gain: 0.115 },
      { step: 2, midi: 69, durSteps: 2, gain: 0.12 },
      { step: 4, midi: 72, durSteps: 4, gain: 0.135 },
      { step: 8, midi: 76, durSteps: 3, gain: 0.13 },
      { step: 11, midi: 74, durSteps: 1, gain: 0.11 },
      { step: 12, midi: 72, durSteps: 4, gain: 0.125 },
      { step: 16, midi: 74, durSteps: 2, gain: 0.125 },
      { step: 18, midi: 72, durSteps: 2, gain: 0.118 },
      { step: 20, midi: 69, durSteps: 4, gain: 0.122 },
      { step: 24, midi: 70, durSteps: 2, gain: 0.12 },
      { step: 26, midi: 74, durSteps: 2, gain: 0.128 },
      { step: 28, midi: 77, durSteps: 4, gain: 0.135 },
      { step: 32, midi: 77, durSteps: 2, gain: 0.135 },
      { step: 34, midi: 76, durSteps: 2, gain: 0.122 },
      { step: 36, midi: 72, durSteps: 4, gain: 0.128 },
      { step: 40, midi: 79, durSteps: 4, gain: 0.138 },
      { step: 44, midi: 74, durSteps: 4, gain: 0.125 },
      { step: 48, midi: 76, durSteps: 2, gain: 0.125 },
      { step: 50, midi: 72, durSteps: 2, gain: 0.118 },
      { step: 52, midi: 76, durSteps: 4, gain: 0.13 },
      { step: 56, midi: 79, durSteps: 4, gain: 0.138 },
      { step: 60, midi: 81, durSteps: 4, gain: 0.14 },
    ];
    const fanfareB: MelodyNote[] = [
      { step: 0, midi: 81, durSteps: 3, gain: 0.142 },
      { step: 3, midi: 79, durSteps: 1, gain: 0.122 },
      { step: 4, midi: 77, durSteps: 4, gain: 0.138 },
      { step: 8, midi: 74, durSteps: 2, gain: 0.128 },
      { step: 10, midi: 77, durSteps: 2, gain: 0.134 },
      { step: 12, midi: 82, durSteps: 4, gain: 0.145 },
      { step: 16, midi: 81, durSteps: 2, gain: 0.138 },
      { step: 18, midi: 77, durSteps: 2, gain: 0.128 },
      { step: 20, midi: 79, durSteps: 4, gain: 0.136 },
      { step: 24, midi: 84, durSteps: 4, gain: 0.148 },
      { step: 28, midi: 79, durSteps: 4, gain: 0.132 },
      { step: 32, midi: 82, durSteps: 2, gain: 0.14 },
      { step: 34, midi: 81, durSteps: 2, gain: 0.134 },
      { step: 36, midi: 77, durSteps: 4, gain: 0.132 },
      { step: 40, midi: 76, durSteps: 2, gain: 0.128 },
      { step: 42, midi: 79, durSteps: 2, gain: 0.136 },
      { step: 44, midi: 81, durSteps: 4, gain: 0.14 },
      { step: 48, midi: 79, durSteps: 2, gain: 0.134 },
      { step: 50, midi: 74, durSteps: 2, gain: 0.128 },
      { step: 52, midi: 77, durSteps: 4, gain: 0.138 },
      { step: 56, midi: 79, durSteps: 2, gain: 0.14 },
      { step: 58, midi: 81, durSteps: 2, gain: 0.144 },
      { step: 60, midi: 84, durSteps: 4, gain: 0.15 },
    ];
    const arpPattern = [0, 1, 2, 3, 2, 3, 1, 2];

    this.startWindBed(session, 0.014, 300, 740, 0);

    this.startLookahead(session, stepDur, 128, (step, time) => {
      const sectionB = step >= 64;
      const localStep = step % 64;
      const bar = Math.floor(localStep / 8);
      const beat = localStep % 8;
      const chord = (sectionB ? chordsB : chordsA)[bar];

      if (beat === 0) {
        this.playPadChord(
          session,
          chord.notes,
          time,
          barDur * 1.06,
          sectionB ? 0.092 : 0.078,
          sectionB ? 1720 : 1420,
          0.18,
          true
        );
        this.playDrum(session, time, 'kick', sectionB ? 0.2 : 0.165);
        this.playBell(session, chord.notes[3] + 12, time, barDur * 0.9, sectionB ? 0.038 : 0.028, bar % 2 ? 0.35 : -0.35);
      }
      if (beat === 4) {
        this.playDrum(session, time, 'kick', sectionB ? 0.15 : 0.12);
      }
      if (beat === 2 || beat === 6) {
        this.playDrum(session, time, sectionB ? 'snare' : 'brush', sectionB ? 0.095 : 0.055);
      }
      if (bar % 2 === 1 && beat >= 6) {
        this.playDrum(session, time, 'tom', 0.085 + (beat === 7 ? 0.03 : 0));
      }

      // Driving heroic low bass
      const bassMidi = chord.root + (beat === 6 ? 7 : beat % 2 === 1 && sectionB ? 12 : 0);
      if (sectionB || beat % 2 === 0 || beat === 7) {
        this.playBass(session, bassMidi, time, stepDur * (sectionB ? 0.9 : 1.45), beat === 0 ? 0.145 : 0.098, sectionB);
      }

      // Sparkling harp cascade
      const idx = arpPattern[beat] % chord.notes.length;
      const harpMidi = chord.notes[idx] + (sectionB || beat >= 4 ? 12 : 0);
      this.playHarp(session, harpMidi, time, stepDur * 2.8, sectionB ? 0.062 : 0.054, (idx - 1.5) * 0.3);

      // Soaring brass fanfare + octave flute doubling in B section
      const m = (sectionB ? fanfareB : fanfareA).find((n) => n.step === localStep);
      if (m) {
        this.playBrassLead(session, m.midi, time, m.durSteps * stepDur * 0.95, m.gain ?? 0.13, 0.04);
        if (sectionB) {
          this.playFlute(session, m.midi + 12, time, m.durSteps * stepDur * 0.92, 0.055, -0.14);
        }
      }
    });
  }

  private runWorldMap(session: TrackSession): void {
    // 102 BPM adventurous sky-chart groove (F Major / D Minor)
    const stepDur = 60 / 102 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 41, notes: [53, 60, 65, 69] },
      { root: 48, notes: [55, 60, 64, 67] },
      { root: 38, notes: [50, 57, 62, 65] },
      { root: 46, notes: [53, 58, 62, 65] },
    ];
    const lead: MelodyNote[] = [
      { step: 0, midi: 72, durSteps: 3, gain: 0.09 },
      { step: 3, midi: 74, durSteps: 1, gain: 0.07 },
      { step: 4, midi: 77, durSteps: 4, gain: 0.095 },
      { step: 8, midi: 76, durSteps: 3, gain: 0.088 },
      { step: 11, midi: 72, durSteps: 1, gain: 0.07 },
      { step: 12, midi: 69, durSteps: 4, gain: 0.085 },
      { step: 16, midi: 74, durSteps: 3, gain: 0.09 },
      { step: 19, midi: 72, durSteps: 1, gain: 0.072 },
      { step: 20, midi: 69, durSteps: 4, gain: 0.088 },
      { step: 24, midi: 70, durSteps: 2, gain: 0.085 },
      { step: 26, midi: 74, durSteps: 2, gain: 0.09 },
      { step: 28, midi: 72, durSteps: 4, gain: 0.092 },
    ];
    this.startLookahead(session, stepDur, 32, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar];
      if (beat === 0) {
        this.playPadChord(session, chord.notes, time, barDur * 1.05, 0.055, 920, 0.25, false);
        this.playDrum(session, time, 'kick', 0.11);
      } else if (beat === 4) {
        this.playDrum(session, time, 'tom', 0.07);
      }
      if (beat % 2 === 0) this.playBass(session, chord.root, time, stepDur * 1.4, 0.095, false);
      const arp = chord.notes[beat % chord.notes.length] + (beat >= 4 ? 12 : 0);
      this.playHarp(session, arp, time, stepDur * 2.3, 0.068, (beat % 4 - 1.5) * 0.22);
      const m = lead.find((n) => n.step === step);
      if (m) this.playFlute(session, m.midi, time, m.durSteps * stepDur, m.gain ?? 0.088, 0.08);
    });
  }

  private runBattleCliff(session: TrackSession): void {
    // 128 BPM Heroic Tactical March — D Minor / Bb / C / A
    const stepDur = 60 / 128 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 38, notes: [50, 57, 62, 65] }, // Dm
      { root: 34, notes: [53, 58, 62, 65] }, // Bb
      { root: 36, notes: [55, 60, 64, 67] }, // C
      { root: 33, notes: [52, 57, 61, 64] }, // A
      { root: 38, notes: [50, 57, 62, 65] }, // Dm
      { root: 41, notes: [53, 57, 60, 65] }, // F
      { root: 43, notes: [55, 58, 62, 67] }, // Gm
      { root: 33, notes: [52, 57, 61, 67] }, // A7
    ];
    const lead: MelodyNote[] = [
      { step: 0, midi: 69, durSteps: 2, gain: 0.12 },
      { step: 2, midi: 74, durSteps: 2, gain: 0.125 },
      { step: 4, midi: 72, durSteps: 2, gain: 0.115 },
      { step: 6, midi: 69, durSteps: 2, gain: 0.11 },
      { step: 8, midi: 70, durSteps: 3, gain: 0.12 },
      { step: 11, midi: 74, durSteps: 1, gain: 0.105 },
      { step: 12, midi: 77, durSteps: 4, gain: 0.13 },
      { step: 16, midi: 76, durSteps: 2, gain: 0.125 },
      { step: 18, midi: 72, durSteps: 2, gain: 0.11 },
      { step: 20, midi: 74, durSteps: 4, gain: 0.12 },
      { step: 24, midi: 73, durSteps: 3, gain: 0.118 },
      { step: 27, midi: 69, durSteps: 1, gain: 0.1 },
      { step: 28, midi: 76, durSteps: 4, gain: 0.125 },
      { step: 32, midi: 74, durSteps: 2, gain: 0.125 },
      { step: 34, midi: 77, durSteps: 2, gain: 0.13 },
      { step: 36, midi: 76, durSteps: 2, gain: 0.12 },
      { step: 38, midi: 74, durSteps: 2, gain: 0.115 },
      { step: 40, midi: 77, durSteps: 3, gain: 0.13 },
      { step: 43, midi: 81, durSteps: 1, gain: 0.12 },
      { step: 44, midi: 79, durSteps: 4, gain: 0.135 },
      { step: 48, midi: 77, durSteps: 2, gain: 0.12 },
      { step: 50, midi: 74, durSteps: 2, gain: 0.115 },
      { step: 52, midi: 79, durSteps: 4, gain: 0.128 },
      { step: 56, midi: 81, durSteps: 2, gain: 0.135 },
      { step: 58, midi: 79, durSteps: 2, gain: 0.12 },
      { step: 60, midi: 76, durSteps: 4, gain: 0.13 },
    ];
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar];
      if (beat === 0) this.playPadChord(session, chord.notes, time, barDur * 1.02, 0.072, 1380, 0.14, true);
      this.playBass(session, chord.root + (beat % 2 === 1 ? 12 : 0), time, stepDur * 0.85, beat === 0 || beat === 4 ? 0.14 : 0.095, true);
      const arp = chord.notes[[0, 2, 1, 3, 2, 3, 1, 2][beat] % chord.notes.length] + (beat === 3 || beat === 7 ? 12 : 0);
      this.playPluck(session, arp, time, stepDur * 1.35, beat % 2 === 0 ? 0.078 : 0.056, (beat % 4 - 1.5) * 0.25, 3400);
      if (beat === 0 || beat === 3 || beat === 4) this.playDrum(session, time, 'kick', beat === 0 ? 0.19 : 0.14);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.115);
      this.playDrum(session, time, 'hat', beat % 2 === 0 ? 0.048 : 0.03);
      const m = lead.find((n) => n.step === step);
      if (m) this.playBrassLead(session, m.midi, time, m.durSteps * stepDur * 0.94, m.gain ?? 0.12, 0.05);
    });
  }

  private runBattleBridge(session: TrackSession): void {
    // 134 BPM Wind-Swept Urgent Assault — E Minor
    const stepDur = 60 / 134 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 40, notes: [52, 59, 64, 67] }, // Em
      { root: 36, notes: [55, 60, 64, 67] }, // C
      { root: 38, notes: [54, 57, 62, 66] }, // D
      { root: 35, notes: [54, 59, 63, 66] }, // B7
      { root: 40, notes: [52, 59, 64, 67] }, // Em
      { root: 33, notes: [52, 57, 60, 64] }, // Am
      { root: 36, notes: [55, 60, 64, 67] }, // C
      { root: 35, notes: [54, 59, 63, 69] }, // B7
    ];
    const lead: MelodyNote[] = [
      { step: 0, midi: 76, durSteps: 2, gain: 0.125 },
      { step: 2, midi: 74, durSteps: 1, gain: 0.105 },
      { step: 3, midi: 71, durSteps: 3, gain: 0.12 },
      { step: 6, midi: 74, durSteps: 2, gain: 0.115 },
      { step: 8, midi: 79, durSteps: 3, gain: 0.13 },
      { step: 11, midi: 76, durSteps: 1, gain: 0.11 },
      { step: 12, midi: 72, durSteps: 4, gain: 0.122 },
      { step: 16, midi: 78, durSteps: 2, gain: 0.125 },
      { step: 18, midi: 74, durSteps: 2, gain: 0.115 },
      { step: 20, midi: 78, durSteps: 2, gain: 0.125 },
      { step: 22, midi: 81, durSteps: 2, gain: 0.135 },
      { step: 24, midi: 79, durSteps: 2, gain: 0.13 },
      { step: 26, midi: 75, durSteps: 2, gain: 0.12 },
      { step: 28, midi: 76, durSteps: 4, gain: 0.13 },
    ];
    this.startWindBed(session, 0.024, 340, 900, -0.25);
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar];
      if (beat === 0) this.playPadChord(session, chord.notes, time, barDur * 1.02, 0.072, 1460, 0.12, true);
      this.playBass(session, chord.root + (beat % 4 === 2 ? 7 : beat % 2 === 1 ? 12 : 0), time, stepDur * 0.8, 0.125, true);
      const arp = chord.notes[(beat * 2 + bar) % chord.notes.length] + (beat >= 4 ? 12 : 0);
      this.playPluck(session, arp, time, stepDur * 1.15, 0.075, (beat % 2 === 0 ? -0.32 : 0.32), 3800);
      if (beat === 0 || beat === 4 || (bar % 2 === 1 && beat === 7)) this.playDrum(session, time, 'kick', 0.185);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.12);
      if (beat === 5 && bar % 2 === 0) this.playDrum(session, time, 'tom', 0.11);
      this.playDrum(session, time, 'hat', beat % 2 === 1 ? 0.055 : 0.032);
      const m = lead.find((n) => n.step === (step % 32));
      if (m) this.playBrassLead(session, m.midi + (step >= 32 ? 12 : 0) * (bar === 6 ? 1 : 0), time, m.durSteps * stepDur * 0.92, m.gain ?? 0.12, 0.04);
    });
  }

  private runBattleAltar(session: TrackSession): void {
    // 138 BPM 16-bar Grand Orchestral Climax (A+B sections)
    const stepDur = 60 / 138 / 2;
    const barDur = stepDur * 8;
    const chordsA = SUNSET_CHORDS;
    const chordsB: ChordDef[] = [
      { root: 38, notes: [53, 57, 62, 65] }, // Dm
      { root: 43, notes: [55, 59, 62, 67] }, // G
      { root: 48, notes: [55, 60, 64, 67] }, // C
      { root: 45, notes: [57, 60, 64, 69] }, // Am
      { root: 41, notes: [53, 57, 60, 64] }, // Fmaj7
      { root: 38, notes: [53, 57, 62, 65] }, // Dm
      { root: 40, notes: [52, 56, 59, 64] }, // E
      { root: 40, notes: [56, 59, 64, 68] }, // E7
    ];
    this.startLookahead(session, stepDur, 128, (step, time) => {
      const sectionB = step >= 64;
      const localStep = step % 64;
      const bar = Math.floor(localStep / 8);
      const beat = localStep % 8;
      const chord = (sectionB ? chordsB : chordsA)[bar];
      if (beat === 0) this.playPadChord(session, chord.notes, time, barDur * 1.02, 0.082, sectionB ? 1680 : 1380, 0.1, true);
      this.playBass(session, chord.root + (beat % 2 === 1 ? 12 : 0), time, stepDur * 0.82, beat === 0 || beat === 4 ? 0.15 : 0.105, true);
      const arp = chord.notes[[0, 2, 1, 3, 2, 0, 3, 2][beat] % chord.notes.length] + (sectionB || beat === 3 || beat === 6 ? 12 : 0);
      this.playPluck(session, arp, time, stepDur * 1.25, 0.078, (beat % 4 - 1.5) * 0.28, 3900);
      if (beat === 0 || beat === 4 || (sectionB && beat === 3)) this.playDrum(session, time, 'kick', 0.2);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.13);
      if (beat === 7 && bar % 4 === 3) this.playDrum(session, time, 'tom', 0.125);
      this.playDrum(session, time, 'hat', beat % 2 === 0 ? 0.05 : 0.036);
      const lead = SUNSET_LEAD.find((n) => n.step === localStep);
      if (lead) {
        this.playBrassLead(session, lead.midi + (sectionB ? 5 : 0), time, lead.durSteps * stepDur * 0.94, 0.13, 0.05);
        if (sectionB) {
          this.playHarp(session, lead.midi + 12, time, lead.durSteps * stepDur * 1.1, 0.055, -0.28);
        }
      }
    });
  }

  private runBattleBoss(session: TrackSession): void {
    // 144 BPM Relentless Boss Encounter — C# Minor
    const stepDur = 60 / 144 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 37, notes: [49, 56, 61, 64] }, // C#m
      { root: 33, notes: [52, 57, 61, 64] }, // A
      { root: 35, notes: [54, 59, 63, 66] }, // B
      { root: 32, notes: [51, 56, 60, 63] }, // G#
    ];
    const riff = [73, 76, 75, 73, 71, 73, 76, 80];
    this.startLookahead(session, stepDur, 32, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar];
      if (beat === 0) this.playPadChord(session, chord.notes, time, barDur * 1.02, 0.088, 1780, 0.08, true);
      this.playBass(session, chord.root + (beat % 2 === 1 ? 12 : 0), time, stepDur * 0.78, 0.15, true);
      if (beat === 0 || beat === 2 || beat === 3 || beat === 4 || beat === 6) this.playDrum(session, time, 'kick', 0.21);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.135);
      this.playDrum(session, time, 'hat', 0.048);
      if (beat % 2 === 0 || beat === 7) {
        this.playBrassLead(session, riff[beat] + (bar === 3 ? -1 : 0), time, stepDur * 1.6, 0.125, 0.04);
      }
      this.playPluck(session, chord.notes[beat % 4] + 12, time, stepDur * 1.05, 0.072, (beat % 2 ? 0.35 : -0.35), 4200);
    });
  }

  private runBattleEsgoto1(session: TrackSession): void {
    // 108 BPM Grade de Entrada (Tutorial I) — A Dorian stealthy curious march
    const stepDur = 60 / 108 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 45, notes: [57, 60, 64, 67] }, // Am7
      { root: 43, notes: [55, 59, 62, 67] }, // G
      { root: 41, notes: [53, 57, 60, 64] }, // Fmaj7
      { root: 40, notes: [52, 56, 59, 64] }, // E
      { root: 45, notes: [57, 60, 64, 69] }, // Am
      { root: 38, notes: [50, 57, 62, 66] }, // D (Dorian color)
      { root: 41, notes: [53, 57, 60, 65] }, // F
      { root: 40, notes: [52, 55, 59, 62] }, // Em7
    ];
    const melody: MelodyNote[] = [
      { step: 0, midi: 69, durSteps: 2, gain: 0.088 },
      { step: 2, midi: 72, durSteps: 2, gain: 0.09 },
      { step: 4, midi: 71, durSteps: 4, gain: 0.082 },
      { step: 8, midi: 67, durSteps: 2, gain: 0.082 },
      { step: 10, midi: 71, durSteps: 2, gain: 0.086 },
      { step: 12, midi: 74, durSteps: 4, gain: 0.09 },
      { step: 16, midi: 72, durSteps: 2, gain: 0.086 },
      { step: 18, midi: 69, durSteps: 2, gain: 0.08 },
      { step: 20, midi: 65, durSteps: 4, gain: 0.08 },
      { step: 24, midi: 68, durSteps: 2, gain: 0.084 },
      { step: 26, midi: 71, durSteps: 2, gain: 0.088 },
      { step: 28, midi: 72, durSteps: 4, gain: 0.092 },
    ];
    this.startWindBed(session, 0.015, 160, 420, -0.15);
    this.scheduleWaterDrip(session, 0.028);
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar];
      if (beat === 0) {
        this.playPadChord(session, chord.notes.slice(0, 3), time, barDur * 1.04, 0.052, 740, 0.3, false);
        this.playDrum(session, time, 'kick', 0.135);
      } else if (beat === 4) {
        this.playDrum(session, time, 'tom', 0.075);
      }
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'brush', 0.045);
      if (beat % 2 === 0) this.playBass(session, chord.root - 12 + (beat === 6 ? 7 : 0), time, stepDur * 1.25, 0.105, false);
      const pIdx = [0, 2, 1, 3][beat % 4] % chord.notes.length;
      this.playPluck(session, chord.notes[pIdx], time, stepDur * 1.3, 0.058, (beat % 2 ? 0.25 : -0.25), 1850);
      const m = melody.find((n) => n.step === (step % 32));
      if (m) {
        if (step < 32) this.playFlute(session, m.midi, time, m.durSteps * stepDur * 0.96, m.gain ?? 0.085, 0.08);
        else this.playBell(session, m.midi + 12, time, m.durSteps * stepDur * 1.2, 0.048, -0.2);
      }
    });
  }

  private runBattleEsgoto2(session: TrackSession): void {
    // 114 BPM Canal Submerso (Tutorial II) — G Minor flowing subterranean aqueduct
    const stepDur = 60 / 114 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 43, notes: [55, 58, 62, 65] }, // Gm7
      { root: 41, notes: [53, 57, 60, 65] }, // F
      { root: 39, notes: [51, 55, 58, 62] }, // Eb
      { root: 38, notes: [50, 54, 57, 62] }, // D
      { root: 43, notes: [55, 58, 62, 67] }, // Gm
      { root: 36, notes: [48, 55, 60, 63] }, // Cm
      { root: 39, notes: [51, 55, 58, 63] }, // Eb
      { root: 38, notes: [50, 54, 60, 62] }, // D7
    ];
    const lead: MelodyNote[] = [
      { step: 0, midi: 70, durSteps: 2, gain: 0.092 },
      { step: 2, midi: 74, durSteps: 2, gain: 0.095 },
      { step: 4, midi: 72, durSteps: 2, gain: 0.088 },
      { step: 6, midi: 69, durSteps: 2, gain: 0.085 },
      { step: 8, midi: 67, durSteps: 4, gain: 0.09 },
      { step: 12, midi: 70, durSteps: 2, gain: 0.088 },
      { step: 14, midi: 72, durSteps: 2, gain: 0.09 },
      { step: 16, midi: 75, durSteps: 3, gain: 0.096 },
      { step: 19, midi: 74, durSteps: 1, gain: 0.08 },
      { step: 20, midi: 70, durSteps: 4, gain: 0.092 },
      { step: 24, midi: 74, durSteps: 2, gain: 0.095 },
      { step: 26, midi: 72, durSteps: 2, gain: 0.09 },
      { step: 28, midi: 69, durSteps: 4, gain: 0.092 },
    ];
    this.startWindBed(session, 0.032, 260, 820, -0.25);
    this.scheduleWaterDrip(session, 0.036);
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar];
      if (beat === 0) {
        this.playPadChord(session, chord.notes, time, barDur * 1.06, 0.058, 920, 0.35, false);
        this.playDrum(session, time, 'kick', 0.148);
      } else if (beat === 3 || beat === 6) {
        this.playDrum(session, time, 'tom', 0.072);
      }
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'brush', 0.048);
      this.playDrum(session, time, 'hat', beat % 2 === 0 ? 0.028 : 0.018);
      const walking = [0, 0, 3, 7, 10, 7, 5, 3][beat];
      if (beat % 2 === 0) this.playBass(session, chord.root - 12 + (walking % 12), time, stepDur * 1.3, 0.11, false);
      // Liquid panning harp ripples
      const harpNote = chord.notes[[0, 1, 2, 3, 2, 1, 3, 2][beat] % chord.notes.length] + (beat >= 4 ? 12 : 0);
      this.playHarp(session, harpNote, time, stepDur * 2.4, 0.054, Math.sin(step * 0.7) * 0.55);
      const m = lead.find((n) => n.step === (step % 32));
      if (m) {
        this.playFlute(session, m.midi + (step >= 32 && bar === 5 ? 12 : 0), time, m.durSteps * stepDur * 0.96, m.gain ?? 0.09, 0.1);
        if (step >= 32 && m.step % 4 === 0) this.playBell(session, m.midi + 12, time, stepDur * 3.2, 0.036, -0.3);
      }
    });
  }

  private runBattleEsgoto3(session: TrackSession): void {
    // 122 BPM Comportas de Bronze — C Minor industrial bronze sluice gates
    const stepDur = 60 / 122 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 36, notes: [48, 55, 60, 63] }, // Cm
      { root: 32, notes: [51, 56, 60, 63] }, // Ab
      { root: 34, notes: [53, 58, 62, 65] }, // Bb
      { root: 31, notes: [50, 55, 59, 62] }, // G
    ];
    const motif: MelodyNote[] = [
      { step: 0, midi: 60, durSteps: 2, gain: 0.11 },
      { step: 2, midi: 63, durSteps: 1, gain: 0.1 },
      { step: 3, midi: 67, durSteps: 3, gain: 0.118 },
      { step: 6, midi: 65, durSteps: 2, gain: 0.105 },
      { step: 8, midi: 63, durSteps: 2, gain: 0.112 },
      { step: 10, midi: 68, durSteps: 2, gain: 0.12 },
      { step: 12, midi: 67, durSteps: 4, gain: 0.118 },
      { step: 16, midi: 70, durSteps: 2, gain: 0.12 },
      { step: 18, midi: 67, durSteps: 2, gain: 0.11 },
      { step: 20, midi: 65, durSteps: 2, gain: 0.108 },
      { step: 22, midi: 62, durSteps: 2, gain: 0.106 },
      { step: 24, midi: 67, durSteps: 3, gain: 0.118 },
      { step: 27, midi: 65, durSteps: 1, gain: 0.104 },
      { step: 28, midi: 62, durSteps: 4, gain: 0.12 },
    ];
    this.startWindBed(session, 0.024, 180, 520, 0.2);
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar % 4];
      if (beat === 0) {
        this.playPadChord(session, chord.notes, time, barDur * 1.02, 0.072, 1080, 0.16, true);
        // Heavy bronze gate chime on bar downbeat
        this.playBell(session, chord.notes[0] + 12, time, barDur * 1.15, 0.068, bar % 2 ? -0.35 : 0.35);
      }
      this.playBass(session, chord.root + (beat === 5 ? 7 : beat % 2 === 1 ? 12 : 0), time, stepDur * 0.78, beat === 0 || beat === 4 ? 0.145 : 0.095, true);
      if (beat === 0 || beat === 4 || (bar % 2 === 1 && beat === 6)) this.playDrum(session, time, 'kick', 0.19);
      if (beat === 2 || beat === 5) this.playDrum(session, time, 'tom', 0.115);
      if (beat === 6) this.playDrum(session, time, 'snare', 0.11);
      this.playDrum(session, time, 'hat', beat % 2 === 0 ? 0.044 : 0.026);
      this.playPluck(session, chord.notes[(beat * 3) % 4] + (beat >= 4 ? 12 : 0), time, stepDur * 1.05, 0.068, (beat % 2 ? 0.32 : -0.32), 2600);
      const m = motif.find((n) => n.step === (step % 32));
      if (m) this.playBrassLead(session, m.midi + (step >= 32 ? 12 : 0), time, m.durSteps * stepDur * 0.9, m.gain ?? 0.115, 0.06);
    });
  }

  private runBattleEsgoto4(session: TrackSession): void {
    // 128 BPM Passarela das Sombras — F# Minor taut ambush catwalk
    const stepDur = 60 / 128 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 42, notes: [54, 57, 61, 64] }, // F#m7
      { root: 38, notes: [50, 57, 61, 62] }, // Dmaj7
      { root: 40, notes: [52, 56, 59, 64] }, // E
      { root: 37, notes: [49, 53, 56, 61] }, // C#7
    ];
    const riff = [66, 69, 68, 73, 71, 69, 68, 65];
    this.startWindBed(session, 0.036, 360, 1120, -0.35);
    this.scheduleWaterDrip(session, 0.025);
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar % 4];
      if (beat === 0) this.playPadChord(session, chord.notes.slice(0, 3), time, barDur * 1.05, 0.056, 980, 0.28, false);
      // Syncopated sneaking bass
      if (beat === 0 || beat === 3 || beat === 6) {
        this.playBass(session, chord.root - 12 + (beat === 3 ? 12 : 0), time, stepDur * 0.85, 0.135, true);
      }
      // Sharp off-beat pizzicato tension
      this.playPluck(session, chord.notes[beat % 4] + (beat % 2 === 1 ? 12 : 0), time, stepDur * 0.9, beat % 2 === 1 ? 0.08 : 0.048, (beat % 4 - 1.5) * 0.32, 3400);
      if (beat === 0 || beat === 5) this.playDrum(session, time, 'kick', 0.165);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.095);
      this.playDrum(session, time, 'hat', beat % 2 === 1 ? 0.052 : 0.026);
      if (beat === 0 || beat === 2 || beat === 4 || beat === 7) {
        const note = riff[(beat + bar) % riff.length] + (step >= 32 ? 12 : 0);
        if (step < 32) this.playFlute(session, note, time, stepDur * 1.35, 0.092, -0.14);
        else this.playBrassLead(session, note - 12, time, stepDur * 1.15, 0.105, 0.12);
      }
    });
  }

  private runBattleEsgoto5(session: TrackSession): void {
    // 134 BPM Cisterna dos Ratos — D Phrygian frantic swarm energy
    const stepDur = 60 / 134 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 38, notes: [50, 57, 62, 65] }, // Dm
      { root: 39, notes: [51, 55, 58, 63] }, // Eb (Phrygian bII!)
      { root: 36, notes: [48, 55, 60, 64] }, // C
      { root: 39, notes: [51, 55, 58, 62] }, // Eb
    ];
    const scurrying = [74, 75, 74, 70, 69, 70, 74, 77];
    this.startWindBed(session, 0.026, 210, 680, 0.25);
    this.scheduleDistantThunder(session);
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar % 4];
      if (beat === 0) this.playPadChord(session, chord.notes, time, barDur * 1.0, 0.072, 1460, 0.12, true);
      this.playBass(session, chord.root + (beat % 2 === 1 ? 12 : beat === 6 ? 1 : 0), time, stepDur * 0.72, 0.142, true);
      this.playPluck(session, scurrying[(beat + bar * 2) % scurrying.length], time, stepDur * 0.92, 0.08, (beat % 2 ? 0.4 : -0.4), 4000);
      if (beat === 0 || beat === 2 || beat === 4 || beat === 7) this.playDrum(session, time, 'kick', 0.195);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.125);
      if (beat === 5 && bar % 2 === 1) this.playDrum(session, time, 'tom', 0.12);
      this.playDrum(session, time, 'hat', 0.048);
      if (beat === 0 || beat === 3 || beat === 6) {
        const bNote = scurrying[(beat + bar) % scurrying.length] - (step < 32 ? 12 : 0);
        this.playBrassLead(session, bNote, time, stepDur * 1.5, 0.118, 0.02);
      }
      if (bar % 4 === 3 && beat === 4) {
        this.playBell(session, 75, time, stepDur * 4, 0.055, 0);
      }
    });
  }

  private runBattleEsgoto6(session: TrackSession): void {
    // 142 BPM Fosso do Rei dos Esgotos (Boss) — B Harmonic Minor 16-bar A+B
    const stepDur = 60 / 142 / 2;
    const barDur = stepDur * 8;
    const chordsA: ChordDef[] = [
      { root: 35, notes: [47, 54, 59, 62] }, // Bm
      { root: 31, notes: [50, 55, 59, 62] }, // G
      { root: 33, notes: [49, 52, 57, 61] }, // A
      { root: 30, notes: [49, 54, 58, 61] }, // F# (dominant V)
    ];
    const chordsB: ChordDef[] = [
      { root: 40, notes: [52, 55, 59, 64] }, // Em
      { root: 35, notes: [47, 54, 59, 62] }, // Bm
      { root: 31, notes: [50, 55, 59, 66] }, // Gmaj7
      { root: 30, notes: [49, 54, 58, 64] }, // F#7
    ];
    const riffA = [71, 74, 73, 71, 70, 71, 74, 78];
    const riffB = [76, 74, 71, 78, 79, 78, 74, 70];
    this.scheduleDistantThunder(session);
    this.startLookahead(session, stepDur, 128, (step, time) => {
      const sectionB = step >= 64;
      const localStep = step % 64;
      const bar = Math.floor(localStep / 8);
      const beat = localStep % 8;
      const chord = (sectionB ? chordsB : chordsA)[bar % 4];
      if (beat === 0) {
        this.playPadChord(session, chord.notes, time, barDur * 1.02, sectionB ? 0.092 : 0.084, sectionB ? 1860 : 1580, 0.08, true);
        if (bar % 2 === 0) this.playBell(session, chord.notes[0] + 12, time, barDur * 0.9, 0.062, sectionB ? 0.3 : -0.3);
      }
      this.playBass(session, chord.root + (beat % 2 === 1 ? 12 : 0), time, stepDur * 0.76, 0.155, true);
      if (beat === 0 || beat === 2 || beat === 3 || beat === 4 || beat === 6) this.playDrum(session, time, 'kick', 0.22);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.14);
      if (beat === 7 && bar % 2 === 1) this.playDrum(session, time, 'tom', 0.135);
      this.playDrum(session, time, 'hat', 0.052);
      const riff = sectionB ? riffB : riffA;
      if (beat % 2 === 0 || beat === 7) {
        this.playBrassLead(session, riff[beat] + (sectionB && bar === 2 ? 4 : 0), time, stepDur * 1.45, 0.132, 0.04);
      }
      this.playPluck(session, chord.notes[beat % 4] + 12, time, stepDur * 0.95, 0.075, (beat % 2 ? 0.38 : -0.38), 4400);
    });
  }

  private runBattleCidadela(session: TrackSession): void {
    // 132 BPM Cidadela das Nuvens — Noble Eb Major / C Minor sky fortress anthem
    const stepDur = 60 / 132 / 2;
    const barDur = stepDur * 8;
    const chords: ChordDef[] = [
      { root: 36, notes: [55, 60, 63, 67] }, // Cm
      { root: 32, notes: [51, 56, 60, 63] }, // Ab
      { root: 39, notes: [51, 55, 58, 63] }, // Eb
      { root: 34, notes: [53, 58, 62, 65] }, // Bb
      { root: 36, notes: [55, 60, 63, 67] }, // Cm
      { root: 41, notes: [53, 56, 60, 65] }, // Fm
      { root: 32, notes: [51, 56, 60, 67] }, // Abmaj7
      { root: 34, notes: [53, 58, 62, 68] }, // Bb7
    ];
    const anthem: MelodyNote[] = [
      { step: 0, midi: 75, durSteps: 2, gain: 0.13 },
      { step: 2, midi: 79, durSteps: 2, gain: 0.135 },
      { step: 4, midi: 77, durSteps: 4, gain: 0.128 },
      { step: 8, midi: 80, durSteps: 3, gain: 0.136 },
      { step: 11, midi: 79, durSteps: 1, gain: 0.118 },
      { step: 12, midi: 75, durSteps: 4, gain: 0.13 },
      { step: 16, midi: 79, durSteps: 2, gain: 0.135 },
      { step: 18, midi: 82, durSteps: 2, gain: 0.14 },
      { step: 20, midi: 80, durSteps: 2, gain: 0.132 },
      { step: 22, midi: 77, durSteps: 2, gain: 0.125 },
      { step: 24, midi: 74, durSteps: 2, gain: 0.126 },
      { step: 26, midi: 77, durSteps: 2, gain: 0.13 },
      { step: 28, midi: 82, durSteps: 4, gain: 0.142 },
    ];
    this.startWindBed(session, 0.02, 520, 1480, 0.18);
    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = chords[bar];
      if (beat === 0) {
        this.playPadChord(session, chord.notes, time, barDur * 1.04, 0.078, 1520, 0.14, true);
        this.playBell(session, chord.notes[3] + 12, time, stepDur * 4, 0.042, bar % 2 ? 0.35 : -0.35);
      }
      this.playBass(session, chord.root + (beat % 2 === 1 ? 12 : 0), time, stepDur * 0.85, beat === 0 || beat === 4 ? 0.145 : 0.1, true);
      const harpIdx = [0, 2, 3, 1, 2, 3, 1, 2][beat] % chord.notes.length;
      this.playHarp(session, chord.notes[harpIdx] + 12, time, stepDur * 2.1, 0.064, (harpIdx - 1.5) * 0.3);
      if (beat === 0 || beat === 4 || (bar % 2 === 1 && beat === 3)) this.playDrum(session, time, 'kick', 0.19);
      if (beat === 2 || beat === 6 || (bar === 7 && beat >= 5)) this.playDrum(session, time, 'snare', 0.12);
      this.playDrum(session, time, 'hat', beat % 2 === 0 ? 0.05 : 0.032);
      const m = anthem.find((n) => n.step === (step % 32));
      if (m) {
        this.playBrassLead(session, m.midi, time, m.durSteps * stepDur * 0.94, m.gain ?? 0.132, 0.04);
        if (step >= 32) this.playFlute(session, m.midi + 12, time, m.durSteps * stepDur * 0.92, 0.05, -0.18);
      }
    });
  }

  private runBattleSantuario(session: TrackSession): void {
    // 146 BPM Santuário do Crepúsculo — Grand Final Battle (G Minor / Harmonic Minor 16-bar)
    const stepDur = 60 / 146 / 2;
    const barDur = stepDur * 8;
    const chordsA: ChordDef[] = [
      { root: 43, notes: [55, 58, 62, 67] }, // Gm
      { root: 39, notes: [51, 55, 58, 63] }, // Eb
      { root: 41, notes: [53, 57, 60, 65] }, // F
      { root: 38, notes: [50, 54, 57, 62] }, // D
    ];
    const chordsB: ChordDef[] = [
      { root: 36, notes: [48, 55, 60, 63] }, // Cm
      { root: 43, notes: [55, 58, 62, 67] }, // Gm
      { root: 39, notes: [51, 55, 58, 65] }, // Ebadd9
      { root: 38, notes: [50, 54, 60, 66] }, // D7
    ];
    const leadA: MelodyNote[] = [
      { step: 0, midi: 74, durSteps: 2, gain: 0.138 },
      { step: 2, midi: 79, durSteps: 2, gain: 0.142 },
      { step: 4, midi: 78, durSteps: 2, gain: 0.134 },
      { step: 6, midi: 74, durSteps: 2, gain: 0.13 },
      { step: 8, midi: 75, durSteps: 3, gain: 0.138 },
      { step: 11, midi: 79, durSteps: 1, gain: 0.125 },
      { step: 12, midi: 82, durSteps: 4, gain: 0.146 },
      { step: 16, midi: 81, durSteps: 2, gain: 0.142 },
      { step: 18, midi: 77, durSteps: 2, gain: 0.132 },
      { step: 20, midi: 79, durSteps: 4, gain: 0.14 },
      { step: 24, midi: 78, durSteps: 2, gain: 0.138 },
      { step: 26, midi: 74, durSteps: 2, gain: 0.132 },
      { step: 28, midi: 81, durSteps: 4, gain: 0.145 },
    ];
    const leadB: MelodyNote[] = [
      { step: 0, midi: 84, durSteps: 2, gain: 0.148 },
      { step: 2, midi: 82, durSteps: 2, gain: 0.14 },
      { step: 4, midi: 79, durSteps: 4, gain: 0.142 },
      { step: 8, midi: 82, durSteps: 2, gain: 0.144 },
      { step: 10, midi: 79, durSteps: 2, gain: 0.136 },
      { step: 12, midi: 74, durSteps: 4, gain: 0.138 },
      { step: 16, midi: 75, durSteps: 2, gain: 0.14 },
      { step: 18, midi: 79, durSteps: 2, gain: 0.144 },
      { step: 20, midi: 82, durSteps: 2, gain: 0.148 },
      { step: 22, midi: 84, durSteps: 2, gain: 0.15 },
      { step: 24, midi: 86, durSteps: 4, gain: 0.154 },
      { step: 28, midi: 81, durSteps: 4, gain: 0.148 },
    ];
    this.startWindBed(session, 0.022, 320, 960, 0);
    this.scheduleDistantThunder(session);
    this.startLookahead(session, stepDur, 128, (step, time) => {
      const sectionB = step >= 64;
      const localStep = step % 64;
      const bar = Math.floor(localStep / 8);
      const beat = localStep % 8;
      const chord = (sectionB ? chordsB : chordsA)[bar % 4];
      if (beat === 0) {
        this.playPadChord(session, chord.notes, time, barDur * 1.04, 0.095, sectionB ? 1960 : 1680, 0.09, true);
        this.playBell(session, chord.notes[3] + 12, time, barDur * 0.85, 0.058, sectionB ? -0.35 : 0.35);
      }
      this.playBass(session, chord.root - 12 + (beat % 2 === 1 ? 12 : beat === 6 ? 7 : 0), time, stepDur * 0.74, 0.158, true);
      this.playPluck(session, chord.notes[(beat * 2) % 4] + 12, time, stepDur * 0.9, 0.078, (beat % 2 ? 0.4 : -0.4), 4600);
      if (beat === 0 || beat === 2 || beat === 3 || beat === 4 || beat === 6) this.playDrum(session, time, 'kick', 0.225);
      if (beat === 2 || beat === 6) this.playDrum(session, time, 'snare', 0.145);
      if (beat === 7 && bar % 2 === 1) this.playDrum(session, time, 'tom', 0.14);
      this.playDrum(session, time, 'hat', 0.056);
      const m = (sectionB ? leadB : leadA).find((n) => n.step === (localStep % 32));
      if (m) {
        this.playBrassLead(session, m.midi, time, m.durSteps * stepDur * 0.94, m.gain ?? 0.142, 0.04);
        this.playHarp(session, m.midi + (sectionB ? 12 : 0), time, m.durSteps * stepDur, 0.052, -0.25);
      }
    });
  }

  private runMorning(session: TrackSession): void {
    // 96 BPM, 8th-note steps (8 per bar, 64 total).
    const stepDur = 60 / 96 / 2;
    const barDur = stepDur * 8;
    const arpPattern = [0, 1, 2, 4, 3, 2, 1, 2];

    this.startWindBed(session, 0.022, 380, 920, -0.2);

    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = MORNING_CHORDS[bar];

      if (beat === 0) {
        this.playPadChord(session, chord.notes.slice(0, 4), time, barDur * 1.04, 0.034, 860, 0.48, false);
        this.playBass(session, chord.root, time, stepDur * 3.6, 0.065, false);
      } else if (beat === 4) {
        this.playBass(session, chord.root + 7, time, stepDur * 3.2, 0.044, false);
      }

      const idx = arpPattern[beat] % chord.notes.length;
      const midi = chord.notes[idx] + (beat === 3 || beat === 7 ? 12 : 0);
      const pan = -0.32 + idx * 0.16;
      const vel = beat === 0 ? 0.06 : beat === 4 ? 0.052 : 0.04;
      this.playHarp(session, midi, time, stepDur * 3.1, vel, pan);

      const lead = MORNING_FLUTE.find((n) => n.step === step);
      if (lead) {
        this.playFlute(session, lead.midi, time, lead.durSteps * stepDur * 0.96, lead.gain ?? 0.07, 0.1);
      }
    });
  }

  private runBreezy(session: TrackSession): void {
    // 88 BPM, 8th-note steps (8 per bar, 64 total).
    const stepDur = 60 / 88 / 2;
    const barDur = stepDur * 8;

    this.startWindBed(session, 0.042, 240, 780, -0.35);
    this.startWindBed(session, 0.024, 620, 1420, 0.35);
    this.scheduleDistantThunder(session);

    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = BREEZY_CHORDS[bar];

      if (beat === 0) {
        this.playPadChord(session, chord.notes.slice(0, 4), time, barDur * 1.12, 0.04, 610, 0.68, false);
        this.playBass(session, chord.root, time, barDur * 0.88, 0.062, false);
      }

      const motif = BREEZY_MOTIF.find((n) => n.step === step);
      if (motif) {
        this.playPluck(
          session,
          motif.midi,
          time,
          motif.durSteps * stepDur * 1.45,
          motif.gain ?? 0.056,
          (step % 4 - 1.5) * 0.22,
          2300
        );
      } else if (beat === 4) {
        // Soft echoing harp undertone to keep the mystery drifting forward.
        const tone = chord.notes[1] + 12;
        this.playHarp(session, tone, time, stepDur * 4.0, 0.028, 0.26);
      }

      const echo = BREEZY_FLUTE_ECHO.find((n) => n.step === step);
      if (echo) {
        this.playFlute(session, echo.midi, time, echo.durSteps * stepDur * 1.05, echo.gain ?? 0.036, -0.22);
      }
    });
  }

  private runSunset(session: TrackSession): void {
    // 118 BPM, 8th-note steps (8 per bar, 64 total).
    const stepDur = 60 / 118 / 2;
    const barDur = stepDur * 8;
    const arpPattern = [0, 2, 1, 3, 2, 0, 3, 2];

    this.startWindBed(session, 0.015, 220, 560, 0);

    this.startLookahead(session, stepDur, 64, (step, time) => {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = SUNSET_CHORDS[bar];

      if (beat === 0) {
        this.playPadChord(
          session,
          chord.notes,
          time,
          barDur * 1.02,
          bar === 3 || bar === 7 ? 0.062 : 0.05,
          bar === 3 || bar === 7 ? 1280 : 960,
          0.32,
          true
        );
      }

      // Driving pulse bass (octave-alternating heroic energy)
      const bassOct = beat % 2 === 1 ? 12 : 0;
      const bassGain = beat === 0 || beat === 4 ? 0.095 : 0.062;
      this.playBass(session, chord.root + bassOct, time, stepDur * 0.88, bassGain, true);

      // Tactical driving arpeggio
      const arpIdx = arpPattern[beat] % chord.notes.length;
      const arpMidi = chord.notes[arpIdx] + (beat === 3 || beat === 6 ? 12 : 0);
      const arpAccent = beat === 0 || beat === 3 || beat === 6 ? 0.054 : 0.036;
      this.playPluck(session, arpMidi, time, stepDur * 1.65, arpAccent, (arpIdx - 1.5) * 0.28, 3100);

      // Subtle orchestral pulse percussion
      if (beat === 0 || beat === 4 || (bar % 2 === 1 && beat === 6)) {
        this.playDrum(session, time, 'kick', beat === 0 ? 0.095 : 0.062);
      }
      if (beat === 2 || beat === 6) {
        this.playDrum(session, time, 'brush', 0.034);
      }

      // Soaring heroic brass-like theme
      const lead = SUNSET_LEAD.find((n) => n.step === step);
      if (lead) {
        this.playBrassLead(session, lead.midi, time, lead.durSteps * stepDur * 0.94, lead.gain ?? 0.068, 0.04);
      }
    });
  }

  private runVictory(session: TrackSession): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + 0.04;

    // Uplifting herald fanfare progression (F major -> Lydian glow)
    const fanfareEvents: Array<{ t: number; notes: number[]; dur: number; peak: number }> = [
      { t: 0.0, notes: [60, 65, 69], dur: 0.22, peak: 0.062 },
      { t: 0.16, notes: [65, 69, 72], dur: 0.24, peak: 0.068 },
      { t: 0.34, notes: [69, 72, 77], dur: 0.52, peak: 0.074 }, // F
      { t: 0.88, notes: [62, 65, 70, 74], dur: 0.42, peak: 0.066 }, // Bb
      { t: 1.28, notes: [64, 67, 72, 76], dur: 0.48, peak: 0.07 }, // C
      { t: 1.78, notes: [62, 65, 69, 74], dur: 0.46, peak: 0.068 }, // Dm7
      { t: 2.24, notes: [62, 67, 70, 74], dur: 0.44, peak: 0.068 }, // Gm7/Bb feel
      { t: 2.68, notes: [64, 67, 72, 79], dur: 0.56, peak: 0.072 }, // Csus/C
      { t: 3.24, notes: [53, 60, 65, 69, 76, 77], dur: 4.8, peak: 0.078 }, // Radiant Fmaj9 bloom
    ];

    for (const ev of fanfareEvents) {
      this.playPadChord(session, ev.notes, now + ev.t, ev.dur, ev.peak, 1650, 0.06, ev.t < 3.2);
      if (ev.t === 0.34 || ev.t === 3.24) {
        this.playDrum(session, now + ev.t, 'kick', 0.085);
      }
      if (ev.t >= 0.34) {
        const top = ev.notes[ev.notes.length - 1];
        this.playBrassLead(session, top, now + ev.t, Math.min(ev.dur, 1.4), 0.058, 0.06);
      }
    }

    // Sparkling ascending harp glissando settling into the radiant chord
    const gliss = [53, 60, 64, 65, 69, 72, 76, 77, 81, 84];
    gliss.forEach((midi, i) => {
      this.playHarp(session, midi, now + 3.26 + i * 0.075, 2.2, 0.052, (i / gliss.length - 0.5) * 0.8);
    });

    // After the fanfare, settle peacefully into a calm shimmering F Lydian pad loop.
    const settleTimer = window.setTimeout(() => {
      if (!this.isSessionActive(session) || !this.ctx) return;
      const chords: ChordDef[] = [
        { root: 41, notes: [53, 60, 64, 69, 72] }, // Fmaj9
        { root: 41, notes: [53, 62, 67, 71, 76] }, // G6/F
        { root: 48, notes: [55, 60, 64, 67, 71] }, // Cmaj7
        { root: 41, notes: [53, 60, 64, 69, 71] }, // Fmaj7#11
      ];
      this.startLookahead(session, 1.25, 16, (step, time) => {
        const bar = Math.floor(step / 4);
        const beat = step % 4;
        const chord = chords[bar];
        if (beat === 0) {
          this.playPadChord(session, chord.notes.slice(0, 4), time, 5.4, 0.044, 760, 0.9, false);
          this.playBass(session, chord.root, time, 4.6, 0.045, false);
        }
        const tone = chord.notes[(beat + bar) % chord.notes.length] + 12;
        this.playBell(session, tone, time + 0.12, 2.4, 0.024, (beat % 2 === 0 ? -0.35 : 0.35));
      });
    }, 5200);
    session.ambientTimers.push(settleTimer);
  }

  private runDefeat(session: TrackSession): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + 0.06;

    this.startWindBed(session, 0.02, 180, 460, 0);

    // Somber descending lament in D minor.
    const progression: Array<{ t: number; notes: number[]; bass: number; top: number; dur: number }> = [
      { t: 0.0, notes: [50, 53, 57, 62], bass: 38, top: 74, dur: 2.3 }, // Dm
      { t: 2.1, notes: [48, 53, 57, 60], bass: 36, top: 72, dur: 2.3 }, // Dm/C
      { t: 4.2, notes: [46, 53, 57, 62], bass: 34, top: 70, dur: 2.3 }, // Bbmaj7
      { t: 6.3, notes: [45, 52, 57, 62], bass: 33, top: 69, dur: 2.1 }, // A7sus4
      { t: 8.2, notes: [45, 52, 55, 61], bass: 33, top: 67, dur: 2.1 }, // A7
      { t: 10.1, notes: [43, 50, 53, 58], bass: 31, top: 65, dur: 2.3 }, // Gm7
      { t: 12.2, notes: [40, 50, 55, 58], bass: 28, top: 64, dur: 2.2 }, // Em7b5
      { t: 14.2, notes: [50, 53, 57, 64], bass: 38, top: 62, dur: 5.5 }, // Dm9
    ];

    progression.forEach((ev, idx) => {
      this.playPadChord(session, ev.notes, now + ev.t, ev.dur, 0.048, 490, 0.52, false);
      this.playBass(session, ev.bass, now + ev.t, ev.dur * 0.92, 0.06, false);
      this.playFlute(session, ev.top, now + ev.t + 0.14, ev.dur * 0.85, 0.052, idx % 2 === 0 ? -0.15 : 0.15);
      this.playHarp(session, ev.notes[2] + 12, now + ev.t + 0.55, 2.4, 0.032, 0.25);
    });

    // Settle quietly into a hushed open fifth drone with sparse falling drops.
    const settleTimer = window.setTimeout(() => {
      if (!this.isSessionActive(session)) return;
      this.startLookahead(session, 2.6, 8, (step, time) => {
        if (step === 0 || step === 4) {
          this.playPadChord(session, [50, 57, 62], time, 10.8, 0.03, 380, 1.4, false);
          this.playBass(session, 38, time, 9.6, 0.042, false);
        }
        const drops = [69, 65, 64, 62];
        if (step % 2 === 0) {
          this.playHarp(session, drops[(step / 2) % drops.length], time + 0.4, 3.0, 0.024, (step % 4 === 0 ? -0.25 : 0.25));
        }
      });
    }, 18200);
    session.ambientTimers.push(settleTimer);
  }
}
