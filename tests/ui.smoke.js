'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const catalog = require('../data/catalog');
const phys = require('../js/phys');
const math = require('../js/math');

const root = path.resolve(__dirname, '..');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.equal(catalog.TOPICS.length, 89);
assert.equal(Object.keys(catalog.byId).length, 89);
for (const item of catalog.TOPICS) {
  assert.ok(catalog.CATEGORIES.some(cat => cat.id === item.cat));
  for (const id of [...item.pre, ...item.rel]) assert.ok(catalog.byId[id], item.id + ' links to ' + id);
  assert.ok(item.name.zh && item.name.en);
}
for (const file of ['data/catalog.js', 'js/ui-strings.js', 'js/math.js', 'js/phys.js', 'js/app.js', 'css/style.css']) {
  assert.ok(index.includes('"' + file + '"'), file + ' is linked');
  assert.ok(fs.existsSync(path.join(root, file)), file + ' exists');
}
assert.ok(!/(?:src|href)="https?:/.test(index), 'No external resources');
assert.equal(typeof math.renderInline, 'function');
assert.equal(typeof phys.pn.profile, 'function');
console.log('Passed catalog link, asset and export checks.');

async function browserCheck() {
  // The static check needs only Node. An existing Playwright runtime is optional.
  const { chromium } = require(process.env.DEVICELAB_PLAYWRIGHT || 'playwright');
  const browser = await chromium.launch({ executablePath: process.env.DEVICELAB_CHROME || undefined });
  const url = pathToFileURL(path.join(root, 'index.html')).href;
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const uncaught = [];
    page.on('pageerror', error => uncaught.push(error.message));
    await page.goto(url + '?lang=en');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.equal(await page.locator('.library-entry').count(), 89);
    assert.equal(await page.locator('.category-card').count(), 10);
    const search = page.locator('#search');
    await search.fill('肖特基');
    assert.ok((await page.locator('.library-entry').count()) >= 1);
    await search.fill('pn_equilibrium');
    assert.equal(await page.locator('.library-entry').count(), 1);
    await search.fill('');
    await page.getByRole('button', { name: 'Timeline' }).click();
    const years = await page.locator('.library-entry time').allTextContents();
    assert.deepEqual(years, years.slice().sort());
    await page.getByRole('button', { name: 'Learning path' }).click();
    const order = await page.locator('.library-entry').evaluateAll(nodes => nodes.map(node => node.dataset.topic));
    for (const item of catalog.TOPICS) {
      for (const id of item.pre) assert.ok(order.indexOf(id) < order.indexOf(item.id), id + ' before ' + item.id);
    }
    await page.locator('.library-entry[data-topic="crystal_bands"]').click();
    await page.waitForURL(url => url.hash.startsWith('#/topic/crystal_bands'));
    if (await page.evaluate(() => window.DevAnim?.has('crystal_bands'))) {
      await page.locator('.lab canvas').waitFor();
      await page.locator('.dl-cap').filter({ hasText: /band/i }).waitFor();
      const range = page.locator('.lab input[type=range]').first();
      await range.focus();
      const previous = await range.inputValue();
      await range.press('ArrowLeft');
      assert.notEqual(await range.inputValue(), previous);
    } else await page.locator('.lab-placeholder').waitFor();
    await page.getByRole('button', { name: '中文' }).click();
    await page.waitForFunction(() => document.documentElement.lang === 'zh-CN');
    assert.equal(await page.locator('h1').textContent(), catalog.byId.crystal_bands.name.zh);
    await page.goBack();
    await page.waitForFunction(() => document.documentElement.lang === 'en' && location.hash.includes('crystal_bands'));
    await page.goBack();
    await page.locator('.category-card').first().waitFor();
    await page.goForward();
    await page.locator('.topic').waitFor();
    await page.setViewportSize({ width: 768, height: 900 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(uncaught, []);
    await page.close();

    const fixture = await browser.newPage({ viewport: { width: 768, height: 900 } });
    await fixture.addInitScript(() => {
      window.labEvents = [];
      // Pin fixture globals before optional script tags execute. No contributor files are modified.
      const text = {
        en: { topic: { pn_equilibrium: {
          summary: 'Literal <img src=x> and a price \\$5. Inline $n_i^2$.', analogy: 'Water level.',
          principle: ['Paragraph 1', 'Paragraph 2'], derivation: ['First step'],
          equations: [{ name: 'Built-in potential', tex: '\\frac{kT}{q}\\ln\\left(\\frac{N_A N_D}{n_i^2}\\right)',
            meaning: 'Energy scale', vars: [['V_{bi}', 'Bias', 'V']] }],
          example: 'Worked value', numbers: '0.776 V', history: '1949', applications: 'Diodes',
          misconceptions: ['Current need not flow'], quiz: [{ q: 'Which is $1+1$?', options: ['1', '2'], answer: 1, explain: 'It is $2$.' }]
        } } }, zh: {}
      };
      Object.defineProperty(window, 'DevText', { get: () => Object.freeze(text), set: () => {} });
      const anim = {
        has: id => id === 'pn_equilibrium',
        createLab(container, id, { lang }) {
          window.labEvents.push('create:' + lang);
          container.append(document.createElement('canvas'));
          return { destroy() { window.labEvents.push('destroy:' + lang); } };
        }
      };
      Object.defineProperty(window, 'DevAnim', { get: () => anim, set: () => {} });
    });
    await fixture.goto(url + '#/topic/pn_equilibrium?lang=en');
    await fixture.locator('.topic > details summary').click();
    assert.equal(await fixture.locator('.topic > details').getAttribute('open'), '');
    assert.equal(await fixture.locator('.formula .math-frac').count(), 2);
    assert.equal(await fixture.locator('.summary img').count(), 0);
    assert.match(await fixture.locator('.summary').textContent(), /\$5/);
    assert.equal(await fixture.locator('.summary sub').textContent(), 'i');
    assert.equal(await fixture.locator('.summary sup').textContent(), '2');
    await fixture.locator('.quiz-options button').first().click();
    assert.match(await fixture.locator('.quiz-feedback').textContent(), /Try again/);
    await fixture.locator('.quiz-options button').last().click();
    assert.match(await fixture.locator('.quiz-feedback').textContent(), /Correct/);
    await fixture.getByRole('button', { name: '中文' }).click();
    await fixture.getByText('讲解撰写中', { exact: true }).waitFor();
    assert.deepEqual(await fixture.evaluate(() => window.labEvents), ['create:en', 'destroy:en', 'create:zh']);
    await fixture.goto(url + '#/topic/noise?lang=en');
    await fixture.getByText('Interactive lab in development', { exact: true }).waitFor();
    assert.ok(await fixture.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await fixture.close();

    const missing = await browser.newPage();
    await missing.addInitScript(() => {
      Object.defineProperty(window, 'DevAnim', { get: () => undefined, set: () => {} });
    });
    await missing.goto(url + '#/topic/pn_equilibrium?lang=en');
    await missing.getByText('Interactive lab in development', { exact: true }).waitFor();
    console.log('Passed Chromium file:// navigation, lab lifecycle, localized content, fallback math, quiz and 768 px checks.');
  } finally {
    await browser.close();
  }
}

if (process.argv.includes('--browser')) browserCheck().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

