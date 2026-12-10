#!/usr/bin/env node
/**
 * Browser smoke test for the docs portal (real Chromium, not jsdom).
 * Builds nothing: run `npm run build` first, then `npm run e2e`.
 * For every route at 375, 768 and 1280px it checks: no uncaught errors or console errors,
 * no failed requests, and no horizontal page overflow. It also checks keyboard basics
 * (skip link is the first Tab stop and moves focus to <main>), theme switching, and the
 * Escape-to-close behaviour of the mobile navigation drawer.
 *
 * Browser: set CHROME_PATH to use a system Chrome; otherwise Playwright's bundled Chromium is used.
 */
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const server = await preview({ preview: { port: 4173, strictPort: true } });
const base = 'http://localhost:4173/';
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const failures = [];
const fail = (msg) => failures.push(msg);

try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  let route = '/';
  page.on('pageerror', (e) => fail(`${route}: uncaught ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && fail(`${route}: console ${m.text().slice(0, 200)}`));
  page.on('response', (r) => r.status() >= 400 && fail(`${route}: HTTP ${r.status()} ${r.url()}`));

  await page.goto(base);
  await page.waitForSelector('main');
  const routes = await page.$$eval('nav a[href^="#"]', (as) => [...new Set(as.map((a) => a.getAttribute('href').slice(1)))]);
  for (const extra of ['/dashboard', '/ai-ops', '/figma', '/accessibility', '/patterns', '/tokens']) if (!routes.includes(extra)) routes.push(extra);

  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (route of routes) {
      await page.goto(`${base}#${route}`);
      await page.waitForSelector('main h1');
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      if (sw > width) fail(`${route} @${width}: horizontal overflow (${sw}px)`);
    }
  }
  route = 'keyboard';

  // Keyboard: skip link first, then focus moves to main
  // Fresh document (a hash change on the same document is a route change, which focuses the h1 by design).
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('about:blank');
  await page.goto(`${base}#/components/button`);
  await page.waitForSelector('main h1');
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  if (first !== 'Skip to content') fail(`keyboard: first Tab stop is "${first}", expected the skip link`);
  await page.keyboard.press('Enter');
  const inMain = await page.evaluate(() => Boolean(document.activeElement?.closest('main')));
  if (!inMain) fail('keyboard: skip link did not move focus into <main>');
  // Route change moves focus to the new page's h1 (announces the page to screen readers)
  await page.goto(`${base}#/components/tabs`);
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent === 'Tabs');
  const h1Focused = await page.evaluate(() => document.activeElement?.tagName === 'H1');
  if (!h1Focused) fail('keyboard: focus did not move to the h1 after a route change');

  // Theme toggle
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.getByRole('button', { name: /switch to (dark|light) theme/i }).click();
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  if (before === after) fail(`theme: toggle did not change data-theme (${before})`);
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  if (after === 'dark' && bg === 'rgb(244, 246, 248)') fail('theme: body background did not change in dark mode');

  // Mobile drawer: opens, Escape closes and returns focus
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`${base}#/`);
  const menuButton = page.getByRole('button', { name: /navigation|menu/i }).first();
  await menuButton.click();
  await page.waitForSelector('[role="dialog"]');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  if (await page.$('[role="dialog"]')) fail('mobile nav: Escape did not close the drawer');
  const returned = await menuButton.evaluate((el) => el === document.activeElement);
  if (!returned) fail('mobile nav: focus did not return to the menu button');

  console.log(`Checked ${routes.length} routes × 3 widths, keyboard, theme and mobile drawer.`);
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
}

if (failures.length) {
  console.error(failures.map((f) => `✖ ${f}`).join('\n'));
  process.exit(1);
}
console.log('✔ E2E smoke passed');
