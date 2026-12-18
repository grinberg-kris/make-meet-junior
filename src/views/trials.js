import { scene } from '../components/scenes.js'
import { card, notFound, comingSoon, button } from '../components/controls.js'
import { state, escapeText } from '../state.js'
import { trialIds, statusLabel, trials, observations } from '../data/trials.js'
const trialsViews = {
  catalog: () => {
    const l = trialIds.filter(
      (i) =>
        state.f == 'all' ||
        (state.f == 'n' && statusLabel(i) == 'Не начата') ||
        (state.f == 'p' && statusLabel(i) == 'В процессе') ||
        (state.f == 'd' && statusLabel(i) == 'Завершена'),
    )
    return `<h1 class="page-title">Пробы</h1><p style="font-size:18px">Каждая проба занимает 2–4 часа: задание, ограничение, самоанализ в формате игры, вторая версия. Наведи на карточку, чтобы увидеть переход от версии 1 к версии 2.</p><div class="tabs">${[
      ['all', 'Все'],
      ['n', 'Не начатые'],
      ['p', 'В процессе'],
      ['d', 'Завершённые'],
    ]
      .map(
        ([k, t]) =>
          `<button class="btn ${state.f == k ? 'dark' : ''}" data-a="flt" data-v="${k}">${t}</button>`,
      )
      .join(
        '',
      )}</div>${l.length ? `<div class="grid">${l.map(card).join('')}</div>` : '<div class="ok">Нет проб с таким статусом.</div>'}`
  },
  trial: (i) => {
    if (!Object.hasOwn(trials, i)) return notFound()
    const t = trials[i]
    return `<p class="muted">Пробы / ${t[0]}</p><h1 class="page-title">${t[0]}: ${t[1]}</h1><div class="split" style="margin-bottom:18px"><div>${scene(i)}<div class="row" style="margin-top:12px"><div class="version-switch" role="group" aria-label="Версия">${['версия 1', 'версия 2'].map((x, v) => `<button data-a="vk" data-v="${v}" aria-pressed="${!v}">${x}</button>`).join('')}</div></div></div><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="card"><b>Задача</b><p>${t[1]}</p></div><div class="card"><b>Ограничение</b><p>${t[2]}</p></div><div class="card"><b>Самоанализ</b><p>Игра после версии 1: заметки, карточка-вопрос, ожидание и реальность.</p></div><div class="card"><b>Время</b><p>2–4 часа, можно остановиться в любой момент</p></div></div></div><h2 style="font-size:32px;margin:30px 0 8px">Кто ведёт</h2>${comingSoon(`<b>Практикующий ${t[0].toLowerCase()}</b><p class="muted">Комментарий к твоей версии 1</p><button class="btn" disabled>Получить комментарий</button>`)}<h2 style="font-size:32px;margin:30px 0 8px">Условия</h2><details><summary>Кто видит мою работу</summary>Сейчас только ты. Когда появятся специалисты, мы сообщим, как это будет работать.</details><details><summary>Как остановиться</summary>Кнопка «Остановиться» на последнем шаге. Это тоже результат.</details><div class="row" style="margin-top:20px">${button('catalog', '← К пробам')}<button class="btn primary big" data-a="start" data-i="${i}">${state.t[i] ? 'Продолжить пробу' : 'Начать пробу'}</button></div>`
  },
  start: (i) => {
    if (!Object.hasOwn(trials, i)) return notFound()
    const t = state.t[i] || (state.t[i] = { s: 0, d: 0 }),
      s = t.s,
      L = ['Интерес', 'Цель', 'Проба', 'Разбор', 'Следующий шаг'],
      c = trials[i]
    let b = ''
    t.c = t.c || []
    if (s == 0)
      b = `<label for="f0">Как ты представляешь работу: ${c[0].toLowerCase()}?</label><textarea id="f0">${escapeText(t.k0 || '')}</textarea>`
    if (s == 1)
      b = `<label for="f1">Что хочешь узнать о себе?</label><select id="f1">${['Нравится ли мне процесс', 'Справлюсь ли я со сроками', 'Готов ли я переделывать', 'Другое'].map((x) => `<option ${t.k1 == x ? 'selected' : ''}>${x}</option>`).join('')}</select>`
    if (s == 2)
      b = `<div class="card"><b>Задание:</b> ${c[1]}<br><b>Ограничение:</b> ${c[2]}</div><br>${scene(i)}<br><label for="f2">Версия 1: опиши результат или вставь ссылку</label><textarea id="f2">${escapeText(t.k2 || '')}</textarea>`
    if (s == 3)
      b = `<div class="notice"><b>Тебя проверит специалист.</b> Скоро появится. А пока разбери свою работу сам(а): это игра, оценок здесь нет.</div>${comingSoon('<b>Комментарий специалиста</b><p>Здесь появится комментарий к твоей версии 1.</p><button class="btn" disabled>Получить комментарий</button>')}<h3 style="margin:22px 0 6px">Игра 1. Заметки редактора</h3><p class="muted">Выбери до трёх фраз про свою версию 1.</p><div class="tabs">${observations.map((x) => `<button class="btn ${t.c.includes(x) ? 'dark' : ''}" data-a="chip" data-i="${i}" data-v="${x}">${x}</button>`).join('')}</div><h3 style="margin:22px 0 10px">Игра 2. Карточка-вопрос</h3><div class="card" id="qt">${escapeText(t.q || 'Вытяни карточку, чтобы увидеть вопрос.')}</div><br><button class="btn" data-a="q" data-i="${i}">Вытянуть карточку</button><label for="qa" style="margin-top:12px">Твой ответ (по желанию)</label><textarea id="qa">${escapeText(t.qa || '')}</textarea><h3 style="margin:22px 0 6px">Игра 3. Ожидание и реальность</h3><p class="muted">Ты ожидал(а): «${escapeText(t.k0 || '—')}»</p><label for="r1">Проще ← → сложнее, чем ждал(а)</label><input id="r1" type="range" min="0" max="10" value="${t.r1 ?? 5}" data-sl="r1" data-i="${i}"><label for="r2">Скучнее ← → интереснее, чем ждал(а)</label><input id="r2" type="range" min="0" max="10" value="${t.r2 ?? 5}" data-sl="r2" data-i="${i}"><label for="f3">Версия 2: что изменил(а)?</label><textarea id="f3">${escapeText(t.k3 || '')}</textarea>`
    if (s == 4)
      b = `<label>Что дальше?</label><div class="tabs">${['Углубить', 'Соседняя проба', 'Остановиться'].map((v) => `<button class="btn ${t.o == v ? 'dark' : ''}" data-a="out" data-i="${i}" data-v="${v}">${v}</button>`).join('')}</div><label for="f4">Понравилось</label><textarea id="f4">${escapeText(t.l || '')}</textarea><label for="f5">Утомило</label><textarea id="f5">${escapeText(t.u || '')}</textarea><label for="f6">Удивило</label><textarea id="f6">${escapeText(t.z || '')}</textarea>`
    return `<p class="muted">${c[0]}: ${c[1]}</p><h1 class="page-title">Шаг ${s + 1}. ${L[s]}${s == 3 ? ' себя' : ''}</h1><div class="step-pills">${L.map((x, k) => `<div class="step-pill ${k == s ? 'current' : k < s ? 'done' : ''}">${k + 1}. ${x}</div>`).join('')}</div><div style="max-width:760px">${b}<div class="error" id="er" role="alert"></div><div class="row">${s ? `<button class="btn" data-a="prev" data-i="${i}">← Назад</button>` : button('trial-' + i, '← К описанию')}${s < 4 ? `<button class="btn primary" data-a="next" data-i="${i}">Дальше →</button>` : `<button class="btn primary" data-a="fin" data-i="${i}">Сохранить в карту наблюдений</button>`}</div></div>`
  },
}

export { trialsViews }
