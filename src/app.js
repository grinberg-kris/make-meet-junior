import { questions } from './data/trials.js'
import { notFound } from './components/controls.js'
import { header, footer, dock } from './components/navigation.js'
import { state, app, byId, save } from './state.js'
import { informationViews } from './views/information.js'
import { profileViews } from './views/profile.js'
import { trialsViews } from './views/trials.js'
import './app.css'
const pages = { ...trialsViews, ...profileViews, ...informationViews }
state.topic ||= 'Образ'
function go(h) {
  if (h === 'home') {
    location.href = 'index.html'
    return
  }
  if (location.hash === '#' + h) renderPage()
  else location.hash = h
}
function renderPage(k = false) {
  const [pg, a] = (location.hash.slice(1) || 'catalog').split('-')
  if (pg === 'home') return go('home')
  document.body.classList.remove('menu-open')
  document.body.classList.toggle('mode-process', !!state.m)
  app.innerHTML =
    header(pg) +
    '<main class="page-main">' +
    (Object.hasOwn(pages, pg) ? pages[pg](a) : notFound()) +
    '</main>' +
    footer() +
    dock()
  document.title =
    document.querySelector('h1').textContent + ' · Make.Meet junior'
  if (!k) scrollTo(0, 0)
  dims()
}
function dims() {
  document.querySelectorAll('[data-ly]').forEach((e) => {
    const r = e.getBoundingClientRect()
    e.dataset.dm = Math.round(r.width) + ' × ' + Math.round(r.height)
  })
}
addEventListener('resize', dims)
function setMode(m) {
  state.m = +m
  state.sn = 1
  document.querySelectorAll('.switch').forEach((x) => x.classList.add('seen'))
  const tp = byId('tip')
  if (tp) tp.remove()
  save()
  document.body.classList.toggle('mode-process', !!state.m)
  document
    .querySelectorAll('[data-a=mode]')
    .forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.v == state.m)),
    )
  dims()
}
const actions = {
  mode: (d) => setMode(d.v),
  menu: () => document.body.classList.toggle('menu-open'),
  vk: (d, b) => {
    const c = b.closest('.pro-card,main,.split'),
      s = c.querySelector('.scene')
    if (s) s.style.setProperty('--k', d.v)
    c.querySelectorAll('[data-a=vk]').forEach((x) =>
      x.setAttribute('aria-pressed', String(x.dataset.v == d.v)),
    )
  },
  flt: (d) => {
    state.f = d.v
    save()
    renderPage(1)
  },
  tab: (d) => {
    state.topic = d.v
    renderPage(1)
  },
  start: (d) => {
    state.t[d.i] = state.t[d.i] || { s: 0, d: 0 }
    save()
    go('start-' + d.i)
  },
  next: (d) => {
    const t = state.t[d.i],
      s = t.s,
      v = byId('f' + s).value.trim()
    if (!v) {
      byId('er').textContent = 'Заполни поле, чтобы продолжить'
      return
    }
    t['k' + s] = v
    if (s == 3) t.qa = byId('qa').value
    t.s = s + 1
    save()
    renderPage()
  },
  prev: (d) => {
    const t = state.t[d.i]
    if (t.s == 3) {
      t.k3 = byId('f3').value
      t.qa = byId('qa').value
    }
    t.s--
    save()
    renderPage()
  },
  chip: (d, b) => {
    const t = state.t[d.i]
    t.c = t.c || []
    if (t.c.includes(d.v)) t.c = t.c.filter((x) => x != d.v)
    else if (t.c.length < 3) t.c.push(d.v)
    else return
    b.classList.toggle('on')
    save()
  },
  q: (d) => {
    const t = state.t[d.i]
    t.q = questions[Math.floor(Math.random() * questions.length)]
    byId('qt').textContent = t.q
    save()
  },
  out: (d) => {
    const t = state.t[d.i]
    t.l = byId('f4').value
    t.u = byId('f5').value
    t.z = byId('f6').value
    t.o = d.v
    save()
    renderPage(1)
  },
  fin: (d) => {
    const t = state.t[d.i]
    t.l = byId('f4').value.trim()
    t.u = byId('f5').value.trim()
    t.z = byId('f6').value.trim()
    if (!t.o || !t.l) {
      byId('er').textContent = 'Выбери, что дальше, и напиши, что понравилось'
      return
    }
    t.d = 1
    save()
    go('map')
  },
  del: (d) => {
    delete state.t[d.i]
    save()
    renderPage(1)
  },
  out2: () => {
    state.u = null
    save()
    go('home')
  },
  wipe: () => {
    Object.assign(state, { u: null, t: {}, f: 'all' })
    save()
    byId('er').textContent = 'Данные удалены.'
  },
}

const forms = {
  login: (d) => {
    state.u = { n: d.name, r: d.role }
    save()
    go('cabinet')
  },
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go],[data-a]')
  if (!b) return
  if (b.dataset.a) actions[b.dataset.a](b.dataset, b)
  else go(b.dataset.go)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.body.classList.remove('menu-open')
  if (e.target.closest('.logo') && ['Enter', ' '].includes(e.key)) go('home')
})
document.addEventListener('input', (e) => {
  const d = e.target.dataset
  if (d.sl) {
    state.t[d.i][d.sl] = +e.target.value
    save()
  }
})

document.addEventListener('submit', (e) => {
  e.preventDefault()
  const form = e.target
  if (form.dataset.f === 'login')
    forms.login(Object.fromEntries(new FormData(form)))
})
addEventListener('hashchange', () => renderPage())
renderPage()
