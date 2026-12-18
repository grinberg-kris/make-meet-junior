import { state } from '../state.js'
import { button, modeBtns } from './controls.js'
const navigation = [
  ['home', 'Главная'],
  ['catalog', 'Пробы'],
  ['parents', 'Родителям'],
  ['specialists', 'Специалисты · скоро'],
  ['research', 'Исследование'],
  ['about', 'О проекте'],
]
const mark = '<img src="images/logo.png" width="29" height="36" alt="">'
const header = (p) =>
  `<header><div class="logo" data-go="home" role="link" tabindex="0">${mark}Make.Meet junior</div><nav aria-label="Разделы">${navigation.map(([k, t]) => `<button class="nav-link ${p == k || { trial: 'catalog', start: 'catalog' }[p] == k ? 'on' : ''}" data-go="${k}">${t}</button>`).join('')}</nav><span class="header-login">${button(state.u ? 'cabinet' : 'login', state.u ? 'Кабинет' : 'Войти', p == 'cabinet' || p == 'login' ? 'on' : 'p')}</span><button class="burger" data-a="menu" aria-label="Меню">☰</button></header><div class="menu-overlay"><button class="menu-close" data-a="menu" aria-label="Закрыть">×</button>${navigation.map(([k, t]) => `<button data-go="${k}">${t}</button>`).join('')}<button data-go="${state.u ? 'cabinet' : 'login'}">${state.u ? 'Кабинет' : 'Войти'}</button></div>`
const footer = () =>
  `<footer class="site-footer"><div class="footer-row"><b style="color:#fff">Make.Meet junior</b><span style="flex:1"></span>${button('contacts', 'Контакты')}${button('privacy', 'Условия и данные')}${button('map', 'Карта наблюдений')}</div><div class="wordmark" aria-hidden="true">Make.Meet</div></footer>`
const dock = () =>
  `<div class="dock">${state.sn ? '' : '<div class="tip" id="tip">Нажми «Процесс»: увидишь, как сделана эта страница</div>'}<div class="switch${state.sn ? ' seen' : ''}" role="group" aria-label="Режим просмотра"><span class="switch-label">Вид сайта</span>${modeBtns()}</div></div>`

export { header, footer, dock }
