// Supplementary end-to-end checks: tutorial reset / "don't show again", crash & auto-recovery,
// pause restart, save clearing, far-away continue (chunk re-prime), snow dusk & clear night visuals.
// Usage: BASE=http://localhost:4173 node scripts/e2e-extra.mjs
import { writeFileSync } from 'node:fs';
import { launch, waitMenu, shot, sleep, BASE } from './harness.mjs';

const { browser, page, errors } = await launch(900, 620);
const report = {};
const log = (...a) => console.log(...a);
const press = (code) => page.evaluate((c) => window.dispatchEvent(new KeyboardEvent('keydown', { code: c, key: c, bubbles: true, cancelable: true })), code);
const key = (type, code) => page.evaluate(([t, c]) => window.dispatchEvent(new KeyboardEvent(t, { code: c, key: c, bubbles: true, cancelable: true })), [type, code]);
const readSettings = () => page.evaluate(() => JSON.parse(localStorage.getItem('skybound.settings.v1') ?? 'null'));
const readSave = () => page.evaluate(() => JSON.parse(localStorage.getItem('skybound.save.v1') ?? 'null'));
const hud = () => page.evaluate(() => {
  const t = (id) => document.getElementById(id)?.textContent ?? null;
  const c = (id) => document.getElementById(id)?.className ?? null;
  return {
    hud: c('hud'), pause: c('pause-screen'), settings: c('settings-screen'), map: c('map-screen'),
    tutorial: c('tutorial-screen'), menu: c('menu-screen'), aircraft: c('aircraft-screen'), guide: c('guide-screen'),
    crash: c('crash-screen'), crashTitle: t('crash-title'), crashDesc: t('crash-desc'),
    region: t('hud-region'), biome: t('hud-biome'), speed: t('hud-speed'), alt: t('hud-alt'), agl: t('hud-agl'),
    vs: t('hud-vs'), attitude: t('hud-attitude'), throttle: t('hud-throttle-val'), boost: t('hud-boost-val'),
    heading: t('hud-heading'), time: t('hud-time'), weather: t('hud-weather'), fps: t('hud-fps'),
    discovered: t('hud-discovered'), coords: t('hud-coords'), camera: t('hud-camera'),
    toast: t('hud-toast')?.textContent, toastClass: c('hud-toast'),
    waypoint: c('waypoint-marker'), waypointText: t('waypoint-marker'),
    targetName: t('hud-target-name'), targetDist: t('hud-target-dist'),
    continueClass: c('btn-continue'), continueSub: t('continue-sub'),
    menuDiscovered: t('menu-discovered'), menuHour: t('menu-hour'), menuWeather: t('menu-weather'),
    menuAircraft: t('menu-aircraft-name'),
    pauseDiscovered: t('pause-discovered'),
    tutorialDontChecked: document.getElementById('tutorial-dont')?.checked ?? null,
    flags: [...document.querySelectorAll('.flag.on')].map((e) => e.textContent),
  };
});

let stage = 'boot';
try {
  // ======================================================================
  // A. Fresh game (fast headless prefs), tutorial "don't show" + reset
  // ======================================================================
  stage = 'A-seed';
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('skybound.settings.v1', JSON.stringify({
      quality: 0, master: 0.5, music: 0.4, sfx: 0.6, weather: 'clear', timeFlow: true, hour: 9.2,
      muted: true, tutorialSeen: false, aircraftId: 'lark',
    }));
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitMenu(page);

  stage = 'A-start';
  await page.click('#btn-start');
  await page.waitForSelector('#tutorial-screen.open', { timeout: 5000 });
  await sleep(500);
  report.tutorialFirst = await page.evaluate(() => ({
    cls: document.getElementById('tutorial-screen')?.className,
    dontChecked: document.getElementById('tutorial-dont')?.checked,
  }));
  // tick "下次不再显示" then start
  await page.click('#tutorial-dont');
  await page.click('#btn-tutorial-start');
  await sleep(900);
  report.afterTutorialDont = {
    state: await hud(),
    settings: await readSettings(),
    save: await readSave(),
  };
  log('A1 tutorial dont-show:', report.afterTutorialDont.state.tutorial, 'seen=', report.afterTutorialDont.settings?.tutorialSeen);

  // back to menu via pause -> save & menu (no crash, plane on runway)
  await press('Escape');
  await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
  await sleep(500);
  await page.click('#btn-save-menu');
  await page.waitForSelector('#menu-screen.open', { timeout: 5000 });
  await sleep(900);
  report.menuAfterFirst = await hud();

  // reset tutorial from the menu settings
  await page.click('#btn-settings');
  await page.waitForSelector('#settings-screen.open', { timeout: 5000 });
  await sleep(500);
  await page.click('#btn-reset-tutorial');
  await sleep(400);
  report.afterResetTutorial = { settings: await readSettings(), state: await hud() };
  await page.click('#btn-settings-done');
  await page.waitForFunction(() => !document.getElementById('settings-screen')?.classList.contains('open'), { timeout: 5000 });
  await sleep(600);

  await page.click('#btn-start');
  await page.waitForSelector('#tutorial-screen.open', { timeout: 5000 });
  await sleep(500);
  report.tutorialAfterReset = await page.evaluate(() => ({
    cls: document.getElementById('tutorial-screen')?.className,
    dontChecked: document.getElementById('tutorial-dont')?.checked,
  }));
  log('A2 tutorial after reset:', JSON.stringify(report.tutorialAfterReset));
  await page.click('#btn-tutorial-start');
  await sleep(900);
  report.afterTutorialSecond = { state: await hud(), settings: await readSettings() };
  log('A2 start (dont unchecked):', report.afterTutorialSecond.state.tutorial, 'seen=', report.afterTutorialSecond.settings?.tutorialSeen);

  // ======================================================================
  // B. Take off, dive into terrain -> crash -> auto recovery -> restart
  // ======================================================================
  stage = 'B-takeoff';
  await key('keydown', 'KeyW');
  await page.waitForFunction(() => parseFloat(document.getElementById('hud-speed')?.textContent ?? '0') > 135, { timeout: 90000, polling: 300 });
  await key('keydown', 'ArrowUp');
  await page.waitForFunction(() => parseFloat(document.getElementById('hud-agl')?.textContent ?? '0') > 5, { timeout: 60000, polling: 200 });
  report.takeoff = await hud();
  log('B takeoff state:', report.takeoff.agl, 'AGL', report.takeoff.attitude, report.takeoff.speed, 'km/h');
  await page.waitForFunction(() => parseFloat(document.getElementById('hud-agl')?.textContent ?? '0') > 45, { timeout: 90000, polling: 300 });
  await key('keyup', 'ArrowUp');
  await key('keyup', 'KeyW');
  await sleep(500);
  report.airborne = await hud();
  report.airShot = await shot(page, 'extra-01-airborne.png');

  stage = 'B-dive';
  await key('keydown', 'ArrowDown');
  await page.waitForFunction(() => document.getElementById('crash-screen')?.classList.contains('open'), { timeout: 120000, polling: 200 });
  await sleep(400);
  report.crash = await hud();
  report.crashShot = await shot(page, 'extra-02-crash.png');
  await key('keyup', 'ArrowDown');
  log('B crash:', JSON.stringify({ title: report.crash.crashTitle, desc: report.crash.crashDesc, cls: report.crash.crash, speed: report.crash.speed, agl: report.crash.agl }));

  stage = 'B-recover';
  await page.waitForFunction(() => !document.getElementById('crash-screen')?.classList.contains('open'), { timeout: 120000, polling: 300 });
  await sleep(900);
  report.recovered = { state: await hud(), save: await readSave() };
  report.recoveredShot = await shot(page, 'extra-03-recovered.png');
  log('B recovered:', JSON.stringify({ region: report.recovered.state.region, speed: report.recovered.state.speed, alt: report.recovered.state.alt, agl: report.recovered.state.agl, att: report.recovered.state.attitude, toast: report.recovered.state.toast }));

  stage = 'B-restart';
  await key('keydown', 'KeyW');
  await sleep(2600);
  await key('keyup', 'KeyW');
  await sleep(300);
  report.beforeRestart = await hud();
  await press('Escape');
  await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
  await sleep(500);
  await page.click('#btn-pause-restart');
  await sleep(900);
  report.afterRestart = { state: await hud(), save: await readSave() };
  report.restartShot = await shot(page, 'extra-04-restarted.png');
  log('B restart:', JSON.stringify({ beforeSpeed: report.beforeRestart.speed, afterSpeed: report.afterRestart.state.speed, alt: report.afterRestart.state.alt, toast: report.afterRestart.state.toast, pause: report.afterRestart.state.pause, saveFlight: report.afterRestart.save?.flight }));

  // ======================================================================
  // C. Back to menu, clear save from the menu settings (confirm dialog)
  // ======================================================================
  stage = 'C-menu';
  await press('Escape');
  await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
  await sleep(450);
  await page.click('#btn-save-menu');
  await page.waitForSelector('#menu-screen.open', { timeout: 5000 });
  await sleep(900);
  report.menuBeforeClear = { state: await hud(), save: await readSave() };

  stage = 'C-clear';
  await page.click('#btn-settings');
  await page.waitForSelector('#settings-screen.open', { timeout: 5000 });
  await sleep(500);
  let dialogMsg = null;
  page.once('dialog', async (d) => { dialogMsg = d.message(); await d.accept(); });
  await page.click('#btn-clear-save');
  await sleep(900);
  report.afterClear = {
    dialogMsg,
    state: await hud(),
    save: await readSave(),
    settings: await readSettings(),
  };
  report.clearedShot = await shot(page, 'extra-05-settings-after-clear.png');
  await page.click('#btn-settings-done');
  await page.waitForFunction(() => !document.getElementById('settings-screen')?.classList.contains('open'), { timeout: 5000 });
  await sleep(900);
  report.menuAfterClear = { state: await hud(), save: await readSave(), settings: await readSettings() };
  report.menuClearedShot = await shot(page, 'extra-06-menu-after-clear.png');
  log('C cleared: dialog=', dialogMsg, '| save=', report.afterClear.save, '| menu:', JSON.stringify({ cont: report.menuAfterClear.state.continueClass, sub: report.menuAfterClear.state.continueSub, disc: report.menuAfterClear.state.menuDiscovered }));

  // reload -> ensure the clear persisted and settings were kept
  stage = 'C-reload';
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitMenu(page);
  await sleep(600);
  report.afterClearReload = { state: await hud(), save: await readSave(), settings: await readSettings() };

  // ======================================================================
  // D. Seed a far-away airborne save -> continue (chunk re-prime) -> weather/sky
  // ======================================================================
  stage = 'D-seed';
  await page.evaluate(() => {
    localStorage.setItem('skybound.save.v1', JSON.stringify({
      version: 1,
      flight: { x: 6660, y: 520, z: 3460, yaw: -0.6, pitch: 0.04, roll: 0, speed: 68, throttle: 0.72, boostEnergy: 1, onGround: false },
      aircraftId: 'atlas',
      discovered: { archipelago: 1700000000000, cliffs: 1700000001000 },
      targetId: 'volcano',
      hour: 16.4, weatherType: 'clear', weatherAuto: false,
      stats: { flights: 4, totalTime: 600 },
    }));
    const s = JSON.parse(localStorage.getItem('skybound.settings.v1'));
    s.aircraftId = 'atlas'; s.tutorialSeen = true; s.quality = 0; s.weather = 'clear'; s.hour = 16.4; s.timeFlow = true;
    localStorage.setItem('skybound.settings.v1', JSON.stringify(s));
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitMenu(page);
  await sleep(700);
  report.menuFarSave = { state: await hud(), save: await readSave() };
  report.farMenuShot = await shot(page, 'extra-07-menu-far-save.png');
  log('D menu far save:', JSON.stringify({ cont: report.menuFarSave.state.continueClass, sub: report.menuFarSave.state.continueSub, disc: report.menuFarSave.state.menuDiscovered, hour: report.menuFarSave.state.menuHour, wx: report.menuFarSave.state.menuWeather, ac: report.menuFarSave.state.menuAircraft }));

  stage = 'D-continue';
  await page.click('#btn-continue');
  await page.waitForSelector('#hud.open', { timeout: 60000 });
  await sleep(4500);
  report.continuedFar = { state: await hud(), save: await readSave() };
  report.islandShot = await shot(page, 'extra-08-continue-island.png');
  log('D continued:', JSON.stringify({ region: report.continuedFar.state.region, biome: report.continuedFar.state.biome, alt: report.continuedFar.state.alt, speed: report.continuedFar.state.speed, heading: report.continuedFar.state.heading, time: report.continuedFar.state.time, wx: report.continuedFar.state.weather, target: report.continuedFar.state.targetName, dist: report.continuedFar.state.targetDist, wp: report.continuedFar.state.waypoint, disc: report.continuedFar.state.discovered, toast: report.continuedFar.state.toast }));

  stage = 'D-dusk-snow';
  await press('Escape');
  await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
  await sleep(450);
  await page.click('#btn-pause-settings');
  await page.waitForSelector('#settings-screen.open', { timeout: 5000 });
  await sleep(450);
  await page.click('#seg-weather button[data-w="snow"]');
  await page.evaluate(() => {
    const r = document.getElementById('time-range');
    r.value = '17.7';
    r.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await sleep(500);
  await page.click('#btn-settings-done');
  await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
  await sleep(450);
  await page.click('#btn-resume');
  await sleep(4200);
  report.duskSnow = await hud();
  report.duskSnowShot = await shot(page, 'extra-09-dusk-snow.png');
  log('D dusk snow:', JSON.stringify({ time: report.duskSnow.time, wx: report.duskSnow.weather, region: report.duskSnow.region, fps: report.duskSnow.fps }));

  stage = 'D-night-clear';
  await press('Escape');
  await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
  await sleep(450);
  await page.click('#btn-pause-settings');
  await page.waitForSelector('#settings-screen.open', { timeout: 5000 });
  await sleep(450);
  await page.click('#seg-weather button[data-w="clear"]');
  await page.evaluate(() => {
    const r = document.getElementById('time-range');
    r.value = '22.4';
    r.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await sleep(500);
  await page.click('#btn-settings-done');
  await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
  await sleep(450);
  await page.click('#btn-resume');
  await sleep(10000); // let the residual snow particles from the previous weather fade out
  report.nightClear = await hud();
  report.nightClearShot = await shot(page, 'extra-10-night-clear.png');
  log('D night clear:', JSON.stringify({ time: report.nightClear.time, wx: report.nightClear.weather, region: report.nightClear.region, fps: report.nightClear.fps }));
} catch (e) {
  report.error = { stage, message: String(e).slice(0, 800) };
  console.log('STAGE FAILED:', stage, String(e).slice(0, 400));
  try { report.failureShot = await shot(page, 'extra-failure.png'); report.failureState = await hud(); } catch { /* ignore */ }
}
report.consoleErrors = errors;
writeFileSync('artifacts/e2e-extra-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log('DONE stage=' + stage + ' errors=' + JSON.stringify(errors));
await browser.close();
