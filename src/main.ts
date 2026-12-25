import * as THREE from 'three';
import './style.css';
import {
  AIRPORT, AIRCRAFT_PRESETS, BIOME_LABELS, CITY, POIS, WORLD_HALF, WORLD_SIZE,
  type AircraftPreset, type PoiDef,
} from './world/config';
import { clamp, smoothstep } from './world/noise';
import {
  dominantBiome, getRegionName, heightAt, isInCityBounds,
} from './world/terrain';
import { buildWorldData } from './world/WorldData';
import { renderWorldMap } from './world/MapRenderer';
import { ChunkManager } from './world/Chunks';
import { WorldFeatures } from './world/Features';
import {
  createCloudNoiseTexture, createCloudPuffTexture, createDetailTexture, createGlowTexture, createMistTexture,
} from './rendering/textures';
import { SkySystem, computeCelestial, type Environment } from './rendering/Sky';
import { CloudSystem } from './rendering/Clouds';
import { WaterSystem } from './rendering/Water';
import { PrecipitationFX } from './rendering/WeatherFX';
import {
  WeatherSystem, WEATHER_DEFS, WEATHER_ORDER, type WeatherType, type WeatherValues,
} from './systems/Weather';
import { AircraftModel, renderAircraftThumbnails } from './aircraft/AircraftModel';
import { FlightModel, EMPTY_INPUT, groundSurfaceAt, type FlightInput, type FlightSave } from './aircraft/FlightModel';
import { CameraRig, cameraModeLabel } from './camera/CameraRig';
import { AudioEngine, type AudioFlightData } from './audio/AudioEngine';
import {
  UI, formatHour, phaseKeyFromHour, phaseName,
  type HudState, type MapOpenState, type MenuInfo, type UISettings, type UIHandlers, type MapContext,
} from './ui/UI';

// ============================================================================
// Persistence shapes
// ============================================================================

interface StoredSettings {
  quality: number;
  master: number;
  music: number;
  sfx: number;
  weather: WeatherType | 'auto';
  timeFlow: boolean;
  hour: number;
  muted: boolean;
  tutorialSeen: boolean;
  aircraftId: string;
}

interface SaveStats {
  flights: number;
  totalTime: number;
}

interface SaveData {
  version: number;
  flight: FlightSave;
  aircraftId: string;
  discovered: Record<string, number>;
  targetId: string | null;
  hour: number;
  weatherType: WeatherType;
  weatherAuto: boolean;
  stats: SaveStats;
}

type Phase = 'menu' | 'playing';
type Modal = null | 'tutorial' | 'pause' | 'map' | 'aircraft' | 'settings' | 'guide';
type ReturnModal = null | 'pause';

const SETTINGS_KEY = 'skybound.settings.v1';
const SAVE_KEY = 'skybound.save.v1';
const WORLD_SIZE_PX = 512;
const MAP_SIZE_PX = 1024;

const DEFAULT_SETTINGS: StoredSettings = {
  quality: 2,
  master: 0.85,
  music: 0.62,
  sfx: 0.85,
  weather: 'auto',
  timeFlow: true,
  hour: 8.2,
  muted: false,
  tutorialSeen: false,
  aircraftId: AIRCRAFT_PRESETS[0].id,
};

const PIXEL_RATIO_CAPS = [0.85, 1.05, 1.5];
const QUALITY_LABELS = ['低', '中', '高'];

function isWeatherType(v: unknown): v is WeatherType {
  return typeof v === 'string' && (WEATHER_ORDER as string[]).includes(v);
}

function isFiniteNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

function loadSettings(): StoredSettings {
  const out: StoredSettings = { ...DEFAULT_SETTINGS };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return out;
    const s = JSON.parse(raw) as Partial<StoredSettings>;
    if (isFiniteNum(s.quality)) out.quality = clamp(Math.round(s.quality), 0, 2);
    if (isFiniteNum(s.master)) out.master = clamp(s.master, 0, 1);
    if (isFiniteNum(s.music)) out.music = clamp(s.music, 0, 1);
    if (isFiniteNum(s.sfx)) out.sfx = clamp(s.sfx, 0, 1);
    if (s.weather === 'auto' || isWeatherType(s.weather)) out.weather = s.weather;
    if (typeof s.timeFlow === 'boolean') out.timeFlow = s.timeFlow;
    if (isFiniteNum(s.hour)) out.hour = ((s.hour % 24) + 24) % 24;
    if (typeof s.muted === 'boolean') out.muted = s.muted;
    if (typeof s.tutorialSeen === 'boolean') out.tutorialSeen = s.tutorialSeen;
    if (typeof s.aircraftId === 'string' && AIRCRAFT_PRESETS.some((p) => p.id === s.aircraftId)) {
      out.aircraftId = s.aircraftId;
    }
  } catch {
    /* corrupted settings — fall back to defaults */
  }
  return out;
}

function loadSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Partial<SaveData>;
    if (!s || typeof s !== 'object' || !s.flight || typeof s.flight !== 'object') return null;
    const f = s.flight as Partial<FlightSave>;
    if (![f.x, f.y, f.z, f.yaw].every(isFiniteNum)) return null;
    const discovered: Record<string, number> = {};
    if (s.discovered && typeof s.discovered === 'object') {
      for (const p of POIS) {
        const ts = (s.discovered as Record<string, unknown>)[p.id];
        if (isFiniteNum(ts)) discovered[p.id] = ts;
      }
    }
    const weatherType: WeatherType = isWeatherType(s.weatherType) ? s.weatherType : 'clear';
    const aircraftId = typeof s.aircraftId === 'string' && AIRCRAFT_PRESETS.some((p) => p.id === s.aircraftId)
      ? s.aircraftId
      : DEFAULT_SETTINGS.aircraftId;
    const targetId = typeof s.targetId === 'string' && POIS.some((p) => p.id === s.targetId) ? s.targetId : null;
    const stats: SaveStats = {
      flights: isFiniteNum(s.stats?.flights) ? Math.max(0, Math.floor(s.stats!.flights)) : 0,
      totalTime: isFiniteNum(s.stats?.totalTime) ? Math.max(0, s.stats!.totalTime) : 0,
    };
    return {
      version: 1,
      flight: {
        x: f.x!, y: f.y!, z: f.z!, yaw: f.yaw!,
        pitch: isFiniteNum(f.pitch) ? clamp(f.pitch, -1.02, 1.02) : 0,
        roll: isFiniteNum(f.roll) ? clamp(f.roll, -1.22, 1.22) : 0,
        speed: isFiniteNum(f.speed) ? clamp(f.speed, 0, 180) : 0,
        throttle: isFiniteNum(f.throttle) ? clamp(f.throttle, 0, 1) : 0,
        boostEnergy: isFiniteNum(f.boostEnergy) ? clamp(f.boostEnergy, 0.05, 1) : 1,
        onGround: !!f.onGround,
      },
      aircraftId,
      discovered,
      targetId,
      hour: isFiniteNum(s.hour) ? ((s.hour % 24) + 24) % 24 : 8.2,
      weatherType,
      weatherAuto: !!s.weatherAuto,
      stats,
    };
  } catch {
    return null;
  }
}

function formatDuration(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m >= 60) {
    const h = Math.floor(m / 60);
    return `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function formatDist(m: number): string {
  if (!Number.isFinite(m)) return '—';
  if (m >= 1000) return `${(m / 1000).toFixed(m >= 10000 ? 1 : 2)} km`;
  return `${Math.round(m)} m`;
}

// ============================================================================
// Boot
// ============================================================================

async function boot(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  const uiRoot = document.getElementById('ui-root');
  const loadingScreen = document.getElementById('loading-screen');
  const loadingBar = document.getElementById('loading-progress') as HTMLElement | null;
  const loadingStatus = document.getElementById('loading-status');
  if (!canvas || !uiRoot) throw new Error('页面缺少必要的画布或 UI 容器');

  // requestAnimationFrame can be suspended in embedded / occluded webviews even while the page
  // reports itself visible. Fall back to a short timer so the game still boots and animates there.
  const rafFrame = (cb: (now: number) => void): void => {
    let done = false;
    let timer = 0;
    let id = 0;
    const run = (now: number) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      window.cancelAnimationFrame(id);
      cb(now);
    };
    id = window.requestAnimationFrame(run);
    timer = window.setTimeout(() => run(performance.now()), 34);
  };
  const nextFrame = () => new Promise<void>((resolve) => {
    rafFrame(() => resolve());
  });
  const setProgress = (p: number, text: string) => {
    if (loadingBar) loadingBar.style.width = `${Math.round(clamp(p, 0, 1) * 100)}%`;
    if (loadingStatus) loadingStatus.textContent = text;
  };

  // ------------------------------------------------------------------ renderer
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
  } catch (err) {
    setProgress(1, '当前浏览器无法初始化 WebGL，请启用硬件加速或更换 Chrome / Edge / Firefox 最新版。');
    throw err;
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / Math.max(1, window.innerHeight), 0.45, 36000);
  camera.position.set(AIRPORT.x + 24, AIRPORT.elev + 8, AIRPORT.startZ + 18);

  // -------------------------------------------------------------------- state
  const settings = loadSettings();
  const savedInit = loadSave();
  let saved: SaveData | null = savedInit;

  let aircraftId = settings.aircraftId;
  if (savedInit && !localStorage.getItem(SETTINGS_KEY)) aircraftId = savedInit.aircraftId;
  let preset: AircraftPreset = AIRCRAFT_PRESETS.find((p) => p.id === aircraftId) ?? AIRCRAFT_PRESETS[0];
  aircraftId = preset.id;
  settings.aircraftId = aircraftId;

  let currentHour = clamp(savedInit?.hour ?? settings.hour, 0, 23.999);
  let phase: Phase = 'menu';
  let modal: Modal = null;
  let returnModal: ReturnModal = null;
  let mapContext: MapContext = 'menu';
  let aircraftContext: MapContext = 'menu';
  let settingsContext: MapContext = 'menu';

  let discovered = new Map<string, number>();
  if (savedInit && phase === 'menu') {
    // Discoveries belong to the save; start-new-flight keeps them, continue restores them.
    for (const [id, ts] of Object.entries(savedInit.discovered)) discovered.set(id, ts);
  }
  let targetId: string | null = savedInit?.targetId ?? null;
  let stats: SaveStats = {
    flights: savedInit?.stats.flights ?? 0,
    totalTime: savedInit?.stats.totalTime ?? 0,
  };
  let hasFlightSession = false;
  let sessionSeconds = 0;
  let targetNearNotified = false;
  let hudAccum = 0;

  const keys = new Set<string>();
  let ui!: UI;
  let pois: PoiDef[] = POIS.map((p) => ({ ...p }));

  // ------------------------------------------------------------------- world
  setProgress(0.06, '正在生成 24 × 24 公里连续地形…');
  await nextFrame();

  const worldData = buildWorldData(WORLD_SIZE_PX);
  setProgress(0.34, '正在绘制世界地图与地貌阴影…');
  await nextFrame();

  const mapImage = renderWorldMap(worldData, MAP_SIZE_PX);
  setProgress(0.44, '正在调制大气、云层与海面…');
  await nextFrame();

  const detailTex = createDetailTexture(256);
  const cloudTex = createCloudNoiseTexture(256);
  const puffTex = createCloudPuffTexture(256, 7);
  const glowTex = createGlowTexture(128, 0.15);
  const mistTex = createMistTexture(128, 4);

  const sky = new SkySystem(scene);
  const clouds = new CloudSystem(scene, cloudTex, puffTex);
  const water = new WaterSystem(scene, detailTex, worldData.texture);
  const precip = new PrecipitationFX(scene);
  const chunks = new ChunkManager(scene, detailTex, settings.quality);
  const features = new WorldFeatures(scene, water, detailTex, glowTex, mistTex, settings.quality);
  pois = features.pois;

  const model = new AircraftModel(glowTex);
  scene.add(model.group);
  model.applyPreset(preset);

  const weather = new WeatherSystem();
  const flight = new FlightModel();
  flight.resetOnRunway();
  const rig = new CameraRig(camera);
  rig.attach(canvas);
  const audio = new AudioEngine();
  audio.setVolumes(settings.master, settings.music, settings.sfx);
  audio.setMuted(settings.muted);

  // ------------------------------------------------------------------ helpers
  function blurActive(): void {
    const ae = document.activeElement as HTMLElement | null;
    if (ae && ae !== document.body && typeof ae.blur === 'function') ae.blur();
  }

  function ensureAudio(): void {
    void audio.init().then(() => {
      audio.setVolumes(settings.master, settings.music, settings.sfx);
      audio.setMuted(settings.muted);
    }).catch(() => undefined);
  }

  function getUISettings(): UISettings {
    return {
      quality: settings.quality,
      master: settings.master,
      music: settings.music,
      sfx: settings.sfx,
      weather: settings.weather,
      timeFlow: settings.timeFlow,
      hour: currentHour,
    };
  }

  function persistSettings(): void {
    settings.hour = currentHour;
    settings.aircraftId = aircraftId;
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      /* storage can be unavailable in private mode */
    }
  }

  function buildMenuInfo(): MenuInfo {
    return {
      saveExists: !!saved,
      aircraftName: preset.name,
      hour: formatHour(currentHour),
      weather: WEATHER_DEFS[weather.type].name,
      weatherType: weather.type,
      phaseKey: phaseKeyFromHour(currentHour),
      discovered: discovered.size,
      total: pois.length,
      flights: stats.flights,
    };
  }

  function refreshMenuInfo(): void {
    if (ui) ui.setMenuInfo(buildMenuInfo());
  }

  function setWeatherImmediate(w: WeatherType): void {
    weather.setWeather(w);
    const d = WEATHER_DEFS[w];
    const v: WeatherValues = weather.values;
    v.coverage = d.coverage;
    v.overcast = d.overcast;
    v.fogMul = d.fogMul;
    v.rain = d.rain;
    v.snow = d.snow;
    v.thunder = d.thunder;
    v.wind = d.wind;
    v.sunDim = d.sunDim;
    v.waveFoam = d.waveFoam;
    weather.flash = 0;
    weather.intensity = clamp(d.rain + d.snow + d.overcast * 0.4, 0, 1.4);
  }

  function buildSaveData(): SaveData {
    return {
      version: 1,
      flight: flight.serialize(),
      aircraftId,
      discovered: Object.fromEntries(discovered.entries()),
      targetId,
      hour: currentHour,
      weatherType: weather.type,
      weatherAuto: weather.auto,
      stats: { flights: stats.flights, totalTime: stats.totalTime },
    };
  }

  function saveGame(): void {
    if (!hasFlightSession) return;
    const data = buildSaveData();
    saved = data;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
      /* ignore quota / disabled storage */
    }
    persistSettings();
  }

  function syncModelTransform(): void {
    model.group.position.copy(flight.pos);
    model.group.rotation.set(flight.pitch, flight.yaw, -flight.roll, 'YXZ');
    model.group.updateMatrixWorld(true);
  }

  function applyQuality(qRaw: number, announce = false): void {
    const q = clamp(Math.round(qRaw), 0, 2);
    settings.quality = q;
    const ratio = Math.min(window.devicePixelRatio || 1, PIXEL_RATIO_CAPS[q]);
    renderer.setPixelRatio(ratio);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    sky.configureQuality(q);
    chunks.applyQuality(q);
    features.setQuality(q);
    if (ui) {
      ui.setQuality(q);
      if (announce) {
        ui.toast(`画质已调整为「${QUALITY_LABELS[q]}」`, q === 0 ? '更远雾气 · 更少植被' : q === 1 ? '均衡画质 · 目标 60 FPS' : '2048 阴影 · 完整植被', 2000);
      }
    }
  }

  function updateHudState(): void {
    const x = flight.pos.x, z = flight.pos.z;
    const biomeId = dominantBiome(x, z);
    const target = targetId ? pois.find((p) => p.id === targetId) ?? null : null;
    const tDist = target ? Math.hypot(target.x - x, target.z - z) : 0;
    let tBearing = 0;
    if (target) {
      tBearing = ((Math.atan2(target.x - x, -(target.z - z)) * 180) / Math.PI + 360) % 360;
    }
    const wdef = WEATHER_DEFS[weather.type];
    const s: HudState = {
      region: getRegionName(x, z),
      biome: BIOME_LABELS[biomeId],
      time: formatHour(currentHour),
      phase: phaseName(currentHour),
      weatherName: wdef.name,
      weatherIcon: wdef.icon,
      weatherType: weather.type,
      phaseKey: phaseKeyFromHour(currentHour),
      speed: flight.speed * 3.6,
      altitudeMSL: flight.altitudeMSL,
      altitudeAGL: flight.altitudeAGL,
      vspeed: flight.vspeed,
      throttle: flight.throttle,
      boost: flight.boostEnergy,
      boostActive: flight.boostActive,
      heading: flight.heading,
      headingLabel: flight.headingLabel(),
      pitch: flight.pitch,
      roll: flight.roll,
      gForce: flight.gForce,
      stall: flight.stall,
      onGround: flight.onGround,
      braking: flight.braking,
      x, z,
      cameraLabel: cameraModeLabel(rig.mode),
      discovered: discovered.size,
      total: pois.length,
      boundaryWarning: flight.boundaryWarning,
      targetId,
      targetName: target?.name ?? null,
      targetDistance: tDist,
      targetBearing: tBearing,
      targetFound: target ? discovered.has(target.id) : false,
      fps,
    };
    ui.updateHUD(s);
  }

  // ------------------------------------------------------------------ actions
  function showPauseInternal(): void {
    modal = 'pause';
    returnModal = null;
    rig.enabled = false;
    keys.clear();
    blurActive();
    ui.toggleHelp(false);
    ui.setWaypointMarker(0, 0, false, '', 0);
    ui.openPause({
      discovered: discovered.size,
      total: pois.length,
      time: formatDuration(sessionSeconds),
      alt: flight.altitudeMSL,
    });
  }

  function openPause(): void {
    if (phase !== 'playing' || modal !== null) return;
    saveGame();
    showPauseInternal();
    audio.click();
  }

  function resumeFromPause(): void {
    if (modal !== 'pause') return;
    ui.closePause();
    modal = null;
    returnModal = null;
    rig.enabled = true;
    keys.clear();
    blurActive();
    audio.click();
  }

  function prepFlightUi(): void {
    ui.closePause();
    ui.closeMap();
    ui.closeAircraft();
    ui.closeSettings();
    ui.closeGuide();
    ui.hideTutorial();
    ui.hideMenu();
    ui.setCrash(false);
    ui.setWaypointMarker(0, 0, false, '', 0);
    ui.toggleHelp(false);
    ui.showHUD();
    document.body.classList.add('in-flight');
    ui.setFoundSet(discovered);
    ui.setSettings(getUISettings());
    keys.clear();
    blurActive();
    targetNearNotified = false;
    hudAccum = 0;
    returnModal = null;
    phase = 'playing';
  }

  function startNewFlight(): void {
    ensureAudio();
    if (phase === 'playing' && modal !== null) {
      // Allow starting over from menu overlays only.
      if (phase === 'playing') return;
    }
    hasFlightSession = true;
    flight.resetOnRunway();
    currentHour = 8.3;
    settings.hour = currentHour;
    sessionSeconds = 0;
    stats.flights += 1;
    if (settings.weather === 'auto') {
      setWeatherImmediate('clear');
      weather.setAuto(true);
    } else {
      setWeatherImmediate(settings.weather);
      weather.setAuto(false);
    }
    prepFlightUi();
    syncModelTransform();
    rig.snap(flight, model);
    modal = settings.tutorialSeen ? null : 'tutorial';
    if (modal === 'tutorial') ui.showTutorial();
    rig.enabled = modal === null;
    if (modal === null) {
      checkExploration();
      ui.toast('准备起飞', '按住 W 推满动力，速度超过 120 km/h 后按 ↑ 抬头');
    }
    persistSettings();
    saveGame();
    audio.click();
  }

  function continueFlight(): void {
    ensureAudio();
    if (!saved) return;
    const s = saved;

    // Aircraft selection: settings is authoritative, fall back to the save.
    const aid = AIRCRAFT_PRESETS.some((p) => p.id === settings.aircraftId)
      ? settings.aircraftId
      : s.aircraftId;
    preset = AIRCRAFT_PRESETS.find((p) => p.id === aid) ?? AIRCRAFT_PRESETS[0];
    aircraftId = preset.id;
    settings.aircraftId = aircraftId;
    model.applyPreset(preset);

    // Atlas + target
    discovered = new Map<string, number>();
    for (const [id, ts] of Object.entries(s.discovered)) {
      if (pois.some((p) => p.id === id) && isFiniteNum(ts)) discovered.set(id, ts);
    }
    targetId = s.targetId && pois.some((p) => p.id === s.targetId) ? s.targetId : null;
    stats = {
      flights: Math.max(0, Math.floor(s.stats.flights || 0)),
      totalTime: Math.max(0, s.stats.totalTime || 0),
    };
    sessionSeconds = 0;

    flight.restore(s.flight);
    currentHour = clamp(s.hour ?? settings.hour, 0, 23.999);
    setWeatherImmediate(s.weatherType);
    if (s.weatherAuto) {
      weather.setAuto(true);
      settings.weather = 'auto';
    } else {
      weather.setAuto(false);
      settings.weather = s.weatherType;
    }
    hasFlightSession = true;

    // If the saved flight is far from the menu airfield, stream chunks around it immediately.
    if (Math.hypot(flight.pos.x - AIRPORT.x, flight.pos.z - AIRPORT.z) > 3200) {
      chunks.prime(flight.pos.x, flight.pos.z);
    }

    prepFlightUi();
    syncModelTransform();
    rig.snap(flight, model);
    modal = null;
    returnModal = null;
    rig.enabled = true;
    checkExploration();
    persistSettings();
    saveGame();
    audio.click();
    ui.toast('欢迎回来，飞行员', `${preset.name} · 已发现 ${discovered.size}/${pois.length} 处景观`, 2800);
  }

  function openMapOverlay(context: MapContext): void {
    ensureAudio();
    if (context === 'game') {
      if (phase !== 'playing') return;
      if (modal === 'pause') {
        returnModal = 'pause';
        ui.closePause();
      } else if (modal === null) {
        returnModal = null;
      } else {
        return;
      }
    } else {
      if (phase !== 'menu' || modal !== null) return;
      returnModal = null;
    }
    mapContext = context;
    modal = 'map';
    rig.enabled = false;
    keys.clear();
    blurActive();
    const state: MapOpenState = {
      context,
      x: flight.pos.x,
      z: flight.pos.z,
      heading: flight.heading,
      discovered: new Set(discovered.keys()),
      targetId,
    };
    ui.openMap(state);
    audio.click();
  }

  function closeMapOverlay(): void {
    if (modal !== 'map') {
      ui.closeMap();
      return;
    }
    ui.closeMap();
    if (mapContext === 'game') {
      if (returnModal === 'pause') {
        showPauseInternal();
      } else {
        modal = null;
        returnModal = null;
        rig.enabled = true;
        keys.clear();
        blurActive();
      }
    } else {
      modal = null;
      returnModal = null;
      refreshMenuInfo();
    }
    audio.click();
  }

  function openAircraftOverlay(context: MapContext): void {
    ensureAudio();
    if (context === 'game') {
      if (phase !== 'playing') return;
      if (modal === 'pause') {
        returnModal = 'pause';
        ui.closePause();
      } else if (modal === null) {
        returnModal = null;
      } else {
        return;
      }
    } else {
      if (phase !== 'menu' || modal !== null) return;
      returnModal = null;
    }
    aircraftContext = context;
    modal = 'aircraft';
    rig.enabled = false;
    keys.clear();
    blurActive();
    ui.openAircraft(context, aircraftId);
    audio.click();
  }

  function closeAircraftOverlay(): void {
    if (modal !== 'aircraft') {
      ui.closeAircraft();
      return;
    }
    ui.closeAircraft();
    if (aircraftContext === 'game') {
      if (returnModal === 'pause') {
        showPauseInternal();
      } else {
        modal = null;
        returnModal = null;
        rig.enabled = true;
        keys.clear();
        blurActive();
      }
    } else {
      modal = null;
      returnModal = null;
      refreshMenuInfo();
    }
    audio.click();
  }

  function openSettingsOverlay(context: MapContext): void {
    ensureAudio();
    if (context === 'game') {
      if (phase !== 'playing') return;
      if (modal === 'pause') {
        returnModal = 'pause';
        ui.closePause();
      } else if (modal === null) {
        returnModal = null;
      } else {
        return;
      }
    } else {
      if (phase !== 'menu' || modal !== null) return;
      returnModal = null;
    }
    settingsContext = context;
    modal = 'settings';
    rig.enabled = false;
    keys.clear();
    blurActive();
    ui.openSettings(context, getUISettings());
    audio.click();
  }

  function closeSettingsOverlay(): void {
    if (modal !== 'settings') {
      ui.closeSettings();
      return;
    }
    persistSettings();
    ui.closeSettings();
    if (settingsContext === 'game') {
      if (returnModal === 'pause') {
        showPauseInternal();
      } else {
        modal = null;
        returnModal = null;
        rig.enabled = true;
        keys.clear();
        blurActive();
      }
    } else {
      modal = null;
      returnModal = null;
      refreshMenuInfo();
    }
    audio.click();
  }

  function openGuideOverlay(): void {
    if (phase !== 'playing') return;
    if (modal === 'pause') {
      returnModal = 'pause';
      ui.closePause();
    } else if (modal === null) {
      returnModal = null;
    } else {
      return;
    }
    modal = 'guide';
    rig.enabled = false;
    keys.clear();
    blurActive();
    ui.openGuide({ x: flight.pos.x, z: flight.pos.z, discovered: new Map(discovered) });
    audio.click();
  }

  function closeGuideOverlay(): void {
    if (modal !== 'guide') {
      ui.closeGuide();
      return;
    }
    ui.closeGuide();
    if (returnModal === 'pause') {
      showPauseInternal();
    } else {
      modal = null;
      returnModal = null;
      rig.enabled = true;
      keys.clear();
      blurActive();
    }
    audio.click();
  }

  function tutorialDone(dontShowAgain: boolean): void {
    settings.tutorialSeen = dontShowAgain;
    ui.hideTutorial();
    if (modal === 'tutorial') {
      modal = null;
      rig.enabled = true;
      keys.clear();
      blurActive();
      checkExploration();
      ui.toast('准备起飞', '按住 W 推满动力，速度超过 120 km/h 后按 ↑ 抬头', 3600);
    }
    persistSettings();
    saveGame();
    audio.click();
  }

  function restartFlight(): void {
    if (phase !== 'playing') return;
    flight.resetOnRunway();
    flight.crashed = false;
    currentHour = 8.3;
    settings.hour = currentHour;
    sessionSeconds = 0;
    stats.flights += 1;
    targetNearNotified = false;
    ui.setCrash(false);
    ui.closePause();
    if (settings.weather === 'auto') {
      setWeatherImmediate('clear');
      weather.setAuto(true);
    } else {
      setWeatherImmediate(settings.weather);
      weather.setAuto(false);
    }
    syncModelTransform();
    rig.snap(flight, model);
    modal = null;
    returnModal = null;
    rig.enabled = true;
    keys.clear();
    blurActive();
    checkExploration();
    saveGame();
    ui.toast('已重新开始', '返回风语飞行场 · 调好动力再次出发', 2600);
    audio.click();
  }

  function returnToMenu(): void {
    saveGame();
    ui.closePause();
    ui.closeMap();
    ui.closeAircraft();
    ui.closeSettings();
    ui.closeGuide();
    ui.hideTutorial();
    ui.setCrash(false);
    ui.hideHUD();
    ui.setWaypointMarker(0, 0, false, '', 0);
    ui.toggleHelp(false);
    document.body.classList.remove('in-flight');
    phase = 'menu';
    modal = null;
    returnModal = null;
    rig.enabled = false;
    weather.setAuto(false);
    flight.resetOnRunway();
    flight.crashed = false;
    syncModelTransform();
    rig.resetCinematic();
    keys.clear();
    blurActive();
    ui.setFoundSet(discovered);
    refreshMenuInfo();
    ui.showMenu(buildMenuInfo());
    persistSettings();
    audio.click();
  }

  function resetSaveData(): void {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      /* ignore */
    }
    saved = null;
    discovered = new Map();
    targetId = null;
    stats = { flights: 0, totalTime: 0 };
    sessionSeconds = 0;
    targetNearNotified = false;
    currentHour = 8.3;
    settings.hour = currentHour;
    settings.weather = 'auto';
    setWeatherImmediate('clear');
    weather.setAuto(false);
    flight.crashed = false;
    flight.resetOnRunway();
    syncModelTransform();
    rig.snap(flight, model);
    rig.enabled = phase === 'playing' && modal === null;
    ui.setFoundSet(discovered);
    ui.setSettings(getUISettings());
    ui.setMapTarget(null);
    ui.setCrash(false);
    if (phase === 'playing') {
      // The running session is now a fresh log; discarding returns to the menu start.
      hasFlightSession = true;
      if (modal === 'settings' || modal === 'guide' || modal === 'aircraft') {
        // stay inside the open modal; pause screen will refresh when it returns
      }
      if (modal === 'pause') showPauseInternal();
    } else {
      hasFlightSession = false;
    }
    persistSettings();
    refreshMenuInfo();
    ui.toast('存档已清除', '探索图鉴与飞行进度已重置', 2600);
    audio.click();
  }

  function setTargetFromMap(id: string | null): void {
    if (id && !pois.some((p) => p.id === id)) id = null;
    targetId = id;
    targetNearNotified = false;
    ui.setMapTarget(id);
    ui.setFoundSet(discovered);
    if (phase === 'playing' && hasFlightSession) {
      saveGame();
    } else if (saved) {
      // Selecting a destination from the menu map updates the stored last flight too.
      saved.targetId = id;
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(saved));
      } catch {
        /* ignore */
      }
    }
    audio.click();
  }

  function checkExploration(): void {
    let foundNew = false;
    for (const p of pois) {
      if (discovered.has(p.id)) continue;
      const d = Math.hypot(p.x - flight.pos.x, p.z - flight.pos.z);
      if (d < p.radius) {
        discovered.set(p.id, Date.now());
        foundNew = true;
        audio.discover();
        ui.discoverBanner(p);
        refreshMenuInfo();
      }
    }
    if (foundNew) {
      ui.setFoundSet(discovered);
      saveGame();
    }
    // Soft arrival callout for an already-known target.
    if (targetId) {
      const t = pois.find((p) => p.id === targetId);
      if (t) {
        const d = Math.hypot(t.x - flight.pos.x, t.z - flight.pos.z);
        if (d < 300 && discovered.has(t.id)) {
          if (!targetNearNotified) {
            targetNearNotified = true;
            ui.toast('已抵达导航目标', t.name, 2400);
          }
        } else if (d > 700) {
          targetNearNotified = false;
        }
      }
    }
  }

  function toggleCamera(): void {
    if (phase !== 'playing' || modal !== null) return;
    const next = rig.cycle(model);
    blurActive();
    keys.clear();
    audio.click();
    ui.toast('视角切换', next === 'orbit' ? '自由观景 · 拖动旋转 / 滚轮缩放' : cameraModeLabel(next), 1700);
    if (phase === 'playing') updateHudState();
  }

  function toggleCockpit(): void {
    if (phase !== 'playing' || modal !== null) return;
    const next = rig.toggleCockpit(model);
    blurActive();
    keys.clear();
    audio.click();
    ui.toast('视角切换', cameraModeLabel(next), 1500);
  }

  function readInput(): FlightInput {
    if (flight.crashed) return EMPTY_INPUT;
    return {
      throttleUp: keys.has('KeyW'),
      throttleDown: keys.has('KeyS'),
      pitchUp: keys.has('ArrowUp'),
      pitchDown: keys.has('ArrowDown'),
      rollLeft: keys.has('KeyA'),
      rollRight: keys.has('KeyD'),
      yawLeft: keys.has('ArrowLeft'),
      yawRight: keys.has('ArrowRight'),
      boost: keys.has('ShiftLeft') || keys.has('ShiftRight'),
      brake: keys.has('Space'),
    };
  }

  // ------------------------------------------------------------------ UI wiring
  const handlers: UIHandlers = {
    onStart: startNewFlight,
    onContinue: continueFlight,
    onOpenMap: openMapOverlay,
    onCloseMap: closeMapOverlay,
    onOpenAircraft: openAircraftOverlay,
    onCloseAircraft: closeAircraftOverlay,
    onSelectAircraft: (id: string) => {
      const p = AIRCRAFT_PRESETS.find((x) => x.id === id);
      if (!p) return;
      if (id !== aircraftId) {
        preset = p;
        aircraftId = p.id;
        settings.aircraftId = p.id;
        model.applyPreset(p);
        persistSettings();
        refreshMenuInfo();
        if (phase === 'playing' && hasFlightSession) saveGame();
      }
      ui.setActiveAircraft(id);
      audio.click();
    },
    onOpenSettings: openSettingsOverlay,
    onCloseSettings: closeSettingsOverlay,
    onQuality: (q: number) => {
      applyQuality(q, true);
      persistSettings();
      audio.click();
    },
    onWeather: (w: WeatherType | 'auto') => {
      if (w !== 'auto' && !isWeatherType(w)) return;
      settings.weather = w;
      if (w === 'auto') {
        weather.setAuto(true);
      } else {
        weather.setWeather(w);
        weather.setAuto(false);
      }
      ui.setSettings(getUISettings());
      persistSettings();
      if (phase === 'menu') refreshMenuInfo();
      if (phase === 'playing') {
        ui.toast('天气已切换', w === 'auto' ? '将随所在区域自动变化' : `${WEATHER_DEFS[w].name} · ${WEATHER_DEFS[w].tagline}`, 2600);
      }
      audio.click();
    },
    onTime: (hourVal: number) => {
      if (!Number.isFinite(hourVal)) return;
      currentHour = ((hourVal % 24) + 24) % 24;
      settings.hour = currentHour;
      persistSettings();
      if (phase === 'menu') refreshMenuInfo();
    },
    onTimeFlow: (on: boolean) => {
      settings.timeFlow = !!on;
      persistSettings();
      audio.click();
    },
    onVolumes: (master: number, music: number, sfx: number) => {
      settings.master = clamp(master, 0, 1);
      settings.music = clamp(music, 0, 1);
      settings.sfx = clamp(sfx, 0, 1);
      audio.setVolumes(settings.master, settings.music, settings.sfx);
      persistSettings();
    },
    onMute: (muted: boolean) => {
      settings.muted = !!muted;
      audio.setMuted(settings.muted);
      ui.setMutedState(settings.muted);
      persistSettings();
    },
    onResetSave: resetSaveData,
    onResume: resumeFromPause,
    onPause: openPause,
    onRestart: restartFlight,
    onSaveAndMenu: returnToMenu,
    onTutorialDone: tutorialDone,
    onResetTutorial: () => {
      settings.tutorialSeen = false;
      persistSettings();
      ui.toast('操作教程已重置', '下次开始新飞行时会再次显示操作引导', 2600);
      audio.click();
    },
    onCameraToggle: toggleCamera,
    onOpenGuide: openGuideOverlay,
    onCloseGuide: closeGuideOverlay,
    onSetTarget: setTargetFromMap,
    onSetQualityPreset: (q: number) => {
      applyQuality(q, false);
      persistSettings();
    },
  };

  ui = new UI(uiRoot, handlers, pois, AIRCRAFT_PRESETS, mapImage);
  ui.setMutedState(settings.muted);
  ui.setSettings(getUISettings());
  ui.setFoundSet(discovered);
  ui.setActiveAircraft(aircraftId);
  try {
    ui.setAircraftThumbnails(renderAircraftThumbnails(glowTex, AIRCRAFT_PRESETS, 900, 520));
  } catch (err) {
    console.warn('[SKYBOUND] hangar thumbnails unavailable', err);
  }

  // --------------------------------------------------------------- first setup
  const initialWeather: WeatherType = settings.weather === 'auto'
    ? (savedInit?.weatherType ?? 'clear')
    : settings.weather;
  setWeatherImmediate(initialWeather);
  weather.setAuto(false);

  flight.events = {
    onTakeoff: () => {
      audio.takeoffChime();
      if (phase === 'playing') ui.toast('已离地', '保持姿态 · 继续爬升', 1900);
    },
    onTouchdown: () => {
      if (phase === 'playing') {
        ui.toast('平稳着陆', flight.onGround ? '回到地面 · 可再次起飞' : '', 2200);
      }
    },
    onCrash: (reason: 'water' | 'ground', _x: number, _y: number, _z: number) => {
      keys.clear();
      audio.crash();
      ui.setWaypointMarker(0, 0, false, '', 0);
      const title = reason === 'water' ? '坠入水面' : '撞击地形';
      const desc = reason === 'water' ? '机体正在被拖回风语飞行场…' : '机身受损 · 正在返回风语飞行场…';
      ui.setCrash(true, title, desc);
      targetNearNotified = false;
    },
  };

  applyQuality(settings.quality, false);
  syncModelTransform();

  // ------------------------------------------------------------- prime terrain
  setProgress(0.52, '正在铺设地形网格、海岸线与植被…');
  await nextFrame();
  chunks.prime(AIRPORT.x, AIRPORT.startZ, (t) => {
    if (loadingBar) loadingBar.style.width = `${Math.round((0.52 + t * 0.36) * 100)}%`;
  });
  setProgress(0.9, '正在校准仪表、音频与飞行模型…');
  await nextFrame();

  // --------------------------------------------------------------- first render
  let worldTime = 0.016;
  let fps = 60;
  let fpsFrames = 0;
  let fpsAccum = 0;

  rig.enabled = false;
  rig.cinematic(0.016, model, 1.25);
  const firstEnv = sky.update(0.016, currentHour, weather.values, 0, camera.position, flight.pos, 0);
  clouds.update(0.016, firstEnv, weather.values, 0, camera.position);
  water.update(firstEnv, weather.values, 0, camera.position, camera.position);
  features.update(0.016, 0, firstEnv, weather.values, camera.position);
  model.update(0.016, {
    throttle: 0.015, speed: 0, boost: 0, onGround: true, night: firstEnv.nightFactor, time: 0,
    rollInput: 0, pitchInput: 0, yawInput: 0, wheelSpin: 0, lightsOn: true,
  });
  renderer.render(scene, camera);

  refreshMenuInfo();
  ui.showMenu(buildMenuInfo());
  setProgress(1, '天空已就绪');
  await nextFrame();
  loadingScreen?.classList.add('hidden');
  window.setTimeout(() => loadingScreen?.remove(), 1100);

  // ------------------------------------------------------------------ events
  const preventKeys = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

  function modalEscape(): void {
    switch (modal) {
      case 'tutorial': tutorialDone(false); break;
      case 'pause': resumeFromPause(); break;
      case 'map': closeMapOverlay(); break;
      case 'aircraft': closeAircraftOverlay(); break;
      case 'settings': closeSettingsOverlay(); break;
      case 'guide': closeGuideOverlay(); break;
      default: break;
    }
  }

  function onKeyDown(e: KeyboardEvent): void {
    const t = e.target as HTMLElement | null;
    const formField = !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT');
    if (e.code === 'Escape') {
      if (phase === 'playing' && modal === null) {
        e.preventDefault();
        if (!flight.crashed) openPause();
      } else if (modal !== null) {
        e.preventDefault();
        modalEscape();
      }
      return;
    }
    if (formField) return;
    if (e.repeat) return;
    if (phase === 'playing' && modal === null) {
      if (e.code === 'KeyC') { e.preventDefault(); toggleCamera(); return; }
      if (e.code === 'KeyV') { e.preventDefault(); toggleCockpit(); return; }
      if (e.code === 'KeyM') { e.preventDefault(); openMapOverlay('game'); return; }
      if (e.code === 'KeyG') { e.preventDefault(); openGuideOverlay(); return; }
      if (e.code === 'KeyH') { e.preventDefault(); ui.toggleHelp(); return; }
      if (preventKeys.has(e.code)) e.preventDefault();
      keys.add(e.code);
    }
  }

  function onKeyUp(e: KeyboardEvent): void {
    keys.delete(e.code);
  }

  function onResize(): void {
    const w = window.innerWidth, h = Math.max(1, window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PIXEL_RATIO_CAPS[settings.quality]));
    renderer.setSize(w, h, false);
  }

  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => keys.clear());
  window.addEventListener('pointerdown', ensureAudio, { once: true });
  window.addEventListener('keydown', ensureAudio, { once: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && phase === 'playing' && modal === null && !flight.crashed) {
      openPause();
    }
  });
  window.addEventListener('pagehide', () => {
    if (hasFlightSession) saveGame();
    persistSettings();
  });
  window.setInterval(() => {
    if (phase === 'playing' && modal === null) {
      saveGame();
      persistSettings();
    }
  }, 8000);

  // -------------------------------------------------------------------- loop
  const markerWorld = new THREE.Vector3();
  const markerTmp = new THREE.Vector3();
  const lastT = { value: performance.now() };

  function projectWaypoint(): void {
    if (phase !== 'playing' || modal !== null || !targetId || flight.crashed) {
      ui.setWaypointMarker(0, 0, false, '', 0);
      return;
    }
    const t = pois.find((p) => p.id === targetId);
    if (!t) {
      ui.setWaypointMarker(0, 0, false, '', 0);
      return;
    }
    const ground = groundSurfaceAt(t.x, t.z).h;
    markerWorld.set(t.x, Math.max(ground, 0) + 70, t.z);
    markerTmp.copy(markerWorld).applyMatrix4(camera.matrixWorldInverse);
    markerWorld.project(camera);
    let nx = markerWorld.x;
    let ny = markerWorld.y;
    if (markerTmp.z > 0) {
      // Target is behind the camera: mirror the projection so the marker still points the right way.
      nx = -nx;
      ny = Math.abs(ny) < 0.02 ? 0.9 : -ny;
    }
    const limX = 0.9;
    const limY = 0.7;
    nx = clamp(nx, -limX, limX);
    ny = clamp(ny, -limY, limY);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Keep the whole label pill on screen when the target sits near a horizontal edge.
    const padX = Math.min(104, vw * 0.18);
    const x = clamp((nx * 0.5 + 0.5) * vw, padX, Math.max(padX, vw - padX));
    const y = (-ny * 0.5 + 0.5) * vh;
    const dist = Math.hypot(t.x - flight.pos.x, t.z - flight.pos.z);
    ui.setWaypointMarker(x, y, true, t.name, dist);
  }

  function frame(now: number): void {
    rafFrame(frame);
    const raw = Math.max(0, (now - lastT.value) / 1000);
    lastT.value = now;
    const dt = clamp(raw, 0, 0.05);
    worldTime += dt;

    fpsFrames += 1;
    fpsAccum += raw;
    if (fpsAccum >= 0.5) {
      fps = fpsFrames / fpsAccum;
      fpsFrames = 0;
      fpsAccum = 0;
    }

    const simActive = phase === 'playing' && modal === null;

    // ------------------------------------------------------------- weather
    if (phase === 'menu' || simActive) {
      const wev = weather.update(dt, flight.pos.x, flight.pos.z);
      if (wev.thunder) {
        audio.thunder(0.8 + Math.random() * 0.4);
      }
      if (wev.changed && wev.autoPicked && simActive) {
        const def = WEATHER_DEFS[wev.changed];
        ui.toast('天气变化', `${def.icon} ${def.name} · ${def.tagline}`, 3000);
      }
    }

    // -------------------------------------------------------- time + flight
    if (simActive) {
      if (settings.timeFlow) {
        currentHour = (currentHour + dt / 60) % 24;
        settings.hour = currentHour;
      }
      sessionSeconds += dt;
      stats.totalTime += dt;

      const wasCrashed = flight.crashed;
      const input = wasCrashed ? EMPTY_INPUT : readInput();
      flight.update(dt, input, preset);

      if (wasCrashed && !flight.crashed) {
        // Auto-recovered on the runway after a crash.
        ui.setCrash(false);
        rig.snap(flight, model);
        rig.enabled = true;
        keys.clear();
        targetNearNotified = false;
        ui.toast('已返回风语飞行场', '检查动力与姿态，再次出发', 2400);
      }
      syncModelTransform();
      if (!flight.crashed) checkExploration();
      if (flight.boundaryWarning) audio.warning();
    }

    // ------------------------------------------------------------- aircraft
    const inputRoll = simActive && !flight.crashed ? (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) : 0;
    const inputPitch = simActive && !flight.crashed ? (keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0) : 0;
    const inputYaw = simActive && !flight.crashed ? (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0) : 0;
    // Light level for nav/beacon/landing lamps follows the real solar elevation.
    const sunY = computeCelestial(currentHour).sunDir.y;
    const nightApprox = 1 - smoothstep(-0.17, 0.02, sunY);
    model.update(dt, {
      throttle: phase === 'playing' ? flight.throttle : 0.015,
      speed: phase === 'playing' ? flight.speed : 0,
      boost: phase === 'playing' && flight.boostActive ? 1 : 0,
      onGround: flight.onGround,
      night: nightApprox,
      time: worldTime,
      rollInput: inputRoll,
      pitchInput: inputPitch,
      yawInput: inputYaw,
      wheelSpin: 0,
      lightsOn: true,
    });
    if (model.cockpitVisible && model.getPanelTimer() <= 0) {
      model.updateCockpitPanel({
        speed: flight.speed * 3.6,
        alt: flight.altitudeMSL,
        hdg: flight.heading,
        pitch: flight.pitch,
        roll: flight.roll,
        vs: flight.vspeed,
        throttle: flight.throttle,
      });
      model.setPanelTimer(0.09);
    }

    // --------------------------------------------------------------- camera
    rig.enabled = phase === 'playing' && modal === null;
    if (phase === 'menu') {
      rig.cinematic(dt, model, 1.25);
    } else if (rig.enabled) {
      rig.update(dt, model, flight);
    }
    camera.updateMatrixWorld();
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();

    // ----------------------------------------------------------- environment
    const aurora = pois.find((p) => p.id === 'aurora');
    const auroraProx = aurora
      ? clamp(1 - smoothstep(1700, 5200, Math.hypot(flight.pos.x - aurora.x, flight.pos.z - aurora.z)), 0, 1)
      : 0;
    const whiteout = clouds.getHaze(camera.position.y, weather.values.coverage);
    sky.setWhiteout(whiteout);
    const env: Environment = sky.update(
      dt, currentHour, weather.values, weather.flash, camera.position, flight.pos, auroraProx,
    );
    clouds.update(dt, env, weather.values, worldTime, camera.position);
    water.update(env, weather.values, worldTime, camera.position, camera.position);
    const wind = weather.values.wind;
    const windX = wind * 3.8 + Math.sin(worldTime * 0.35) * wind * 1.2;
    const windZ = wind * 2.4 + Math.cos(worldTime * 0.28) * wind * 0.8;
    precip.update(
      dt, camera.position, weather.values.rain, weather.values.snow,
      0.34 + 0.66 * env.dayFactor, env.flash, windX, windZ, renderer.getPixelRatio(),
    );
    features.update(dt, worldTime, env, weather.values, camera.position);
    if (phase === 'playing') {
      chunks.update(flight.pos.x, flight.pos.z, simActive ? dt : 0);
    }

    // ---------------------------------------------------------------- audio
    const px = flight.pos.x, pz = flight.pos.z;
    const biome = dominantBiome(px, pz);
    const groundH = heightAt(px, pz);
    const cityDist = Math.hypot(px - CITY.x, pz - CITY.z);
    const cityW = isInCityBounds(px, pz, 500) ? 1 : clamp(1 - cityDist / 3200, 0, 1);
    const oceanW = clamp(-groundH / 45, 0, 1);
    const forestW = biome === 'rain' ? 1 : biome === 'grass' ? 0.25 : biome === 'snow' ? 0.08 : 0;
    const audioData: AudioFlightData = {
      active: phase === 'playing',
      rpm: flight.rpm,
      throttle: phase === 'playing' ? flight.throttle : 0,
      speed: phase === 'playing' ? flight.speed : 0,
      boost: phase === 'playing' && flight.boostActive ? 1 : 0,
      onGround: flight.onGround,
      stall: simActive && flight.stall,
      braking: flight.braking,
      rain: weather.values.rain,
      snow: weather.values.snow,
      thunder: weather.values.thunder,
      overcast: weather.values.overcast,
      wind: weather.values.wind,
      night: env.nightFactor,
      forest: forestW,
      city: cityW,
      ocean: oceanW,
      altitude: Math.max(0, flight.pos.y),
    };
    audio.update(dt, audioData);

    // ------------------------------------------------------------------ HUD
    if (phase === 'playing') {
      hudAccum += dt;
      if (hudAccum >= 0.06) {
        hudAccum = 0;
        updateHudState();
      }
      projectWaypoint();
    }

    renderer.render(scene, camera);
  }

  lastT.value = performance.now();
  rafFrame(frame);
}

void boot().catch((err) => {
  console.error('[SKYBOUND] 启动失败', err);
  const st = document.getElementById('loading-status');
  if (st) {
    const msg = err instanceof Error ? err.message : String(err);
    st.textContent = `启动失败：${msg}。请确认浏览器支持 WebGL2 并刷新重试。`;
  }
});
