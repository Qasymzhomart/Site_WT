const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');
const { chromium } = require('playwright');

async function run() {
  let server;
  let browser;
  try {
    let url = process.env.BASE_URL;
    if (!url) {
      server = spawn(process.execPath, ['server.mjs'], {
        cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: '0' },
        stdio: ['ignore', 'pipe', 'inherit']
      });
      const [line] = await Promise.race([
        once(server.stdout, 'data'),
        once(server, 'exit').then(([code]) => { throw Error('Preview exited: ' + code); })
      ]);
      url = String(line).match(/http:\/\/127\.0\.0\.1:\d+/)[0] + '/';
    }
    browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH || undefined });
    for (const width of [1440, 390, 320]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', res => { if (res.status() >= 400) errors.push(res.status() + ' ' + res.url()); });
      page.on('requestfailed', req => { if (req.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(req.url()); });
      await page.goto(url);
      const cards = page.locator('.card-title');
      await cards.first().waitFor();
      assert.equal(await cards.count(), 3);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow');
      for (const id of ['space', 'forest', 'ocean']) {
        await page.locator('[data-feature="' + id + '"]').click();
        assert.equal(await page.locator('.hero-feature').getAttribute('data-project'), id);
        await page.locator('.hero-feature img').evaluate(img => img.decode());
      }
      await page.locator('#sort').selectOption('closing');
      assert.match(await cards.first().innerText(), /звёзд/);
      await page.locator('#sort').selectOption('funded');
      assert.match(await cards.first().innerText(), /океана/);
      await page.locator('[data-filter="ecology"]').click();
      assert.equal(await cards.count(), 1);
      await page.locator('#search').fill('звезд');
      assert.equal(await page.locator('#empty-state').isVisible(), true);
      await page.locator('#reset-filters').click();
      await page.locator('#search').fill('ЗВЕЗД');
      assert.equal(await cards.count(), 1);
      assert.match(await cards.first().innerText(), /звёзд/);
      await page.locator('[data-favorite="space"]').click();
      await page.reload();
      await page.locator('#saved-toggle').click();
      assert.equal(await cards.count(), 1);
      assert.match(await cards.first().innerText(), /звёзд/);
      await cards.first().getByRole('link').click();
      const dialog = page.locator('#project-dialog');
      await dialog.waitFor();
      assert.ok(await dialog.locator('.journal').isVisible());
      await dialog.locator('summary').click();
      const amount = dialog.locator('#amount');
      const output = () => dialog.locator('#projection').innerText().then(t => t.replace(/[\s\u00a0\u202f]/g, ''));
      await amount.fill('354000');
      assert.match(await output(), /Останетсясобрать0₽/);
      await amount.fill('500');
      assert.match(await output(), /546500₽/);
      for (const invalid of ['354001', '0', '-1', '1.5', '']) {
        await amount.fill(invalid);
        assert.equal(await amount.getAttribute('aria-invalid'), 'true');
        assert.match(await output(), /Введитецелуюсумму/);
      }
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await page.goto(url + '#project/forest');
      await dialog.waitFor();
      assert.match(await dialog.locator('h2').innerText(), /лес/);
      await dialog.locator('[data-close]').click();
      await page.locator('[data-open-draft]').first().click();
      const form = page.locator('#draft-form');
      await form.locator('[name="title"]').fill('Городские деревья');
      await form.locator('[name="goal"]').fill('50000');
      await form.locator('[name="description"]').fill('Наблюдаем за состоянием деревьев в двух городских парках.');
      await form.getByRole('button', { name: 'Сохранить черновик' }).click();
      await form.waitFor({ state: 'hidden' });
      await page.reload();
      await page.locator('[data-open-draft]').first().click();
      assert.equal(await form.locator('[name="title"]').inputValue(), 'Городские деревья');
      assert.equal(await form.locator('[name="goal"]').inputValue(), '50000');
      await page.keyboard.press('Escape');
      if (process.env.SCREENSHOT_DIR) {
        await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
        await page.screenshot({ path: path.join(process.env.SCREENSHOT_DIR, 'spektr-' + width + '.png') });
      }
      assert.deepEqual(errors, []);
      console.log('PASS ' + width + 'px: layout, assets, featured projects, catalog, favorites, journal, calculator, deep link, keyboard, draft');
      await context.close();
    }
  } finally {
    if (browser) await browser.close();
    if (server) server.kill();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
