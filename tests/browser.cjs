const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');
const { chromium } = require('playwright');

async function checkProfiles(page) {
  const open = page.locator('#account-open');
  const dialog = page.locator('#account-dialog');
  const name = dialog.locator('#profile-name');
  const create = dialog.locator('#profile-create button');
  const message = dialog.locator('#account-message');
  const list = dialog.locator('#profile-list');
  const close = () => dialog.locator('[data-close]').click();
  const guestDraft = await page.evaluate(() => localStorage.getItem('spektr:draft'));
  const draftButton = page.locator('.header-create');
  const draft = page.locator('#draft-form');
  const bookmark = page.locator('[data-favorite="sorting"]');
  await open.click();
  await create.click();
  assert.ok(await message.isVisible());
  assert.equal(await name.evaluate(el => document.activeElement === el), true);
  // The public-site run uses a disposable browser context with local test data.
  const nickname = 'Дана <А>';
  await name.fill(nickname);
  await create.click();
  assert.equal(await dialog.locator('#profile-identity').textContent(), nickname);
  await close();
  assert.equal(await bookmark.getAttribute('aria-pressed'), 'false');
  await bookmark.click();
  await draftButton.click();
  assert.equal(await draft.locator('[name="title"]').inputValue(), '');
  await draft.locator('[name="title"]').fill('Дананың жобасы');
  await draft.locator('[name="goal"]').fill('1200');
  await draft.locator('[name="description"]').fill('Қалалық саябақтағы ағаштардың жағдайын зерттейміз.');
  await draft.locator('[type="submit"]').click();
  await draft.waitFor({state:'hidden'});
  await page.reload();
  await open.click();
  assert.equal(await dialog.locator('#profile-identity').textContent(), nickname);
  await dialog.locator('#profile-logout').click();
  await close();
  assert.equal(await page.evaluate(() => localStorage.getItem('spektr:draft')), guestDraft);
  assert.equal(await bookmark.getAttribute('aria-pressed'), 'true');
  await open.click();
  await name.fill('  дАНА   <а> ');
  await create.click();
  assert.equal(await list.locator('option').count(), 1);
  assert.ok(await message.isVisible());
  await name.fill('Екінші адам');
  await create.click();
  await close();
  assert.equal(await bookmark.getAttribute('aria-pressed'), 'false');
  await draftButton.click();
  assert.equal(await draft.locator('[name="title"]').inputValue(), '');
  await page.keyboard.press('Escape');
  await open.click();
  await dialog.locator('#profile-logout').click();
  await list.selectOption({label:nickname});
  await dialog.locator('#profile-select button').click();
  await close();
  assert.equal(await bookmark.getAttribute('aria-pressed'), 'true');
  await draftButton.click();
  assert.equal(await draft.locator('[name="title"]').inputValue(), 'Дананың жобасы');
  await page.keyboard.press('Escape');
  await page.locator('#language').selectOption('en');
  await open.click();
  assert.equal(await dialog.locator('h2').textContent(), 'Profile');
  assert.equal(await dialog.locator('#profile-logout').textContent(), 'Sign out');
  await dialog.locator('#profile-logout').click();
  await close();
  await page.locator('#language').selectOption('kk');
}

async function checkViewport(page, width, url) {
  const ids = ['ocean','space','forest','river','strata','pendulum','crystal','polygon','solar','words','pottery','sunshine','echo','ridge','sorting'];
  const quotes = {KZT:1,USD:458.59,EUR:498.35,RUB:5.52,GBP:596.08,CNY:68.81,KGS:5.24,UZS:3.8/100,TRY:8.99,JPY:2.86,CHF:538.69,CAD:322.63,AED:124.87};
  const expected = {
    kk:['Жобаларды қарау','Ғылым саласы','Зерттеу күнделігі','Сіздің үлесіңіз','Сырдария','Нобайды сақтау'],
    ru:['Исследовать проекты','Область науки','Полевой журнал','Ваш вклад','Сырдарьи','Сохранить черновик'],
    en:['Explore projects','Research field','Field notes','Your contribution','Syr Darya','Save draft']
  };
  const cards = page.locator('.card-title');
  const dialog = page.locator('#project-dialog');
  const form = page.locator('#draft-form');
  const headerCurrency = page.locator('#currency');
  const lang = page.locator('#language');
  async function closeDialog() {
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'hidden'});
    await page.waitForFunction(() => !location.hash.startsWith('#project/'));
  }
  await page.goto(url);
  await cards.first().waitFor();
  assert.equal(await lang.inputValue(),'kk');
  assert.equal(await headerCurrency.inputValue(),'KZT');
  assert.equal(await cards.count(),15);
  assert.equal(await headerCurrency.locator('option').count(),13);
  for (const language of ['kk','ru','en']) {
    const [explore,field,journal,amountLabel,river,saveDraft] = expected[language];
    await lang.selectOption(language);
    assert.equal(await page.locator('html').getAttribute('lang'),language);
    assert.equal(await page.locator('.hero-actions a').first().innerText(),explore);
    const registration = {kk:'Тіркелу', ru:'Регистрация', en:'Sign up'}[language];
    const account = page.locator('#account-dialog');
    await page.getByRole('button', {name:registration, exact:true}).click();
    assert.equal(await account.locator('h2').textContent(),registration);
    await page.keyboard.press('Escape');
    await account.waitFor({state:'hidden'});
    assert.equal(await page.getByLabel(field,{exact:true}).filter({visible:true}).count(),1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),'Horizontal overflow: '+language+' '+width);
    const selections = await page.locator('#field option').evaluateAll(options=>options.slice(1).map(o=>o.value));
    assert.equal(selections.length,15);
    const fieldsToCheck = width === 1440 ? selections : ['water','ecology','computing'];
    for (const field of fieldsToCheck) {
      await page.locator('#field').selectOption(field);
      assert.equal(await cards.count(),1);
      await cards.first().getByRole('link').click();
      await dialog.waitFor();
      assert.equal(await dialog.locator('.journal .detail-topline').innerText().then(s=>s.toLocaleLowerCase()),journal.toLocaleLowerCase());
      assert.equal(await dialog.locator('.budget-row').count(),3);
      assert.equal(await dialog.locator('.detail-grid li').count(),3);
      await closeDialog();
    }
    await page.locator('#field').selectOption('water');
    assert.ok((await cards.first().innerText()).includes(river));
    await page.locator('#search').fill('xxxxxxx');
    assert.ok(await page.locator('#empty-state').isVisible());
    await page.locator('#reset-filters').click();
    assert.equal(await cards.count(),15);
    for (const code of (width === 1440 ? Object.keys(quotes) : ['KZT','JPY','USD'])) {
      await headerCurrency.selectOption(code);
      const scale = code === 'JPY' ? 1 : 100;
      const minor = rub => Math.round(rub * quotes.RUB / quotes[code] * scale);
      const money = v => {
        if (language === 'en') return new Intl.NumberFormat('en-US', {style:'currency',currency:code,minimumFractionDigits:0,maximumFractionDigits:scale===1?0:2}).format(v/scale);
        const symbols = {KZT:'₸',RUB:'₽',USD:'$',EUR:'€',GBP:'£',JPY:'¥',TRY:'₺',CAD:'CA$'};
        return new Intl.NumberFormat('ru-RU', {maximumFractionDigits:2}).format(v/scale) + '\u00a0' + (symbols[code] || code);
      };
      assert.equal(await page.locator('.card-funding span').first().textContent(), money(minor(864000)));
      await cards.first().getByRole('link').click();
      await dialog.waitFor();
      await dialog.locator('summary').click();
      assert.equal(await dialog.locator('label[for="amount"]').textContent(),amountLabel+' ('+code+')');
      const input = dialog.locator('#amount');
      const remaining = minor(1200000)-minor(864000);
      assert.equal(Number(await input.getAttribute('max')),remaining/scale);
      await input.fill(String(remaining/scale));
      assert.equal(await input.getAttribute('aria-invalid'),'false');
      assert.ok((await dialog.locator('output').textContent()).includes(money(0)));
      await input.fill(String((remaining+1)/scale));
      assert.equal(await input.getAttribute('aria-invalid'),'true');
      await input.fill('0');
      assert.equal(await input.getAttribute('aria-invalid'),'true');
      await closeDialog();
    }
    await page.locator('[data-open-draft]').first().click();
    assert.equal(await form.locator('button[type="submit"]').innerText(),saveDraft);
    assert.equal(await form.locator('[name="category"] option').count(),16);
    await page.keyboard.press('Escape');
  }
  await page.reload();
  assert.equal(await lang.inputValue(),'en');
  await page.locator('[data-feature="forest"]').click();
  await page.locator('.hero-feature').click();
  await dialog.waitFor();
  assert.match(await dialog.locator('h2').innerText(),/urban forest/);
  await closeDialog();
  await page.locator('[data-favorite="sorting"]').click();
  await page.locator('#saved-toggle').click();
  assert.equal(await cards.count(),1);
  await lang.selectOption('ru');
  assert.match(await cards.first().innerText(),/сортировки/i);
  await page.locator('#reset-saved').click();
  await page.locator('#sort').selectOption('closing');
  assert.ok((await cards.first().locator('a').getAttribute('href')).endsWith('/space'));
  await page.locator('#sort').selectOption('funded');
  assert.ok((await cards.first().locator('a').getAttribute('href')).endsWith('/ocean'));
  await page.locator('#search').fill('ЗВЕЗД');
  assert.equal(await cards.count(),1);
  await page.locator('#search').fill('');
  await page.goto(url+'#project/'+ids.at(-1));
  await dialog.waitFor();
  assert.ok(await dialog.locator('.data-chart').isVisible());
  await closeDialog();
  await headerCurrency.selectOption('USD');
  await page.evaluate(() => localStorage.setItem('spektr:draft',JSON.stringify({
    title:'Первый черновик',category:'other',goal:'50000',description:'Описание исследования из предыдущей версии проекта.'
  })));
  await page.locator('[data-open-draft]').first().click();
  const goal = form.locator('[name="goal"]');
  const draftCurrency = form.locator('[name="currency"]');
  assert.equal(await draftCurrency.inputValue(),'RUB');
  assert.equal(await goal.inputValue(),'50000');
  await draftCurrency.selectOption('KZT');
  assert.equal(await goal.inputValue(),'276000');
  await draftCurrency.selectOption('USD');
  await draftCurrency.selectOption('RUB');
  assert.equal(await goal.inputValue(),'50000');
  await draftCurrency.selectOption('USD');
  await form.locator('[name="category"]').selectOption('geology');
  await goal.fill('123.45');
  await form.locator('[type="submit"]').click();
  await form.waitFor({state:'hidden'});
  await page.reload();
  await page.locator('[data-open-draft]').first().click();
  assert.equal(await draftCurrency.inputValue(),'USD');
  assert.equal(await goal.inputValue(),'123.45');
  assert.equal(await form.locator('[name="category"]').inputValue(),'geology');
  await page.keyboard.press('Escape');
  await page.locator('#saved-toggle').click();
  assert.equal(await cards.count(),1);
  await page.locator('#reset-saved').click();
  await lang.selectOption('kk');
  await headerCurrency.selectOption('KZT');
  if (process.env.SCREENSHOT_DIR) {
    await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
    await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,'v03-'+width+'.png')});
  }
}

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
      await checkViewport(page, width, url);
      await checkProfiles(page);
      assert.deepEqual(errors, []);
      console.log('PASS '+width+'px: catalog, currencies, drafts, local registration, duplicate names, sign-in/out, separate profiles and guest data');
      await context.close();
    }
  } finally {
    if (browser) await browser.close();
    if (server) server.kill();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
