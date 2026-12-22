// Temporary visual test harness (requires optional puppeteer-core installed with --no-save).
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export const BASE = process.env.BASE || 'http://localhost:5173';
export const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
export const OUT = resolve('artifacts');
mkdirSync(OUT, { recursive: true });

export async function launch(width = 1440, height = 900, opts = {}) {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: [
      `--window-size=${width},${height}`,
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--autoplay-policy=no-user-gesture-required',
      ...(opts.args ?? []),
    ],
    defaultViewport: { width, height, deviceScaleFactor: opts.dpr ?? 1 },
  });
  const page = await browser.newPage();
  const errors = [];
  // The site intentionally ships no favicon (the tab uses the browser / GitHub Pages default icon),
  // so the browser's automatic /favicon.ico request 404s — harmless, not an application error.
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const text = m.text();
    const loc = m.location?.()?.url ?? '';
    if (loc.endsWith('/favicon.ico') || text.includes('favicon.ico')) return;
    errors.push(text);
  });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  return { browser, page, errors };
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function waitMenu(page, timeout = 90000) {
  await page.waitForFunction(() => {
    const m = document.getElementById('menu-screen');
    return m && m.classList.contains('open') && !document.getElementById('loading-screen');
  }, { timeout });
}

export async function shot(page, name) {
  const p = resolve(OUT, name);
  await page.screenshot({ path: p });
  return p;
}
