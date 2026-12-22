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
  private hudTimer = 0;
  private toastTimer: number | undefined;
  private bannerTimer: number | undefined;
  private helpOpen = false;
  private muted = false;
  private lastMinimap = 0;
  private lastHud: HudState | null = null;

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
    <section id="menu-screen" class="screen open">
      <div class="menu-vignette"></div>
      <div class="menu-top">
        <div class="menu-brandline">
          <span class="brand-dot"></span>
          <span>SKYBOUND / 天际漫游</span>
        </div>
        <div class="menu-top-right">
          <span id="menu-date">开放世界飞行探索</span>
          <button class="icon-btn" id="menu-mute" title="静音">♪</button>
        </div>
      </div>
      <div class="menu-hero">
        <div class="menu-kicker">A SEAMLESS WORLD ABOVE THE CLOUDS</div>
        <h1 class="menu-title"><span>SKY</span>BOUND</h1>
        <div class="menu-title-cn">天际漫游</div>
        <p class="menu-tagline">驾驶一架单发螺旋桨飞机，穿越雪山、雨林、群岛、都市与沙漠。<br/>没有加载画面，没有边界，只有下一片天际线。</p>
      </div>
      <div class="menu-actions">
        <button class="menu-btn primary" id="btn-start"><i>01</i><span><b>开始飞行</b><small>从风语飞行场起飞</small></span><em>→</em></button>
        <button class="menu-btn" id="btn-continue"><i>02</i><span><b>继续探索</b><small id="continue-sub">读取上次的航迹</small></span><em>→</em></button>
        <button class="menu-btn" id="btn-map"><i>03</i><span><b>世界地图</b><small>18 处景观与奇观</small></span><em>→</em></button>
        <button class="menu-btn" id="btn-aircraft"><i>04</i><span><b>飞机选择</b><small id="aircraft-sub">SKYBOUND S-1 云雀</small></span><em>→</em></button>
        <button class="menu-btn" id="btn-settings"><i>05</i><span><b>游戏设置</b><small>画质 · 天气 · 音频</small></span><em>→</em></button>
      </div>
      <div class="menu-side">
        <div class="menu-card">
          <div class="mc-label">当前机库</div>
          <div class="mc-value" id="menu-aircraft-name">SKYBOUND S-1 云雀</div>
          <div class="mc-row"><span>当地时间</span><b id="menu-hour">08:20</b></div>
          <div class="mc-row"><span>天气</span><b id="menu-weather">晴朗</b></div>
          <div class="mc-row"><span>已发现</span><b id="menu-discovered">0 / 18</b></div>
          <div class="mc-progress"><i id="menu-progress"></i></div>
        </div>
      </div>
      <div class="menu-footer">
        <span>WASD / 方向键 · 飞行控制</span>
        <span>C · 切换视角 &nbsp; M · 世界地图 &nbsp; ESC · 暂停</span>
        <span class="menu-seed">PROCEDURAL WORLD · 24 × 24 KM · NO LOADING SCREENS</span>
      </div>
    </section>

    <!-- ================= HUD ================= -->
    <section id="hud" aria-label="飞行仪表">
      <div class="hud-top">
        <div class="hud-region glass">
          <div class="hr-kicker">当前空域</div>
          <div class="hr-name" id="hud-region">风吟草原</div>
          <div class="hr-sub"><span id="hud-biome">GRASSLAND</span><i></i><span id="hud-phase">清晨</span></div>
        </div>
        <div class="hud-compass glass">
          <div class="compass-window">
            <div class="compass-strip" id="compass-strip"></div>
            <div class="compass-needle"></div>
          </div>
          <div class="compass-readout"><b id="hud-heading">000°</b><span id="hud-heading-label">北</span></div>
        </div>
        <div class="hud-env glass">
          <div class="he-time"><b id="hud-time">08:20</b><span id="hud-weather-icon">☀</span></div>
          <div class="he-weather"><span id="hud-weather">晴朗</span><i id="hud-fps">60 FPS</i></div>
          <div class="he-tools">
            <button class="hud-tool" id="btn-hud-guide" title="探索图鉴 (G)"><span>◈</span>图鉴</button>
            <button class="hud-tool" id="btn-hud-help" title="操作说明 (H)"><span>?</span>操作</button>
            <button class="hud-tool" id="btn-hud-camera" title="切换视角 (C)"><span>◉</span>视角</button>
            <button class="hud-tool" id="btn-hud-pause" title="暂停 (ESC)"><span>❚❚</span>暂停</button>
          </div>
        </div>
      </div>

      <div class="hud-target glass" id="hud-target">
        <span class="ht-icon">◆</span>
        <span class="ht-label">导航目标</span>
        <b id="hud-target-name">未设置</b>
        <span class="ht-dist" id="hud-target-dist">按 M 打开地图选择</span>
        <span class="ht-arrow" id="hud-target-arrow"></span>
      </div>

      <div class="hud-bottom-left glass">
        <div class="flight-main">
          <canvas id="attitude-canvas" width="150" height="150"></canvas>
          <div class="flight-numbers">
            <div class="fn-block">
              <div class="fn-label">空速 <small>IAS</small></div>
              <div class="fn-value"><b id="hud-speed">0</b><span>km/h</span></div>
            </div>
            <div class="fn-block">
              <div class="fn-label">海拔 <small>MSL</small></div>
              <div class="fn-value"><b id="hud-alt">258</b><span>m</span></div>
            </div>
          </div>
        </div>
        <div class="flight-sub">
          <div class="fs-item"><span>离地</span><b id="hud-agl">0 m</b></div>
          <div class="fs-item"><span>升降</span><b id="hud-vs">+0.0</b></div>
          <div class="fs-item"><span>过载</span><b id="hud-g">1.0 G</b></div>
          <div class="fs-item"><span>姿态</span><b id="hud-attitude">平飞</b></div>
        </div>
        <div class="power-row">
          <span class="pr-label">动力</span>
          <div class="pr-bar"><i id="hud-throttle"></i></div>
          <b id="hud-throttle-val">0%</b>
        </div>
        <div class="power-row boost">
          <span class="pr-label">加力</span>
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
        <div class="minimap glass">
          <canvas id="minimap-canvas" width="220" height="220"></canvas>
          <div class="mini-ring"></div>
          <div class="mini-label n">N</div><div class="mini-label e">E</div><div class="mini-label s">S</div><div class="mini-label w">W</div>
          <div class="mini-foot"><span id="mini-region">风吟草原</span><b id="mini-target">无目标</b></div>
        </div>
        <div class="nav-card glass">
          <div class="nc-row"><span>坐标</span><b id="hud-coords">X -2650 · Z 2760</b></div>
          <div class="nc-row"><span>航向</span><b id="hud-dir">000° 北</b></div>
          <div class="nc-row"><span>视角</span><b id="hud-camera">追尾视角</b></div>
          <div class="nc-row"><span>发现</span><b id="hud-discovered">0 / 18</b></div>
        </div>
      </div>

      <div id="waypoint-marker" class="waypoint-marker"><span>◆</span><b>目标</b><small>0 m</small></div>

      <div class="help-panel glass" id="help-panel">
        <div class="hp-head"><b>飞行操作</b><button id="btn-help-close">×</button></div>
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

      <div class="hud-toast glass" id="hud-toast"></div>
      <div class="discover-banner" id="discover-banner">
        <div class="db-icon" id="db-icon">◆</div>
        <div class="db-body">
          <div class="db-kicker">NEW DISCOVERY · 新发现</div>
          <div class="db-name" id="db-name">擎天峰</div>
          <div class="db-desc" id="db-desc"></div>
        </div>
        <div class="db-stamp">已记入图鉴</div>
      </div>
    </section>

    <!-- ================= PAUSE ================= -->
    <section id="pause-screen" class="screen overlay">
      <div class="modal pause-modal glass-strong">
        <div class="modal-kicker">FLIGHT SUSPENDED</div>
        <h2>暂停</h2>
        <div class="pause-stats">
          <div><span>已发现</span><b id="pause-discovered">0 / 18</b></div>
          <div><span>飞行时间</span><b id="pause-time">00:00</b></div>
          <div><span>当前高度</span><b id="pause-alt">258 m</b></div>
        </div>
        <div class="modal-actions">
          <button class="solid-btn" id="btn-resume">继续飞行</button>
          <button class="ghost-btn" id="btn-pause-map">世界地图</button>
          <button class="ghost-btn" id="btn-pause-aircraft">飞机选择</button>
          <button class="ghost-btn" id="btn-pause-settings">游戏设置</button>
          <button class="ghost-btn" id="btn-pause-guide">探索图鉴</button>
          <button class="ghost-btn" id="btn-pause-restart">重新开始</button>
          <button class="ghost-btn wide" id="btn-save-menu">保存并返回主菜单</button>
        </div>
        <div class="pause-hint">按 ESC 继续飞行 · 进度会自动保存</div>
      </div>
    </section>

    <!-- ================= MAP ================= -->
    <section id="map-screen" class="screen overlay">
      <div class="map-modal glass-strong">
        <div class="map-head">
          <div>
            <div class="modal-kicker">WORLD ATLAS</div>
            <h2>世界地图</h2>
          </div>
          <div class="map-progress"><span>探索进度</span><b id="map-progress-text">0 / 18</b><div class="mp-bar"><i id="map-progress-bar"></i></div></div>
          <button class="close-btn" id="btn-map-close">×</button>
        </div>
        <div class="map-body">
          <div class="map-canvas-wrap">
            <canvas id="world-map-canvas" width="1024" height="1024"></canvas>
            <div class="map-scale">24 km × 24 km · 1 px ≈ 23.4 m</div>
          </div>
          <aside class="map-side">
            <div class="map-side-title">景观地点 <span>18</span></div>
            <div class="poi-list" id="poi-list"></div>
            <div class="map-detail" id="map-detail">
              <div class="md-empty">点击地图上的标记或列表，查看景观详情并设为导航目标。</div>
            </div>
            <div class="map-legend">
              <span><i class="dot found"></i>已发现</span>
              <span><i class="dot unknown"></i>未探索</span>
              <span><i class="dot target"></i>导航目标</span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- ================= AIRCRAFT SELECT ================= -->
    <section id="aircraft-screen" class="screen overlay">
      <div class="aircraft-modal glass-strong">
        <div class="modal-head">
          <div><div class="modal-kicker">HANGAR / 机库</div><h2>选择你的飞机</h2></div>
          <button class="close-btn" id="btn-aircraft-close">×</button>
        </div>
        <div class="aircraft-grid" id="aircraft-grid"></div>
        <div class="aircraft-note">三种机体拥有不同的极速、爬升与滚转特性。选择会立即应用到当前座驾。</div>
      </div>
    </section>

    <!-- ================= SETTINGS ================= -->
    <section id="settings-screen" class="screen overlay">
      <div class="settings-modal glass-strong">
        <div class="modal-head">
          <div><div class="modal-kicker">SYSTEM / 系统</div><h2>游戏设置</h2></div>
          <button class="close-btn" id="btn-settings-close">×</button>
        </div>
        <div class="settings-grid">
          <div class="set-group">
            <div class="set-label">画面质量 <small>目标 60 FPS</small></div>
            <div class="seg" id="seg-quality">
              <button data-q="0">低</button><button data-q="1">中</button><button data-q="2">高</button>
            </div>
            <div class="set-hint">低：更远的雾与更少植被 · 高：2048 阴影与完整植被</div>
          </div>
          <div class="set-group">
            <div class="set-label">天气 <small>实时影响天空与飞行</small></div>
            <div class="seg wrap" id="seg-weather">
              <button data-w="auto">自动</button><button data-w="clear">晴朗</button><button data-w="cloudy">多云</button>
              <button data-w="mist">薄雾</button><button data-w="rain">细雨</button><button data-w="storm">雷雨</button><button data-w="snow">飘雪</button>
            </div>
          </div>
          <div class="set-group">
            <div class="set-label">时间 <small id="time-value">08:20</small></div>
            <input type="range" id="time-range" min="0" max="24" step="0.05" value="8.5" />
            <label class="switch-row"><input type="checkbox" id="time-flow" checked /><span>昼夜自动流逝（1 秒 ≈ 1 分钟）</span></label>
          </div>
          <div class="set-group">
            <div class="set-label">音频</div>
            <div class="vol-row"><span>主音量</span><input type="range" id="vol-master" min="0" max="1" step="0.01" /><b id="vol-master-v">85%</b></div>
            <div class="vol-row"><span>音乐</span><input type="range" id="vol-music" min="0" max="1" step="0.01" /><b id="vol-music-v">62%</b></div>
            <div class="vol-row"><span>音效 / 环境</span><input type="range" id="vol-sfx" min="0" max="1" step="0.01" /><b id="vol-sfx-v">85%</b></div>
            <label class="switch-row"><input type="checkbox" id="mute-check" /><span>全部静音</span></label>
          </div>
          <div class="set-group wide">
            <div class="set-label">存档与教程</div>
            <div class="settings-buttons">
              <button class="ghost-btn" id="btn-reset-tutorial">重新显示操作教程</button>
              <button class="ghost-btn danger" id="btn-clear-save">清除探索存档</button>
            </div>
            <div class="set-hint">存档保存在浏览器 localStorage 中，不会上传到任何服务器。</div>
          </div>
        </div>
        <div class="settings-foot"><button class="solid-btn" id="btn-settings-done">完成</button></div>
      </div>
    </section>

    <!-- ================= FIELD GUIDE ================= -->
    <section id="guide-screen" class="screen overlay">
      <div class="guide-modal glass-strong">
        <div class="modal-head">
          <div><div class="modal-kicker">FIELD GUIDE / 探索图鉴</div><h2>天际图鉴</h2></div>
          <div class="guide-progress"><b id="guide-count">0 / 18</b><div class="gp-bar"><i id="guide-bar"></i></div></div>
          <button class="close-btn" id="btn-guide-close">×</button>
        </div>
        <div class="guide-grid" id="guide-grid"></div>
      </div>
    </section>

    <!-- ================= TUTORIAL ================= -->
    <section id="tutorial-screen" class="screen overlay">
      <div class="tutorial-modal glass-strong">
        <div class="modal-kicker">BEFORE YOU FLY</div>
        <h2>欢迎登机，飞行员</h2>
        <p class="tutorial-lead">你正停在风语飞行场的跑道上，机头朝北，远处就是霜脊雪山。跟着下面的步骤，完成你的第一次起飞。</p>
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
          <label class="switch-row"><input type="checkbox" id="tutorial-dont" /><span>下次不再显示</span></label>
          <button class="solid-btn" id="btn-tutorial-start">开始飞行</button>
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
    if (mb) mb.textContent = this.muted ? '✕' : '♪';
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
    set('hud-weather-icon', s.weatherIcon);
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
    if (arrow) arrow.textContent = s.targetName ? dirArrow(s.targetBearing) : '';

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
    c.clearRect(0, 0, W, H);
    c.save();
    c.beginPath();
    c.arc(cx, cy, R, 0, Math.PI * 2);
    c.clip();
    c.save();
    c.translate(cx, cy);
    c.rotate(-roll);
    const pxPerRad = 46;
    c.translate(0, pitch * pxPerRad);
    // sky
    const sky = c.createLinearGradient(0, -H, 0, 0);
    sky.addColorStop(0, '#2f6ea8'); sky.addColorStop(1, '#8ec4e8');
    c.fillStyle = sky;
    c.fillRect(-W, -H * 1.5, W * 2, H * 1.5);
    // ground
    const gr = c.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#7a5a3a'); gr.addColorStop(1, '#3b2c20');
    c.fillStyle = gr;
    c.fillRect(-W, 0, W * 2, H * 1.5);
    // horizon
    c.strokeStyle = 'rgba(255,255,255,0.9)';
    c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-W, 0); c.lineTo(W, 0); c.stroke();
    // pitch ladder
    c.font = '8px ui-monospace, monospace';
    c.textAlign = 'right';
    for (let d = -60; d <= 60; d += 10) {
      if (d === 0) continue;
      const y = -d * (Math.PI / 180) * pxPerRad;
      const w = d % 20 === 0 ? 26 : 14;
      c.strokeStyle = 'rgba(255,255,255,0.65)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(-w, y); c.lineTo(w, y);
      c.stroke();
      if (d % 20 === 0) {
        c.fillStyle = 'rgba(255,255,255,0.8)';
        c.fillText(String(Math.abs(d)), -w - 3, y + 3);
      }
    }
    c.restore();
    c.restore();
    // rim
    c.strokeStyle = 'rgba(255,190,110,0.5)';
    c.lineWidth = 1.5;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
    // aircraft symbol
    c.strokeStyle = '#ffc06a';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(cx - 22, cy); c.lineTo(cx - 8, cy); c.lineTo(cx - 4, cy + 5);
    c.moveTo(cx + 22, cy); c.lineTo(cx + 8, cy); c.lineTo(cx + 4, cy + 5);
    c.moveTo(cx, cy - 4); c.lineTo(cx, cy + 5);
    c.stroke();
    if (onGround) {
      c.fillStyle = 'rgba(255,190,110,0.9)';
      c.font = '9px ui-monospace, monospace';
      c.textAlign = 'center';
      c.fillText('GND', cx, cy + 28);
    }
  }

  private drawMinimap(s: HudState): void {
    const c = this.miniCtx;
    const W = this.minimap.width, H = this.minimap.height;
    c.clearRect(0, 0, W, H);
    c.save();
    c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 2, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#0a1524';
    c.fillRect(0, 0, W, H);
    const radiusM = 3200;
    const srcW = (radiusM * 2 / WORLD_SIZE) * this.mapImage.width;
    const sx = ((s.x + WORLD_HALF) / WORLD_SIZE) * this.mapImage.width - srcW / 2;
    const sy = ((s.z + WORLD_HALF) / WORLD_SIZE) * this.mapImage.height - srcW / 2;
    c.imageSmoothingEnabled = true;
    c.globalAlpha = 0.95;
    c.drawImage(this.mapImage, sx, sy, srcW, srcW, 0, 0, W, H);
    c.globalAlpha = 1;
    // subtle shade
    const vg = c.createRadialGradient(W / 2, H / 2, W * 0.22, W / 2, H / 2, W * 0.52);
    vg.addColorStop(0, 'rgba(4,10,18,0)');
    vg.addColorStop(1, 'rgba(4,10,18,0.55)');
    c.fillStyle = vg;
    c.fillRect(0, 0, W, H);
    const toMini = (wx: number, wz: number) => ({
      x: W / 2 + ((wx - s.x) / radiusM) * (W / 2),
      y: H / 2 + ((wz - s.z) / radiusM) * (H / 2),
    });
    // POIs
    for (const p of this.pois) {
      const d = Math.hypot(p.x - s.x, p.z - s.z);
      if (d > radiusM) continue;
      const pt = toMini(p.x, p.z);
      const known = this.lastFound ? this.lastFound.has(p.id) : true;
      c.beginPath();
      c.arc(pt.x, pt.y, p.id === s.targetId ? 4.6 : 3.2, 0, Math.PI * 2);
      c.fillStyle = p.id === s.targetId ? '#ffc06a' : known ? p.color : 'rgba(200,210,225,0.5)';
      c.fill();
      c.strokeStyle = 'rgba(4,10,18,0.8)';
      c.lineWidth = 1;
      c.stroke();
    }
    // target line
    if (s.targetId) {
      const target = this.pois.find((p) => p.id === s.targetId);
      if (target) {
        const pt = toMini(target.x, target.z);
        c.strokeStyle = 'rgba(255,190,110,0.8)';
        c.setLineDash([4, 4]);
        c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(pt.x, pt.y); c.stroke();
        c.setLineDash([]);
      }
    }
    // player arrow
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate((s.heading * Math.PI) / 180);
    c.fillStyle = '#ffc06a';
    c.strokeStyle = '#0b1725';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, -10); c.lineTo(7, 8); c.lineTo(0, 4); c.lineTo(-7, 8); c.closePath();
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
    const ic = this.root.querySelector('#db-icon'); if (ic) ic.textContent = p.icon;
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
    // dark ocean vignette + grid
    c.save();
    c.strokeStyle = 'rgba(220,235,255,0.08)';
    c.lineWidth = 1;
    for (let i = 1; i < 12; i++) {
      const p = (i / 12) * W;
      c.beginPath(); c.moveTo(p, 0); c.lineTo(p, H); c.stroke();
      c.beginPath(); c.moveTo(0, p); c.lineTo(W, p); c.stroke();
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
    c.translate(pl.x, pl.y);
    c.rotate((this.mapState.heading * Math.PI) / 180);
    c.fillStyle = '#ffc06a';
    c.strokeStyle = 'rgba(0,0,0,0.8)';
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -12); c.lineTo(8, 9); c.lineTo(0, 4); c.lineTo(-8, 9); c.closePath(); c.fill(); c.stroke();
    c.restore();
    c.font = '600 13px ui-sans-serif, system-ui';
    c.fillStyle = '#ffd8a0';
    c.textAlign = 'center';
    c.fillText('你在这里', pl.x, pl.y + 26);

    // POI markers
    for (const p of this.pois) {
      const pt = toMap(p.x, p.z);
      const found = this.mapState.discovered.has(p.id);
      const isTarget = p.id === this.mapState.targetId;
      const isSel = p.id === this.selectedMapPoi;
      this.mapHit.push({ id: p.id, sx: pt.x, sy: pt.y });
      if (isTarget) {
        c.beginPath(); c.arc(pt.x, pt.y, 22, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(255,190,110,0.9)'; c.lineWidth = 2; c.setLineDash([5, 4]); c.stroke(); c.setLineDash([]);
      }
      if (isSel) {
        c.beginPath(); c.arc(pt.x, pt.y, 17, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.5; c.stroke();
      }
      c.beginPath();
      c.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      c.fillStyle = found ? p.color : 'rgba(14,24,38,0.9)';
      c.fill();
      c.strokeStyle = found ? 'rgba(6,14,24,0.9)' : 'rgba(190,205,225,0.55)';
      c.lineWidth = 2;
      c.stroke();
      c.font = '600 12px ui-sans-serif, system-ui';
      c.textAlign = 'center';
      c.fillStyle = found ? 'rgba(255,255,255,0.92)' : 'rgba(190,205,225,0.65)';
      c.fillText(found ? p.icon : '?', pt.x, pt.y + 4.5);
      // label for target/selected only to avoid clutter
      if (isTarget || isSel) {
        c.font = '600 13px ui-sans-serif, system-ui';
        c.fillStyle = 'rgba(6,14,24,0.75)';
        const tw = c.measureText(p.name).width + 14;
        c.fillRect(pt.x - tw / 2, pt.y - 34, tw, 20);
        c.fillStyle = '#ffe0b2';
        c.fillText(p.name, pt.x, pt.y - 19);
      }
    }

    // region labels
    c.font = '600 12px ui-sans-serif, system-ui';
    c.fillStyle = 'rgba(230,240,255,0.35)';
    c.textAlign = 'left';
    const labels: Array<[string, number, number]> = [
      ['霜脊雪山', -1700, -5200], ['翡翠雨林', -7000, -900], ['风吟草原', -3000, 4700],
      ['新港城', -100, 4300], ['赤金沙海', 5200, -1800], ['苍穹大峡谷', 1300, 900],
      ['赤焰火山', 7600, 6100], ['琉璃海', 7600, 3000],
    ];
    for (const [name, wx, wz] of labels) {
      const pt = toMap(wx, wz);
      c.fillText(name, pt.x, pt.y);
    }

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
      return `<button class="poi-row ${found ? 'found' : ''} ${isTarget ? 'target' : ''} ${isSel ? 'sel' : ''}" data-poi="${p.id}">
        <span class="pr-ico" style="color:${found ? p.color : '#93a3b8'}">${found ? p.icon : '?'}</span>
        <span class="pr-body"><b>${found ? p.name : '未探索区域'}</b><small>${p.region} · ${found ? p.category : '接近以发现'} · ${fmtDist(d)}</small></span>
        ${isTarget ? '<span class="pr-target">◆</span>' : ''}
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
    el.innerHTML = `
      <div class="md-head"><span class="md-ico" style="color:${p.color}">${found ? p.icon : '?'}</span>
        <div><div class="md-cat">${p.category} · ${p.region}</div><h3>${found ? p.name : '未探索区域'}</h3></div></div>
      <p class="md-desc">${found ? p.desc : '这里还藏在未知之中。驾驶飞机接近该区域即可自动发现，并解锁完整的景观介绍。'}</p>
      <div class="md-meta"><span>直线距离</span><b>${fmtDist(d)}</b><span>方向</span><b>${dirArrow(Math.atan2(p.x - this.mapState.x, -(p.z - this.mapState.z)) * 180 / Math.PI)}</b></div>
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
      if (!isFound) {
        return `<div class="guide-card locked">
          <div class="gc-no">${String(i + 1).padStart(2, '0')}</div>
          <div class="gc-ico">?</div>
          <div class="gc-name">未探索区域</div>
          <div class="gc-region">${p.region}</div>
          <div class="gc-desc">驾驶飞机接近该区域以解锁景观档案。</div>
          <div class="gc-meta"><span>${fmtDist(d)}</span><span>${dirArrow(Math.atan2(p.x - st.x, -(p.z - st.z)) * 180 / Math.PI)}</span></div>
        </div>`;
      }
      const when = new Date(ts);
      const dateStr = `${when.getMonth() + 1}月${when.getDate()}日 ${String(when.getHours()).padStart(2, '0')}:${String(when.getMinutes()).padStart(2, '0')}`;
      return `<div class="guide-card found" style="--poi-color:${p.color}">
        <div class="gc-no">${String(i + 1).padStart(2, '0')}</div>
        <div class="gc-ico" style="color:${p.color}">${p.icon}</div>
        <div class="gc-name">${p.name}</div>
        <div class="gc-region">${p.region} · ${p.category}</div>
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
    this.renderAircraft();
  }

  private renderAircraft(): void {
    const grid = this.root.querySelector('#aircraft-grid')!;
    grid.innerHTML = this.presets.map((p) => {
      const active = p.id === this.activeAircraft;
      const stat = (label: string, v: number, max: number) => `
        <div class="ac-stat"><span>${label}</span><div class="ac-bar"><i style="width:${Math.round((v / max) * 100)}%"></i></div></div>`;
      return `<div class="ac-card ${active ? 'active' : ''}" data-id="${p.id}">
        <div class="ac-head"><div><div class="ac-sub">${p.subtitle}</div><h3>${p.name}</h3></div><div class="ac-badge">${active ? '当前座驾' : '可选'}</div></div>
        <div class="ac-preview" style="background:linear-gradient(160deg, ${p.secondary}22, transparent 55%)">${planeSVG(p)}</div>
        <p class="ac-desc">${p.desc}</p>
        <div class="ac-stats">
          ${stat('极速', p.maxSpeed, 105)}
          ${stat('巡航', p.cruiseSpeed, 80)}
          ${stat('爬升', p.climbRate, 1.2)}
          ${stat('滚转', p.rollRate, 2)}
        </div>
        <div class="ac-specs"><span>失速 <b>${p.stallSpeed} m/s</b></span><span>加力 <b>${p.boostSpeed} m/s</b></span></div>
        <button class="ac-select ${active ? 'active' : ''}" data-id="${p.id}">${active ? '已选择' : '选择此机型'}</button>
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

  setWeatherLabel(name: string, icon: string): void {
    const el = this.root.querySelector('#hud-weather'); if (el) el.textContent = name;
    const ic = this.root.querySelector('#hud-weather-icon'); if (ic) ic.textContent = icon;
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
