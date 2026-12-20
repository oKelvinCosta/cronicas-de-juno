export class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  unlock(): void {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private tone(
    f1: number,
    f2: number,
    dur: number,
    type: OscillatorType = 'triangle',
    peak = 0.08,
    delay = 0
  ): void {
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, t);
    if (f1 !== f2) osc.frequency.exponentialRampToValueAtTime(Math.max(24, f2), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.025);
  }

  private noise(dur = 0.16, peak = 0.08, delay = 0, freqStart = 1200, freqEnd = 260): void {
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const buf = this.ctx.createBuffer(1, Math.max(1, Math.floor(this.ctx.sampleRate * dur)), this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freqStart, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.ctx.destination);
    src.start(t);
  }

  click(): void { this.tone(620, 820, 0.05, 'triangle', 0.045); }
  rotate(): void { this.tone(320, 480, 0.08, 'sine', 0.045); }
  step(): void { this.noise(0.06, 0.04, 0, 700, 220); this.tone(160, 95, 0.05, 'triangle', 0.035); }
  undo(): void { this.tone(480, 320, 0.08, 'sine', 0.045); }
  slash(): void { this.noise(0.11, 0.12, 0, 1800, 360); this.tone(240, 70, 0.13, 'sawtooth', 0.07); }
  shieldSlam(): void { this.noise(0.14, 0.14, 0, 900, 160); this.tone(150, 52, 0.18, 'square', 0.065); }
  arrow(): void { this.noise(0.1, 0.08, 0, 2600, 800); this.tone(940, 300, 0.12, 'triangle', 0.065); }
  solar(): void {
    this.tone(440, 880, 0.22, 'sine', 0.07, 0);
    this.tone(660, 1320, 0.24, 'triangle', 0.05, 0.04);
    this.noise(0.16, 0.06, 0.02, 2200, 600);
  }
  wind(): void { this.noise(0.28, 0.11, 0, 1100, 280); this.tone(380, 150, 0.24, 'sine', 0.065); }
  heal(): void {
    this.tone(523, 659, 0.18, 'sine', 0.065, 0);
    this.tone(659, 784, 0.22, 'sine', 0.065, 0.07);
    this.tone(784, 1046, 0.28, 'sine', 0.055, 0.14);
  }
  shield(): void { this.tone(392, 587, 0.18, 'triangle', 0.065); this.tone(587, 784, 0.16, 'sine', 0.05, 0.06); }
  collision(): void { this.noise(0.15, 0.13, 0, 600, 120); this.tone(110, 46, 0.18, 'sawtooth', 0.08); }
  explosion(): void {
    this.noise(0.42, 0.18, 0, 950, 90);
    this.tone(120, 32, 0.42, 'sawtooth', 0.11);
    this.tone(240, 56, 0.25, 'triangle', 0.07, 0.03);
  }
  fall(): void {
    this.tone(860, 105, 0.78, 'sine', 0.085);
    this.noise(0.26, 0.085, 0.56, 1200, 180);
  }
  ultimate(): void {
    [392, 523, 659, 784, 1046].forEach((f, i) => this.tone(f, f * 1.02, 0.34, 'triangle', 0.07, i * 0.055));
    this.noise(0.32, 0.09, 0.12, 2400, 420);
  }
  turnChime(): void { this.tone(659, 659, 0.09, 'sine', 0.04); this.tone(880, 880, 0.12, 'sine', 0.035, 0.06); }
  victory(): void {
    [523, 659, 784, 1046, 1318].forEach((n, i) => this.tone(n, n * 1.005, 0.28, 'triangle', 0.075, i * 0.11));
  }
  defeat(): void {
    [392, 349, 311, 220].forEach((n, i) => this.tone(n, n * 0.96, 0.32, 'sawtooth', 0.055, i * 0.15));
  }
}
