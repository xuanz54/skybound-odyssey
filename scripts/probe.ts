import {
  AIRPORT, CITY, POIS, VOLCANO,
} from '../src/world/config';
import {
  CITY_RIVER, WF_METRICS, biomeWeights, canyonCenterX, canyonHalfWidth, cityRiverY, cityRiverZ, dominantBiome, getLakes, getRegionName,
  heightAt, landscapeHeight, preLakeHeight, waterSurfaceAt,
} from '../src/world/terrain';

const fmt = (n: number) => (Math.round(n * 10) / 10).toString().padStart(8);
const pts: Array<[string, number, number]> = [
  ['snow center', -1300, -3900],
  ['qingtian summit', -1700, -4050],
  ['glacier valley', -320, -2980],
  ['aurora', 150, -7900],
  ['rain center', -5900, -750],
  ['waterfall U', -6000, -1750],
  ['waterfall pool', WF_METRICS.poolX, WF_METRICS.poolZ],
  ['waterfall lip', WF_METRICS.lipX, WF_METRICS.lipZ],
  ['emerald lake', -6360, -520],
  ['grass center', -3450, 4050],
  ['jingyue', -3500, 4560],
  ['airport', AIRPORT.x, AIRPORT.z],
  ['city center', -100, 4300],
  ['desert center', 5250, -2150],
  ['arch', 3280, -360],
  ['canyon center', 1280, 420],
  ['oasis', 4680, -1320],
  ['volcano center', VOLCANO.x, VOLCANO.z],
  ['volcano rim', VOLCANO.x + 500, VOLCANO.z],
  ['cliffs', 6700, 1300],
  ['island 6600', 6600, 3420],
  ['island 8600', 8600, 4100],
  ['star island', 9050, 5550],
  ['far east ocean', 11000, 3000],
  ['far corner', 11500, 11000],
];

console.log('name                 x        z       biome               landscape   preLake    height   region');
for (const [name, x, z] of pts) {
  const w = biomeWeights(x, z);
  console.log(
    name.padEnd(20), fmt(x), fmt(z), dominantBiome(x, z).padEnd(8),
    fmt(landscapeHeight(x, z)), fmt(preLakeHeight(x, z)), fmt(heightAt(x, z)), '  ', getRegionName(x, z),
  );
}

console.log('\nLakes:');
for (const l of getLakes()) console.log(l.name.padEnd(8), 'x', l.x, 'z', l.z, 'r', l.r, 'level', fmt(l.level), 'base', fmt(preLakeHeight(l.x, l.z)));

console.log('\nWaterfall metrics:', WF_METRICS);
console.log('River:', CITY_RIVER, 'riverY at end', cityRiverY(CITY_RIVER.end));

console.log('\nCity coast scan along z =', cityRiverZ(0));
for (let x = 2400; x <= 4200; x += 100) console.log('x', x, 'z', fmt(cityRiverZ(x)), 'h', fmt(heightAt(x, cityRiverZ(x))), 'pre', fmt(preLakeHeight(x, cityRiverZ(x))));

console.log('\nAirport profile along x at z=2350:');
for (let x = -3300; x <= -2000; x += 100) console.log('x', x, 'h', fmt(heightAt(x, 2350)), 'z=2000', fmt(heightAt(x, 2000)));

console.log('\nWorld height sample grid (every 2000m):');
for (let z = -11000; z <= 11000; z += 2000) {
  let row = '';
  for (let x = -11000; x <= 11000; x += 2000) row += fmt(heightAt(x, z));
  console.log('z', String(z).padStart(6), row);
}

// timing
const t0 = performance.now();
let acc = 0;
for (let i = 0; i < 20000; i++) acc += heightAt((i % 200) * 100 - 10000, Math.floor(i / 200) * 100 - 5000);
const t1 = performance.now();
console.log(`\nheightAt: 20k samples in ${(t1 - t0).toFixed(1)} ms (${(((t1 - t0) / 20000) * 1000).toFixed(1)} us/sample)`, acc.toFixed(0));
