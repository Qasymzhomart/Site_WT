'use strict';

// Demo fixtures only. These are not real researchers, campaigns or fundraising totals.
const projects = [
  {
    id: 'ocean',
    headline: "Маленькие организмы. Большие ответы.",
    caption: "Открываем невидимую жизнь океана",
    journalTitle: "Первые точки на карте",
    journalText: "Команда сопоставила глубину и доступность трёх прибрежных участков. На следующем выезде наблюдатели проверят, можно ли брать повторные пробы в одинаковых условиях.",
    category: 'biology', categoryLabel: 'Биология',
    title: 'Невидимая жизнь океана', team: 'Лаборатория «Глубина»',
    description: 'Исследуем морской планктон, чтобы лучше понять, как меняются океанские экосистемы.',
    image: 'assets/plankton.webp', alt: 'Художественная визуализация синего светящегося планктона',
    raised: 864000, goal: 1200000, days: 24,
    question: 'Можно ли по составу планктона заметить изменения в морской экосистеме раньше, чем они станут видны на поверхности? В этом демонстрационном исследовании команда планирует сравнить образцы воды из нескольких участков побережья и собрать открытый каталог наблюдений.',
    steps: ['Подготовить протокол и выбрать точки отбора проб.', 'Провести экспедицию и микроскопическое исследование.', 'Опубликовать набор данных, методы и ограничения.'],
    budget: [['Экспедиция и сбор проб', 480000], ['Лабораторные анализы', 540000], ['Обработка и открытые данные', 180000]]
  },
  {
    id: 'space',
    headline: "Планета в тени звезды.",
    caption: "Читаем свет далёких миров",
    journalTitle: "Как отличить сигнал от шума",
    journalText: "Для проверки метода команда выбрала звёзды с известными транзитами. По ним исследователи оценят, какие изменения яркости удаётся заметить в шумных наблюдениях.",
    category: 'space', categoryLabel: 'Космос',
    title: 'Новые миры у соседних звёзд', team: 'Команда «Орбита»',
    description: 'Ищем следы далёких планет в едва заметных изменениях яркости звёзд.',
    image: 'assets/space.svg', alt: 'Иллюстрация планеты с кольцами на фоне звёзд',
    raised: 546000, goal: 900000, days: 18,
    question: 'Какие слабые сигналы могут скрываться в наблюдениях за близкими звёздами? В этом учебном примере команда разрабатывает открытый алгоритм поиска изменений яркости и проверяет его на известных данных. Найденные кандидаты потребуют независимых наблюдений.',
    steps: ['Собрать и очистить открытые данные наблюдений.', 'Разработать и проверить алгоритм поиска сигналов.', 'Опубликовать код и каталог кандидатов для проверки.'],
    budget: [['Вычисления и хранение', 360000], ['Дополнительные наблюдения', 405000], ['Публикация данных и кода', 135000]]
  },
  {
    id: 'forest',
    headline: "Город под кроной.",
    caption: "Сравниваем деревья разных районов",
    journalTitle: "Два маршрута через город",
    journalText: "Для пробной прогулки выбраны парк и оживлённая улица. Наблюдатели пройдут оба маршрута в один день и запишут, насколько различаются температура и плотность тени.",
    category: 'ecology', categoryLabel: 'Экология',
    title: 'Что расскажет нам городской лес?', team: 'Исследовательская группа «Лист»',
    description: 'Создаём карту состояния деревьев и изучаем, как зелёные зоны переживают жару.',
    image: 'assets/forest.svg', alt: 'Ботаническая иллюстрация зелёной ветки с листьями',
    raised: 327000, goal: 600000, days: 32,
    question: 'Как условия в разных районах города связаны с состоянием деревьев? Демонстрационный проект объединяет полевые измерения и наблюдения жителей. Результатом станет открытая карта с описанием методики, чтобы её можно было воспроизвести в другом городе.',
    steps: ['Разметить участки и согласовать метод наблюдения.', 'Измерить температуру, влажность и состояние деревьев.', 'Подготовить открытую карту и исследовательский отчёт.'],
    budget: [['Полевое оборудование', 240000], ['Измерения и обработка', 270000], ['Открытая карта и отчёт', 90000]]
  }
];

const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const readStorage = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const writeStorage = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
const storedFavorites = readStorage('spektr:favorites', []);
const favorites = new Set(Array.isArray(storedFavorites) ? storedFavorites.filter((id) => projects.some((project) => project.id === id)) : []);
let activeCategory = 'all';
let onlySaved = false;
let toastTimer;

function showToast(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  $('#toast').classList.add('is-visible');
  toastTimer = setTimeout(() => $('#toast').classList.remove('is-visible'), 3500);
}

const plural = new Intl.PluralRules('ru');
const daysLabel = (value) => ({ one: 'день', few: 'дня', many: 'дней' }[plural.select(value)] || 'дней');
const normalize = (value) => value.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е');

function selectFeature(id) {
  const index = projects.findIndex((project) => project.id === id);
  const project = projects[index];
  const feature = $('.hero-feature');
  feature.dataset.project = id;
  feature.setAttribute('aria-label', 'Открыть проект: ' + project.title);
  const image = feature.querySelector('img');
  image.src = project.image;
  image.alt = project.alt;
  feature.querySelector('.feature-index').textContent = (index + 1) + ' / ' + projects.length;
  feature.querySelector('.feature-title').textContent = project.headline;
  feature.querySelector('.feature-category').textContent = project.categoryLabel + ' · Демопроект';
  feature.querySelector('.feature-bottom > span').textContent = project.caption;
  document.querySelectorAll('[data-feature]').forEach((item) => {
    item.setAttribute('aria-pressed', String(item.dataset.feature === id));
  });
}

function renderProjects() {
  const query = normalize($('#search').value);
  const visible = projects.filter((project) =>
    (activeCategory === 'all' || project.category === activeCategory) &&
    (!onlySaved || favorites.has(project.id)) &&
    normalize(`${project.title} ${project.description} ${project.team} ${project.categoryLabel}`).includes(query)
  );
  if ($('#sort').value === 'closing') visible.sort((a, b) => a.days - b.days);
  if ($('#sort').value === 'funded') visible.sort((a, b) => b.raised / b.goal - a.raised / a.goal);
  $('#project-count').textContent = `${String(visible.length).padStart(2, '0')} ${visible.length === 1 ? 'проект' : visible.length === 0 ? 'проектов' : 'проекта'}`;
  $('#project-grid').innerHTML = visible.map((project) => {
    const percent = Math.round(project.raised / project.goal * 100);
    const isSaved = favorites.has(project.id);
    return `<article class="project-card">
      <a class="card-image-link" href="#project/${project.id}" data-project="${project.id}" tabindex="-1" aria-hidden="true"><img src="${project.image}" alt="" width="800" height="500" loading="lazy"><span class="card-category">${project.categoryLabel}</span></a>
      <button class="icon-button favorite-button" data-favorite="${project.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Убрать из избранного' : 'В избранное'}: ${escapeHTML(project.title)}">${icon('heart')}</button>
      <div class="card-content"><p class="card-team"><span class="team-marker"></span>${project.team}</p><h3 class="card-title"><a href="#project/${project.id}" data-project="${project.id}">${project.title}</a></h3><p class="card-description">${project.description}</p>
      <div class="card-funding"><span>${money(project.raised)}</span><span class="percent">${percent}%</span></div><div class="progress-track" role="progressbar" aria-label="Демонстрационный прогресс сбора" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="--progress:${percent}%"></div></div><div class="card-meta"><span>из ${money(project.goal)}</span><span class="time">${icon('clock')}${project.days} ${daysLabel(project.days)}</span></div></div>
    </article>`;
  }).join('');
  $('#empty-state').hidden = visible.length > 0;
  $('#saved-banner').hidden = !onlySaved;
  $('#saved-toggle').setAttribute('aria-pressed', String(onlySaved));
  $('#saved-count').textContent = favorites.size;
  $('#saved-count').hidden = favorites.size === 0;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    const active = button.dataset.filter === activeCategory;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function openProject(id) {
  const project = projects.find((item) => item.id === id);
  if (!project) return;
  $('#project-detail').innerHTML = `<div class="detail-image"><img src="${project.image}" alt="${project.alt}"><button class="icon-button close-dialog" data-close aria-label="Закрыть">${icon('close')}</button></div><div class="detail-body"><p class="detail-topline">${project.categoryLabel.toUpperCase()} · ДЕМОПРОЕКТ</p><h2 id="detail-title">${project.title}</h2><p class="detail-description">${project.question}</p><div class="detail-grid"><section><h3>План исследования</h3><ol>${project.steps.map((step) => `<li>${step}</li>`).join('')}</ol></section><section class="budget"><h3>На что пойдут ${money(project.goal)}</h3>${project.budget.map(([label, amount]) => `<div class="budget-row"><span>${label}</span><strong>${money(amount)}</strong></div>`).join('')}</section></div><section class="journal">
    <p class="detail-topline">Полевой журнал · Учебная запись</p>
    <h3>${project.journalTitle}</h3><p>${project.journalText}</p>
  </section>
  <details class="contribution"><summary>Рассчитать вклад</summary>
    <p>Посмотрите, как изменилась бы сумма сбора. Это расчёт без оплаты.</p>
    <label for="amount">Ваш вклад, ₽</label>
    <input id="amount" type="number" min="1" step="1" max="${project.goal - project.raised}" value="1000" inputmode="numeric" aria-describedby="projection">
    <output id="projection" for="amount" aria-live="polite"></output>
  </details></div>`;
  const amount = $('#amount');
  function updateProjection() {
    const remaining = project.goal - project.raised;
    const value = amount.valueAsNumber;
    const valid = Number.isSafeInteger(value) && value >= 1 && value <= remaining;
    amount.setAttribute('aria-invalid', String(!valid));
    $('#projection').textContent = valid
      ? `Сумма с вашим вкладом — ${money(project.raised + value)}. Останется собрать ${money(remaining - value)}.`
      : `Введите целую сумму от 1 до ${money(remaining)}.`;
  }
  amount.addEventListener('input', updateProjection);
  updateProjection();
  if (!$('#project-dialog').open) $('#project-dialog').showModal();
  $('#project-dialog').scrollTop = 0;
  document.body.classList.add('modal-open');
}

function resetFilters() {
  activeCategory = 'all';
  onlySaved = false;
  $('#search').value = '';
  renderProjects();
}

document.addEventListener('click', (event) => {
  const feature = event.target.closest('[data-feature]');
  if (feature) { selectFeature(feature.dataset.feature); return; }
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) {
    const id = favorite.dataset.favorite;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    if (!writeStorage('spektr:favorites', [...favorites])) showToast('Избранное сохранится только до перезагрузки.');
    renderProjects();
    document.querySelector(`[data-favorite="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  const filter = event.target.closest('[data-filter]');
  if (filter) { activeCategory = filter.dataset.filter; renderProjects(); return; }
  const project = event.target.closest('[data-project]');
  if (project) {
    event.preventDefault();
    const hash = `#project/${project.dataset.project}`;
    if (location.hash === hash) openProject(project.dataset.project);
    else location.hash = hash;
    return;
  }
  if (event.target.closest('[data-open-draft]')) {
    const draft = readStorage('spektr:draft', {});
    const fields = $('#draft-form').elements;
    if (draft && typeof draft === 'object') {
      for (const key of ['title', 'category', 'goal', 'description']) {
        if (typeof draft[key] === 'string' || typeof draft[key] === 'number') fields[key].value = String(draft[key]);
      }
    }
    $('#draft-error').hidden = true;
    $('#draft-dialog').showModal();
    document.body.classList.add('modal-open');
    return;
  }
  if (event.target.closest('[data-close]')) { event.target.closest('dialog').close(); return; }

});

$('#sort').addEventListener('change', renderProjects);
$('#search').addEventListener('input', renderProjects);
$('#saved-toggle').addEventListener('click', () => {
  onlySaved = !onlySaved;
  activeCategory = 'all';
  $('#search').value = '';
  renderProjects();
  $('#projects').scrollIntoView({ behavior: 'smooth' });
});
$('#reset-saved').addEventListener('click', () => { onlySaved = false; renderProjects(); });
$('#reset-filters').addEventListener('click', resetFilters);
$('#draft-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  data.title = data.title.trim();
  data.description = data.description.trim();
  const error = $('#draft-error');
  if (data.title.length < 5 || data.description.length < 20) {
    error.hidden = false;
    error.textContent = 'Добавьте название от 5 символов и описание от 20 символов без крайних пробелов.';
    return;
  }
  if (writeStorage('spektr:draft', data)) {
    $('#draft-dialog').close();
    showToast('Черновик сохранён. Вернуться к нему можно через «Мой черновик».');
  } else {
    error.hidden = false;
    error.textContent = 'Браузер запретил сохранение. Скопируйте текст, чтобы сохранить идею.';
  }
});

document.querySelectorAll('dialog').forEach((dialog) => {
  let backdropPointerDown = false;
  const outside = (event) => {
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  };
  dialog.addEventListener('pointerdown', (event) => { backdropPointerDown = event.target === dialog && outside(event); });
  dialog.addEventListener('click', (event) => {
    if (backdropPointerDown && event.target === dialog && outside(event)) dialog.close();
    backdropPointerDown = false;
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open');
    if (dialog.id === 'project-dialog' && location.hash.startsWith('#project/')) history.replaceState(null, '', '#projects');
  });
});

function syncHash() {
  const match = location.hash.match(/^#project\/(ocean|space|forest)$/);
  if (match) openProject(match[1]);
  else if ($('#project-dialog').open) $('#project-dialog').close();
}
window.addEventListener('hashchange', syncHash);
selectFeature('ocean');
renderProjects();
syncHash();
