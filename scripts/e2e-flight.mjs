import { launch, shot, sleep, BASE } from './harness.mjs';

const { browser, page, errors } = await launch(900, 620);
const report = {};
const log = (...a) => console.log(...a);

await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
// Low quality + tutorial already seen so the headless (SwiftShader) run is fast enough to fly.
await page.evaluate(() => {
  localStorage.clear();
  localStorage.setItem('skybound.settings.v1', JSON.stringify({
    quality: 0, master: 0.5, music: 0.4, sfx: 0.6, weather: 'clear', timeFlow: true, hour: 9.5,
    muted: true, tutorialSeen: true, aircraftId: 'lark',
  }));
});
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => document.getElementById('menu-screen')?.classList.contains('open') && !document.getElementById('loading-screen'), { timeout: 90000 });
await page.evaluate(() => {
  window.__key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true, cancelable: true }));
});
const hud = () => page.evaluate(() => ({
  speed: parseFloat(document.getElementById('hud-speed')?.textContent ?? '0'),
  alt: parseFloat(document.getElementById('hud-alt')?.textContent ?? '0'),
  agl: parseFloat(document.getElementById('hud-agl')?.textContent ?? '0'),
  vs: document.getElementById('hud-vs')?.textContent,
  att: document.getElementById('hud-attitude')?.textContent,
  throttle: document.getElementById('hud-throttle-val')?.textContent,
  boost: document.getElementById('hud-boost-val')?.textContent,
  heading: document.getElementById('hud-heading')?.textContent,
  headingLabel: document.getElementById('hud-heading-label')?.textContent,
  roll: document.getElementById('hud-camera')?.textContent,
  flags: [...document.querySelectorAll('.flag.on')].map((e) => e.textContent),
  fps: document.getElementById('hud-fps')?.textContent,
  crash: document.getElementById('crash-screen')?.className,
  toast: document.getElementById('hud-toast')?.textContent,
  waypoint: document.getElementById('waypoint-marker')?.className,
}));

await page.click('#btn-start');
await sleep(1500);
log('start', JSON.stringify(await hud()));

// throttle to takeoff speed
await page.evaluate(() => window.__key('keydown', 'KeyW'));
await page.waitForFunction(() => parseFloat(document.getElementById('hud-speed')?.textContent ?? '0') > 135, { timeout: 60000, polling: 300 });
report.beforeRotate = await hud();
log('before rotate', JSON.stringify(report.beforeRotate));
// Hold ArrowUp to rotate and climb out; state-based waits keep this stable at low headless FPS.
await page.evaluate(() => window.__key('keydown', 'ArrowUp'));
await page.waitForFunction(() => parseFloat(document.getElementById('hud-agl')?.textContent ?? '0') > 45, { timeout: 90000, polling: 200 });
report.afterRotate = await hud();
log('after rotate', JSON.stringify(report.afterRotate));
await page.evaluate(() => { window.__key('keyup', 'ArrowUp'); window.__key('keyup', 'KeyW'); });
await sleep(900);
report.climb = await hud();
log('climb', JSON.stringify(report.climb));
report.chaseShot = await shot(page, 'flight-01-chase.png');

// roll right (D) then neutral: heading should change (banked turn)
await page.evaluate(() => window.__key('keydown', 'KeyD'));
await sleep(700);
report.rolling = await page.evaluate(() => ({ heading: document.getElementById('hud-heading')?.textContent, ai: document.getElementById('hud-attitude')?.textContent }));
await page.evaluate(() => window.__key('keyup', 'KeyD'));
await sleep(1600);
report.afterRoll = await hud();
log('rolling', JSON.stringify(report.rolling), 'afterRoll', JSON.stringify(report.afterRoll));

// yaw assist arrow right
await page.evaluate(() => window.__key('keydown', 'ArrowRight'));
await sleep(900);
await page.evaluate(() => window.__key('keyup', 'ArrowRight'));
report.afterYaw = await hud();

// boost (Shift) and brake (Space)
await page.evaluate(() => window.__key('keydown', 'KeyW'));
await sleep(1200);
await page.evaluate(() => window.__key('keydown', 'ShiftLeft'));
await sleep(1200);
report.boost = await hud();
await page.evaluate(() => window.__key('keyup', 'ShiftLeft'));
await sleep(300);
await page.evaluate(() => window.__key('keydown', 'Space'));
await sleep(900);
report.brake = await hud();
await page.evaluate(() => { window.__key('keyup', 'Space'); window.__key('keyup', 'KeyW'); });
log('afterYaw', JSON.stringify(report.afterYaw));
log('boost', JSON.stringify(report.boost));
log('brake', JSON.stringify(report.brake));

// camera modes
await page.evaluate(() => window.__key('keydown', 'KeyC'));
await sleep(1100);
report.cockpitShot = await shot(page, 'flight-02-cockpit.png');
await page.evaluate(() => window.__key('keydown', 'KeyC'));
await sleep(1200);
report.orbitShot = await shot(page, 'flight-03-orbit.png');
await page.evaluate(() => window.__key('keydown', 'KeyC'));
await sleep(500);
report.cameraBack = await page.evaluate(() => document.getElementById('hud-camera')?.textContent);

// help panel (H)
await page.evaluate(() => window.__key('keydown', 'KeyH'));
await sleep(500);
report.helpOpen = await page.evaluate(() => document.getElementById('help-panel')?.className);
report.helpShot = await shot(page, 'flight-04-help.png');
await page.evaluate(() => window.__key('keydown', 'KeyH'));
await sleep(300);

// map while flying
await page.evaluate(() => window.__key('keydown', 'KeyM'));
await page.waitForSelector('#map-screen.open', { timeout: 5000 });
await sleep(900);
report.flyMapShot = await shot(page, 'flight-05-map.png');
await page.click('.poi-row[data-poi="qingtian"]');
await sleep(500);
await page.click('#btn-set-target');
await sleep(500);
await page.click('#btn-map-close');
await sleep(1200);
report.waypoint = await page.evaluate(() => ({ marker: document.getElementById('waypoint-marker')?.className, text: document.getElementById('waypoint-marker')?.textContent, target: document.getElementById('hud-target-name')?.textContent, dist: document.getElementById('hud-target-dist')?.textContent }));
report.waypointShot = await shot(page, 'flight-06-waypoint.png');
log('waypoint', JSON.stringify(report.waypoint));

// final state
report.final = await hud();
report.save = await page.evaluate(() => JSON.parse(localStorage.getItem('skybound.save.v1') ?? 'null'));
log('final', JSON.stringify(report.final));
log('save flight', JSON.stringify(report.save?.flight));
log('errors', JSON.stringify(errors));
await browser.close();
