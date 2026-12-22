/** Global world / game constants shared across modules. */

export const WORLD_HALF = 12000;
export const WORLD_SIZE = 24000;
export const SEA_LEVEL = 0;
export const CHUNK_SIZE = 1000;
export const CHUNKS_PER_SIDE = WORLD_SIZE / CHUNK_SIZE;

export interface AirportDef {
  x: number;
  z: number;
  elev: number;
  runwayHalfLen: number;
  runwayHalfWidth: number;
  startZ: number;
}

/** 风语飞行场 — grassland airfield, runway oriented north (heading 000°) toward the snow range. */
export const AIRPORT: AirportDef = {
  x: -2650,
  z: 2350,
  elev: 258,
  runwayHalfLen: 540,
  runwayHalfWidth: 19,
  startZ: 2760,
};

export const CITY = { x: -100, z: 4300, rx: 1600, rz: 1300, baseElev: 26 };

export const VOLCANO = { x: 7600, z: 6100, radius: 1850, rim: 900, caldera: 612 };

export const WATERFALL = {
  ux: -6000,
  uz: -1750,
  dx: 0.82,
  dz: 0.5724,
  dist: 900,
};

export type BiomeId = 'snow' | 'rain' | 'grass' | 'city' | 'desert' | 'ocean';

export const BIOME_LABELS: Record<BiomeId, string> = {
  snow: '霜脊雪山',
  rain: '翡翠雨林',
  grass: '风吟草原',
  city: '新港城',
  desert: '赤金沙海',
  ocean: '琉璃海',
};

export interface PoiDef {
  id: string;
  name: string;
  region: string;
  category: string;
  icon: string;
  x: number;
  z: number;
  radius: number;
  color: string;
  desc: string;
}

/** 18 hand-placed natural / man-made wonders spread across the whole 24 km world. */
export const POIS: PoiDef[] = [
  {
    id: 'qingtian', name: '擎天峰', region: '霜脊雪山', category: '雪山', icon: '▲', x: -1700, z: -4050, radius: 1050, color: '#dbe9ff',
    desc: '霜脊山脉的最高峰，海拔两千余米。峰顶终年积雪，云海时常在它的山腰翻涌，只有飞得足够高，才能看见它完整的轮廓。',
  },
  {
    id: 'glacier', name: '霜脊冰谷', region: '霜脊雪山', category: '雪山', icon: '◆', x: -320, z: -2980, radius: 680, color: '#bfe1ff',
    desc: '两道刃脊之间被远古冰川切出的宽阔 U 形谷。冰蚀湖像碎钻一样散落谷底，融水从这里一路流向南方的草原。',
  },
  {
    id: 'aurora', name: '极光冰原', region: '霜脊雪山', category: '奇观', icon: '✦', x: 150, z: -7900, radius: 1100, color: '#8affd1',
    desc: '世界最北端的寂静冰原。入夜之后，绿色与紫色的极光会沿着天穹缓缓垂落，是飞行员们最爱的夜间观景地。',
  },
  {
    id: 'waterfall', name: '银河瀑布', region: '翡翠雨林', category: '奇观', icon: '≋', x: -5460, z: -1390, radius: 690, color: '#8ff0ff',
    desc: '雨林深处一座孤崖上的高位湖泊，湖水从四百余米高的绝壁倾泻而下，水雾在阳光里折出一道永不消失的彩虹。',
  },
  {
    id: 'emerald', name: '翡翠雨林湖', region: '翡翠雨林', category: '雨林', icon: '❖', x: -6360, z: -520, radius: 620, color: '#5fe0a0',
    desc: '被层层叠叠的热带树冠包围的林间大湖。清晨的薄雾会贴着水面漂浮，偶尔能听见犀鸟从机翼下方掠过。',
  },
  {
    id: 'jingyue', name: '镜月湖', region: '风吟草原', category: '草原', icon: '◉', x: -3500, z: 4560, radius: 720, color: '#a8dcff',
    desc: '风吟草原上最明亮的一颗眼泪。无风的傍晚，湖面会像镜子一样映出整片雪山与晚霞，牧民称它为“倒悬的天空”。',
  },
  {
    id: 'airfield', name: '风语飞行场', region: '风吟草原', category: '地标', icon: '✈', x: -2650, z: 2350, radius: 430, color: '#ffb35c',
    desc: '草原北缘的小型飞行场，也是许多漫游者旅程开始的地方。一条南北向跑道正对着远处的雪山，风向袋永远指向下一个远方。',
  },
  {
    id: 'xinggang', name: '新港城 · 星港塔', region: '新港城', category: '都市', icon: '▣', x: -100, z: 4200, radius: 860, color: '#ffd27a',
    desc: '整片大陆最繁华的现代都市，河流穿城而过，四百余米的星港塔俯瞰着玻璃幕墙构成的森林。入夜后，整座城市是一块铺在大地上的电路板。',
  },
  {
    id: 'lighthouse', name: '星港灯塔', region: '新港城', category: '海岸', icon: '✹', x: 2360, z: 4590, radius: 520, color: '#ffd9a0',
    desc: '新港城东侧海湾的白色灯塔，为驶入河口的船只指引方向。傍晚时分，旋转的光束会扫过整片金色海面。',
  },
  {
    id: 'desert', name: '赤金沙海', region: '赤金沙海', category: '沙漠', icon: '≈', x: 5250, z: -2150, radius: 900, color: '#ffbf75',
    desc: '风与时间共同雕刻出的沙丘海洋。日落时分，一道道沙脊被染成熔金与赤铜的颜色，机翼的影子会在沙丘上奔跑。',
  },
  {
    id: 'arch', name: '天门拱', region: '赤金沙海', category: '奇观', icon: '∩', x: 3280, z: -360, radius: 540, color: '#ffb27a',
    desc: '一座横跨三百余米的天然砂岩拱门，像大地竖起的一只眼睛。从拱洞中穿飞而过，是每一位飞行员的心愿清单之一。',
  },
  {
    id: 'canyon', name: '苍穹大峡谷', region: '苍穹大峡谷', category: '奇观', icon: '⋀', x: 1280, z: 420, radius: 780, color: '#ff9a6b',
    desc: '一条蜿蜒两百余公里的巨大裂谷，将高原劈成两半。赭红色的岩壁记录着亿万年的地层，谷底的河流像一条细长的绿松石项链。',
  },
  {
    id: 'oasis', name: '沙海绿洲', region: '赤金沙海', category: '绿洲', icon: '✿', x: 4680, z: -1320, radius: 360, color: '#7fe3b0',
    desc: '赤金沙海中央的一汪碧水，棕榈与芦苇围绕着泉眼生长。对于穿越沙海的旅人来说，这里是沙漠里最温柔的坐标。',
  },
  {
    id: 'volcano', name: '赤焰火山 · 天池', region: '赤焰火山', category: '奇观', icon: '◈', x: 7600, z: 6100, radius: 1250, color: '#ff8b6b',
    desc: '一座沉睡的环形火山岛，直径近四公里的火山口内积着一汪碧蓝的天池。环绕火山口飞行一圈，仿佛在俯瞰一只盛满天空的眼睛。',
  },
  {
    id: 'cliffs', name: '断潮崖', region: '琉璃海', category: '海岛', icon: '▮', x: 6700, z: 1300, radius: 540, color: '#ffe0b0',
    desc: '一座从碧海中拔地而起的白色海崖岛。近乎垂直的崖壁被海浪与季风削成层叠的断面，海鸟在崖顶盘旋筑巢。',
  },
  {
    id: 'archipelago', name: '琉璃群岛', region: '琉璃海', category: '海岛', icon: '☼', x: 6660, z: 3460, radius: 1050, color: '#7ff3e0',
    desc: '散落在琉璃海上的热带群岛，白色沙滩、椰林与珊瑚浅滩在阳光下泛着透明的蓝绿色。低空掠过海峡，能听见海浪拍打礁石。',
  },
  {
    id: 'starisland', name: '星砂岛', region: '琉璃海', category: '海岛', icon: '★', x: 9050, z: 5550, radius: 760, color: '#ffe9a8',
    desc: '远离大陆的火山灰黑沙滩小岛，夜里沙滩会泛起微弱的荧光。许多飞行员会在这里关掉引擎声，静静漂在星光之下。',
  },
  {
    id: 'lakecloud', name: '云梦泽', region: '风吟草原', category: '草原', icon: '◌', x: -2700, z: 5050, radius: 470, color: '#bfe8ff',
    desc: '镜月湖东南侧的一片浅水湿地，水道在草甸之间蜿蜒成网。傍晚常有低云贴着水面漂移，飞机掠过时会惊起成群水鸟。',
  },
];

export interface AircraftPreset {
  id: string;
  name: string;
  subtitle: string;
  desc: string;
  primary: string;
  secondary: string;
  accent: string;
  maxSpeed: number;
  cruiseSpeed: number;
  boostSpeed: number;
  stallSpeed: number;
  climbRate: number;
  rollRate: number;
  pitchRate: number;
  yawRate: number;
  accel: number;
  brake: number;
  turnG: number;
}

export const AIRCRAFT_PRESETS: AircraftPreset[] = [
  {
    id: 'lark', name: 'SKYBOUND S-1 云雀', subtitle: '均衡 · 全景座舱', desc: '经典单发螺旋桨旅行机。操控柔和、视野开阔，是环绕世界的最佳伙伴。',
    primary: '#f1efe6', secondary: '#173a5e', accent: '#f2a447',
    maxSpeed: 84, cruiseSpeed: 62, boostSpeed: 112, stallSpeed: 26, climbRate: 1.0, rollRate: 1.45, pitchRate: 0.95, yawRate: 0.42, accel: 11.5, brake: 8.5, turnG: 1.0,
  },
  {
    id: 'zephyr', name: 'ZEPHYR GT 疾风', subtitle: '高速 · 运动型', desc: '调校更激进的运动型机体，加速凌厉、滚转敏捷，适合贴着峡谷与海崖飞行。',
    primary: '#f6e7d3', secondary: '#7a1f2b', accent: '#ffd166',
    maxSpeed: 99, cruiseSpeed: 72, boostSpeed: 132, stallSpeed: 31, climbRate: 1.08, rollRate: 1.9, pitchRate: 1.12, yawRate: 0.46, accel: 14.5, brake: 7.5, turnG: 1.18,
  },
  {
    id: 'atlas', name: 'ATLAS T 远航', subtitle: '稳定 · 长航程', desc: '为长途巡航设计的沉稳机型，低速升力充沛，在稀薄的高原空气中依然从容。',
    primary: '#e3e8e6', secondary: '#23443b', accent: '#d8b36a',
    maxSpeed: 76, cruiseSpeed: 56, boostSpeed: 99, stallSpeed: 22, climbRate: 1.15, rollRate: 1.2, pitchRate: 0.84, yawRate: 0.38, accel: 10, brake: 9, turnG: 0.92,
  },
];
