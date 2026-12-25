import type { AircraftPreset, PoiDef } from '../world/config';
import { WORLD_HALF, WORLD_SIZE } from '../world/config';
import type { WeatherType } from '../systems/Weather';
import { WEATHER_DEFS } from '../systems/Weather';

export interface UISettings {
  quality: number;
  master: number;
  music: number;
  sfx: number;
  weather: WeatherType | 'auto';
  timeFlow: boolean;
  hour: number;
}

export interface HudState {
  region: string;
  biome: string;
  time: string;
  phase: string;
  weatherName: string;
  weatherIcon: string;
  weatherType: WeatherType;
  phaseKey: PhaseKey;
  speed: number;
  altitudeMSL: number;
  altitudeAGL: number;
  vspeed: number;
  throttle: number;
  boost: number;
  boostActive: boolean;
  heading: number;
  headingLabel: string;
  pitch: number;
  roll: number;
  gForce: number;
  stall: boolean;
  onGround: boolean;
  braking: boolean;
  x: number;
  z: number;
  cameraLabel: string;
  discovered: number;
  total: number;
  boundaryWarning: boolean;
  targetId: string | null;
  targetName: string | null;
  targetDistance: number;
  targetBearing: number;
  targetFound: boolean;
  fps: number;
}

export interface MenuInfo {
  saveExists: boolean;
  aircraftName: string;
  hour: string;
  weather: string;
  weatherType: WeatherType;
  phaseKey: PhaseKey;
  discovered: number;
  total: number;
  flights: number;
}

export type MapContext = 'menu' | 'game';

export interface MapOpenState {
  context: MapContext;
  x: number;
  z: number;
  heading: number;
  discovered: Set<string>;
  targetId: string | null;
}

export interface UIHandlers {
  onStart: () => void;
  onContinue: () => void;
  onOpenMap: (context: 'menu' | 'game') => void;
  onCloseMap: (context: 'menu' | 'game') => void;
  onOpenAircraft: (context: 'menu' | 'game') => void;
  onCloseAircraft: (context: 'menu' | 'game') => void;
  onSelectAircraft: (id: string) => void;
  onOpenSettings: (context: 'menu' | 'game') => void;
  onCloseSettings: (context: 'menu' | 'game') => void;
  onQuality: (q: number) => void;
  onWeather: (w: WeatherType | 'auto') => void;
  onTime: (hour: number) => void;
  onTimeFlow: (on: boolean) => void;
  onVolumes: (master: number, music: number, sfx: number) => void;
  onMute: (muted: boolean) => void;
  onResetSave: () => void;
  onResume: () => void;
  onPause: () => void;
  onRestart: () => void;
  onSaveAndMenu: () => void;
  onTutorialDone: (dontShow: boolean) => void;
  onResetTutorial: () => void;
  onCameraToggle: () => void;
  onOpenGuide: () => void;
  onCloseGuide: () => void;
  onSetTarget: (id: string | null) => void;
  onSetQualityPreset: (q: number) => void;
}

export function formatHour(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function phaseName(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  if (h < 5) return '深夜';
  if (h < 6.5) return '黎明';
  if (h < 9) return '清晨';
  if (h < 11.5) return '上午';
  if (h < 13.5) return '正午';
  if (h < 16.5) return '下午';
  if (h < 18.3) return '黄昏';
  if (h < 19.6) return '日落';
  return '夜晚';
}

function fmtDist(m: number): string {
  if (!isFinite(m)) return '—';
  if (m >= 1000) return `${(m / 1000).toFixed(m >= 10000 ? 1 : 2)} km`;
  return `${Math.round(m)} m`;
}

function dirArrow(bearing: number): string {
  const arrows = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
  return arrows[Math.round((((bearing % 360) + 360) % 360) / 45) % 8];
}

export type PhaseKey = 'dawn' | 'day' | 'dusk' | 'night';

export function phaseKeyFromHour(hour: number): PhaseKey {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 5 && h < 7) return 'dawn';
  if (h >= 7 && h < 17.5) return 'day';
  if (h >= 17.5 && h < 19.6) return 'dusk';
  return 'night';
}

// ---------------------------------------------------------------------------
// Line icon set (single stroke weight, 24px grid) — replaces emoji/glyph icons.
// ---------------------------------------------------------------------------
const ico = (paths: string, cls = ''): string =>
  `<svg class="ico${cls ? ` ${cls}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const ICON = {
  arrowRight: ico('<path d="M4 12h15M13 6l6 6-6 6"/>'),
  arrowUp: ico('<path d="M12 20V4M6 10l6-6 6 6"/>'),
  play: ico('<path d="M8 4.6 19 12 8 19.4Z"/>'),
  history: ico('<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4.8V9H7.7"/><path d="M12 7.6V12l3 1.9"/>'),
  map: ico('<path d="m3 6 6-2.5 6 2.5 6-2.5v14.5L15 20.5 9 18 3 20.5Z"/><path d="M9 3.5V18M15 6v14.5"/>'),
  plane: ico('<path d="M21 12c0-.8-.7-1.4-1.6-1.4h-5.2L9.4 4h-2l2.2 6.6H5.4L4 8.4H2.6l.7 3.6-.7 3.6H4l1.4-2.2h4.2L7.4 20h2l4.8-6.6h5.2c.9 0 1.6-.6 1.6-1.4Z"/>'),
  sliders: ico('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
  volume: ico('<path d="M4 9.5v5h3.6l4.4 3.8V5.7L7.6 9.5Z"/><path d="M15.5 9a4.4 4.4 0 0 1 0 6M18.2 6.4a8.2 8.2 0 0 1 0 11.2"/>'),
  mute: ico('<path d="M4 9.5v5h3.6l4.4 3.8V5.7L7.6 9.5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),
  book: ico('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5Z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5Z"/><path d="M7 8h2M15 8h2"/>'),
  compass: ico('<circle cx="12" cy="12" r="9"/><path d="m15.4 8.6-2 4.8-4.8 2 2-4.8Z"/>'),
  eye: ico('<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.6"/>'),
  pause: ico('<path d="M8.5 5v14M15.5 5v14"/>'),
  close: ico('<path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5"/>'),
  target: ico('<circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>'),
  smallTarget: ico('<path d="m12 4 8 8-8 8-8-8Z"/><circle cx="12" cy="12" r="2"/>'),
  flag: ico('<path d="M6 21V4M6 5h11l-2.4 4L17 13H6"/>'),
  keyboard: ico('<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7.5 14.5h9"/>'),
  pin: ico('<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0c0 5 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.2"/>'),
  sound: ico('<path d="M4 9.5v5h3.6l4.4 3.8V5.7L7.6 9.5Z"/><path d="M15.5 9a4.4 4.4 0 0 1 0 6"/>'),
  // weather
  clear: ico('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>'),
  cloudy: ico('<path d="M7.2 18.5h10a3.9 3.9 0 0 0 .6-7.75A5.6 5.6 0 0 0 7.2 9.7a4.4 4.4 0 0 0 0 8.8Z"/>'),
  mist: ico('<path d="M4 8h16M6.5 12h12M4 16h16M8 20h8"/>'),
  rain: ico('<path d="M7 14.5h10a3.6 3.6 0 0 0 .5-7.16A5.1 5.1 0 0 0 7.6 6.5 4.1 4.1 0 0 0 7 14.5Z"/><path d="m8.6 17.6-1 3M12.6 17.6l-1 3M16.6 17.6l-1 3"/>'),
  storm: ico('<path d="M7 14h10a3.6 3.6 0 0 0 .5-7.16A5.1 5.1 0 0 0 7.6 6.2 4.1 4.1 0 0 0 7 14Z"/><path d="m12.6 13.6-2.2 3.9h3.1l-2 3.9"/>'),
  snow: ico('<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="m9.5 5 2.5 2 2.5-2M9.5 19l2.5-2 2.5 2"/><path d="m6.3 10.5 2.7 1M14.5 12.5l3-1M6.3 13.5l2.7-1M14.5 11.5l3 1" opacity=".6"/>'),
  stormCloud: ico('<path d="M7 15.5h10a3.8 3.8 0 0 0 .6-7.55A5.4 5.4 0 0 0 7.3 7 4.3 4.3 0 0 0 7 15.5Z"/><path d="m12.6 15-2 3.5h3l-2 3.5"/>'),
};

const WEATHER_ICON_KEY: Record<WeatherType, keyof typeof ICON> = {
  clear: 'clear', cloudy: 'cloudy', mist: 'mist', rain: 'rain', storm: 'storm', snow: 'snow',
};

function weatherSvg(key: WeatherType): string {
  return ICON[WEATHER_ICON_KEY[key] ?? 'clear'];
}

/** Category / landmark pictograms used by the atlas, map, field guide and discovery notices. */
function poiSvg(p: PoiDef): string {
  switch (p.id) {
    case 'qingtian':
    case 'glacier':
      return ico('<path d="m2.5 19.5 6.3-11.5 3.4 5.4 2.2-3.4 7.1 9.5Z"/><path d="m7 11.2 1.8 1.4 1.8-2.6"/>');
    case 'aurora':
      return ico('<path d="M2.5 14.5c3.8-8.5 6.6 3.6 9.5-3.8s4.7 1.8 9.5-5.4"/><path d="M2.5 19c3.8-6.4 6.6 2.8 9.5-2.8s4.7 1.5 9.5-4.2"/>');
    case 'waterfall':
      return ico('<path d="M8.5 3.5h7M9.5 3.5v5l-2 3.8v5.2a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5.2l-2-3.8v-5"/><path d="M11 8.2v1.6M13 12.6v2.6M13 8.2v1.2"/>');
    case 'emerald':
      return ico('<path d="M12 3.2 5.6 12h2.9L6 17.5h12L15.5 12h2.9Z"/><path d="M12 17.5v3.2"/>');
    case 'jingyue':
    case 'lakecloud':
      return ico('<path d="M3 9.5c2.4-2 4.8-2 7.2 0s4.8 2 7.2 0 2.4-2 3.6-1"/><path d="M3 14.5c2.4-2 4.8-2 7.2 0s4.8 2 7.2 0 2.4-2 3.6-1"/>');
    case 'airfield':
      return ICON.plane;
    case 'xinggang':
      return ico('<path d="M4 20.5V10h5v10.5M9 20.5V4.5h6v16M15 20.5V13h5v7.5M2.5 20.5h19"/><path d="M11.3 7.5h1.4M11.3 11h1.4M11.3 14.5h1.4M5.8 13h1.4"/>');
    case 'lighthouse':
      return ico('<path d="M9 20.5 10 9h4l1 11.5M7.8 20.5h8.4M8.6 9h6.8M12 9V5.2M9.8 5.2h4.4M6.8 3.5 9.6 5M17.2 3.5 14.4 5"/>');
    case 'desert':
      return ico('<path d="M2.5 19c3.2-5.4 6.3-5.4 9.5 0M9.5 19c3.6-7.4 8.2-7.4 12 0M2.5 19h19"/>');
    case 'arch':
      return ico('<path d="M3 20V10.5a9 9 0 0 1 18 0V20h-4.6V11a4.4 4.4 0 0 0-8.8 0v9Z"/><path d="M8 20v-4M16 20v-4"/>');
    case 'canyon':
      return ico('<path d="M2.5 6.5h5.2l1.5 4.5h5.6l1.5-4.5h5.2M5 20l2.5-5.5M19 20l-2.5-5.5M12 20v-4.5"/>');
    case 'oasis':
      return ico('<path d="M12 20.5c0-5 .6-9 3-12.2"/><path d="M15 8.3c-2.2-2.2-5-2.2-7.2 0M15 8.3c.2-3 2.2-5 5.2-5M15 8.3c2.2-.8 4.2.2 5.2 2.2M15 8.3c-2.2 0-4 1-5 3"/><path d="M7 20.5h10"/>');
    case 'volcano':
      return ico('<path d="m2.5 20 6.2-12h6.6l6.2 12Z"/><path d="M8.7 8V5.6L12 3.5l3.3 2.1V8"/><path d="M12 10.5v1.2M10.2 13.5 12 16l1.8-2.5"/>');
    case 'cliffs':
      return ico('<path d="M4 20.5V9l4-2 3 3 3-5 6 3v12.5Z"/><path d="M8 9v11.5M14 9v11.5M2.5 20.5c3.2-1.6 6.4-1.6 9.5 0s6.4 1.6 9.5 0"/>');
    case 'archipelago':
      return ico('<circle cx="8" cy="8" r="3"/><path d="M2.5 18.5c2.4-1.6 4.8-1.6 7.2 0s4.8 1.6 7.2 0 2.4-1.6 4.1-.6M13.5 15.5c2-3.4 5-4.6 8-4.2"/>');
    case 'starisland':
      return ico('<path d="m12 3 2.6 5.7 6.2.7-4.6 4.2 1.3 6.1L12 16.6 6.5 19.7 7.8 13.6 3.2 9.4l6.2-.7Z"/>');
    default:
      return ICON.smallTarget;
  }
}

function planeSVG(p: AircraftPreset): string {
  return `<svg viewBox="0 0 220 100" class="plane-svg" aria-hidden="true">
    <defs><linearGradient id="g-${p.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.primary}"/><stop offset="1" stop-color="${p.primary}" stop-opacity="0.55"/>
    </linearGradient></defs>
    <ellipse cx="110" cy="88" rx="86" ry="7" fill="#000" opacity="0.25"/>
    <path d="M26 56 L84 50 L96 34 L104 34 L102 50 L142 52 L178 44 L188 47 L158 58 L126 62 L112 68 L98 66 L86 60 L40 62 Z" fill="url(#g-${p.id})" stroke="${p.secondary}" stroke-width="2"/>
    <path d="M96 34 L104 34 L102 50 L98 50 Z" fill="${p.accent}"/>
    <path d="M150 52 L178 44 L188 47 L158 58 Z" fill="${p.secondary}"/>
    <path d="M142 52 L126 62 L132 50 Z" fill="${p.accent}"/>
    <circle cx="42" cy="57" r="4.4" fill="${p.accent}" stroke="${p.secondary}" stroke-width="1"/>
    <path d="M56 60 L54 76 M52 76 L60 76" stroke="${p.secondary}" stroke-width="2.5" fill="none"/>
    <circle cx="50" cy="77" r="4" fill="#20252c"/>
    <path d="M122 62 L124 78" stroke="${p.secondary}" stroke-width="2.5"/>
    <circle cx="124" cy="79" r="3.6" fill="#20252c"/>
  </svg>`;
}

export class UI {
  private root: HTMLElement;
  private h: UIHandlers;
  private pois: PoiDef[];
  private presets: AircraftPreset[];
  private mapImage: HTMLCanvasElement;

  private menuInfo: MenuInfo | null = null;
  private selectedMapPoi: string | null = null;
  private mapState: MapOpenState | null = null;
  private guideState: { x: number; z: number; discovered: Map<string, number> } | null = null;
  private aircraftContext: 'menu' | 'game' = 'menu';
  private settingsContext: 'menu' | 'game' = 'menu';
  private settings: UISettings = { quality: 2, master: 0.85, music: 0.62, sfx: 0.85, weather: 'auto', timeFlow: true, hour: 8.5 };
  private targetId: string | null = null;
  private activeAircraft = '';
  private aircraftThumbs: Record<string, string> = {};
  private hudTimer = 0;
  private toastTimer: number | undefined;
  private bannerTimer: number | undefined;
  private helpOpen = false;
  private muted = false;
  private lastMinimap = 0;
  private lastHud: HudState | null = null;
  private lastWeatherIcon: WeatherType | null = null;

  // element references
  private menuEl!: HTMLElement;
  private hudEl!: HTMLElement;
  private pauseEl!: HTMLElement;
  private mapEl!: HTMLElement;
  private aircraftEl!: HTMLElement;
  private settingsEl!: HTMLElement;
  private guideEl!: HTMLElement;
  private tutorialEl!: HTMLElement;
  private crashEl!: HTMLElement;
  private helpEl!: HTMLElement;
  private toastEl!: HTMLElement;
  private bannerEl!: HTMLElement;
  private waypointEl!: HTMLElement;
  private mapCanvas!: HTMLCanvasElement;
  private mapHit: Array<{ id: string; sx: number; sy: number }> = [];
  private minimap!: HTMLCanvasElement;
  private attitude!: HTMLCanvasElement;
  private compassStrip!: HTMLElement;
  private mapCtx!: CanvasRenderingContext2D;
  private miniCtx!: CanvasRenderingContext2D;
  private attCtx!: CanvasRenderingContext2D;

  constructor(root: HTMLElement, handlers: UIHandlers, pois: PoiDef[], presets: AircraftPreset[], mapImage: HTMLCanvasElement) {
    this.root = root;
    this.h = handlers;
    this.pois = pois;
    this.presets = presets;
    this.mapImage = mapImage;
    this.build();
  }

  // ==========================================================================
  // Markup
  // ==========================================================================
  private build(): void {
    this.root.innerHTML = `
    <div id="ui-grain" aria-hidden="true"></div>

    <!-- ================= MAIN MENU ================= -->
    <section id="menu-screen" class="screen open" data-phase="day" data-weather="clear">
      <div class="menu-scrim" aria-hidden="true"></div>
      <header class="menu-top">
        <div class="menu-brandline">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1"><circle cx="16" cy="16" r="13.5" opacity=".45"/><path d="M16 4.5 18.2 13.8 27.5 16 18.2 18.2 16 27.5 13.8 18.2 4.5 16 13.8 13.8Z" fill="currentColor" stroke="none"/></svg>
          </span>
          <span class="brand-text"><b>SKYBOUND</b><i>天际漫游</i></span>
        </div>
        <div class="menu-top-right">
          <span class="menu-edition">VOL. 01 — OPEN WORLD FLIGHT ATLAS</span>
          <span id="menu-date">开放世界飞行探索</span>
          <button class="icon-btn" id="menu-mute" title="静音" aria-label="静音">${ICON.volume}</button>
        </div>
      </header>
      <div class="menu-hero">
        <div class="menu-kicker"><span>OPEN WORLD FLIGHT ATLAS</span><i></i><span>开放世界飞行图志</span></div>
        <h1 class="menu-title"><span class="mt-a">Sky</span><span class="mt-b">bound</span></h1>
        <div class="menu-title-cn"><span>天</span><span>际</span><span>漫</span><span>游</span></div>
        <p class="menu-tagline">驾驶一架单发螺旋桨飞机，穿越雪山、雨林、群岛、都市与沙漠。<br/>没有加载画面，没有边界，只有下一片天际线。</p>
      </div>
      <nav class="menu-actions" aria-label="主菜单">
        <button class="menu-btn primary" id="btn-start"><i class="mb-no">01</i><span class="mb-body"><b>开始飞行</b><small>从风语飞行场起飞</small></span><em class="mb-arrow">${ICON.arrowRight}</em></button>
        <button class="menu-btn" id="btn-continue"><i class="mb-no">02</i><span class="mb-body"><b>继续探索</b><small id="continue-sub">读取上次的航迹</small></span><em class="mb-arrow">${ICON.arrowRight}</em></button>
        <button class="menu-btn" id="btn-map"><i class="mb-no">03</i><span class="mb-body"><b>世界地图</b><small>18 处景观与奇观</small></span><em class="mb-arrow">${ICON.arrowRight}</em></button>
        <button class="menu-btn" id="btn-aircraft"><i class="mb-no">04</i><span class="mb-body"><b>飞机选择</b><small id="aircraft-sub">SKYBOUND S-1 云雀</small></span><em class="mb-arrow">${ICON.arrowRight}</em></button>
        <button class="menu-btn" id="btn-settings"><i class="mb-no">05</i><span class="mb-body"><b>游戏设置</b><small>画质 · 天气 · 音频</small></span><em class="mb-arrow">${ICON.arrowRight}</em></button>
      </nav>
      <aside class="menu-side">
        <div class="menu-card">
          <div class="mc-head"><span class="mc-label">CURRENT AIRCRAFT</span><span class="mc-label-cn">当前机库</span></div>
          <div class="mc-value" id="menu-aircraft-name">SKYBOUND S-1 云雀</div>
          <div class="mc-row"><span>当地时间 <small>LOCAL</small></span><b id="menu-hour">08:20</b></div>
          <div class="mc-row"><span>天气 <small>WX</small></span><b id="menu-weather">晴朗</b></div>
          <div class="mc-row"><span>已发现 <small>FOUND</small></span><b id="menu-discovered">0 / 18</b></div>
          <div class="mc-progress"><i id="menu-progress"></i></div>
          <div class="mc-foot"><span>图志进度</span><span>FIELD NOTES</span></div>
        </div>
      </aside>
      <footer class="menu-footer">
        <span>WASD / 方向键 · 飞行控制</span>
        <span>C 切换视角 · M 世界地图 · ESC 暂停</span>
        <span class="menu-seed">PROCEDURAL WORLD — 24 × 24 KM</span>
      </footer>
    </section>

    <!-- ================= HUD ================= -->
    <section id="hud" aria-label="飞行仪表" data-phase="day" data-weather="clear">
      <div class="hud-top">
        <div class="hud-region">
          <div class="hr-kicker"><span>SECTOR</span><i></i><span>当前空域</span></div>
          <div class="hr-name" id="hud-region">风吟草原</div>
          <div class="hr-sub"><span id="hud-biome">GRASSLAND</span><i></i><span id="hud-phase">清晨</span></div>
        </div>
        <div class="hud-compass">
          <div class="compass-window">
            <div class="compass-strip" id="compass-strip"></div>
            <div class="compass-needle"></div>
          </div>
          <div class="compass-readout"><b id="hud-heading">000°</b><span id="hud-heading-label">北</span></div>
        </div>
        <div class="hud-env">
          <div class="he-main">
            <span class="he-icon" id="hud-weather-icon">${ICON.clear}</span>
            <div class="he-time"><b id="hud-time">08:20</b><span id="hud-weather">晴朗</span></div>
            <i id="hud-fps">60 FPS</i>
          </div>
          <div class="he-tools">
            <button class="hud-tool" id="btn-hud-guide" title="探索图鉴 (G)">${ICON.book}<span>图鉴</span></button>
            <button class="hud-tool" id="btn-hud-help" title="操作说明 (H)">${ICON.keyboard}<span>操作</span></button>
            <button class="hud-tool" id="btn-hud-camera" title="切换视角 (C)">${ICON.eye}<span>视角</span></button>
            <button class="hud-tool" id="btn-hud-pause" title="暂停 (ESC)">${ICON.pause}<span>暂停</span></button>
          </div>
        </div>
      </div>

      <div class="hud-target" id="hud-target">
        <span class="ht-icon">${ICON.smallTarget}</span>
        <span class="ht-label">NAV</span>
        <b id="hud-target-name">未设置</b>
        <span class="ht-dist" id="hud-target-dist">按 M 打开地图选择</span>
        <span class="ht-arrow" id="hud-target-arrow"></span>
      </div>

      <div class="hud-bottom-left">
        <div class="flight-main">
          <div class="att-wrap">
            <canvas id="attitude-canvas" width="176" height="176"></canvas>
            <span class="att-tick t"></span><span class="att-tick b"></span>
          </div>
          <div class="flight-numbers">
            <div class="fn-block">
              <div class="fn-label"><span>空速</span><small>IAS</small></div>
              <div class="fn-value"><b id="hud-speed">0</b><span>km/h</span></div>
            </div>
            <div class="fn-block">
              <div class="fn-label"><span>海拔</span><small>MSL</small></div>
              <div class="fn-value"><b id="hud-alt">258</b><span>m</span></div>
            </div>
          </div>
        </div>
        <div class="flight-sub">
          <div class="fs-item"><span>离地 <small>AGL</small></span><b id="hud-agl">0 m</b></div>
          <div class="fs-item"><span>升降 <small>V/S</small></span><b id="hud-vs">+0.0</b></div>
          <div class="fs-item"><span>过载 <small>G</small></span><b id="hud-g">1.0 G</b></div>
          <div class="fs-item"><span>姿态 <small>ATT</small></span><b id="hud-attitude">平飞</b></div>
        </div>
        <div class="power-row">
          <span class="pr-label">动力 <small>THR</small></span>
          <div class="pr-bar"><i id="hud-throttle"></i></div>
          <b id="hud-throttle-val">0%</b>
        </div>
        <div class="power-row boost">
          <span class="pr-label">加力 <small>BST</small></span>
          <div class="pr-bar"><i id="hud-boost"></i></div>
          <b id="hud-boost-val">100%</b>
        </div>
        <div class="hud-flags">
          <span class="flag" id="flag-ground">地面滑跑</span>
          <span class="flag warn" id="flag-stall">失速</span>
          <span class="flag warn" id="flag-brake">减速板</span>
          <span class="flag warn" id="flag-boundary">接近世界边界</span>
          <span class="flag boost" id="flag-boost">加力燃烧</span>
        </div>
      </div>

      <div class="hud-bottom-right">
        <div class="minimap">
          <div class="mini-frame">
            <canvas id="minimap-canvas" width="360" height="360"></canvas>
            <div class="mini-ring"></div>
            <div class="mini-label n">N</div><div class="mini-label e">E</div><div class="mini-label s">S</div><div class="mini-label w">W</div>
          </div>
          <div class="mini-foot"><span class="mf-k">AREA</span><span id="mini-region">风吟草原</span><b id="mini-target">无目标</b></div>
        </div>
        <div class="nav-card">
          <div class="nc-head"><span>NAV LOG</span><i></i><span>航行记录</span></div>
          <div class="nc-row"><span>坐标 <small>POS</small></span><b id="hud-coords">X -2650 · Z 2760</b></div>
          <div class="nc-row"><span>航向 <small>HDG</small></span><b id="hud-dir">000° 北</b></div>
          <div class="nc-row"><span>视角 <small>CAM</small></span><b id="hud-camera">追尾视角</b></div>
          <div class="nc-row"><span>发现 <small>LOG</small></span><b id="hud-discovered">0 / 18</b></div>
        </div>
      </div>

      <div id="waypoint-marker" class="waypoint-marker"><span class="wm-diamond">${ICON.smallTarget}</span><div class="wm-text"><b>目标</b><small>0 m</small></div></div>

      <div class="help-panel" id="help-panel">
        <div class="hp-head"><div><span class="hp-kicker">CONTROLS</span><b>飞行操作</b></div><button id="btn-help-close" aria-label="关闭">${ICON.close}</button></div>
        <div class="hp-grid">
          <div><kbd>W</kbd><span>增加动力</span></div>
          <div><kbd>S</kbd><span>减少动力</span></div>
          <div><kbd>A</kbd><kbd>D</kbd><span>滚转 / 地面转向</span></div>
          <div><kbd>↑</kbd><kbd>↓</kbd><span>抬头 / 低头</span></div>
          <div><kbd>←</kbd><kbd>→</kbd><span>辅助偏航</span></div>
          <div><kbd>Shift</kbd><span>加力冲刺</span></div>
          <div><kbd>Space</kbd><span>减速 / 刹车</span></div>
          <div><kbd>C</kbd><span>切换视角</span></div>
          <div><kbd>V</kbd><span>驾驶舱视角</span></div>
          <div><kbd>M</kbd><span>世界地图</span></div>
          <div><kbd>G</kbd><span>探索图鉴</span></div>
          <div><kbd>Esc</kbd><span>暂停菜单</span></div>
        </div>
        <div class="hp-tip">起飞：按住 W 加大动力，速度超过约 120 km/h 后按住 ↑ 抬头。</div>
      </div>

      <div class="hud-toast" id="hud-toast"></div>
      <div class="discover-banner" id="discover-banner">
        <div class="db-icon" id="db-icon">${ICON.smallTarget}</div>
        <div class="db-body">
          <div class="db-kicker">NEW DISCOVERY <i></i> 新发现</div>
          <div class="db-name" id="db-name">擎天峰</div>
          <div class="db-desc" id="db-desc"></div>
        </div>
        <div class="db-stamp">已记入图鉴</div>
      </div>
    </section>

    <!-- ================= PAUSE ================= -->
    <section id="pause-screen" class="screen overlay">
      <div class="modal pause-modal">
        <div class="modal-head">
          <div>
            <div class="modal-kicker">FLIGHT LOG · 飞行日志</div>
            <h2>暂停 <em>PAUSED</em></h2>
          </div>
          <div class="modal-ornament" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width=".8">
              <circle cx="32" cy="32" r="25" opacity=".55"/><circle cx="32" cy="32" r="19" opacity=".3"/>
              <path d="M32 3v9M32 52v9M3 32h9M52 32h9"/><path d="M32 19 36.5 32 32 45 27.5 32Z" fill="currentColor" stroke="none"/>
            </svg>
          </div>
        </div>
        <div class="pause-stats">
          <div><span>已发现 <small>FOUND</small></span><b id="pause-discovered">0 / 18</b></div>
          <div><span>飞行时间 <small>TIME</small></span><b id="pause-time">00:00</b></div>
          <div><span>当前高度 <small>ALT</small></span><b id="pause-alt">258 m</b></div>
        </div>
        <div class="modal-actions">
          <button class="solid-btn" id="btn-resume"><span>继续飞行</span><small>RESUME FLIGHT</small></button>
          <button class="ghost-btn" id="btn-pause-map"><span>世界地图</span><small>ATLAS</small></button>
          <button class="ghost-btn" id="btn-pause-aircraft"><span>飞机选择</span><small>HANGAR</small></button>
          <button class="ghost-btn" id="btn-pause-settings"><span>游戏设置</span><small>SETTINGS</small></button>
          <button class="ghost-btn" id="btn-pause-guide"><span>探索图鉴</span><small>FIELD GUIDE</small></button>
          <button class="ghost-btn wide" id="btn-pause-restart"><span>重新开始</span><small>RESTART</small></button>
          <button class="ghost-btn wide" id="btn-save-menu"><span>保存并返回主菜单</span><small>SAVE &amp; MENU</small></button>
        </div>
        <div class="pause-hint"><kbd>ESC</kbd><span>继续飞行 · 进度会自动保存</span></div>
      </div>
    </section>

    <!-- ================= MAP ================= -->
    <section id="map-screen" class="screen overlay">
      <div class="map-modal">
        <div class="map-head">
          <div class="map-title">
            <div class="modal-kicker">WORLD ATLAS · 世界图志</div>
            <h2>世界地图</h2>
          </div>
          <div class="map-progress">
            <div class="mp-top"><span>探索进度 <small>DISCOVERED</small></span><b id="map-progress-text">0 / 18</b></div>
            <div class="mp-bar"><i id="map-progress-bar"></i></div>
          </div>
          <button class="close-btn" id="btn-map-close" aria-label="关闭">${ICON.close}</button>
        </div>
        <div class="map-body">
          <div class="map-canvas-wrap">
            <canvas id="world-map-canvas" width="1024" height="1024"></canvas>
            <div class="map-rose" aria-hidden="true">
              <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width=".8">
                <circle cx="40" cy="40" r="30" opacity=".35"/>
                <circle cx="40" cy="40" r="22" stroke-dasharray="1 3" opacity=".45"/>
                <path d="M40 6 43.5 36.5 74 40 43.5 43.5 40 74 36.5 43.5 6 40 36.5 36.5Z"/>
                <path d="M40 16 41.8 38.2 64 40 41.8 41.8 40 64 38.2 41.8 16 40 38.2 38.2Z" fill="currentColor" stroke="none" opacity=".85"/>
                <text x="40" y="12" text-anchor="middle" font-size="7" fill="currentColor" stroke="none" font-family="Georgia,serif">N</text>
              </svg>
            </div>
            <div class="map-scale">SCALE 1 : 240 000 &nbsp;·&nbsp; 24 KM × 24 KM &nbsp;·&nbsp; 1 PX ≈ 23.4 M</div>
          </div>
          <aside class="map-side">
            <div class="map-side-title"><span>景观目录 <small>INDEX</small></span><em>18</em></div>
            <div class="poi-list" id="poi-list"></div>
            <div class="map-detail" id="map-detail">
              <div class="md-empty">点击地图上的标记或列表，查看景观详情并设为导航目标。</div>
            </div>
            <div class="map-legend">
              <span><i class="lg-dot found"></i>已发现</span>
              <span><i class="lg-dot unknown"></i>未探索</span>
              <span><i class="lg-dot target"></i>导航目标</span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- ================= AIRCRAFT SELECT ================= -->
    <section id="aircraft-screen" class="screen overlay">
      <div class="aircraft-modal">
        <div class="modal-head">
          <div><div class="modal-kicker">HANGAR · 机库 / 技术规格</div><h2>选择你的座驾</h2></div>
          <button class="close-btn" id="btn-aircraft-close" aria-label="关闭">${ICON.close}</button>
        </div>
        <div class="aircraft-grid" id="aircraft-grid"></div>
        <div class="aircraft-note"><span class="an-k">NOTE</span><span>三种机体拥有不同的极速、爬升与滚转特性。选择会立即应用到当前座驾。</span></div>
      </div>
    </section>

    <!-- ================= SETTINGS ================= -->
    <section id="settings-screen" class="screen overlay">
      <div class="settings-modal">
        <div class="modal-head">
          <div><div class="modal-kicker">AVIONICS · 航电面板</div><h2>游戏设置</h2></div>
          <button class="close-btn" id="btn-settings-close" aria-label="关闭">${ICON.close}</button>
        </div>
        <div class="settings-grid">
          <div class="set-group">
            <div class="set-label"><i>01</i><span>画面质量 <small>RENDER QUALITY</small></span></div>
            <div class="seg" id="seg-quality">
              <button data-q="0">低 <small>LOW</small></button><button data-q="1">中 <small>MED</small></button><button data-q="2">高 <small>HIGH</small></button>
            </div>
            <div class="set-hint">低：更远的雾与更少植被 · 高：2048 阴影与完整植被</div>
          </div>
          <div class="set-group">
            <div class="set-label"><i>02</i><span>天气 <small>WEATHER</small></span></div>
            <div class="seg wrap" id="seg-weather">
              <button data-w="auto">自动</button><button data-w="clear">晴朗</button><button data-w="cloudy">多云</button>
              <button data-w="mist">薄雾</button><button data-w="rain">细雨</button><button data-w="storm">雷雨</button><button data-w="snow">飘雪</button>
            </div>
            <div class="set-hint">实时影响云量、能见度、风与光照</div>
          </div>
          <div class="set-group wide">
            <div class="set-label"><i>03</i><span>时间 <small id="time-value">08:20</small></span></div>
            <div class="time-row"><span>00</span><input type="range" id="time-range" min="0" max="24" step="0.05" value="8.5" /><span>24</span></div>
            <label class="switch-row"><input type="checkbox" id="time-flow" checked /><span class="sw-box"></span><span class="sw-text">昼夜自动流逝 <small>1 秒 ≈ 1 分钟</small></span></label>
          </div>
          <div class="set-group">
            <div class="set-label"><i>04</i><span>音频 <small>AUDIO</small></span></div>
            <div class="vol-row"><span>主音量</span><input type="range" id="vol-master" min="0" max="1" step="0.01" /><b id="vol-master-v">85%</b></div>
            <div class="vol-row"><span>音乐</span><input type="range" id="vol-music" min="0" max="1" step="0.01" /><b id="vol-music-v">62%</b></div>
            <div class="vol-row"><span>音效 / 环境</span><input type="range" id="vol-sfx" min="0" max="1" step="0.01" /><b id="vol-sfx-v">85%</b></div>
            <label class="switch-row"><input type="checkbox" id="mute-check" /><span class="sw-box"></span><span class="sw-text">全部静音</span></label>
          </div>
          <div class="set-group">
            <div class="set-label"><i>05</i><span>存档与教程 <small>DATA</small></span></div>
            <div class="settings-buttons">
              <button class="ghost-btn" id="btn-reset-tutorial"><span>重新显示操作教程</span><small>TUTORIAL</small></button>
              <button class="ghost-btn danger" id="btn-clear-save"><span>清除探索存档</span><small>RESET SAVE</small></button>
            </div>
            <div class="set-hint">存档保存在浏览器 localStorage 中，不会上传到任何服务器。</div>
          </div>
        </div>
        <div class="settings-foot">
          <span class="sf-note">SKYBOUND · 天际漫游 — 本地设置自动保存</span>
          <button class="solid-btn" id="btn-settings-done">完成 <small>DONE</small></button>
        </div>
      </div>
    </section>

    <!-- ================= FIELD GUIDE ================= -->
    <section id="guide-screen" class="screen overlay">
      <div class="guide-modal">
        <div class="modal-head">
          <div><div class="modal-kicker">FIELD GUIDE · 探索图鉴</div><h2>天际图鉴</h2></div>
          <div class="guide-progress">
            <div class="gp-top"><span>已收录 <small>COLLECTED</small></span><b id="guide-count">0 / 18</b></div>
            <div class="gp-bar"><i id="guide-bar"></i></div>
          </div>
          <button class="close-btn" id="btn-guide-close" aria-label="关闭">${ICON.close}</button>
        </div>
        <div class="guide-grid" id="guide-grid"></div>
      </div>
    </section>

    <!-- ================= TUTORIAL ================= -->
    <section id="tutorial-screen" class="screen overlay">
      <div class="tutorial-modal">
        <div class="tut-head">
          <div class="tut-head-main">
            <div class="modal-kicker">BOARDING BRIEF · 登机简报</div>
            <h2>欢迎登机，<em>飞行员</em></h2>
            <p class="tutorial-lead">你正停在风语飞行场的跑道上，机头朝北，远处就是霜脊雪山。跟着下面的步骤，完成你的第一次起飞。</p>
          </div>
          <div class="tut-rwy" aria-hidden="true">
            <span>RUNWAY</span><b>36</b><small>风语飞行场 · 风吟草原</small>
          </div>
        </div>
        <div class="tutorial-grid">
          <div class="tut-card"><span class="tut-no">01</span><b>加大动力</b><p>按住 <kbd>W</kbd> 把动力推到 100%，飞机开始沿跑道加速。</p></div>
          <div class="tut-card"><span class="tut-no">02</span><b>抬头离地</b><p>速度超过 <b>120 km/h</b> 后按住 <kbd>↑</kbd>，机头抬起即可离地。</p></div>
          <div class="tut-card"><span class="tut-no">03</span><b>转弯与滚转</b><p><kbd>A</kbd>/<kbd>D</kbd> 控制滚转，压坡度后飞机会自然转弯；<kbd>←</kbd>/<kbd>→</kbd> 微调航向。</p></div>
          <div class="tut-card"><span class="tut-no">04</span><b>探索世界</b><p>接近地图上的 18 处景观会自动发现并记录。按 <kbd>M</kbd> 选择导航目标。</p></div>
        </div>
        <div class="tutorial-keys">
          <span><kbd>W</kbd>/<kbd>S</kbd> 动力</span><span><kbd>↑</kbd>/<kbd>↓</kbd> 俯仰</span><span><kbd>A</kbd>/<kbd>D</kbd> 滚转</span>
          <span><kbd>Shift</kbd> 加力</span><span><kbd>Space</kbd> 减速</span><span><kbd>C</kbd> 视角</span><span><kbd>V</kbd> 驾驶舱</span>
          <span><kbd>M</kbd> 地图</span><span><kbd>G</kbd> 图鉴</span><span><kbd>Esc</kbd> 暂停</span>
        </div>
        <div class="tutorial-foot">
          <label class="switch-row"><input type="checkbox" id="tutorial-dont" /><span class="sw-box"></span><span class="sw-text">下次不再显示</span></label>
          <button class="solid-btn" id="btn-tutorial-start"><span>开始飞行</span><small>READY FOR DEPARTURE</small></button>
        </div>
      </div>
    </section>

    <!-- ================= CRASH ================= -->
    <section id="crash-screen" class="screen overlay crash">
      <div class="crash-card">
        <div class="crash-kicker">FLIGHT TERMINATED</div>
        <h2 id="crash-title">飞机失事</h2>
        <p id="crash-desc">正在返回风语飞行场…</p>
        <div class="crash-line"><i></i></div>
      </div>
    </section>
    `;

    const $ = <T extends HTMLElement>(id: string) => this.root.querySelector<T>(`#${id}`)!;
    this.menuEl = $('menu-screen');
    this.hudEl = $('hud');
    this.pauseEl = $('pause-screen');
    this.mapEl = $('map-screen');
    this.aircraftEl = $('aircraft-screen');
    this.settingsEl = $('settings-screen');
    this.guideEl = $('guide-screen');
    this.tutorialEl = $('tutorial-screen');
    this.crashEl = $('crash-screen');
    this.helpEl = $('help-panel');
    this.toastEl = $('hud-toast');
    this.bannerEl = $('discover-banner');
    this.waypointEl = $('waypoint-marker');
    this.mapCanvas = $<HTMLCanvasElement>('world-map-canvas');
    this.minimap = $<HTMLCanvasElement>('minimap-canvas');
    this.attitude = $<HTMLCanvasElement>('attitude-canvas');
    this.compassStrip = $('compass-strip');
    this.mapCtx = this.mapCanvas.getContext('2d')!;
    this.miniCtx = this.minimap.getContext('2d')!;
    this.attCtx = this.attitude.getContext('2d')!;

    this.buildCompass();
    this.bindEvents();
  }

  private buildCompass(): void {
    let html = '';
    for (let deg = -360; deg <= 720; deg += 15) {
      const pos = (deg + 360) * 2;
      const norm = ((deg % 360) + 360) % 360;
      const major = norm % 45 === 0;
      let label = '';
      if (major) {
        const names: Record<number, string> = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };
        label = names[norm] ?? String(norm).padStart(3, '0');
      }
      html += `<span class="tick ${major ? 'major' : ''}" style="left:${pos}px">${label ? `<i>${label}</i>` : ''}</span>`;
    }
    this.compassStrip.innerHTML = html;
  }

  private bindEvents(): void {
    const on = (id: string, fn: () => void) => {
      const el = this.root.querySelector<HTMLElement>(`#${id}`);
      if (el) el.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
    };
    on('btn-start', () => this.h.onStart());
    on('btn-continue', () => { if (this.menuInfo?.saveExists) this.h.onContinue(); });
    on('btn-map', () => this.h.onOpenMap('menu'));
    on('btn-aircraft', () => this.h.onOpenAircraft('menu'));
    on('btn-settings', () => this.h.onOpenSettings('menu'));
    on('menu-mute', () => { this.muted = !this.muted; this.h.onMute(this.muted); this.syncMute(); });

    on('btn-hud-pause', () => this.h.onPause());
    on('btn-hud-camera', () => this.h.onCameraToggle());
    on('btn-hud-guide', () => this.h.onOpenGuide());
    on('btn-hud-help', () => this.toggleHelp());
    on('btn-help-close', () => this.toggleHelp(false));

    on('btn-resume', () => this.h.onResume());
    on('btn-pause-map', () => this.h.onOpenMap('game'));
    on('btn-pause-aircraft', () => this.h.onOpenAircraft('game'));
    on('btn-pause-settings', () => this.h.onOpenSettings('game'));
    on('btn-pause-guide', () => this.h.onOpenGuide());
    on('btn-pause-restart', () => this.h.onRestart());
    on('btn-save-menu', () => this.h.onSaveAndMenu());

    on('btn-map-close', () => { if (this.mapState) this.h.onCloseMap(this.mapState.context); });
    on('btn-aircraft-close', () => this.h.onCloseAircraft(this.aircraftContext));
    on('btn-settings-close', () => this.h.onCloseSettings(this.settingsContext));
    on('btn-settings-done', () => this.h.onCloseSettings(this.settingsContext));
    on('btn-guide-close', () => this.h.onCloseGuide());
    on('btn-tutorial-start', () => {
      const dont = this.root.querySelector<HTMLInputElement>('#tutorial-dont')?.checked ?? false;
      this.h.onTutorialDone(dont);
    });

    // quality
    this.root.querySelectorAll<HTMLButtonElement>('#seg-quality button').forEach((b) => {
      b.addEventListener('click', () => {
        const q = Number(b.dataset.q);
        this.settings.quality = q;
        this.syncSegments();
        this.h.onQuality(q);
      });
    });
    // weather
    this.root.querySelectorAll<HTMLButtonElement>('#seg-weather button').forEach((b) => {
      b.addEventListener('click', () => {
        const w = b.dataset.w as WeatherType | 'auto';
        this.settings.weather = w;
        this.syncSegments();
        this.h.onWeather(w);
      });
    });
    const timeRange = this.root.querySelector<HTMLInputElement>('#time-range')!;
    timeRange.addEventListener('input', () => {
      const v = Number(timeRange.value);
      this.settings.hour = v;
      const tv = this.root.querySelector('#time-value');
      if (tv) tv.textContent = formatHour(v);
      this.h.onTime(v);
    });
    this.root.querySelector<HTMLInputElement>('#time-flow')!.addEventListener('change', (e) => {
      this.settings.timeFlow = (e.target as HTMLInputElement).checked;
      this.h.onTimeFlow(this.settings.timeFlow);
    });
    const vol = (id: string, key: 'master' | 'music' | 'sfx', label: string) => {
      const el = this.root.querySelector<HTMLInputElement>(`#${id}`)!;
      el.addEventListener('input', () => {
        this.settings[key] = Number(el.value);
        const lab = this.root.querySelector(`#${id}-v`);
        if (lab) lab.textContent = `${Math.round(Number(el.value) * 100)}%`;
        this.h.onVolumes(this.settings.master, this.settings.music, this.settings.sfx);
        void label;
      });
    };
    vol('vol-master', 'master', '主音量');
    vol('vol-music', 'music', '音乐');
    vol('vol-sfx', 'sfx', '音效');
    this.root.querySelector<HTMLInputElement>('#mute-check')!.addEventListener('change', (e) => {
      this.muted = (e.target as HTMLInputElement).checked;
      this.h.onMute(this.muted);
      this.syncMute();
    });
    on('btn-reset-tutorial', () => {
      this.h.onResetTutorial();
    });
    on('btn-clear-save', () => {
      if (window.confirm('确定要清除探索存档吗？已发现的景观、导航目标与飞行进度会被清除（画质、音量等设置保留）。')) this.h.onResetSave();
    });

    // map click
    this.mapCanvas.addEventListener('click', (e) => {
      const rect = this.mapCanvas.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * this.mapCanvas.width;
      const sy = ((e.clientY - rect.top) / rect.height) * this.mapCanvas.height;
      let best: { id: string; d: number } | null = null;
      for (const hit of this.mapHit) {
        const d = Math.hypot(hit.sx - sx, hit.sy - sy);
        if (d < 34 && (!best || d < best.d)) best = { id: hit.id, d };
      }
      if (best) {
        this.selectedMapPoi = best.id;
        this.renderMap();
      }
    });
  }

  toggleHelp(force?: boolean): void {
    this.helpOpen = force ?? !this.helpOpen;
    this.helpEl.classList.toggle('open', this.helpOpen);
  }

  private syncMute(): void {
    const mb = this.root.querySelector('#menu-mute');
    if (mb) {
      mb.innerHTML = this.muted ? ICON.mute : ICON.volume;
      mb.classList.toggle('muted', this.muted);
      mb.setAttribute('title', this.muted ? '取消静音' : '静音');
    }
    const mc = this.root.querySelector<HTMLInputElement>('#mute-check');
    if (mc) mc.checked = this.muted;
  }

  private syncSegments(): void {
    this.root.querySelectorAll<HTMLButtonElement>('#seg-quality button').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.q) === this.settings.quality);
    });
    this.root.querySelectorAll<HTMLButtonElement>('#seg-weather button').forEach((b) => {
      b.classList.toggle('active', b.dataset.w === this.settings.weather);
    });
  }

  // ==========================================================================
  // Public screen control
  // ==========================================================================
  showMenu(info: MenuInfo): void {
    this.menuInfo = info;
    this.menuEl.classList.add('open');
    this.hudEl.classList.remove('open');
    this.pauseEl.classList.remove('open');
    this.crashEl.classList.remove('open');
    this.aircraftEl.classList.remove('open');
    this.settingsEl.classList.remove('open');
    this.mapEl.classList.remove('open');
    this.guideEl.classList.remove('open');
    this.tutorialEl.classList.remove('open');
    this.setMenuInfo(info);
  }

  hideMenu(): void { this.menuEl.classList.remove('open'); }

  setMenuInfo(info: MenuInfo): void {
    this.menuInfo = info;
    const q = <T extends Element = HTMLElement>(id: string) => this.root.querySelector<T>(`#${id}`);
    const cont = this.root.querySelector<HTMLButtonElement>('#btn-continue');
    if (cont) cont.classList.toggle('disabled', !info.saveExists);
    const sub = q('continue-sub');
    if (sub) sub.textContent = info.saveExists ? '读取上次的航迹与探索记录' : '暂无存档 · 从跑道开始新旅程';
    const an = q('menu-aircraft-name'); if (an) an.textContent = info.aircraftName;
    const as = q('aircraft-sub'); if (as) as.textContent = info.aircraftName;
    const hr = q('menu-hour'); if (hr) hr.textContent = info.hour;
    const wt = q('menu-weather'); if (wt) wt.textContent = info.weather;
    const dc = q('menu-discovered'); if (dc) dc.textContent = `${info.discovered} / ${info.total}`;
    const pr = q<HTMLElement>('menu-progress'); if (pr) pr.style.width = `${(info.discovered / Math.max(1, info.total)) * 100}%`;
    if (info.phaseKey) this.menuEl.dataset.phase = info.phaseKey;
    if (info.weatherType) this.menuEl.dataset.weather = info.weatherType;
    const date = q('menu-date');
    if (date) date.textContent = `${info.hour} · ${info.weather}`;
  }

  showHUD(): void {
    this.menuEl.classList.remove('open');
    this.hudEl.classList.add('open');
  }

  hideHUD(): void { this.hudEl.classList.remove('open'); }

  openPause(stats: { discovered: number; total: number; time: string; alt: number }): void {
    this.pauseEl.classList.add('open');
    const d = this.root.querySelector('#pause-discovered'); if (d) d.textContent = `${stats.discovered} / ${stats.total}`;
    const t = this.root.querySelector('#pause-time'); if (t) t.textContent = stats.time;
    const a = this.root.querySelector('#pause-alt'); if (a) a.textContent = `${Math.round(stats.alt)} m`;
    this.toggleHelp(false);
  }

  closePause(): void { this.pauseEl.classList.remove('open'); }

  setCrash(visible: boolean, title = '飞机失事', desc = '正在返回风语飞行场…'): void {
    this.crashEl.classList.toggle('open', visible);
    if (visible) {
      const t = this.root.querySelector('#crash-title'); if (t) t.textContent = title;
      const d = this.root.querySelector('#crash-desc'); if (d) d.textContent = desc;
    }
  }

  showTutorial(): void {
    const dont = this.root.querySelector<HTMLInputElement>('#tutorial-dont');
    if (dont) dont.checked = false;
    this.tutorialEl.classList.add('open');
  }
  hideTutorial(): void { this.tutorialEl.classList.remove('open'); }

  // ==========================================================================
  // HUD updates
  // ==========================================================================
  updateHUD(s: HudState): void {
    this.lastHud = s;
    const q = <T extends Element = HTMLElement>(id: string) => this.root.querySelector<T>(`#${id}`);
    const set = (id: string, v: string) => { const el = q(id); if (el && el.textContent !== v) el.textContent = v; };
    set('hud-region', s.region);
    set('hud-biome', s.biome.toUpperCase());
    set('hud-phase', s.phase);
    set('hud-time', s.time);
    set('hud-weather', s.weatherName);
    if (this.hudEl.dataset.phase !== s.phaseKey) this.hudEl.dataset.phase = s.phaseKey;
    if (this.hudEl.dataset.weather !== s.weatherType) this.hudEl.dataset.weather = s.weatherType;
    if (this.lastWeatherIcon !== s.weatherType) {
      this.lastWeatherIcon = s.weatherType;
      const ic = q('hud-weather-icon');
      if (ic) ic.innerHTML = weatherSvg(s.weatherType);
    }
    set('hud-speed', String(Math.round(s.speed)));
    set('hud-alt', String(Math.round(s.altitudeMSL)));
    set('hud-agl', `${Math.round(Math.max(0, s.altitudeAGL))} m`);
    set('hud-vs', `${s.vspeed >= 0 ? '+' : ''}${s.vspeed.toFixed(1)} m/s`);
    set('hud-g', `${s.gForce.toFixed(1)} G`);
    set('hud-attitude', s.onGround ? '地面' : s.pitch > 0.12 ? '爬升' : s.pitch < -0.12 ? '俯冲' : Math.abs(s.roll) > 0.35 ? '盘旋' : '平飞');
    set('hud-heading', `${String(Math.round(s.heading) % 360).padStart(3, '0')}°`);
    set('hud-heading-label', s.headingLabel);
    set('hud-coords', `X ${Math.round(s.x)} · Z ${Math.round(s.z)}`);
    set('hud-dir', `${String(Math.round(s.heading) % 360).padStart(3, '0')}° ${s.headingLabel}`);
    set('hud-camera', s.cameraLabel);
    set('hud-discovered', `${s.discovered} / ${s.total}`);
    set('hud-fps', `${Math.round(s.fps)} FPS`);
    set('hud-throttle-val', `${Math.round(s.throttle * 100)}%`);
    set('hud-boost-val', `${Math.round(s.boost * 100)}%`);
    set('mini-region', s.region);
    const tName = s.targetName ?? '无目标';
    set('mini-target', s.targetName ? `${s.targetName} ${fmtDist(s.targetDistance)}` : '按 M 选择目标');
    set('hud-target-name', tName);
    set('hud-target-dist', s.targetName ? `${fmtDist(s.targetDistance)} · ${dirArrow(s.targetBearing)}` : '按 M 打开地图选择');
    const arrow = q('hud-target-arrow');
    if (arrow) {
      if (s.targetName) {
        if (!arrow.dataset.ready) {
          arrow.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" opacity=".3"/><path d="M12 5.6 16.6 17 12 14.4 7.4 17Z" fill="currentColor" stroke="none"/></svg>`;
          arrow.dataset.ready = '1';
        }
        arrow.style.transform = `rotate(${Math.round(s.targetBearing)}deg)`;
        arrow.classList.add('on');
      } else {
        arrow.classList.remove('on');
      }
    }

    const th = q<HTMLElement>('hud-throttle'); if (th) th.style.width = `${s.throttle * 100}%`;
    const bo = q<HTMLElement>('hud-boost'); if (bo) bo.style.width = `${s.boost * 100}%`;
    const flag = (id: string, on: boolean) => { const el = q(id); if (el) el.classList.toggle('on', on); };
    flag('flag-ground', s.onGround);
    flag('flag-stall', s.stall);
    flag('flag-brake', s.braking);
    flag('flag-boundary', s.boundaryWarning);
    flag('flag-boost', s.boostActive);

    this.compassStrip.style.transform = `translateX(${-(s.heading + 360) * 2}px)`;

    this.drawAttitude(s.pitch, s.roll, s.onGround);
    this.drawMinimap(s);
  }

  private drawAttitude(pitch: number, roll: number, onGround: boolean): void {
    const c = this.attCtx;
    const W = this.attitude.width, H = this.attitude.height;
    const cx = W / 2, cy = H / 2, R = W / 2 - 4;
    const bone = (a: number) => `rgba(238,233,221,${a})`;
    c.clearRect(0, 0, W, H);
    c.save();
    c.beginPath();
    c.arc(cx, cy, R, 0, Math.PI * 2);
    c.clip();
    c.fillStyle = '#0a1118';
    c.fillRect(0, 0, W, H);
    c.save();
    c.translate(cx, cy);
    c.rotate(-roll);
    const pxPerRad = 92;
    c.translate(0, pitch * pxPerRad);
    // low-saturation sky
    const sky = c.createLinearGradient(0, -H * 1.1, 0, 0);
    sky.addColorStop(0, '#1f3042'); sky.addColorStop(0.55, '#41596d'); sky.addColorStop(1, '#8ba3b4');
    c.fillStyle = sky;
    c.fillRect(-W * 1.7, -H * 1.7, W * 3.4, H * 1.7);
    // warm earth
    const gr = c.createLinearGradient(0, 0, 0, H * 1.1);
    gr.addColorStop(0, '#7a6148'); gr.addColorStop(0.35, '#584534'); gr.addColorStop(1, '#241c16');
    c.fillStyle = gr;
    c.fillRect(-W * 1.7, 0, W * 3.4, H * 1.7);
    // horizon
    c.strokeStyle = bone(0.9);
    c.lineWidth = 1.7;
    c.beginPath(); c.moveTo(-W * 1.6, 0); c.lineTo(W * 1.6, 0); c.stroke();
    // pitch ladder
    c.font = '13px Bahnschrift, "DIN Alternate", Consolas, monospace';
    c.lineWidth = 1.4;
    for (let d = -60; d <= 60; d += 10) {
      if (d === 0) continue;
      const y = -d * (Math.PI / 180) * pxPerRad;
      if (Math.abs(y) > R * 1.35) continue;
      const w = d % 20 === 0 ? 17 : 9;
      c.strokeStyle = bone(d % 20 === 0 ? 0.72 : 0.45);
      c.beginPath();
      c.moveTo(-14 - w, y); c.lineTo(-14, y);
      c.moveTo(14, y); c.lineTo(14 + w, y);
      c.stroke();
      if (d < 0) {
        c.beginPath();
        c.moveTo(-14 - w, y); c.lineTo(-14 - w, y + 5);
        c.moveTo(14 + w, y); c.lineTo(14 + w, y + 5);
        c.stroke();
      }
      if (d % 20 === 0) {
        c.fillStyle = bone(0.82);
        c.textAlign = 'right';
        c.fillText(String(Math.abs(d)), -14 - w - 5, y + 4.5);
        c.textAlign = 'left';
        c.fillText(String(Math.abs(d)), 14 + w + 5, y + 4.5);
      }
    }
    c.restore();

    // bank scale (fixed to frame)
    c.save();
    c.translate(cx, cy);
    c.strokeStyle = 'rgba(201,164,106,0.55)';
    c.lineWidth = 1.5;
    for (const a of [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60]) {
      const ang = (a - 90) * (Math.PI / 180);
      const len = a === 0 ? 11 : a % 30 === 0 ? 8 : 5;
      c.beginPath();
      c.moveTo(Math.cos(ang) * (R - 2), Math.sin(ang) * (R - 2));
      c.lineTo(Math.cos(ang) * (R - 2 - len), Math.sin(ang) * (R - 2 - len));
      c.stroke();
    }
    // fixed bank index
    c.fillStyle = '#c9a46a';
    c.beginPath();
    c.moveTo(0, -R + 3); c.lineTo(-5.5, -R + 13); c.lineTo(5.5, -R + 13); c.closePath();
    c.fill();
    c.restore();

    // aircraft reference symbol
    c.save();
    c.strokeStyle = bone(0.95);
    c.lineWidth = 2.6;
    c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - 40, cy); c.lineTo(cx - 14, cy); c.lineTo(cx - 7, cy + 7);
    c.moveTo(cx + 40, cy); c.lineTo(cx + 14, cy); c.lineTo(cx + 7, cy + 7);
    c.stroke();
    c.fillStyle = '#c9a46a';
    c.beginPath(); c.arc(cx, cy, 2.8, 0, Math.PI * 2); c.fill();
    c.restore();

    // vignette + bevel
    const vg = c.createRadialGradient(cx, cy, R * 0.55, cx, cy, R);
    vg.addColorStop(0, 'rgba(4,8,12,0)');
    vg.addColorStop(1, 'rgba(4,8,12,0.5)');
    c.fillStyle = vg;
    c.fillRect(0, 0, W, H);
    c.restore();

    // rim
    c.strokeStyle = 'rgba(201,164,106,0.55)';
    c.lineWidth = 2;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = bone(0.12);
    c.lineWidth = 1;
    c.beginPath(); c.arc(cx, cy, R - 5, 0, Math.PI * 2); c.stroke();

    if (onGround) {
      c.fillStyle = '#1b1409';
      c.strokeStyle = 'rgba(201,164,106,0.85)';
      c.lineWidth = 1;
      const tw = 46, th = 20;
      c.beginPath(); c.rect(cx - tw / 2, cy + 30, tw, th); c.fill(); c.stroke();
      c.fillStyle = '#ecd3a3';
      c.font = '600 12px Bahnschrift, Consolas, monospace';
      c.textAlign = 'center';
      c.fillText('GND', cx, cy + 44);
    }
  }

  private drawMinimap(s: HudState): void {
    const c = this.miniCtx;
    const W = this.minimap.width, H = this.minimap.height;
    const cx = W / 2, cy = H / 2;
    const R = W / 2 - 3;
    const bone = (a: number) => `rgba(238,233,221,${a})`;
    c.clearRect(0, 0, W, H);
    c.save();
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#07101a';
    c.fillRect(0, 0, W, H);
    const radiusM = 3200;
    const srcW = (radiusM * 2 / WORLD_SIZE) * this.mapImage.width;
    const sx = ((s.x + WORLD_HALF) / WORLD_SIZE) * this.mapImage.width - srcW / 2;
    const sy = ((s.z + WORLD_HALF) / WORLD_SIZE) * this.mapImage.height - srcW / 2;
    c.imageSmoothingEnabled = true;
    c.globalAlpha = 0.92;
    c.drawImage(this.mapImage, sx, sy, srcW, srcW, 0, 0, W, H);
    c.globalAlpha = 1;
    // deep-ink tone overlay
    c.fillStyle = 'rgba(6,12,20,0.22)';
    c.fillRect(0, 0, W, H);
    const vg = c.createRadialGradient(cx, cy, R * 0.35, cx, cy, R);
    vg.addColorStop(0, 'rgba(4,9,15,0)');
    vg.addColorStop(1, 'rgba(4,9,15,0.72)');
    c.fillStyle = vg;
    c.fillRect(0, 0, W, H);

    // range rings + crosshair
    c.save();
    c.strokeStyle = bone(0.13);
    c.lineWidth = 1;
    for (const f of [0.33, 0.66]) {
      c.beginPath(); c.arc(cx, cy, R * f, 0, Math.PI * 2); c.stroke();
    }
    c.strokeStyle = bone(0.16);
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const len = i % 6 === 0 ? 9 : 4;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      c.lineTo(cx + Math.cos(a) * (R - len), cy + Math.sin(a) * (R - len));
      c.stroke();
    }
    c.restore();

    const toMini = (wx: number, wz: number) => ({
      x: cx + ((wx - s.x) / radiusM) * R,
      y: cy + ((wz - s.z) / radiusM) * R,
    });

    // target line
    const target = s.targetId ? this.pois.find((p) => p.id === s.targetId) : null;
    if (target) {
      const pt = toMini(target.x, target.z);
      c.save();
      c.strokeStyle = 'rgba(201,164,106,0.85)';
      c.setLineDash([7, 7]);
      c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(pt.x, pt.y); c.stroke();
      c.setLineDash([]);
      c.restore();
    }

    // POIs
    for (const p of this.pois) {
      const d = Math.hypot(p.x - s.x, p.z - s.z);
      if (d > radiusM) continue;
      const pt = toMini(p.x, p.z);
      const known = this.lastFound ? this.lastFound.has(p.id) : true;
      const isTarget = p.id === s.targetId;
      if (isTarget) {
        c.save();
        c.strokeStyle = '#ecd3a3';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(pt.x, pt.y - 11); c.lineTo(pt.x + 11, pt.y); c.lineTo(pt.x, pt.y + 11); c.lineTo(pt.x - 11, pt.y); c.closePath();
        c.stroke();
        c.restore();
      }
      c.beginPath();
      c.arc(pt.x, pt.y, known ? 4.6 : 3.8, 0, Math.PI * 2);
      if (known) {
        c.fillStyle = p.color;
        c.globalAlpha = isTarget ? 1 : 0.88;
        c.fill();
        c.globalAlpha = 1;
        c.strokeStyle = 'rgba(5,9,14,0.9)';
        c.lineWidth = 1.6;
        c.stroke();
      } else {
        c.strokeStyle = bone(0.55);
        c.lineWidth = 1.4;
        c.stroke();
      }
    }

    // player arrow
    c.save();
    c.translate(cx, cy);
    c.strokeStyle = 'rgba(201,164,106,0.35)';
    c.lineWidth = 1.4;
    c.beginPath(); c.arc(0, 0, 17, 0, Math.PI * 2); c.stroke();
    c.rotate((s.heading * Math.PI) / 180);
    c.fillStyle = '#f7f3e9';
    c.strokeStyle = 'rgba(6,10,15,0.95)';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(0, -15); c.lineTo(10, 12); c.lineTo(0, 6.5); c.lineTo(-10, 12); c.closePath();
    c.fill(); c.stroke();
    c.restore();
    c.restore();
  }

  private lastFound: { has(id: string): boolean } | null = null;

  setFoundSet(found: Set<string> | Map<string, number>): void { this.lastFound = found; }

  setWaypointMarker(x: number, y: number, visible: boolean, name: string, dist: number): void {
    this.waypointEl.classList.toggle('on', visible);
    if (!visible) return;
    this.waypointEl.style.left = `${x}px`;
    this.waypointEl.style.top = `${y}px`;
    const b = this.waypointEl.querySelector('b'); if (b) b.textContent = name;
    const s = this.waypointEl.querySelector('small'); if (s) s.textContent = fmtDist(dist);
  }

  toast(title: string, sub = '', ms = 3200): void {
    this.toastEl.innerHTML = `<b>${title}</b>${sub ? `<span>${sub}</span>` : ''}`;
    this.toastEl.classList.add('show');
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastEl.classList.remove('show'), ms);
  }

  discoverBanner(p: PoiDef, ms = 7000): void {
    this.bannerEl.classList.add('show');
    const ic = this.root.querySelector('#db-icon');
    if (ic) {
      ic.innerHTML = poiSvg(p);
      (ic as HTMLElement).style.setProperty('--poi-color', p.color);
    }
    const nm = this.root.querySelector('#db-name'); if (nm) nm.textContent = p.name;
    const ds = this.root.querySelector('#db-desc'); if (ds) ds.textContent = p.desc;
    const stamp = this.bannerEl.querySelector('.db-stamp'); if (stamp) stamp.textContent = `${p.category} · 已记入图鉴`;
    if (this.bannerTimer) window.clearTimeout(this.bannerTimer);
    this.bannerTimer = window.setTimeout(() => this.bannerEl.classList.remove('show'), ms);
  }

  // ==========================================================================
  // Map
  // ==========================================================================
  openMap(state: MapOpenState): void {
    this.mapState = state;
    this.selectedMapPoi = state.targetId;
    this.mapEl.classList.add('open');
    this.renderMap();
  }

  closeMap(): void { this.mapEl.classList.remove('open'); }

  private renderMap(): void {
    if (!this.mapState) return;
    const c = this.mapCtx;
    const W = this.mapCanvas.width, H = this.mapCanvas.height;
    c.clearRect(0, 0, W, H);
    c.imageSmoothingEnabled = true;
    c.drawImage(this.mapImage, 0, 0, W, H);
    // atlas veil
    c.save();
    const vg = c.createRadialGradient(W / 2, H / 2, W * 0.28, W / 2, H / 2, W * 0.72);
    vg.addColorStop(0, 'rgba(5,9,14,0)');
    vg.addColorStop(1, 'rgba(5,9,14,0.38)');
    c.fillStyle = vg;
    c.fillRect(0, 0, W, H);
    // graticule
    c.strokeStyle = 'rgba(238,233,221,0.065)';
    c.lineWidth = 1;
    for (let i = 1; i < 12; i++) {
      const p = (i / 12) * W;
      c.beginPath(); c.moveTo(p, 0); c.lineTo(p, H); c.stroke();
      c.beginPath(); c.moveTo(0, p); c.lineTo(W, p); c.stroke();
    }
    // neatline + edge ticks
    c.strokeStyle = 'rgba(238,233,221,0.42)';
    c.lineWidth = 2;
    c.strokeRect(12, 12, W - 24, H - 24);
    c.strokeStyle = 'rgba(238,233,221,0.16)';
    c.lineWidth = 1;
    c.strokeRect(20, 20, W - 40, H - 40);
    c.strokeStyle = 'rgba(238,233,221,0.34)';
    for (let i = 0; i <= 24; i++) {
      const p = 20 + (i / 24) * (W - 40);
      const len = i % 4 === 0 ? 9 : 5;
      c.beginPath(); c.moveTo(p, 12); c.lineTo(p, 12 + len); c.stroke();
      c.beginPath(); c.moveTo(p, H - 12); c.lineTo(p, H - 12 - len); c.stroke();
      c.beginPath(); c.moveTo(12, p); c.lineTo(12 + len, p); c.stroke();
      c.beginPath(); c.moveTo(W - 12, p); c.lineTo(W - 12 - len, p); c.stroke();
    }
    c.restore();

    const toMap = (wx: number, wz: number) => ({
      x: ((wx + WORLD_HALF) / WORLD_SIZE) * W,
      y: ((wz + WORLD_HALF) / WORLD_SIZE) * H,
    });
    this.mapHit = [];

    // player position
    const pl = toMap(this.mapState.x, this.mapState.z);
    c.save();
    c.strokeStyle = 'rgba(201,164,106,0.4)';
    c.lineWidth = 1.6;
    c.beginPath(); c.arc(pl.x, pl.y, 24, 0, Math.PI * 2); c.stroke();
    c.translate(pl.x, pl.y);
    c.rotate((this.mapState.heading * Math.PI) / 180);
    c.fillStyle = '#f7f3e9';
    c.strokeStyle = 'rgba(6,10,15,0.95)';
    c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(0, -14); c.lineTo(9.5, 11); c.lineTo(0, 6); c.lineTo(-9.5, 11); c.closePath(); c.fill(); c.stroke();
    c.restore();
    c.font = '600 15px Georgia, "Times New Roman", serif';
    c.textAlign = 'center';
    c.fillStyle = 'rgba(6,10,15,0.72)';
    c.fillRect(pl.x - 46, pl.y + 28, 92, 24);
    c.fillStyle = '#ecd3a3';
    c.fillText('你在这里', pl.x, pl.y + 45);

    // POI markers
    for (let pi = 0; pi < this.pois.length; pi++) {
      const p = this.pois[pi];
      const pt = toMap(p.x, p.z);
      const found = this.mapState.discovered.has(p.id);
      const isTarget = p.id === this.mapState.targetId;
      const isSel = p.id === this.selectedMapPoi;
      this.mapHit.push({ id: p.id, sx: pt.x, sy: pt.y });
      if (isTarget) {
        c.beginPath(); c.arc(pt.x, pt.y, 26, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(201,164,106,0.9)'; c.lineWidth = 2; c.setLineDash([5, 5]); c.stroke(); c.setLineDash([]);
      }
      if (isSel) {
        c.beginPath(); c.arc(pt.x, pt.y, 19, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(238,233,221,0.75)'; c.lineWidth = 1.5; c.stroke();
      }
      // leader line to label
      if (isTarget || isSel) {
        c.strokeStyle = 'rgba(238,233,221,0.35)';
        c.lineWidth = 1;
        c.beginPath(); c.moveTo(pt.x, pt.y - 19); c.lineTo(pt.x, pt.y - 40); c.stroke();
      }
      c.beginPath();
      c.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
      c.fillStyle = 'rgba(7,12,18,0.88)';
      c.fill();
      c.strokeStyle = found ? p.color : 'rgba(238,233,221,0.66)';
      c.lineWidth = found ? 1.8 : 1.5;
      c.stroke();
      c.font = '600 13px Bahnschrift, "DIN Alternate", Consolas, monospace';
      c.textAlign = 'center';
      if (found) {
        c.fillStyle = p.color;
        c.fillText(String(pi + 1).padStart(2, '0'), pt.x, pt.y + 4.5);
      } else {
        c.fillStyle = 'rgba(238,233,221,0.72)';
        c.fillText('?', pt.x, pt.y + 4.5);
      }
      if (isTarget || isSel) {
        c.font = '600 15px Georgia, "Songti SC", "STSong", "SimSun", serif';
        const label = found ? p.name : '未探索区域';
        const tw = c.measureText(label).width + 26;
        const ly = pt.y - 64;
        c.fillStyle = 'rgba(6,10,15,0.9)';
        c.fillRect(pt.x - tw / 2, ly, tw, 26);
        c.strokeStyle = isTarget ? 'rgba(201,164,106,0.75)' : 'rgba(238,233,221,0.3)';
        c.lineWidth = 1;
        c.strokeRect(pt.x - tw / 2 + 0.5, ly + 0.5, tw - 1, 25);
        c.fillStyle = '#f7f3e9';
        c.fillText(label, pt.x, ly + 18);
      }
    }

    // region labels — ink serif with a pale atlas halo so they read over any terrain tint
    c.save();
    c.font = 'italic 19px Georgia, "Songti SC", "STSong", "SimSun", serif';
    try { (c as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '5px'; } catch { /* ignore */ }
    c.textAlign = 'left';
    c.lineJoin = 'round';
    const labels: Array<[string, number, number]> = [
      ['霜脊雪山', -1700, -5200], ['翡翠雨林', -7000, -900], ['风吟草原', -3000, 4700],
      ['新港城', -100, 4300], ['赤金沙海', 5200, -1800], ['苍穹大峡谷', 1300, 900],
      ['赤焰火山', 7600, 6100], ['琉璃海', 7600, 3000],
    ];
    for (const [name, wx, wz] of labels) {
      const pt = toMap(wx, wz);
      c.strokeStyle = 'rgba(8,14,20,0.82)';
      c.lineWidth = 3.4;
      c.strokeText(name, pt.x, pt.y);
      c.fillStyle = '#f4eddc';
      c.fillText(name, pt.x, pt.y);
    }
    c.restore();

    // sidebar list
    const list = this.root.querySelector('#poi-list')!;
    const sorted = [...this.pois].sort((a, b) => {
      const da = Math.hypot(a.x - this.mapState!.x, a.z - this.mapState!.z);
      const db = Math.hypot(b.x - this.mapState!.x, b.z - this.mapState!.z);
      return da - db;
    });
    list.innerHTML = sorted.map((p) => {
      const found = this.mapState!.discovered.has(p.id);
      const isTarget = p.id === this.mapState!.targetId;
      const isSel = p.id === this.selectedMapPoi;
      const d = Math.hypot(p.x - this.mapState!.x, p.z - this.mapState!.z);
      const no = String(this.pois.indexOf(p) + 1).padStart(2, '0');
      return `<button class="poi-row ${found ? 'found' : ''} ${isTarget ? 'target' : ''} ${isSel ? 'sel' : ''}" data-poi="${p.id}">
        <span class="pr-no">${no}</span>
        <span class="pr-ico" style="color:${found ? p.color : 'var(--faint)'}">${found ? poiSvg(p) : '?'}</span>
        <span class="pr-body"><b>${found ? p.name : '未探索区域'}</b><small>${p.region} · ${found ? p.category : '接近以发现'} · ${fmtDist(d)}</small></span>
        ${isTarget ? `<span class="pr-target">${ICON.smallTarget}</span>` : ''}
      </button>`;
    }).join('');
    list.querySelectorAll<HTMLButtonElement>('.poi-row').forEach((b) => {
      b.addEventListener('click', () => {
        this.selectedMapPoi = b.dataset.poi ?? null;
        this.renderMap();
      });
    });

    const total = this.pois.length;
    const foundCount = this.mapState.discovered.size;
    const pt = this.root.querySelector('#map-progress-text'); if (pt) pt.textContent = `${foundCount} / ${total}`;
    const pb = this.root.querySelector<HTMLElement>('#map-progress-bar'); if (pb) pb.style.width = `${(foundCount / total) * 100}%`;

    this.renderMapDetail();
  }

  private renderMapDetail(): void {
    const el = this.root.querySelector('#map-detail')!;
    const p = this.pois.find((x) => x.id === this.selectedMapPoi);
    if (!p || !this.mapState) {
      el.innerHTML = '<div class="md-empty">点击地图上的标记或列表，查看景观详情并设为导航目标。</div>';
      return;
    }
    const found = this.mapState.discovered.has(p.id);
    const isTarget = p.id === this.mapState.targetId;
    const d = Math.hypot(p.x - this.mapState.x, p.z - this.mapState.z);
    const bearing = Math.atan2(p.x - this.mapState.x, -(p.z - this.mapState.z)) * 180 / Math.PI;
    const no = String(this.pois.indexOf(p) + 1).padStart(2, '0');
    el.innerHTML = `
      <div class="md-head">
        <span class="md-ico" style="color:${found ? p.color : 'var(--faint)'}">${found ? poiSvg(p) : '?'}</span>
        <div class="md-headtext"><div class="md-cat">${p.region} · ${p.category}</div><h3>${found ? p.name : '未探索区域'}</h3></div>
        <span class="md-no">NO. ${no}</span>
      </div>
      <p class="md-desc">${found ? p.desc : '这里还藏在未知之中。驾驶飞机接近该区域即可自动发现，并解锁完整的景观介绍。'}</p>
      <div class="md-meta">
        <div><span>直线距离 <small>DIST</small></span><b>${fmtDist(d)}</b></div>
        <div><span>方位 <small>BRG</small></span><b>${dirArrow(bearing)} ${String(Math.round(((bearing % 360) + 360) % 360)).padStart(3, '0')}°</b></div>
      </div>
      <div class="md-actions">
        <button class="solid-btn small" id="btn-set-target">${isTarget ? '清除导航目标' : '设为导航目标'}</button>
      </div>`;
    const btn = el.querySelector<HTMLButtonElement>('#btn-set-target');
    if (btn) btn.addEventListener('click', () => {
      this.h.onSetTarget(isTarget ? null : p.id);
      if (this.mapState) this.mapState.targetId = isTarget ? null : p.id;
      this.renderMap();
    });
  }

  // ==========================================================================
  // Guide
  // ==========================================================================
  openGuide(state: { x: number; z: number; discovered: Map<string, number> }): void {
    this.guideState = state;
    this.renderGuide();
    this.guideEl.classList.add('open');
  }

  closeGuide(): void { this.guideEl.classList.remove('open'); }

  private renderGuide(): void {
    const st = this.guideState;
    if (!st) return;
    const grid = this.root.querySelector('#guide-grid')!;
    const total = this.pois.length;
    const found = st.discovered.size;
    const count = this.root.querySelector('#guide-count'); if (count) count.textContent = `${found} / ${total}`;
    const bar = this.root.querySelector<HTMLElement>('#guide-bar'); if (bar) bar.style.width = `${(found / total) * 100}%`;
    grid.innerHTML = this.pois.map((p, i) => {
      const ts = st.discovered.get(p.id);
      const isFound = ts !== undefined;
      const d = Math.hypot(p.x - st.x, p.z - st.z);
      const no = String(i + 1).padStart(2, '0');
      const dir = dirArrow(Math.atan2(p.x - st.x, -(p.z - st.z)) * 180 / Math.PI);
      if (!isFound) {
        return `<div class="guide-card locked">
          <div class="gc-top"><span class="gc-no">NO. ${no}</span><span class="gc-region">${p.region}</span></div>
          <div class="gc-ico">?</div>
          <div class="gc-name">未探索区域</div>
          <div class="gc-desc">驾驶飞机接近该区域以解锁景观档案。</div>
          <div class="gc-meta"><span>${p.category}</span><span>${fmtDist(d)} · ${dir}</span></div>
        </div>`;
      }
      const when = new Date(ts);
      const dateStr = `${when.getMonth() + 1}月${when.getDate()}日 ${String(when.getHours()).padStart(2, '0')}:${String(when.getMinutes()).padStart(2, '0')}`;
      return `<div class="guide-card found" style="--poi-color:${p.color}">
        <div class="gc-top"><span class="gc-no">NO. ${no}</span><span class="gc-region">${p.region} · ${p.category}</span></div>
        <div class="gc-ico" style="color:${p.color}">${poiSvg(p)}</div>
        <div class="gc-name">${p.name}</div>
        <div class="gc-desc">${p.desc}</div>
        <div class="gc-meta"><span>发现于 ${dateStr}</span><span>${fmtDist(d)}</span></div>
      </div>`;
    }).join('');
  }

  // ==========================================================================
  // Aircraft
  // ==========================================================================
  openAircraft(context: 'menu' | 'game', activeId: string): void {
    this.aircraftContext = context;
    this.activeAircraft = activeId;
    this.renderAircraft();
    this.aircraftEl.classList.add('open');
  }

  closeAircraft(): void { this.aircraftEl.classList.remove('open'); }

  setActiveAircraft(id: string): void {
    this.activeAircraft = id;
    if (this.aircraftEl?.classList.contains('open')) this.renderAircraft();
  }

  setAircraftThumbnails(thumbs: Record<string, string>): void {
    this.aircraftThumbs = { ...thumbs };
    if (this.aircraftEl?.classList.contains('open')) this.renderAircraft();
  }

  private renderAircraft(): void {
    const grid = this.root.querySelector('#aircraft-grid')!;
    grid.innerHTML = this.presets.map((p, i) => {
      const active = p.id === this.activeAircraft;
      const no = String(i + 1).padStart(2, '0');
      const cut = p.name.lastIndexOf(' ');
      const code = cut > 0 ? p.name.slice(0, cut) : p.name;
      const cn = cut > 0 ? p.name.slice(cut + 1) : '';
      const stat = (label: string, en: string, v: number, max: number, val: string) => `
        <div class="ac-stat"><span class="as-label">${label} <small>${en}</small></span><span class="ac-bar"><i style="width:${Math.round((v / max) * 100)}%"></i></span><b class="as-val">${val}</b></div>`;
      return `<div class="ac-card ${active ? 'active' : ''}" data-id="${p.id}">
        <div class="ac-head">
          <div class="ac-code"><span class="ac-no">A-${no}</span><span class="ac-sub">${p.subtitle}</span></div>
          <div class="ac-badge">${active ? '当前座驾' : '可选机型'}</div>
        </div>
        <div class="ac-preview">
          ${this.aircraftThumbs[p.id] ? `<img class="plane-shot" src="${this.aircraftThumbs[p.id]}" alt="${p.name}">` : planeSVG(p)}
          <span class="ac-view">3/4 VIEW · 风语机库</span>
        </div>
        <div class="ac-title"><h3>${cn || p.name}</h3><span>${code}</span></div>
        <p class="ac-desc">${p.desc}</p>
        <div class="ac-stats">
          ${stat('极速', 'MAX', p.maxSpeed, 105, `${Math.round(p.maxSpeed * 3.6)} km/h`)}
          ${stat('巡航', 'CRZ', p.cruiseSpeed, 80, `${Math.round(p.cruiseSpeed * 3.6)} km/h`)}
          ${stat('爬升', 'CLB', p.climbRate, 1.2, `${p.climbRate.toFixed(2)} m/s`)}
          ${stat('滚转', 'ROL', p.rollRate, 2, `${Math.round(p.rollRate * 57.3)}°/s`)}
        </div>
        <div class="ac-specs">
          <div><span>失速速度</span><b>${Math.round(p.stallSpeed * 3.6)} km/h</b></div>
          <div><span>加力极速</span><b>${Math.round(p.boostSpeed * 3.6)} km/h</b></div>
          <div><span>机体编号</span><b>A-${no}</b></div>
        </div>
        <button class="ac-select ${active ? 'active' : ''}" data-id="${p.id}">${active ? '当前座驾 · 已选择' : '选择此机型'}</button>
      </div>`;
    }).join('');
    grid.querySelectorAll<HTMLButtonElement>('.ac-select').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.id!;
        this.activeAircraft = id;
        this.h.onSelectAircraft(id);
        this.renderAircraft();
      });
    });
    grid.querySelectorAll<HTMLElement>('.ac-card').forEach((c) => {
      c.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).tagName === 'BUTTON') return;
        const id = c.dataset.id!;
        this.activeAircraft = id;
        this.h.onSelectAircraft(id);
        this.renderAircraft();
      });
    });
  }

  // ==========================================================================
  // Settings
  // ==========================================================================
  openSettings(context: 'menu' | 'game', s: UISettings): void {
    this.settingsContext = context;
    this.settings = { ...s };
    this.syncSettings();
    this.settingsEl.classList.add('open');
  }

  closeSettings(): void { this.settingsEl.classList.remove('open'); }

  setSettings(s: UISettings): void {
    this.settings = { ...s };
    this.syncSettings();
  }

  private syncSettings(): void {
    const s = this.settings;
    this.syncSegments();
    const tr = this.root.querySelector<HTMLInputElement>('#time-range'); if (tr) tr.value = String(s.hour);
    const tv = this.root.querySelector('#time-value'); if (tv) tv.textContent = formatHour(s.hour);
    const tf = this.root.querySelector<HTMLInputElement>('#time-flow'); if (tf) tf.checked = s.timeFlow;
    const setVol = (id: string, v: number) => {
      const el = this.root.querySelector<HTMLInputElement>(`#${id}`); if (el) el.value = String(v);
      const lab = this.root.querySelector(`#${id}-v`); if (lab) lab.textContent = `${Math.round(v * 100)}%`;
    };
    setVol('vol-master', s.master);
    setVol('vol-music', s.music);
    setVol('vol-sfx', s.sfx);
    this.syncMute();
  }

  setMutedState(m: boolean): void { this.muted = m; this.syncMute(); }

  setWeatherLabel(name: string, icon: string, type?: WeatherType): void {
    const el = this.root.querySelector('#hud-weather'); if (el) el.textContent = name;
    const ic = this.root.querySelector('#hud-weather-icon');
    if (ic && type) { ic.innerHTML = weatherSvg(type); this.lastWeatherIcon = type; }
    else if (ic && !ic.querySelector('svg')) ic.textContent = icon;
  }

  weatherName(w: WeatherType | 'auto'): string {
    if (w === 'auto') return '自动';
    return WEATHER_DEFS[w].name;
  }

  setQuality(q: number): void {
    this.settings.quality = q;
    this.syncSegments();
  }

  setMapTarget(id: string | null): void {
    this.targetId = id;
    if (this.mapState) { this.mapState.targetId = id; this.renderMap(); }
  }
}
