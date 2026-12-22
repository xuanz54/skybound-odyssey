import { launch, waitMenu, shot, sleep, BASE } from './harness.mjs';

const { browser, page, errors } = await launch(1440, 900);
const report = {};
const log = (...a) => console.log(...a);
const press = (code) => page.evaluate((c) => window.dispatchEvent(new KeyboardEvent('keydown', { code: c, key: c, bubbles: true, cancelable: true })), code);

await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'domcontentloaded' });
await waitMenu(page);
await sleep(1200);
report.menuShot = await shot(page, 'ui-01-menu.png');

// --- start + tutorial -------------------------------------------------------
await page.click('#btn-start');
await page.waitForSelector('#tutorial-screen.open', { timeout: 5000 });
await sleep(700);
report.tutorialShot = await shot(page, 'ui-02-tutorial.png');
await page.click('#btn-tutorial-start');
await sleep(500);
// wait out the discovery banner (7s)
await sleep(8200);
report.hudShot = await shot(page, 'ui-03-hud-ground.png');
report.hudGround = await page.evaluate(() => ({
  region: document.getElementById('hud-region')?.textContent,
  speed: document.getElementById('hud-speed')?.textContent,
  alt: document.getElementById('hud-alt')?.textContent,
  time: document.getElementById('hud-time')?.textContent,
  fps: document.getElementById('hud-fps')?.textContent,
  discovered: document.getElementById('hud-discovered')?.textContent,
  banner: document.getElementById('discover-banner')?.className,
  toast: document.getElementById('hud-toast')?.className,
  hudTarget: document.getElementById('hud-target')?.getBoundingClientRect().toJSON(),
  env: document.querySelector('.hud-env')?.getBoundingClientRect().toJSON(),
  bottomLeft: document.querySelector('.hud-bottom-left')?.getBoundingClientRect().toJSON(),
  bottomRight: document.querySelector('.hud-bottom-right')?.getBoundingClientRect().toJSON(),
}));
log('HUD ground', JSON.stringify(report.hudGround));

// --- world map + target ----------------------------------------------------
await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyM', key: 'm', bubbles: true, cancelable: true })));
await page.waitForSelector('#map-screen.open', { timeout: 5000 });
await sleep(800);
report.mapShot = await shot(page, 'ui-07-map.png');
await page.click('.poi-row[data-poi="jingyue"]');
await sleep(700);
report.mapDetailShot = await shot(page, 'ui-08-map-detail.png');
await page.click('#btn-set-target');
await sleep(400);
await page.click('#btn-map-close');
await sleep(1200);
report.target = await page.evaluate(() => ({
  name: document.getElementById('hud-target-name')?.textContent,
  dist: document.getElementById('hud-target-dist')?.textContent,
  arrow: document.getElementById('hud-target-arrow')?.textContent,
  waypoint: document.getElementById('waypoint-marker')?.className,
  waypointText: document.getElementById('waypoint-marker')?.textContent,
  mini: document.getElementById('mini-target')?.textContent,
  mapClosed: document.getElementById('map-screen')?.className,
}));
log('target', JSON.stringify(report.target));
report.targetShot = await shot(page, 'ui-09-hud-target.png');

// --- guide -----------------------------------------------------------------
await press('KeyG');
await page.waitForSelector('#guide-screen.open', { timeout: 5000 });
await sleep(800);
report.guideShot = await shot(page, 'ui-10-guide.png');
await page.click('#btn-guide-close');
await sleep(700);

// --- pause + settings ------------------------------------------------------
await press('Escape');
await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
await sleep(700);
report.pauseShot = await shot(page, 'ui-11-pause.png');
await page.click('#btn-pause-settings');
await page.waitForSelector('#settings-screen.open', { timeout: 5000 });
await sleep(700);
report.settingsShot = await shot(page, 'ui-12-settings.png');
await page.click('#seg-weather button[data-w="storm"]');
await page.evaluate(() => {
  const r = document.getElementById('time-range');
  r.value = '21.5';
  r.dispatchEvent(new Event('input', { bubbles: true }));
});
await page.click('#seg-quality button[data-q="0"]');
await sleep(900);
report.settingsNightShot = await shot(page, 'ui-13-settings-night.png');
await page.click('#btn-settings-done');
await sleep(600);
await page.click('#btn-resume');
await sleep(3200);
report.nightStorm = await page.evaluate(() => ({
  time: document.getElementById('hud-time')?.textContent,
  weather: document.getElementById('hud-weather')?.textContent,
  icon: document.getElementById('hud-weather-icon')?.textContent,
  fps: document.getElementById('hud-fps')?.textContent,
  paused: document.getElementById('pause-screen')?.className,
}));
log('night storm', JSON.stringify(report.nightStorm));
report.nightShot = await shot(page, 'ui-14-night-storm.png');

// --- quality high again + aircraft select ----------------------------------
await press('Escape');
await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
await sleep(300);
await page.click('#btn-pause-settings');
await page.waitForSelector('#settings-screen.open', { timeout: 5000 });
await sleep(300);
await page.click('#seg-quality button[data-q="2"]');
await sleep(1000);
await page.click('#btn-settings-done');
await sleep(500);
await page.click('#btn-pause-aircraft');
await page.waitForSelector('#aircraft-screen.open', { timeout: 5000 });
await sleep(800);
report.aircraftShot = await shot(page, 'ui-15-aircraft.png');
await page.click('.ac-card[data-id="zephyr"] .ac-select');
await sleep(600);
report.aircraftActive = await page.evaluate(() => [...document.querySelectorAll('.ac-card.active')].map((e) => e.getAttribute('data-id')));
await page.click('#btn-aircraft-close');
await sleep(600);
await page.click('#btn-resume');
await sleep(1400);
report.afterAircraft = await page.evaluate(() => ({
  pause: document.getElementById('pause-screen')?.className,
  hud: document.getElementById('hud')?.className,
  fps: document.getElementById('hud-fps')?.textContent,
}));

// --- return to menu + continue --------------------------------------------
await press('Escape');
await page.waitForSelector('#pause-screen.open', { timeout: 5000 });
await sleep(300);
await page.click('#btn-save-menu');
await page.waitForFunction(() => document.getElementById('menu-screen')?.className.includes('open'), { timeout: 5000 });
await sleep(1500);
report.menuSavedShot = await shot(page, 'ui-16-menu-saved.png');
report.saveState = await page.evaluate(() => ({
  save: JSON.parse(localStorage.getItem('skybound.save.v1') ?? 'null'),
  settings: JSON.parse(localStorage.getItem('skybound.settings.v1') ?? 'null'),
  continueSub: document.getElementById('continue-sub')?.textContent,
  menuDiscovered: document.getElementById('menu-discovered')?.textContent,
  menuHour: document.getElementById('menu-hour')?.textContent,
  menuWeather: document.getElementById('menu-weather')?.textContent,
  menuAircraft: document.getElementById('menu-aircraft-name')?.textContent,
}));
await page.click('#btn-continue');
await sleep(3500);
report.continued = await page.evaluate(() => ({
  hud: document.getElementById('hud')?.className,
  tutorial: document.getElementById('tutorial-screen')?.className,
  region: document.getElementById('hud-region')?.textContent,
  alt: document.getElementById('hud-alt')?.textContent,
  speed: document.getElementById('hud-speed')?.textContent,
  time: document.getElementById('hud-time')?.textContent,
  weather: document.getElementById('hud-weather')?.textContent,
  toast: document.getElementById('hud-toast')?.textContent,
  targetName: document.getElementById('hud-target-name')?.textContent,
  discovered: document.getElementById('hud-discovered')?.textContent,
}));
report.continueShot = await shot(page, 'ui-17-continue.png');

console.log('\n=== REPORT ===');
console.log(JSON.stringify(report, null, 2));
console.log('\n=== CONSOLE ERRORS ===');
console.log(JSON.stringify(errors, null, 2));
await browser.close();
