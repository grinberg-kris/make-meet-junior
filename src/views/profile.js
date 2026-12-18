import { button, formMarkup } from '../components/controls.js'
import { state, escapeText } from '../state.js'
import { trialIds, trials, statusLabel } from '../data/trials.js'
const profileViews = {
  map: () => {
    const l = trialIds.filter((i) => state.t[i] && state.t[i].d)
    const fq = {}
    l.forEach((i) =>
      (state.t[i].c || []).forEach((x) => (fq[x] = (fq[x] || 0) + 1)),
    )
    const rp = Object.entries(fq).filter(([, n]) => n > 1)
    return `<h1 class="page-title">Карта наблюдений</h1><p style="font-size:18px">Здесь собираются итоги проб: что понравилось, что утомило, что удивило.</p>${
      l.length
        ? `<div class="grid" style="margin-top:20px">${l
            .map((i) => {
              const t = state.t[i]
              return `<div class="card journal"><div class="journal-head"><h3>${trials[i][0]}</h3><p class="muted" style="margin:6px 0 0">Ожидал(а): ${escapeText(t.k0 || '—')}</p></div><div class="journal-body"><p><b>Заметки:</b> ${(t.c || []).join(', ') || '—'}</p><p><b>Понравилось:</b> ${escapeText(t.l)}</p><p><b>Утомило:</b> ${escapeText(t.u || '—')}</p><p><b>Удивило:</b> ${escapeText(t.z || '—')}</p><p class="muted">Выбор: ${escapeText(t.o)}</p><div class="row">${button('trial-' + i, 'Открыть')}<button class="btn" data-a="del" data-i="${i}">Удалить</button></div></div></div>`
            })
            .join(
              '',
            )}</div><h2 style="font-size:32px;margin:36px 0 12px">Повторяющиеся темы</h2><div class="card">Пройдено проб: ${l.length}. ${rp.length ? 'Повторяются заметки: ' + rp.map(([x, n]) => `«${x}» ×${n}`).join(', ') + '.' : 'Сравни свои «понравилось» и «утомило»: что повторяется?'}</div>`
        : `<div class="ok">Пока пусто. Пройди первую пробу.</div>${button('catalog', 'К пробам', 'p')}`
    }`
  },
  cabinet: () =>
    !state.u
      ? `<h1 class="page-title">Кабинет</h1><div class="ok">Войди, чтобы видеть свои пробы.</div>${button('login', 'Войти', 'p')}`
      : `<h1 class="page-title">Привет, ${escapeText(state.u.n)}</h1><p class="muted">Роль: ${escapeText(state.u.r)}</p><h2 style="font-size:32px;margin:24px 0 12px">Мои пробы</h2><div class="grid">${trialIds.map((i) => `<div class="card"><b>${trials[i][0]}</b><p>${statusLabel(i)}</p>${state.t[i] ? `<p class="muted">Шаг ${state.t[i].d ? 5 : state.t[i].s + 1} из 5</p>` : ''}${button('trial-' + i, state.t[i] && !state.t[i].d ? 'Продолжить' : 'Открыть')}</div>`).join('')}</div><div class="row" style="margin-top:20px">${button('map', 'Карта наблюдений', 'p')}<button class="btn" data-a="out2">Выйти</button></div>`,
  login: () =>
    `<h1 class="page-title">Профиль на этом устройстве</h1><div class="card" style="max-width:480px">${formMarkup(
      'login',
      [
        ['Я', 'role', 'sel', 'подросток,родитель'],
        ['Имя', 'name', 'text'],
        ['Данные сохранятся в этом браузере', '', 'chk'],
      ],
      'Войти',
    )}</div>`,
}

export { profileViews }
