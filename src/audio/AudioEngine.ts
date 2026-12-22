import { clamp } from '../world/noise';

export interface AudioFlightData {
  active: boolean;
  rpm: number;
  throttle: number;
  speed: number;
  boost: number;
  onGround: boolean;
  stall: boolean;
  braking: boolean;
  rain: number;
  snow: number;
  thunder: number;
  overcast: number;
  wind: number;
  night: number;
  forest: number;
  city: number;
  ocean: number;
  altitude: number;
}

const PENTA = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];

function makeNoiseBuffer(ctx: AudioContext, seconds = 2.5): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    // slightly pink-ish noise
    last = last * 0.72 + white * 0.28;
    data[i] = last * 1.25;
  }
  return buf;
}

/**
 * Fully procedural Web Audio soundscape: engine, propeller, wind, weather,
 * ocean, city, birds, discovery chimes and ambient music.
 */
export class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private sfxBus!: GainNode;
  private ambBus!: GainNode;
  private noiseBuf!: AudioBuffer;
  private engineGain!: GainNode;
  private engineFilter!: BiquadFilterNode;
  private engineOscA!: OscillatorNode;
  private engineOscB!: OscillatorNode;
  private engineOscC!: OscillatorNode;
  private propGain!: GainNode;
  private propLfo!: OscillatorNode;
  private exhaustGain!: GainNode;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private rainGain!: GainNode;
  private oceanGain!: GainNode;
  private cityGain!: GainNode;
  private snowGain!: GainNode;
  private padGain!: GainNode;
  private padFilter!: BiquadFilterNode;
  private padOscs: OscillatorNode[] = [];
  private started = false;
  private updateAcc = 0;
  private birdTimer = 3;
  private pluckTimer = 4.5;
  private warnTimer = 0;
  private musicDelay!: DelayNode;
  private musicFeedback!: GainNode;
  private vols = { master: 0.85, music: 0.62, sfx: 0.85 };
  muted = false;

  get ready(): boolean { return !!this.ctx && this.started; }

  async init(): Promise<void> {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') await this.ctx.resume().catch(() => undefined);
      return;
    }
    const AC: typeof AudioContext | undefined = window.AudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.noiseBuf = makeNoiseBuffer(ctx);

    this.master = ctx.createGain();
    this.master.gain.value = this.vols.master;
    this.master.connect(ctx.destination);

    // gentle limiter
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 5;
    comp.attack.value = 0.005;
    comp.release.value = 0.25;
    comp.connect(this.master);

    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.vols.music;
    this.musicBus.connect(comp);

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.vols.sfx;
    this.sfxBus.connect(comp);

    this.ambBus = ctx.createGain();
    this.ambBus.gain.value = this.vols.sfx * 0.9;
    this.ambBus.connect(comp);

    // ---------------------------------------------------------------- engine
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineFilter = ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 420;
    this.engineFilter.Q.value = 1.1;
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.ambBus);

    this.propGain = ctx.createGain();
    this.propGain.gain.value = 0.62;
    this.propGain.connect(this.engineGain);
    this.engineFilter.connect(this.propGain);

    this.engineOscA = ctx.createOscillator();
    this.engineOscA.type = 'sawtooth';
    this.engineOscA.frequency.value = 68;
    const gA = ctx.createGain(); gA.gain.value = 0.16;
    this.engineOscA.connect(gA); gA.connect(this.engineFilter);

    this.engineOscB = ctx.createOscillator();
    this.engineOscB.type = 'square';
    this.engineOscB.frequency.value = 136;
    const gB = ctx.createGain(); gB.gain.value = 0.055;
    this.engineOscB.connect(gB); gB.connect(this.engineFilter);

    this.engineOscC = ctx.createOscillator();
    this.engineOscC.type = 'triangle';
    this.engineOscC.frequency.value = 34;
    const gC = ctx.createGain(); gC.gain.value = 0.14;
    this.engineOscC.connect(gC); gC.connect(this.engineGain);

    // prop chop LFO
    this.propLfo = ctx.createOscillator();
    this.propLfo.type = 'sine';
    this.propLfo.frequency.value = 38;
    const propDepth = ctx.createGain();
    propDepth.gain.value = 0.18;
    this.propLfo.connect(propDepth);
    propDepth.connect(this.propGain.gain);

    // exhaust / air rush noise
    const exSrc = ctx.createBufferSource();
    exSrc.buffer = this.noiseBuf;
    exSrc.loop = true;
    const exFilter = ctx.createBiquadFilter();
    exFilter.type = 'bandpass';
    exFilter.frequency.value = 260;
    exFilter.Q.value = 0.9;
    this.exhaustGain = ctx.createGain();
    this.exhaustGain.gain.value = 0;
    exSrc.connect(exFilter); exFilter.connect(this.exhaustGain); this.exhaustGain.connect(this.engineGain);
    exSrc.start();

    this.engineOscA.start(); this.engineOscB.start(); this.engineOscC.start(); this.propLfo.start();

    // ------------------------------------------------------------------ wind
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.noiseBuf;
    windSrc.loop = true;
    windSrc.playbackRate.value = 0.85;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 620;
    this.windFilter.Q.value = 0.55;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    windSrc.connect(this.windFilter); this.windFilter.connect(this.windGain); this.windGain.connect(this.ambBus);
    windSrc.start();

    // ------------------------------------------------------------------ rain
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = this.noiseBuf;
    rainSrc.loop = true;
    rainSrc.playbackRate.value = 1.3;
    const rainHp = ctx.createBiquadFilter();
    rainHp.type = 'highpass';
    rainHp.frequency.value = 1100;
    const rainLp = ctx.createBiquadFilter();
    rainLp.type = 'lowpass';
    rainLp.frequency.value = 7000;
    this.rainGain = ctx.createGain();
    this.rainGain.gain.value = 0;
    rainSrc.connect(rainHp); rainHp.connect(rainLp); rainLp.connect(this.rainGain); this.rainGain.connect(this.ambBus);
    rainSrc.start();

    // ------------------------------------------------------------------ snow
    const snowSrc = ctx.createBufferSource();
    snowSrc.buffer = this.noiseBuf;
    snowSrc.loop = true;
    snowSrc.playbackRate.value = 0.5;
    const snowLp = ctx.createBiquadFilter();
    snowLp.type = 'lowpass';
    snowLp.frequency.value = 480;
    this.snowGain = ctx.createGain();
    this.snowGain.gain.value = 0;
    snowSrc.connect(snowLp); snowLp.connect(this.snowGain); this.snowGain.connect(this.ambBus);
    snowSrc.start();

    // ----------------------------------------------------------------- ocean
    const oceanSrc = ctx.createBufferSource();
    oceanSrc.buffer = this.noiseBuf;
    oceanSrc.loop = true;
    oceanSrc.playbackRate.value = 0.42;
    const oceanLp = ctx.createBiquadFilter();
    oceanLp.type = 'lowpass';
    oceanLp.frequency.value = 540;
    const oceanLfo = ctx.createOscillator();
    oceanLfo.type = 'sine';
    oceanLfo.frequency.value = 0.14;
    const oceanLfoGain = ctx.createGain();
    oceanLfoGain.gain.value = 0.35;
    const oceanWaveGain = ctx.createGain();
    oceanWaveGain.gain.value = 0.55;
    oceanLfo.connect(oceanLfoGain);
    oceanLfoGain.connect(oceanWaveGain.gain);
    this.oceanGain = ctx.createGain();
    this.oceanGain.gain.value = 0;
    oceanSrc.connect(oceanLp); oceanLp.connect(oceanWaveGain); oceanWaveGain.connect(this.oceanGain); this.oceanGain.connect(this.ambBus);
    oceanSrc.start(); oceanLfo.start();

    // ------------------------------------------------------------------ city
    const citySrc = ctx.createBufferSource();
    citySrc.buffer = this.noiseBuf;
    citySrc.loop = true;
    citySrc.playbackRate.value = 0.22;
    const cityLp = ctx.createBiquadFilter();
    cityLp.type = 'lowpass';
    cityLp.frequency.value = 260;
    this.cityGain = ctx.createGain();
    this.cityGain.gain.value = 0;
    citySrc.connect(cityLp); cityLp.connect(this.cityGain); this.cityGain.connect(this.ambBus);
    citySrc.start();
    for (const [f, g] of [[55, 0.12], [82.5, 0.06], [110, 0.035]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const gg = ctx.createGain();
      gg.gain.value = g;
      o.connect(gg); gg.connect(this.cityGain);
      o.start();
    }

    // ---------------------------------------------------------------- music
    this.musicDelay = ctx.createDelay(1.0);
    this.musicDelay.delayTime.value = 0.34;
    this.musicFeedback = ctx.createGain();
    this.musicFeedback.gain.value = 0.3;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    this.musicDelay.connect(this.musicFeedback);
    this.musicFeedback.connect(this.musicDelay);
    this.musicDelay.connect(wet);
    wet.connect(this.musicBus);

    this.padFilter = ctx.createBiquadFilter();
    this.padFilter.type = 'lowpass';
    this.padFilter.frequency.value = 780;
    this.padFilter.Q.value = 0.6;
    this.padGain = ctx.createGain();
    this.padGain.gain.value = 0.5;
    this.padFilter.connect(this.padGain);
    this.padGain.connect(this.musicBus);
    this.padGain.connect(this.musicDelay);

    const chord = [73.42, 110.0, 146.83, 185.0, 220.0];
    for (let i = 0; i < chord.length; i++) {
      const o = ctx.createOscillator();
      o.type = i % 2 === 0 ? 'sine' : 'triangle';
      o.frequency.value = chord[i];
      const g = ctx.createGain();
      g.gain.value = i < 2 ? 0.16 : 0.075;
      // slow breathing
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.035 + i * 0.011;
      const lg = ctx.createGain();
      lg.gain.value = i < 2 ? 0.06 : 0.03;
      lfo.connect(lg); lg.connect(g.gain); lfo.start();
      o.connect(g); g.connect(this.padFilter);
      o.start();
      this.padOscs.push(o);
    }

    this.started = true;
    if (ctx.state === 'suspended') await ctx.resume().catch(() => undefined);
  }

  setVolumes(master: number, music: number, sfx: number): void {
    this.vols = { master, music, sfx };
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.muted ? 0 : master, t, 0.08);
    this.musicBus.gain.setTargetAtTime(music, t, 0.08);
    this.sfxBus.gain.setTargetAtTime(sfx, t, 0.08);
    this.ambBus.gain.setTargetAtTime(sfx * 0.9, t, 0.08);
  }

  setMuted(m: boolean): void {
    this.muted = m;
    this.setVolumes(this.vols.master, this.vols.music, this.vols.sfx);
  }

  private noiseBurst(dur: number, type: BiquadFilterType, freq: number, gain: number, q = 1): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.sfxBus);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  thunder(strength = 1): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.noiseBurst(2.4 + strength * 1.5, 'lowpass', 220 + strength * 90, 0.32 * strength);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(52, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(28, ctx.currentTime + 2.2);
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22 * strength, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    o.connect(g); g.connect(this.sfxBus);
    o.start(t); o.stop(t + 2.8);
  }

  private bell(freq: number, when: number, gain: number, dur = 1.6): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    for (const [mult, amp] of [[1, 1], [2.01, 0.32], [3.02, 0.12]] as Array<[number, number]>) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq * mult;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain * amp, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * (1 - (mult - 1) * 0.18));
      o.connect(g); g.connect(this.sfxBus); g.connect(this.musicDelay);
      o.start(t); o.stop(t + dur + 0.05);
    }
  }

  discover(): void {
    if (!this.ctx) return;
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((f, i) => this.bell(f, i * 0.13, 0.09, 2.2));
  }

  click(): void {
    if (!this.ctx) return;
    this.bell(880, 0, 0.035, 0.22);
  }

  warning(): void {
    if (!this.ctx || this.warnTimer > 0) return;
    this.warnTimer = 1.1;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = 660;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.045, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(this.sfxBus);
    o.start(t); o.stop(t + 0.2);
  }

  crash(): void {
    if (!this.ctx) return;
    this.noiseBurst(1.4, 'lowpass', 900, 0.4, 0.8);
    this.bell(110, 0, 0.12, 1.2);
  }

  takeoffChime(): void {
    if (!this.ctx) return;
    this.bell(440, 0, 0.05, 0.8);
    this.bell(659.25, 0.09, 0.045, 1.1);
  }

  private bird(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      const base = 1900 + Math.random() * 1700;
      const st = t + i * (0.07 + Math.random() * 0.09);
      o.frequency.setValueAtTime(base, st);
      o.frequency.exponentialRampToValueAtTime(base * (1.2 + Math.random() * 0.5), st + 0.06);
      o.frequency.exponentialRampToValueAtTime(base * 0.85, st + 0.14);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(0.028, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.16);
      o.connect(g); g.connect(this.ambBus);
      o.start(st); o.stop(st + 0.2);
    }
  }

  private pluck(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const f = PENTA[Math.floor(Math.random() * PENTA.length)] * (Math.random() < 0.25 ? 2 : 1);
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.035, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    o.connect(g); g.connect(this.musicBus); g.connect(this.musicDelay);
    o.start(t); o.stop(t + 2.8);
  }

  update(dt: number, d: AudioFlightData): void {
    if (!this.ctx || !this.started) return;
    this.warnTimer = Math.max(0, this.warnTimer - dt);
    this.updateAcc += dt;
    if (this.updateAcc < 0.05) return;
    const step = this.updateAcc;
    this.updateAcc = 0;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const active = d.active ? 1 : 0;
    const sp = clamp(d.speed / 85, 0, 1.6);
    const thr = clamp(d.throttle, 0, 1);
    const boost = d.boost;

    // Engine
    const base = 44 + (d.rpm / 60) * 1.55 + thr * 12;
    const targetGain = active * (d.onGround ? 0.05 + thr * 0.055 : 0.028 + thr * 0.06 + sp * 0.022);
    this.engineGain.gain.setTargetAtTime(targetGain, t, 0.09);
    this.engineOscA.frequency.setTargetAtTime(base, t, 0.08);
    this.engineOscB.frequency.setTargetAtTime(base * 2.01, t, 0.08);
    this.engineOscC.frequency.setTargetAtTime(base * 0.5, t, 0.08);
    this.engineFilter.frequency.setTargetAtTime(240 + thr * 900 + boost * 380 + sp * 180, t, 0.1);
    this.propLfo.frequency.setTargetAtTime(clamp(d.rpm / 60 * 1.5, 20, 120), t, 0.1);
    this.propGain.gain.setTargetAtTime(0.55 + thr * 0.22, t, 0.1);
    this.exhaustGain.gain.setTargetAtTime(active * (0.02 + thr * 0.07 + boost * 0.05), t, 0.1);

    // Wind
    const windVol = active * (Math.pow(clamp(sp / 1.2, 0, 1.4), 1.6) * 0.12 + 0.01) * (0.6 + d.wind * 0.7);
    this.windGain.gain.setTargetAtTime(windVol, t, 0.12);
    this.windFilter.frequency.setTargetAtTime(420 + sp * 900 + d.wind * 300, t, 0.12);
    this.windFilter.Q.setTargetAtTime(0.5 + sp * 0.4, t, 0.12);

    // Weather
    this.rainGain.gain.setTargetAtTime(active * d.rain * 0.085, t, 0.2);
    this.snowGain.gain.setTargetAtTime(active * d.snow * 0.02, t, 0.3);
    this.oceanGain.gain.setTargetAtTime(active * d.ocean * (0.09 + (1 - clamp(d.altitude / 900, 0, 1)) * 0.08), t, 0.25);
    this.cityGain.gain.setTargetAtTime(active * d.city * (0.045 + (1 - clamp(d.altitude / 1200, 0, 1)) * 0.045), t, 0.25);

    // Music: slightly brighter at altitude / night
    this.padFilter.frequency.setTargetAtTime(620 + d.night * 220 + clamp(d.altitude / 4000, 0, 1) * 280, t, 0.5);
    this.musicBus.gain.setTargetAtTime(this.vols.music * (this.muted ? 0 : 1) * (active ? 0.9 : 1), t, 0.3);

    // Birds during daytime in forest/grass at low altitude
    if (active && d.night < 0.5 && d.altitude < 700 && d.forest > 0.2) {
      this.birdTimer -= step;
      if (this.birdTimer <= 0) {
        this.birdTimer = 1.6 + Math.random() * 4.2;
        if (Math.random() < 0.8) this.bird();
      }
    }
    // Gentle generative plucks
    this.pluckTimer -= step;
    if (this.pluckTimer <= 0) {
      this.pluckTimer = 5 + Math.random() * 8;
      this.pluck();
    }

    // Stall / boundary warning handled by main via warning()
    if (d.stall) this.warning();
  }

  suspend(): void {
    this.ctx?.suspend().catch(() => undefined);
  }

  resume(): void {
    this.ctx?.resume().catch(() => undefined);
  }

  dispose(): void {
    try { this.ctx?.close(); } catch { /* noop */ }
    this.ctx = null;
    this.started = false;
    this.padOscs = [];
  }
}
