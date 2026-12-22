interface ToneOptions {
  type?: OscillatorType;
  peak?: number;
  delay?: number;
  pan?: number;
  send?: number;
  jitter?: number;
  filterFreq?: number;
  attack?: number;
}

interface NoiseOptions {
  peak?: number;
  delay?: number;
  freqStart?: number;
  freqEnd?: number;
  q?: number;
  filterType?: BiquadFilterType;
  pan?: number;
  send?: number;
  jitter?: number;
  attack?: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private dryBus: GainNode | null = null;
  private echoSend: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private canPan = false;

  public muted = false;
  private volume = 0.85;

  setVolume(v: number): void {
    this.volume = clamp(v, 0, 1);
    if (!this.ctx || !this.masterGain || this.ctx.state === 'closed') return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.05);
  }

  getVolume(): number {
    return this.volume;
  }

  unlock(): void {
    try {
      if (!this.ctx) {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.buildBusGraph(this.ctx);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      // Gracefully ignore when Web Audio is unavailable.
    }
  }

  private buildBusGraph(ctx: AudioContext): void {
    this.canPan = typeof ctx.createStereoPanner === 'function';
    const now = ctx.currentTime;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-12, now);
    compressor.knee.setValueAtTime(18, now);
    compressor.ratio.setValueAtTime(5, now);
    compressor.attack.setValueAtTime(0.005, now);
    compressor.release.setValueAtTime(0.18, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume, now);

    const dryBus = ctx.createGain();
    dryBus.gain.setValueAtTime(1.0, now);

    // Subtle procedural stereo room/echo bus so impacts, spells, and chimes sit in open air.
    const echoSend = ctx.createGain();
    echoSend.gain.setValueAtTime(0.65, now);

    const delayL = ctx.createDelay(0.5);
    delayL.delayTime.setValueAtTime(0.085, now);
    const delayR = ctx.createDelay(0.5);
    delayR.delayTime.setValueAtTime(0.132, now);

    const dampL = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampL.frequency.setValueAtTime(2400, now);
    const dampR = ctx.createBiquadFilter();
    dampR.type = 'lowpass';
    dampR.frequency.setValueAtTime(2150, now);

    const fbL = ctx.createGain();
    fbL.gain.setValueAtTime(0.24, now);
    const fbR = ctx.createGain();
    fbR.gain.setValueAtTime(0.22, now);

    const wetL = ctx.createGain();
    wetL.gain.setValueAtTime(0.26, now);
    const wetR = ctx.createGain();
    wetR.gain.setValueAtTime(0.24, now);

    echoSend.connect(delayL);
    echoSend.connect(delayR);
    delayL.connect(dampL);
    delayR.connect(dampR);
    dampL.connect(fbL);
    fbL.connect(delayR);
    dampR.connect(fbR);
    fbR.connect(delayL);

    if (this.canPan) {
      const panL = ctx.createStereoPanner();
      panL.pan.setValueAtTime(-0.55, now);
      const panR = ctx.createStereoPanner();
      panR.pan.setValueAtTime(0.55, now);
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

    dryBus.connect(masterGain);
    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    this.dryBus = dryBus;
    this.echoSend = echoSend;
    this.masterGain = masterGain;
    this.noiseBuffer = this.createNoiseBuffer(ctx, 1.5);
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  private isReady(): boolean {
    return !this.muted && !!this.ctx && !!this.dryBus && !!this.echoSend && this.ctx.state !== 'closed';
  }

  // Random pitch multiplier within ±6% by default so repeated SFX feel alive.
  private pitchRand(pct = 0.06): number {
    if (pct <= 0) return 1;
    return 1 + (Math.random() * 2 - 1) * pct;
  }

  private route(node: AudioNode, pan = 0, send = 0.16): void {
    if (!this.ctx || !this.dryBus || !this.echoSend) return;
    let out: AudioNode = node;
    if (this.canPan && pan !== 0) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(clamp(pan, -1, 1), this.ctx.currentTime);
      node.connect(panner);
      out = panner;
    }
    out.connect(this.dryBus);
    if (send > 0.001) {
      const sendGain = this.ctx.createGain();
      sendGain.gain.setValueAtTime(clamp(send, 0, 1), this.ctx.currentTime);
      out.connect(sendGain);
      sendGain.connect(this.echoSend);
    }
  }

  private tone(
    f1: number,
    f2: number,
    dur: number,
    type: OscillatorType = 'triangle',
    peak = 0.08,
    delay = 0,
    opts: ToneOptions = {}
  ): void {
    if (!this.isReady() || !this.ctx) return;
    const ctx = this.ctx;
    const safeDur = Math.max(0.015, dur);
    const t = ctx.currentTime + Math.max(0, delay);
    const mult = this.pitchRand(opts.jitter ?? 0.06);
    const startFreq = Math.max(20, f1 * mult);
    const endFreq = Math.max(20, f2 * mult);

    const osc = ctx.createOscillator();
    osc.type = opts.type ?? type;
    osc.frequency.setValueAtTime(startFreq, t);
    if (Math.abs(endFreq - startFreq) > 0.5) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + safeDur);
    }

    let head: AudioNode = osc;
    if (opts.filterFreq) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.max(80, opts.filterFreq), t);
      osc.connect(lp);
      head = lp;
    }

    const g = ctx.createGain();
    const atk = Math.min(opts.attack ?? 0.01, safeDur * 0.45);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, opts.peak ?? peak), t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + safeDur);

    head.connect(g);
    this.route(g, opts.pan ?? 0, opts.send ?? 0.16);

    osc.start(t);
    osc.stop(t + safeDur + 0.03);
  }

  private noise(
    dur = 0.16,
    peak = 0.08,
    delay = 0,
    freqStart = 1200,
    freqEnd = 260,
    opts: NoiseOptions = {}
  ): void {
    if (!this.isReady() || !this.ctx || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const safeDur = Math.max(0.02, dur);
    const t = ctx.currentTime + Math.max(0, delay);
    const mult = this.pitchRand(opts.jitter ?? 0.06);

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = safeDur > 1.2;

    const filter = ctx.createBiquadFilter();
    filter.type = opts.filterType ?? 'bandpass';
    filter.Q.setValueAtTime(opts.q ?? 1.1, t);
    filter.frequency.setValueAtTime(Math.max(40, freqStart * mult), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd * mult), t + safeDur);

    const g = ctx.createGain();
    const atk = opts.attack ?? 0.006;
    if (atk > 0.008) {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(Math.max(0.0002, opts.peak ?? peak), t + Math.min(atk, safeDur * 0.5));
      g.gain.exponentialRampToValueAtTime(0.0001, t + safeDur);
    } else {
      g.gain.setValueAtTime(Math.max(0.0002, opts.peak ?? peak), t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + safeDur);
    }

    src.connect(filter);
    filter.connect(g);
    this.route(g, opts.pan ?? 0, opts.send ?? 0.18);

    const maxOffset = Math.max(0, this.noiseBuffer.duration - Math.min(safeDur, this.noiseBuffer.duration - 0.05));
    src.start(t, Math.random() * maxOffset);
    src.stop(t + safeDur + 0.03);
  }

  // --- Existing Backwards-Compatible SFX (upgraded with stereo room + ±6% variation) ---

  click(): void {
    this.tone(620, 820, 0.055, 'triangle', 0.05, 0, { send: 0.1, jitter: 0.05 });
    this.tone(1240, 980, 0.03, 'sine', 0.018, 0.004, { send: 0.08, jitter: 0.05 });
  }

  rotate(): void {
    this.tone(320, 480, 0.085, 'sine', 0.048, 0, { send: 0.14, pan: (Math.random() - 0.5) * 0.25 });
    this.noise(0.06, 0.018, 0, 1400, 2200, { q: 2.0, send: 0.1 });
  }

  step(): void {
    const pan = (Math.random() - 0.5) * 0.22;
    this.noise(0.065, 0.045, 0, 720, 210, { q: 1.0, pan, send: 0.12 });
    this.tone(160, 92, 0.055, 'triangle', 0.038, 0, { pan, send: 0.08 });
  }

  undo(): void {
    this.tone(480, 320, 0.085, 'sine', 0.048, 0, { send: 0.14 });
    this.tone(360, 240, 0.075, 'triangle', 0.025, 0.02, { send: 0.14 });
  }

  slash(): void {
    const pan = (Math.random() - 0.5) * 0.35;
    this.noise(0.12, 0.13, 0, 2400, 320, { q: 0.9, pan, send: 0.22 });
    this.tone(260, 68, 0.14, 'sawtooth', 0.072, 0, { filterFreq: 1350, pan, send: 0.2 });
    this.tone(1180, 420, 0.07, 'triangle', 0.032, 0.01, { pan, send: 0.24 });
  }

  shieldSlam(): void {
    this.noise(0.15, 0.15, 0, 960, 150, { q: 0.8, send: 0.28 });
    this.tone(155, 48, 0.2, 'square', 0.068, 0, { filterFreq: 680, send: 0.22 });
    this.tone(420, 180, 0.11, 'triangle', 0.042, 0.01, { send: 0.25 });
  }

  arrow(): void {
    const pan = (Math.random() - 0.5) * 0.4;
    this.noise(0.11, 0.09, 0, 2800, 820, { q: 1.5, pan, send: 0.2 });
    this.tone(960, 290, 0.13, 'triangle', 0.068, 0, { pan, send: 0.18 });
  }

  solar(): void {
    this.tone(440, 880, 0.24, 'sine', 0.072, 0, { send: 0.38, jitter: 0.03 });
    this.tone(660, 1320, 0.26, 'triangle', 0.052, 0.04, { send: 0.42, pan: 0.2, jitter: 0.03 });
    this.noise(0.18, 0.065, 0.02, 2400, 620, { send: 0.36 });
  }

  wind(): void {
    this.noise(0.3, 0.115, 0, 1200, 260, { q: 1.4, send: 0.34, attack: 0.03 });
    this.tone(390, 145, 0.26, 'sine', 0.062, 0, { send: 0.32 });
  }

  heal(): void {
    const shift = this.pitchRand(0.015);
    this.tone(523 * shift, 659 * shift, 0.2, 'sine', 0.068, 0, { send: 0.38, pan: -0.15, jitter: 0 });
    this.tone(659 * shift, 784 * shift, 0.24, 'sine', 0.066, 0.07, { send: 0.42, pan: 0.05, jitter: 0 });
    this.tone(784 * shift, 1046 * shift, 0.32, 'sine', 0.058, 0.14, { send: 0.48, pan: 0.2, jitter: 0 });
  }

  shield(): void {
    const shift = this.pitchRand(0.015);
    this.tone(392 * shift, 587 * shift, 0.2, 'triangle', 0.066, 0, { send: 0.32, jitter: 0 });
    this.tone(587 * shift, 784 * shift, 0.18, 'sine', 0.054, 0.055, { send: 0.36, jitter: 0 });
  }

  collision(): void {
    this.noise(0.16, 0.14, 0, 620, 110, { q: 0.9, send: 0.26 });
    this.tone(114, 44, 0.2, 'sawtooth', 0.082, 0, { filterFreq: 520, send: 0.22 });
  }

  explosion(): void {
    this.noise(0.46, 0.19, 0, 1020, 82, { filterType: 'lowpass', send: 0.42 });
    this.tone(124, 30, 0.46, 'sawtooth', 0.115, 0, { filterFreq: 380, send: 0.36 });
    this.tone(240, 52, 0.28, 'triangle', 0.078, 0.025, { send: 0.3 });
    this.noise(0.24, 0.1, 0.05, 2200, 320, { pan: 0.25, send: 0.38 });
  }

  fall(): void {
    this.tone(860, 100, 0.8, 'sine', 0.085, 0, { send: 0.32, jitter: 0.04 });
    this.noise(0.28, 0.09, 0.56, 1280, 160, { send: 0.35 });
  }

  ultimate(): void {
    const shift = this.pitchRand(0.01);
    [392, 523, 659, 784, 1046].forEach((f, i) => {
      this.tone(f * shift, f * 1.015 * shift, 0.36, 'triangle', 0.072, i * 0.055, {
        pan: (i - 2) * 0.22,
        send: 0.44,
        jitter: 0,
      });
    });
    this.noise(0.34, 0.095, 0.12, 2400, 420, { send: 0.42 });
  }

  turnChime(): void {
    const shift = this.pitchRand(0.01);
    this.tone(659 * shift, 659 * shift, 0.12, 'sine', 0.044, 0, { send: 0.26, pan: -0.1, jitter: 0 });
    this.tone(880 * shift, 880 * shift, 0.16, 'sine', 0.04, 0.06, { send: 0.32, pan: 0.1, jitter: 0 });
  }

  victory(): void {
    const shift = this.pitchRand(0.01);
    [523, 659, 784, 1046, 1318].forEach((n, i) => {
      this.tone(n * shift, n * 1.004 * shift, 0.34, 'triangle', 0.075, i * 0.105, {
        pan: (i - 2) * 0.18,
        send: 0.42,
        jitter: 0,
      });
    });
  }

  defeat(): void {
    const shift = this.pitchRand(0.01);
    [392, 349, 311, 220].forEach((n, i) => {
      this.tone(n * shift, n * 0.96 * shift, 0.38, 'sawtooth', 0.058, i * 0.155, {
        filterFreq: 860,
        send: 0.4,
        jitter: 0,
      });
    });
  }

  // --- New Expressive HD-2D Tactical RPG SFX ---

  hoverTick(): void {
    const pan = (Math.random() - 0.5) * 0.2;
    this.tone(1180, 1420, 0.028, 'sine', 0.024, 0, { send: 0.05, pan, jitter: 0.06 });
  }

  skillOpen(): void {
    this.tone(440, 660, 0.085, 'triangle', 0.042, 0, { send: 0.22, pan: -0.14, jitter: 0.03 });
    this.tone(660, 990, 0.11, 'sine', 0.036, 0.038, { send: 0.28, pan: 0.16, jitter: 0.03 });
    this.noise(0.07, 0.024, 0.01, 2600, 1400, { q: 1.8, send: 0.18 });
  }

  critical(): void {
    // Crisp crystalline steel shatter + deep sub punch + ringing chime
    this.tone(160, 38, 0.28, 'sawtooth', 0.11, 0, { filterFreq: 480, send: 0.28, jitter: 0.03 });
    this.noise(0.18, 0.16, 0, 3600, 420, { q: 0.9, send: 0.42 });
    this.tone(1480, 1120, 0.22, 'triangle', 0.068, 0.012, { send: 0.48, pan: -0.25, jitter: 0.02 });
    this.tone(1975, 1680, 0.34, 'sine', 0.055, 0.022, { send: 0.56, pan: 0.28, jitter: 0.02 });
  }

  thunder(): void {
    // Sharp crackling lightning snap followed by booming rolling stereo rumble
    this.noise(0.14, 0.19, 0, 4200, 680, { q: 0.7, pan: -0.25, send: 0.45 });
    this.noise(1.15, 0.17, 0.04, 420, 65, { filterType: 'lowpass', pan: 0.1, send: 0.55, attack: 0.04 });
    this.noise(0.75, 0.11, 0.38, 290, 58, { filterType: 'lowpass', pan: -0.35, send: 0.5, attack: 0.08 });
    this.tone(92, 30, 0.72, 'sawtooth', 0.095, 0.02, { filterFreq: 190, send: 0.44 });
  }

  windGust(): void {
    this.noise(0.72, 0.13, 0, 320, 1480, { q: 2.2, pan: -0.45, send: 0.46, attack: 0.16 });
    this.noise(0.68, 0.1, 0.22, 1380, 280, { q: 2.4, pan: 0.45, send: 0.48, attack: 0.12 });
    this.tone(280, 520, 0.45, 'sine', 0.028, 0.06, { pan: -0.2, send: 0.42 });
  }

  shrineHeal(): void {
    const shift = this.pitchRand(0.01);
    const chord = [523, 659, 784, 988, 1175, 1568];
    chord.forEach((f, i) => {
      this.tone(f * shift, f * 1.003 * shift, 0.62 - i * 0.03, 'sine', 0.046, i * 0.065, {
        pan: (i / (chord.length - 1) - 0.5) * 0.7,
        send: 0.6,
        attack: 0.04,
        jitter: 0,
      });
    });
    this.tone(262 * shift, 523 * shift, 0.72, 'triangle', 0.036, 0, { send: 0.52, attack: 0.12, jitter: 0 });
  }

  crateBreak(): void {
    // Hollow wooden box thud + staggered splinter bursts
    this.tone(185, 72, 0.12, 'triangle', 0.088, 0, { send: 0.18 });
    this.noise(0.11, 0.13, 0, 1500, 340, { q: 1.4, pan: -0.15, send: 0.22 });
    this.noise(0.09, 0.11, 0.045, 2200, 620, { q: 2.0, pan: 0.25, send: 0.24 });
    this.noise(0.08, 0.085, 0.095, 1850, 480, { q: 2.2, pan: -0.22, send: 0.24 });
    this.tone(420, 210, 0.07, 'square', 0.032, 0.035, { filterFreq: 950, pan: 0.2, send: 0.16 });
  }

  furyGain(pct: number): void {
    // Accepts either 0..1 fraction or 0..100 percentage safely.
    const norm = clamp(pct > 1 ? pct / 100 : pct, 0, 1);
    const base = 280 + norm * 360;
    this.tone(base, base * 1.48, 0.22, 'triangle', 0.042 + norm * 0.032, 0, {
      send: 0.34,
      jitter: 0.02,
    });
    this.tone(base * 1.5, base * 2.0, 0.18, 'sine', 0.028 + norm * 0.026, 0.04, {
      send: 0.4,
      jitter: 0.02,
    });
  }

  furyReady(): void {
    const shift = this.pitchRand(0.008);
    // Blazing heroic power-up triad + golden shimmer bell
    this.tone(147 * shift, 220 * shift, 0.34, 'sawtooth', 0.055, 0, { filterFreq: 720, send: 0.34, jitter: 0 });
    [440, 554, 659, 880, 1318].forEach((f, i) => {
      this.tone(f * shift, f * 1.008 * shift, 0.48, i < 2 ? 'triangle' : 'sine', 0.054, i * 0.042, {
        pan: (i - 2) * 0.22,
        send: 0.52,
        jitter: 0,
      });
    });
    this.noise(0.28, 0.075, 0.06, 2600, 900, { q: 1.4, send: 0.44 });
  }

  ultimateCutIn(): void {
    // Dramatic anime/HD-2D cut-in: sharp blade sweep + sub drop + luminous chord sting
    this.noise(0.24, 0.15, 0, 4600, 380, { q: 1.2, pan: -0.5, send: 0.48 });
    this.tone(135, 34, 0.56, 'sawtooth', 0.12, 0.03, { filterFreq: 320, send: 0.4 });
    this.tone(220, 880, 0.28, 'triangle', 0.058, 0.0, { send: 0.46, jitter: 0.01 });
    [523, 659, 784, 1046, 1568].forEach((f, i) => {
      this.tone(f, f * 1.005, 0.68, i % 2 === 0 ? 'triangle' : 'sine', 0.056, 0.12 + i * 0.025, {
        pan: (i - 2) * 0.26,
        send: 0.62,
        attack: 0.018,
        jitter: 0,
      });
    });
  }

  levelUp(): void {
    // Joyful ascending harp/bell cascade resolving into a lush major-9th shimmer
    const arp = [523, 659, 784, 988, 1046, 1175, 1318, 1568];
    arp.forEach((f, i) => {
      const t = i * 0.068;
      this.tone(f, f * 1.002, i === arp.length - 1 ? 0.85 : 0.36, 'triangle', i === arp.length - 1 ? 0.07 : 0.055, t, {
        pan: (i / (arp.length - 1) - 0.5) * 0.72,
        send: 0.5,
        jitter: 0,
      });
    });
    // Warm resolving chord pad underneath final note
    [523, 659, 784, 1175].forEach((f) => {
      this.tone(f, f, 0.95, 'sine', 0.036, 0.48, { send: 0.58, attack: 0.06, jitter: 0 });
    });
  }

  bossRoar(): void {
    // Massive cavernous monster/boss roar: detuned low growl + mid formant roar + rolling noise
    this.tone(108, 42, 0.92, 'sawtooth', 0.105, 0, { filterFreq: 360, send: 0.48, jitter: 0.04 });
    this.tone(116, 46, 0.9, 'sawtooth', 0.088, 0.02, { filterFreq: 420, pan: -0.25, send: 0.52, jitter: 0.04 });
    this.tone(72, 28, 1.05, 'triangle', 0.11, 0.04, { send: 0.42, jitter: 0.03 });
    this.noise(0.95, 0.16, 0.03, 920, 160, { q: 1.9, pan: 0.12, send: 0.56, attack: 0.09 });
    this.noise(0.75, 0.11, 0.18, 420, 95, { filterType: 'lowpass', pan: -0.18, send: 0.55, attack: 0.12 });
  }

  victoryFanfare(): void {
    // Grand heroic brass/bell/timpani fanfare distinct from the shorter victory chime.
    const hits: Array<{ t: number; notes: number[]; dur: number; peak: number; kick?: boolean }> = [
      { t: 0.0, notes: [523, 659, 784], dur: 0.18, peak: 0.056, kick: true },
      { t: 0.15, notes: [587, 740, 880], dur: 0.18, peak: 0.056 },
      { t: 0.3, notes: [659, 784, 988], dur: 0.22, peak: 0.06 },
      { t: 0.5, notes: [784, 988, 1175], dur: 0.38, peak: 0.064, kick: true },
      { t: 0.86, notes: [698, 880, 1046], dur: 0.34, peak: 0.06 },
      { t: 1.18, notes: [784, 1046, 1318, 1568], dur: 1.15, peak: 0.066, kick: true },
    ];
    for (const h of hits) {
      if (h.kick) {
        this.tone(118, 42, 0.24, 'sine', 0.095, h.t, { send: 0.3, jitter: 0 });
      }
      h.notes.forEach((f, i) => {
        this.tone(f, f * 1.003, h.dur, i === 0 ? 'sawtooth' : 'triangle', h.peak * 0.8, h.t, {
          filterFreq: i === 0 ? 1550 : undefined,
          pan: (i - (h.notes.length - 1) / 2) * 0.22,
          send: 0.48,
          jitter: 0,
        });
      });
    }
    this.noise(0.32, 0.055, 1.18, 3600, 1200, { q: 1.2, send: 0.56 });
  }

  dialogueBlip(): void {
    const pan = (Math.random() - 0.5) * 0.12;
    const base = 360 + Math.random() * 60;
    this.tone(base, base * 0.94, 0.038, 'triangle', 0.028, 0, {
      send: 0.06,
      pan,
      filterFreq: 1400,
      jitter: 0.06,
    });
  }

  dodge(): void {
    const pan = (Math.random() - 0.5) * 0.45;
    this.noise(0.14, 0.09, 0, 1800, 420, { q: 1.9, pan, send: 0.18 });
    this.tone(620, 1180, 0.1, 'sine', 0.045, 0.01, { pan, send: 0.22 });
  }

  fireCast(): void {
    this.noise(0.28, 0.13, 0, 1600, 260, { q: 1.0, send: 0.3, attack: 0.02 });
    this.tone(240, 92, 0.24, 'sawtooth', 0.062, 0, { filterFreq: 980, send: 0.24 });
    this.tone(520, 210, 0.18, 'triangle', 0.04, 0.04, { send: 0.28 });
  }

  pistolShot(): void {
    this.noise(0.11, 0.18, 0, 3200, 240, { q: 0.7, send: 0.28 });
    this.tone(190, 46, 0.14, 'square', 0.095, 0, { filterFreq: 680, send: 0.2 });
    this.noise(0.22, 0.08, 0.03, 900, 180, { filterType: 'lowpass', send: 0.34 });
  }

  vialSplash(): void {
    this.noise(0.12, 0.11, 0, 4200, 1200, { q: 1.6, send: 0.3 });
    this.tone(1680, 920, 0.08, 'triangle', 0.042, 0, { send: 0.26 });
    this.noise(0.22, 0.07, 0.05, 1800, 520, { q: 2.2, send: 0.28 });
  }
}
