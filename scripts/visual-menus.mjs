import { launch, waitMenu, shot, sleep, BASE } from './harness.mjs';

const sizes = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768], [900, 700], [593, 719]];
const tag = process.argv[2] ?? 'menu';
const { browser, page, errors } = await launch(1440, 900);
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'domcontentloaded' });
await waitMenu(page);
const report = [];
for (const [w, h] of sizes) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await sleep(1400);
  const rects = await page.evaluate(() => {
    const r = (sel) => { const e = document.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height), display: cs.display }; };
    return { brand: r('.menu-top'), hero: r('.menu-hero'), actions: r('.menu-actions'), side: r('.menu-side'), footer: r('.menu-footer'), vw: innerWidth, vh: innerHeight };
  });
  const p = await shot(page, `${tag}-${w}x${h}.png`);
  report.push({ size: `${w}x${h}`, shot: p, rects });
  console.log('shot', `${w}x${h}`);
}
console.log(JSON.stringify(report.map((r) => ({ size: r.size, actions: r.rects.actions, footer: r.rects.footer && r.rects.footer.display, side: r.rects.side && [r.rects.side.x, r.rects.side.y, r.rects.side.w, r.rects.side.h] }))));
console.log('errors', JSON.stringify(errors));
await browser.close();
