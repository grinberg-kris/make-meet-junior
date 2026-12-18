import { trials, statusLabel } from '../data/trials.js'
import { scene } from './scenes.js'
import { state } from '../state.js'
const buttonStyles = { p: 'primary', l: 'big', g: 'glass', on: 'dark' }
const button = (h, t, c = '') =>
  `<button class="btn ${c
    .split(' ')
    .map((x) => buttonStyles[x] || x)
    .join(' ')}" data-go="${h}">${t}</button>`
const modeBtns = (big) =>
  [
    ['0', 'Результат', 'как выглядит'],
    ['1', 'Процесс', 'как сделан'],
  ]
    .map(
      ([v, t, h]) =>
        `<button data-a="mode" data-v="${v}" aria-pressed="${state.m == v}">${t}${big ? `<small>${h}</small>` : ''}</button>`,
    )
    .join('')
const comingSoon = (h) =>
  `<div class="soon-wrap"><div class="soon card" aria-disabled="true">${h}</div><span class="soon-badge">Скоро</span></div>`
const bars = (a) =>
  a
    .map(
      ([l, v]) =>
        `<div>${l}: <b>${v}%</b></div><div class="bar"><i style="width:${v}%"></i></div>`,
    )
    .join('')
const stack = (a) =>
  `<div class="legend"><span class="like">нравится</span><span class="dislike">не нравится</span><span class="unknown">не знаю</span></div>` +
  a
    .map(
      ([l, a1, b, c]) =>
        `<div>${l}</div><div class="segbar" role="img" aria-label="${l}: нравится ${a1}%, не нравится ${b}%, не знаю ${c}%"><i class="seg-like" style="flex:${a1}">${a1}</i><i class="seg-dislike" style="flex:${b}">${b}</i><i class="seg-unknown" style="flex:${c}">${c}</i></div>`,
    )
    .join('')
const card = (i) =>
  `<div class="card card-lift">${scene(i)}<h3>${trials[i][0]}</h3><p>${trials[i][1]}</p><p class="muted">2–4 часа · ${statusLabel(i)}</p><div>${button('trial-' + i, 'Открыть пробу')}</div></div>`
const formMarkup = (n, fs, b) =>
  `<form data-f="${n}">${n === 'login' ? '' : '<p class=notice>Отправка пока недоступна. Данные не передаются.</p><fieldset disabled>'}${fs
    .map(([l, k, t, o]) =>
      t == 'chk'
        ? `<label><input type="checkbox" required>${l}</label>`
        : `<label for="${n}_${k}">${l}</label>` +
          (t == 'sel'
            ? `<select id="${n}_${k}" name="${k}">${o
                .split(',')
                .map((x) => `<option>${x}</option>`)
                .join('')}</select>`
            : t == 'area'
              ? `<textarea id="${n}_${k}" name="${k}" required></textarea>`
              : `<input id="${n}_${k}" name="${k}" type="${t}" required>`),
    )
    .join(
      '',
    )}<button class="btn primary">${b}</button><div class="ok" hidden role="status"></div>${n === 'login' ? '' : '</fieldset>'}</form>`
const notFound = () =>
  `<h1 class="page-title">404</h1><p>Страница не найдена.</p>${button('home', 'На главную', 'p')}`

export { notFound, comingSoon, button, formMarkup, stack, bars, card, modeBtns }
