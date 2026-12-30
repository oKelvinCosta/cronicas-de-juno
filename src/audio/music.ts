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

import { MusicSynthFallback } from './musicSynthFallback.ts';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class MusicEngine {
  private synth = new MusicSynthFallback();
  public muted = false;
  private volume = 0.78;
  private currentTrack: MusicTrack | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private activeAudioTrack: MusicTrack | null = null;
  private audioFadeTimer: number | null = null;
  private audioFadeFactor = 1;
  private duckFactor = 1;
  private duckTimer: number | null = null;
  private failedAudioUrls = new Set<string>();
  private preloadedAudio = new Map<string, HTMLAudioElement>();

  getVolume(): number {
    return this.volume;
  }

  unlock(): void {
    this.synth.unlock(() => {
      if (
        this.currentTrack &&
        !this.activeAudio &&
        !TRACK_AUDIO_URLS[this.currentTrack] &&
        !this.synth.isPlayingTrack(this.currentTrack)
      ) {
        this.synth.startTrack(this.currentTrack);
      }
    });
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

    this.synth.stop(0.25);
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
        if (this.synth.isRunning()) {
          this.synth.startTrack(track);
        }
      }
    };

    el.addEventListener('error', fallbackToSynth, { once: true });

    const p = el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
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

    this.synth.play(track, () => this.currentTrack === track && !this.activeAudio);
  }

  stop(): void {
    this.currentTrack = null;
    this.stopAudioElement(240);
    this.synth.stop(0.24);
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.activeAudio) {
      this.activeAudio.muted = m;
      this.applyAudioVolume();
    }
    this.synth.setMuted(m);
  }

  setVolume(v: number): void {
    this.volume = clamp(v, 0, 1);
    this.applyAudioVolume();
    this.synth.setVolume(this.volume);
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

    this.synth.duckFor(dur, target);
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
    this.synth.setDuck(target, rampSec);
  }

  getCurrentTrack(): MusicTrack | null {
    return this.currentTrack;
  }
}
