'use strict';

// KZT per currency unit, National Bank of Kazakhstan, 2026-12-08.
// The official UZS quotation is per 100 units.
const rates = {"KZT":1,"USD":458.59,"EUR":498.35,"RUB":5.52,"GBP":596.08,"CNY":68.81,"KGS":5.24,"UZS":0.038,"TRY":8.99,"JPY":2.86,"CHF":538.69,"CAD":322.63,"AED":124.87};
const $ = (selector) => document.querySelector(selector);
const locales = { kk: 'kk-KZ', ru: 'ru-RU', en: 'en-US' };
const rateDate = new Date('2026-12-08T12:00:00Z');
const featuredIds = ['ocean', 'space', 'forest'];
const projectById = new Map(projects.map(p => [p.id, p]));
const currencyCodes = Object.keys(rates);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('spektr:' + key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem('spektr:' + key, JSON.stringify(value)); return true; } catch { return false; }
}
const storedLanguage = read('language', 'kk');
const storedCurrency = read('currency', 'KZT');
let language = Object.hasOwn(locales, storedLanguage) ? storedLanguage : 'kk';
let currency = currencyCodes.includes(storedCurrency) ? storedCurrency : 'KZT';
const profilePrefix = 'profile-name:';
const activeTabKey = 'spektr:active-profile';
function tabProfile() {
  try {
    const id = sessionStorage.getItem(activeTabKey);
    return id && typeof read(profilePrefix + id, null) === 'string' ? id : null;
  } catch { return null; }
}
let activeProfile = tabProfile();
function personalKey(name) { return activeProfile ? 'profile-data:' + activeProfile + ':' + name : name; }
function readFavorites() {
  const items = read(personalKey('favorites'), []);
  return new Set(Array.isArray(items) ? items.filter(id => projectById.has(id)) : []);
}
let favorites = readFavorites();
let featureId = 'ocean';
let onlySaved = false;
let toastTimer;
let draftAnchor;
const form = $('#draft-form');
const fields = form.elements;

function t(key, replacements = {}) {
  return strings[key][language].replace(/\{(\w+)\}/g, (_, name) => replacements[name]);
}
const normalize = text => text.normalize('NFC').trim().toLocaleLowerCase(locales[language]).replaceAll('ё', 'е');
const currencySymbols = {KZT:'₸',USD:'$',EUR:'€',RUB:'₽',GBP:'£',CNY:'CNY',KGS:'KGS',UZS:'UZS',TRY:'₺',JPY:'¥',CHF:'CHF',CAD:'CA$',AED:'AED'};
function number(value, digits = 3) {
  const formatter = new Intl.NumberFormat('en-US', {maximumFractionDigits:digits});
  if (language === 'en') return formatter.format(value);
  return formatter.formatToParts(value).map(part => {
    if (part.type === 'group') return '\u00a0';
    if (part.type === 'decimal') return ',';
    return part.value;
  }).join('');
}
function quantity(n, kind) {
  if (language === 'kk') return `${n} ${kind === 'day' ? 'күн' : 'жоба'}`;
  if (language === 'en') return `${n} ${kind === 'day' ? 'day' : 'project'}${n === 1 ? '' : 's'}`;
  const last = n % 10, pair = n % 100;
  const form = last === 1 && pair !== 11 ? 'one' : last >= 2 && last <= 4 && (pair < 12 || pair > 14) ? 'few' : 'many';
  const words = kind === 'day' ? {one:'день', few:'дня', many:'дней'} : {one:'проект', few:'проекта', many:'проектов'};
  return `${n} ${words[form]}`;
}
function notice(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  $('#toast').classList.add('is-visible');
  toastTimer = setTimeout(() => $('#toast').classList.remove('is-visible'), 3200);
}

// Use integer minor units after conversion. The displayed goal and total then
// agree with the calculator, including currencies without a minor unit.
function scale(code) { return code === 'JPY' ? 1 : 100; }
function convertMinor(value, from, to) {
  return Math.round(value * rates[from] / rates[to] * scale(to));
}
function formatMinor(value, code = currency) {
  if (language !== 'en') return number(value / scale(code), scale(code) === 1 ? 0 : 2) + '\u00a0' + currencySymbols[code];
  return new Intl.NumberFormat(locales[language], {
    style: 'currency', currency: code, minimumFractionDigits: 0,
    maximumFractionDigits: scale(code) === 1 ? 0 : 2
  }).format(value / scale(code));
}
const money = rubles => formatMinor(convertMinor(rubles, 'RUB', currency));
function inputValue(minor, code) { return String(minor / scale(code)); }
function inputMinor(input, code) {
  const value = input.valueAsNumber;
  const scaled = Math.round(value * scale(code));
  if (!Number.isSafeInteger(scaled) || input.validity.stepMismatch) return NaN;
  return scaled;
}
function addOptions(select, items, value) {
  select.replaceChildren(...items.map(([id, label]) => new Option(label, id)));
  select.value = value;
}
function updateCurrencyOptions(select, selected, longNames) {
  addOptions(select, currencyCodes.map(code => [code, longNames ? `${code} · ${currencyNames[code][language]}` : code]), selected);
  for (const option of select.options) option.title = currencyNames[option.value][language];
}
function localize() {
  const field = $('#field').value || 'all';
  document.documentElement.lang = language;
  document.title = t('siteTitle');
  $('meta[name="description"]').content = t('meta');
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', t(el.dataset.label));
  for (const el of document.querySelectorAll('[data-placeholder]')) el.placeholder = t(el.dataset.placeholder);
  for (const el of document.querySelectorAll('.brand-name')) el.textContent = language === 'en' ? 'spektr' : 'спектр';
  const iso = rateDate.toISOString().slice(0,10);
  const date = language === 'en' ? iso : iso.split('-').reverse().join('.');
  $('.rate-date').textContent = t('rateDate', {date});
  $('#language').value = language;
  updateCurrencyOptions($('#currency'), currency, false);
  const fieldOptions = Object.entries(fieldNames).map(([id, name]) => [id, name[language]]);
  addOptions($('#field'), [['all', t('all')], ...fieldOptions], field);
  addOptions(fields.category, [...fieldOptions, ['other', t('other')]], fields.category.value || 'biology');
  updateCurrencyOptions(fields.currency, fields.currency.value || currency, true);
  renderAccount();
  selectFeature(featureId);
  renderProjects();
}
function selectFeature(id) {
  const p = projectById.get(id);
  const feature = $('.hero-feature');
  featureId = id;
  feature.dataset.project = id;
  feature.setAttribute('aria-label', `${t('openProject')} · ${p.title[language]}`);
  const image = feature.querySelector('img');
  image.src = p.image;
  image.alt = p.alt[language];
  feature.querySelector('.feature-index').textContent = `${featuredIds.indexOf(id) + 1} / ${featuredIds.length}`;
  feature.querySelector('.feature-category').textContent = `${fieldNames[p.category][language]} · ${t('demo')}`;
  feature.querySelector('.feature-title').textContent = p.headline[language];
  feature.querySelector('.feature-bottom > span').textContent = p.caption[language];
  document.querySelectorAll('[data-feature]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.feature === id)));
}
function teamName(p) { return p.team ? p.team[language] : t('fieldTeam', {name:p.teamName}); }
function chart(p) {
  const c = p.chart;
  const max = Math.max(...c.y);
  const bars = c.y.map((y, i) => `<i style="height:${100*y/max}%" title="${number(c.x[i])} · ${number(y)}"></i>`).join('');
  return `<div class="data-chart" style="--chart-bg:${c.background};--chart-ink:${c.color}" role="img" aria-label="${escapeHTML(c.measure[language])}. ${c.x.map((x,i)=>`${number(x)}: ${number(c.y[i])}`).join(', ')}">
    <span class="chart-unit">${escapeHTML(c.measure[language])}</span><div class="chart-bars" aria-hidden="true">${bars}</div>
    <span class="chart-range"><span>${number(c.x[0])}</span><span>${number(c.x.at(-1))}</span></span></div>`;
}
function card(p) {
  const pct = Math.round(100 * p.raised / p.goal);
  const title = escapeHTML(p.title[language]);
  const saved = favorites.has(p.id);
  const art = p.chart ? chart(p) : `<img src="${p.image}" alt="" loading="lazy" width="800" height="500">`;
  return `<article class="project-card"><a class="card-image-link" href="#project/${p.id}" tabindex="-1" aria-hidden="true">${art}<span class="card-category">${fieldNames[p.category][language]}</span></a>
    <button class="icon-button favorite-button" data-favorite="${p.id}" aria-pressed="${saved}" aria-label="${t(saved?'unsave':'save')} · ${title}">${icon('heart')}</button>
    <div class="card-content"><p class="card-team"><span class="team-marker"></span>${escapeHTML(teamName(p))}</p>
      <h3 class="card-title"><a href="#project/${p.id}">${title}</a></h3><p class="card-description">${escapeHTML(p.description[language])}</p>
      <div class="card-funding"><span>${money(p.raised)}</span><span class="percent">${pct}%</span></div>
      <div class="progress-track" role="progressbar" aria-label="${t('progress')}" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="--progress:${pct}%"></div></div>
      <div class="card-meta"><span>${t('target',{amount:money(p.goal)})}</span><span class="time">${icon('clock')}${quantity(p.days,'day')}</span></div>
    </div></article>`;
}
function renderProjects() {
  const query = normalize($('#search').value);
  const category = $('#field').value;
  const result = projects.filter(p => (category === 'all' || category === p.category) && (!onlySaved || favorites.has(p.id)) &&
    normalize([p.title[language], p.description[language], teamName(p), fieldNames[p.category][language]].join(' ')).includes(query));
  if ($('#sort').value === 'closing') result.sort((a,b)=>a.days-b.days);
  if ($('#sort').value === 'funded') result.sort((a,b)=>b.raised/b.goal-a.raised/a.goal);
  $('#project-grid').innerHTML = result.map(card).join('');
  $('#project-count').textContent = quantity(result.length, 'project');
  $('#empty-state').hidden = result.length > 0;
  $('#saved-banner').hidden = !onlySaved;
  $('#saved-toggle').setAttribute('aria-pressed', String(onlySaved));
  $('#saved-count').textContent = favorites.size;
  $('#saved-count').hidden = !favorites.size;
}
function openProject(p) {
  const art = p.chart ? chart(p) : `<img src="${p.image}" alt="${escapeHTML(p.alt[language])}">`;
  const steps = p.steps ? p.steps.map(s=>s[language]) : [t('designStep'), p.method[language], t('publishStep')];
  const budget = p.budget ? p.budget.map(b=>[b.label[language], b.amount]) :
    [[t('materials'), p.goal*0.4], [t('observations'), p.goal*0.45], [t('report'), p.goal*0.15]];
  // Allocate the rounding residue to the last line so displayed budget lines add up.
  const goal = convertMinor(p.goal,'RUB',currency);
  const raised = convertMinor(p.raised,'RUB',currency);
  const remaining = goal-raised;
  let allocated = 0;
  const rows = budget.map(([name, rubles], i) => {
    const value = i === budget.length-1 ? goal-allocated : convertMinor(rubles,'RUB',currency);
    allocated += value;
    return `<div class="budget-row"><span>${escapeHTML(name)}</span><strong>${formatMinor(value)}</strong></div>`;
  }).join('');
  $('#project-detail').innerHTML = `<div class="detail-image">${art}<button class="icon-button close-dialog" data-close aria-label="${t('close')}">${icon('close')}</button></div>
    <div class="detail-body"><p class="detail-topline">${fieldNames[p.category][language]} · ${t('demo')}</p>
    <h2 id="detail-title">${escapeHTML(p.title[language])}</h2><p class="detail-description">${escapeHTML((p.question || p.description)[language])}</p>
    <div class="detail-grid"><section><h3>${t('plan')}</h3><ol>${steps.map(s=>`<li>${escapeHTML(s)}</li>`).join('')}</ol></section>
    <section class="budget"><h3>${t('budget',{amount:formatMinor(goal)})}</h3>${rows}</section></div>
    <section class="journal"><p class="detail-topline">${t('journal')}</p><h3>${escapeHTML(p.journalTitle[language])}</h3><p>${escapeHTML(p.journalText[language])}</p></section>
    <details class="contribution"><summary>${t('calc')}</summary><p>${t('calcHelp')}</p><label for="amount">${t('amount')} (${currency})</label>
    <input id="amount" type="number" inputmode="decimal" min="${1/scale(currency)}" step="${1/scale(currency)}" max="${inputValue(remaining,currency)}"
     value="${inputValue(Math.min(100*scale(currency),remaining),currency)}" aria-describedby="projection"><output id="projection" for="amount" aria-live="polite"></output></details></div>`;
  const amount = $('#amount');
  function projectContribution() {
    const value = inputMinor(amount, currency);
    const valid = value >= 1 && value <= remaining;
    amount.setAttribute('aria-invalid', String(!valid));
    $('#projection').textContent = valid ? t('projection',{total:formatMinor(raised+value),rest:formatMinor(remaining-value)}) :
      t('amountError',{min:formatMinor(1),max:formatMinor(remaining)});
  }
  amount.addEventListener('input', projectContribution);
  projectContribution();
  const dialog = $('#project-dialog');
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('modal-open');
}
function syncHash() {
  const id = location.hash.match(/^#project\/([\w-]+)$/)?.[1];
  if (projectById.has(id)) openProject(projectById.get(id));
  else if ($('#project-dialog').open) $('#project-dialog').close();
}
function resetFilters() {
  onlySaved = false;
  $('#field').value = 'all';
  $('#search').value = '';
  renderProjects();
}
function setGoalLimits(code) {
  fields.goal.min = fields.goal.step = String(1 / scale(code));
  fields.goal.max = inputValue(convertMinor(100000000, 'RUB', code), code);
}
function openDraft() {
  const data = read(personalKey('draft'), null);
  form.reset();
  // Version 0.2 stored goals in rubles without a currency field.
  const code = data ? (currencyCodes.includes(data.currency) ? data.currency : 'RUB') : currency;
  fields.currency.value = code;
  fields.title.value = data?.title ?? '';
  fields.description.value = data?.description ?? '';
  fields.category.value = Object.hasOwn(fieldNames, data?.category) ? data.category : data?.category === 'other' ? 'other' : 'biology';
  setGoalLimits(code);
  fields.goal.value = data?.goal ?? '';
  draftAnchor = { code, value:fields.goal.valueAsNumber };
  $('#draft-error').hidden = true;
  $('#draft-dialog').showModal();
  document.body.classList.add('modal-open');
}
fields.goal.addEventListener('input', () => { draftAnchor = {code:fields.currency.value, value:fields.goal.valueAsNumber}; });
fields.currency.addEventListener('change', () => {
  const code = fields.currency.value;
  setGoalLimits(code);
  if (Number.isFinite(draftAnchor.value)) fields.goal.value = inputValue(convertMinor(draftAnchor.value,draftAnchor.code,code),code);
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.title = data.title.trim();
  data.description = data.description.trim();
  const error = $('#draft-error');
  let message;
  if (data.title.length < 5 || data.description.length < 20) message = t('draftError');
  else if (!fields.goal.validity.valid) message = t('goalError',{min:formatMinor(1,data.currency),max:moneyLimit(data.currency)});
  else if (!save(personalKey('draft'),data)) message = t('storageError');
  if (message) { error.textContent = message; error.hidden = false; return; }
  $('#draft-dialog').close();
  notice(t('savedDraft'));
});
function moneyLimit(code) { return formatMinor(convertMinor(100000000,'RUB',code),code); }

document.addEventListener('click', e => {
  const el = e.target;
  const feature = el.closest('[data-feature]');
  if (feature) { selectFeature(feature.dataset.feature); return; }
  const favorite = el.closest('[data-favorite]');
  if (favorite) {
    const id = favorite.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    if (!save(personalKey('favorites'),[...favorites])) notice(t('temporary'));
    renderProjects();
    (document.querySelector(`[data-favorite="${id}"]`) || $('#saved-toggle')).focus({preventScroll:true});
    return;
  }
  if (el.closest('.hero-feature')) { location.hash = 'project/' + featureId; return; }
  if (el.closest('[data-open-draft]')) { openDraft(); return; }
  if (el.closest('[data-close]')) el.closest('dialog').close();
});
document.querySelectorAll('dialog').forEach(dialog => {
  let backdropDown = false;
  function outside(e) {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  }
  dialog.addEventListener('pointerdown', e => { backdropDown = e.target === dialog && outside(e); });
  dialog.addEventListener('click', e => { if (backdropDown && e.target === dialog && outside(e)) dialog.close(); backdropDown = false; });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open');
    if (dialog.id === 'project-dialog' && location.hash.startsWith('#project/')) history.replaceState(null,'','#projects');
  });
});
$('#field').addEventListener('change',renderProjects);
$('#sort').addEventListener('change',renderProjects);
$('#search').addEventListener('input',renderProjects);
$('#saved-toggle').addEventListener('click',() => {
  onlySaved = !onlySaved;
  $('#field').value = 'all';
  $('#search').value = '';
  renderProjects();
  $('#projects').scrollIntoView();
});
$('#reset-saved').addEventListener('click',resetFilters);
$('#reset-filters').addEventListener('click',resetFilters);
function storedProfiles() {
  const list = [];
  const prefix = 'spektr:' + profilePrefix;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(prefix)) continue;
      const id = key.slice(prefix.length);
      const name = read(profilePrefix + id, null);
      if (id && typeof name === 'string') list.push([id, name]);
    }
  } catch { return []; }
  return list.sort((a,b) => a[1].localeCompare(b[1], locales[language]));
}
function renderAccount() {
  const list = storedProfiles();
  const current = list.find(([id]) => id === activeProfile);
  const key = current ? 'profile' : list.length ? 'signIn' : 'register';
  const label = $('#account-open span');
  label.dataset.i18n = key;
  label.textContent = $('#account-title').textContent = t(key);
  $('#account-guest').hidden = Boolean(current);
  $('#account-current').hidden = !current;
  $('#profile-identity').textContent = current?.[1] || '';
  $('#profile-select').hidden = !list.length;
  const select = $('#profile-list');
  const previous = list.some(([id]) => id === select.value) ? select.value : list[0]?.[0];
  addOptions(select, list, previous || '');
}
function accountMessage(key) {
  const el = $('#account-message');
  el.textContent = key ? t(key) : '';
  el.hidden = !key;
}
function switchProfile(id) {
  activeProfile = id;
  try {
    if (id) sessionStorage.setItem(activeTabKey, id);
    else sessionStorage.removeItem(activeTabKey);
  } catch { /* In restricted browsers the selection lasts for this page. */ }
  favorites = readFavorites();
  onlySaved = false;
  form.reset();
  $('#profile-create').reset();
  renderAccount();
  renderProjects();
  $('#account-title').focus();
}
$('#profile-create').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#profile-name');
  const name = input.value.normalize('NFKC').trim().replace(/\s+/gu,' ');
  const length = Array.from(name).length;
  if (length < 2 || length > 40 || /\p{Cc}/u.test(name)) {
    accountMessage('nameError'); input.focus(); return;
  }
  const id = name.toLowerCase();
  if (read(profilePrefix + id, null) !== null) {
    renderAccount();
    $('#profile-list').value = id;
    accountMessage('duplicateProfile'); input.focus(); return;
  }
  if (!save(profilePrefix + id, name)) { accountMessage('profileStorageError'); return; }
  switchProfile(id);
  accountMessage('profileCreated');
});
$('#profile-select').addEventListener('submit', e => {
  e.preventDefault();
  const id = $('#profile-list').value;
  if (typeof read(profilePrefix + id, null) !== 'string') {
    renderAccount(); accountMessage('profileMissing'); return;
  }
  switchProfile(id);
  accountMessage();
});
$('#profile-logout').addEventListener('click', () => {
  switchProfile(null);
  accountMessage('signedOut');
});
window.addEventListener('storage', e => {
  if (e.storageArea !== localStorage) return;
  if (!e.key || e.key === 'spektr:' + personalKey('favorites')) {
    favorites = readFavorites();
    renderProjects();
  }
  if (!e.key || e.key.startsWith('spektr:' + profilePrefix)) {
    if (activeProfile && !read(profilePrefix + activeProfile, null)) {
      if ($('#draft-dialog').open) $('#draft-dialog').close();
      switchProfile(null);
    } else renderAccount();
  }
});
$('#account-open').addEventListener('click', () => {
  accountMessage();
  renderAccount();
  $('#account-dialog').showModal();
  if (!activeProfile) ($('#profile-select').hidden ? $('#profile-name') : $('#profile-list')).focus();
  document.body.classList.add('modal-open');
});
$('#language').addEventListener('change', () => {
  language = $('#language').value;
  save('language',language);
  $('#toast').classList.remove('is-visible');
  localize();
});
$('#currency').addEventListener('change', () => {
  currency = $('#currency').value;
  save('currency',currency);
  renderProjects();
});
window.addEventListener('hashchange',syncHash);
localize();
syncHash();
