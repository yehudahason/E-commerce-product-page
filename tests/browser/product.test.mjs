import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';
import axe from 'axe-core';

let browser;
let server;
let url;

before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0, strictPort: true } });
  url = `http://127.0.0.1:${server.httpServer.address().port}/`;
  browser = await chromium.launch();
});

after(async () => {
  try { await browser?.close(); } finally { await server?.close(); }
});

async function open(t, viewport = { width: 1440, height: 900 }, options = {}) {
  const context = await browser.newContext({ viewport, ...options });
  t.after(() => context.close());
  const page = await context.newPage();
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

const focusIs = (locator) => locator.evaluate((element) => element === document.activeElement);

function near(actual, expected, tolerance = 5) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `Expected ${expected} ± ${tolerance}, received ${actual}`);
}

async function geometry(page, selector, expected) {
  const actual = await page.locator(selector).first().boundingBox();
  assert.ok(actual, `${selector} should be visible`);
  for (const [key, value] of Object.entries(expected)) near(actual[key], value);
}

async function audit(page) {
  await page.evaluate(axe.source);
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    return result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((node) => node.target) }));
  });
  assert.deepEqual(violations, []);
}

test('desktop geometry matches the supplied 1440px reference', async (t) => {
  const page = await open(t);
  await geometry(page, '.site-header', { x: 165, y: 0, width: 1110, height: 113 });
  await geometry(page, '.hero-image', { x: 212.5, y: 203, width: 445, height: 445 });
  await geometry(page, '.gallery .thumbnails', { y: 678, width: 449 });
  await geometry(page, '.product-information', { x: 782.5, width: 445 });
});

test('mobile geometry matches the 375px reference and images cycle', async (t) => {
  const page = await open(t, { width: 375, height: 900 });
  await geometry(page, '.site-header', { x: 0, y: 0, height: 68 });
  await geometry(page, '.hero-image', { x: 0, y: 68, width: 375, height: 300 });
  await geometry(page, '.product-information', { y: 368, width: 375 });
  await geometry(page, '.description', { x: 24, width: 327 });
  await page.getByRole('button', { name: 'Previous image' }).click();
  assert.ok(await page.getByRole('button', { name: /Enlarge image 4/ }).isVisible());
  await page.getByRole('button', { name: 'Next image' }).click();
  assert.ok(await page.getByRole('button', { name: /Enlarge image 1/ }).isVisible());
});

test('responsive layout has no horizontal overflow at representative widths', async (t) => {
  const page = await open(t);
  for (const width of [320, 375, 600, 799, 800, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}px`);
    assert.equal(await page.getByRole('button', { name: 'Open menu' }).isVisible(), width < 800);
    assert.ok(await page.evaluate(() => [...document.images].filter((img) => img.getClientRects().length).every((img) => img.complete && img.naturalWidth > 0)));
  }
});

test('skip link, mobile navigation, Escape, and focus containment', async (t) => {
  const page = await open(t, { width: 375, height: 900 });
  await page.keyboard.press('Tab');
  assert.ok(await focusIs(page.getByRole('link', { name: 'Skip to product' })));
  await page.keyboard.press('Enter');
  assert.ok(await focusIs(page.getByRole('main')));
  const trigger = page.getByRole('button', { name: 'Open menu' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Navigation menu' });
  const close = dialog.getByRole('button', { name: 'Close menu' });
  assert.ok(await focusIs(close));
  await page.keyboard.press('Shift+Tab');
  assert.ok(await focusIs(dialog.getByRole('link', { name: 'Contact' })));
  await page.keyboard.press('Tab');
  assert.ok(await focusIs(close));
  assert.ok(await dialog.evaluate((element) => element.matches(':modal')));
  await page.keyboard.press('Escape');
  assert.ok(!(await dialog.isVisible()));
  assert.ok(await focusIs(trigger));
  await trigger.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await dialog.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.textContent === 'Collections');
});

test('main gallery supports keyboard image movement on desktop and mobile', async (t) => {
  const page = await open(t);
  const hero = page.locator('.hero-image-button');
  await hero.focus();
  await page.keyboard.press('ArrowLeft');
  assert.match(await hero.getAttribute('aria-label'), /Enlarge image 4/);
  assert.ok(await focusIs(hero));
  await page.keyboard.press('ArrowRight');
  assert.match(await hero.getAttribute('aria-label'), /Enlarge image 1/);
  await page.keyboard.press('End');
  assert.match(await hero.getAttribute('aria-label'), /Enlarge image 4/);
  await page.keyboard.press('Home');
  assert.match(await hero.getAttribute('aria-label'), /Enlarge image 1/);
  const first = page.getByRole('button', { name: /View image 1:/ });
  await first.focus();
  await page.keyboard.press('ArrowRight');
  const second = page.getByRole('button', { name: /View image 2:/ });
  assert.ok(await focusIs(second));
  assert.equal(await second.getAttribute('aria-pressed'), 'true');
  await page.setViewportSize({ width: 375, height: 900 });
  await page.getByRole('button', { name: 'Next image' }).focus();
  await page.keyboard.press('ArrowRight');
  assert.match(await hero.getAttribute('aria-label'), /Enlarge image 3/);
  await hero.focus();
  await page.keyboard.press('ArrowRight');
  assert.match(await hero.getAttribute('aria-label'), /Enlarge image 4/);
  await page.keyboard.press('ArrowRight');
  assert.match(await hero.getAttribute('aria-label'), /Enlarge image 1/);
});

test('lightbox opens by keyboard, wraps images, and returns focus', async (t) => {
  const page = await open(t);
  const thumbnail = page.getByRole('button', { name: /View image 4:/ });
  await thumbnail.click();
  const trigger = page.getByRole('button', { name: /Enlarge image 4/ });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Product image gallery' });
  assert.ok(await focusIs(dialog.getByRole('button', { name: 'Close gallery' })));
  await page.keyboard.press('ArrowRight');
  assert.equal(await dialog.getByRole('button', { name: /View image 1:/ }).getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await dialog.getByRole('button', { name: /View image 4:/ }).getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Shift+Tab');
  assert.ok(await focusIs(dialog.getByRole('button', { name: /View image 4:/ })));
  await page.keyboard.press('Escape');
  assert.ok(!(await dialog.isVisible()));
  assert.ok(await focusIs(trigger));
});

test('cart is usable with the keyboard and closes on Escape and outside click', async (t) => {
  const page = await open(t);
  const plus = page.getByRole('button', { name: 'Increase quantity' });
  await plus.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Add to cart' }).focus();
  await page.keyboard.press('Enter');
  const trigger = page.getByRole('button', { name: 'Cart, 2 items' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  assert.ok(await focusIs(page.getByRole('heading', { name: 'Cart' })));
  assert.ok(await page.getByRole('region', { name: 'Cart' }).getByText('$250.00', { exact: true }).isVisible());
  await page.keyboard.press('Tab');
  assert.ok(await focusIs(page.getByRole('button', { name: /Remove Fall Limited/ })));
  await page.keyboard.press('Enter');
  assert.ok(await page.getByRole('region', { name: 'Cart' }).getByText('Your cart is empty.', { exact: true }).isVisible());
  assert.ok(await page.getByRole('status').filter({ hasText: 'Item removed. Your cart is empty.' }).count() === 1);
  await page.keyboard.press('Escape');
  const emptyTrigger = page.getByRole('button', { name: 'Cart, 0 items' });
  assert.ok(await focusIs(emptyTrigger));
  assert.equal(await emptyTrigger.getAttribute('aria-expanded'), 'false');
  await emptyTrigger.click();
  await page.getByRole('heading', { level: 1 }).click();
  assert.equal(await emptyTrigger.getAttribute('aria-expanded'), 'false');
});

test('axe WCAG A/AA audit of product, cart, lightbox, and mobile menu', async (t) => {
  const page = await open(t);
  await audit(page);
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('button', { name: 'Cart, 1 item' }).click();
  await audit(page);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /Enlarge image 1/ }).click();
  await audit(page);
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 375, height: 900 });
  await audit(page);
  await page.getByRole('button', { name: 'Open menu' }).click();
  await audit(page);
});

test('icons and focus indicators remain visible in forced-colors mode', async (t) => {
  const page = await open(t, { width: 375, height: 900 }, { forcedColors: 'active' });
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.focus();
  assert.equal(await menu.evaluate((element) => getComputedStyle(element).outlineStyle), 'solid');
  assert.notEqual(await menu.locator('svg path').evaluate((element) => getComputedStyle(element).fill), 'none');
  assert.ok(await page.getByRole('button', { name: 'Add to cart' }).isVisible());
});
