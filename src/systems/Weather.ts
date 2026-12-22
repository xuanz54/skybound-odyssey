import { clamp, damp } from '../world/noise';

export type WeatherType = 'clear' | 'cloudy' | 'mist' | 'rain' | 'storm' | 'snow';

export interface WeatherInfo {
  type: WeatherType;
  name: string;
  icon: string;
  tagline: string;
  coverage: number;
  overcast: number;
  fogMul: number;
  rain: number;
  snow: number;
  thunder: number;
  wind: number;
  sunDim: number;
  waveFoam: number;
}

export const WEATHER_DEFS: Record<WeatherType, WeatherInfo> = {
  clear: { type: 'clear', name: '晴朗', icon: '☀', tagline: '万里无云，能见度极佳', coverage: 0.2, overcast: 0.0, fogMul: 0.9, rain: 0, snow: 0, thunder: 0, wind: 0.25, sunDim: 0.0, waveFoam: 0.05 },
  cloudy: { type: 'cloudy', name: '多云', icon: '⛅', tagline: '积云成群，光影流转', coverage: 0.62, overcast: 0.44, fogMul: 1.3, rain: 0, snow: 0, thunder: 0, wind: 0.42, sunDim: 0.32, waveFoam: 0.12 },
  mist: { type: 'mist', name: '薄雾', icon: '🌫', tagline: '薄雾弥漫，远山如黛', coverage: 0.4, overcast: 0.24, fogMul: 2.9, rain: 0, snow: 0, thunder: 0, wind: 0.12, sunDim: 0.26, waveFoam: 0.04 },
  rain: { type: 'rain', name: '细雨', icon: '🌧', tagline: '雨幕低垂，云层厚重', coverage: 0.86, overcast: 0.78, fogMul: 2.0, rain: 0.78, snow: 0, thunder: 0, wind: 0.55, sunDim: 0.68, waveFoam: 0.32 },
  storm: { type: 'storm', name: '雷雨', icon: '⛈', tagline: '电闪雷鸣，风雨交加', coverage: 0.96, overcast: 0.94, fogMul: 2.7, rain: 1.0, snow: 0, thunder: 1, wind: 0.95, sunDim: 0.84, waveFoam: 0.62 },
  snow: { type: 'snow', name: '飘雪', icon: '❄', tagline: '雪花纷飞，天地一色', coverage: 0.8, overcast: 0.64, fogMul: 2.2, rain: 0, snow: 0.85, thunder: 0, wind: 0.35, sunDim: 0.52, waveFoam: 0.1 },
};

export interface WeatherValues {
  coverage: number;
  overcast: number;
  fogMul: number;
  rain: number;
  snow: number;
  thunder: number;
  wind: number;
  sunDim: number;
  waveFoam: number;
}

export const WEATHER_ORDER: WeatherType[] = ['clear', 'cloudy', 'mist', 'rain', 'storm', 'snow'];

export class WeatherSystem {
  type: WeatherType = 'clear';
  auto = true;
  values: WeatherValues = { ...WEATHER_DEFS.clear };
  flash = 0;
  private timer = 0;
  private autoTimer = 150;
  private lightningTimer = 5;
  private rngState = 1234567;
  /** radius context for audio/rain */
  intensity = 0;

  private rand(): number {
    this.rngState = (Math.imul(this.rngState, 1664525) + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  setWeather(type: WeatherType): void {
    this.type = type;
  }

  setAuto(on: boolean): void {
    this.auto = on;
    if (on) this.autoTimer = 110 + this.rand() * 90;
  }

  cycle(): WeatherType {
    const i = WEATHER_ORDER.indexOf(this.type);
    this.type = WEATHER_ORDER[(i + 1) % WEATHER_ORDER.length];
    this.autoTimer = 150 + this.rand() * 100;
    return this.type;
  }

  /** Auto weather picks based on local geography. */
  private pickAuto(x: number, z: number): WeatherType {
    const r = this.rand();
    let table: Array<[WeatherType, number]>;
    const inSnow = z < -1600 && x > -4500 && x < 1200;
    const inRain = x < -3500 && z > -2600 && z < 1800;
    const inDesert = x > 3000 && z < 400 && z > -5000;
    if (inSnow) table = [['snow', 0.46], ['cloudy', 0.3], ['mist', 0.12], ['clear', 0.12]];
    else if (inRain) table = [['rain', 0.36], ['cloudy', 0.26], ['mist', 0.2], ['clear', 0.18]];
    else if (inDesert) table = [['clear', 0.62], ['cloudy', 0.22], ['mist', 0.08], ['rain', 0.08]];
    else if (x > 3500 && z > 800) table = [['clear', 0.42], ['cloudy', 0.34], ['rain', 0.14], ['mist', 0.1]];
    else table = [['clear', 0.4], ['cloudy', 0.3], ['mist', 0.12], ['rain', 0.18]];
    // avoid immediate repeat
    for (let tries = 0; tries < 3; tries++) {
      let acc = 0;
      for (const [t, w] of table) {
        acc += w;
        if (r <= acc) {
          if (t === this.type && tries < 2) break;
          return t;
        }
      }
    }
    return table[0][0];
  }

  /** Returns events that happened this frame. */
  update(dt: number, x: number, z: number): { changed?: WeatherType; thunder?: boolean; autoPicked?: boolean } {
    const ev: { changed?: WeatherType; thunder?: boolean; autoPicked?: boolean } = {};
    this.timer += dt;
    if (this.auto) {
      this.autoTimer -= dt;
      if (this.autoTimer <= 0) {
        this.autoTimer = 140 + this.rand() * 110;
        const next = this.pickAuto(x, z);
        if (next !== this.type) {
          this.type = next;
          ev.changed = next;
          ev.autoPicked = true;
        }
      }
    }
    const target = WEATHER_DEFS[this.type];
    const v = this.values;
    v.coverage = damp(v.coverage, target.coverage, 0.35, dt);
    v.overcast = damp(v.overcast, target.overcast, 0.35, dt);
    v.fogMul = damp(v.fogMul, target.fogMul, 0.3, dt);
    v.rain = damp(v.rain, target.rain, 0.55, dt);
    v.snow = damp(v.snow, target.snow, 0.55, dt);
    v.thunder = damp(v.thunder, target.thunder, 0.5, dt);
    v.wind = damp(v.wind, target.wind, 0.3, dt);
    v.sunDim = damp(v.sunDim, target.sunDim, 0.35, dt);
    v.waveFoam = damp(v.waveFoam, target.waveFoam, 0.35, dt);
    this.intensity = clamp(v.rain + v.snow + v.overcast * 0.4, 0, 1.4);

    // lightning flashes during thunderstorms
    this.flash = Math.max(0, this.flash - dt * 4.5);
    if (v.thunder > 0.45) {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningTimer = 4 + this.rand() * 9;
        this.flash = 0.75 + this.rand() * 0.5;
        ev.thunder = true;
      }
    } else {
      this.lightningTimer = Math.min(this.lightningTimer, 2.5);
    }
    return ev;
  }
}
