import { state } from '../state.js'
import { research } from '../data/research.js'
import { trialIds, trials } from '../data/trials.js'
import {
  comingSoon,
  button,
  formMarkup,
  stack,
  bars,
} from '../components/controls.js'
const informationViews = {
  parents: () =>
    `<div class="calm plate" style="padding:clamp(24px,4vw,56px);margin-bottom:24px" data-ly="parents · calm"><h1 class="page-title" style="color:#fff">Родителям</h1><p style="font-size:19px">Что получит ребёнок, сколько это стоит и что происходит с данными.</p></div><div class="grid"><div class="card"><h3>Польза</h3><p style="margin-top:8px">Карта наблюдений: что ребёнку понравилось и что утомило в работе. Ребёнок сам анализирует свою работу в формате игры.</p></div><div class="card"><h3>Стоимость</h3><p style="margin-top:8px">Х ₽ за пробу (будет указано)</p></div>${comingSoon('<b>Кто ведёт</b><p>Практикующий специалист даст комментарий к работе</p><button class="btn" disabled>Специалисты</button>')}<div class="card"><h3>Данные</h3><p style="margin-top:8px">Минимум данных, согласие родителя</p>${button('privacy', 'Условия и данные')}</div></div><h2 style="font-size:32px;margin:34px 0 10px">Вопросы</h2><details><summary>Не потеряет ли ребёнок время?</summary>Проба занимает 2–4 часа; в конце ребёнок сам называет, что узнал.</details><details><summary>Кто проверяет работу?</summary>Пока никто: ребёнок разбирает работу сам(а) в формате игры. Комментарии специалистов скоро появятся, и общение будет внутри сервиса, без личных контактов.</details><details><summary>Что если ребёнку не понравится?</summary>Это тоже результат: он останавливается и получает предложение соседней пробы.</details><h2 style="font-size:32px;margin:34px 0 10px">Заявка на участие</h2><div class="card" style="max-width:480px">${formMarkup(
      'lead',
      [
        ['Имя родителя', 'name', 'text'],
        ['Эл. почта', 'email', 'email'],
        ['Возраст ребёнка', 'age', 'sel', '12–13,14–15,16–17'],
        [
          'Интересует профессия',
          'p',
          'sel',
          'Дизайнер,Иллюстратор,Монтажёр,Звукорежиссёр,Сценарист',
        ],
      ],
      'Отправить заявку',
    )}</div>`,
  specialists: () =>
    `<h1 class="page-title">Специалисты</h1><div class="notice"><b>Скоро появится.</b> Практикующие профессионалы будут давать комментарий к версии 1. Пока работу разбирает сам подросток.</div><div class="grid">${trialIds.map((i) => comingSoon(`<div class="letter-icon">${trials[i][0][0]}</div><b>${trials[i][0]}</b><p>Разбор работы</p><button class="btn" disabled>Посмотреть пробу</button>`)).join('')}</div><h2 style="font-size:32px;margin:34px 0 8px">Хочешь стать специалистом?</h2><p>Анкета откроется после запуска раздела.</p><div class="card" style="max-width:480px">${formMarkup(
      'spec',
      [
        ['Имя', 'name', 'text'],
        ['Эл. почта', 'email', 'email'],
        ['Профессия и опыт', 'about', 'area'],
      ],
      'Записаться в список',
    )}</div>`,
  research: () => {
    const r = research[state.topic]
    return `<h1 class="page-title">Исследование</h1><p style="font-size:18px">Опрос 7–21 ноября 2026: 140 подростков и 60 родителей. Не репрезентативен для России.</p><div class="tabs">${Object.keys(
      research,
    )
      .map(
        (k) =>
          `<button class="btn ${state.topic == k ? 'dark' : ''}" data-a="tab" data-v="${k}">${k}</button>`,
      )
      .join(
        '',
      )}</div><div class="card" style="max-width:820px"><b style="font-size:19px">${r[0]}</b><br><br>${r[2] ? stack(r[1]) : bars(r[1])}</div><div class="row" style="margin-top:22px">${button('catalog', 'Попробовать самому', 'p')}${button('about', 'О проекте')}</div>`
  },
  about: () =>
    `<h1 class="page-title">О проекте</h1><p style="font-size:19px">Make.Meet junior помогает подросткам выбирать направление по опыту, а не по образу профессии. Сервис не определяет профессию и не предсказывает успех.</p><h2 style="font-size:32px;margin:30px 0 12px">Наши принципы</h2><div class="grid">${['Правдивость о работе', 'Действие вместо теста', 'Право остановиться', 'Уважение к подростку и родителю'].map((x) => `<div class="card"><h3>${x}</h3></div>`).join('')}</div><div class="row" style="margin-top:22px">${button('research', 'Исследование')}${button('contacts', 'Контакты')}</div>`,
  contacts: () =>
    `<h1 class="page-title">Контакты</h1><div class="card" style="max-width:480px">${formMarkup(
      'contact',
      [
        ['Имя', 'name', 'text'],
        ['Эл. почта', 'email', 'email'],
        ['Сообщение', 'm', 'area'],
      ],
      'Отправить',
    )}</div>`,
  privacy: () =>
    `<h1 class="page-title">Условия и данные</h1><details open><summary>Какие данные мы собираем</summary>Имя, роль и ответы хранятся в этом браузере. На общем устройстве их могут увидеть другие пользователи.</details><details><summary>Согласие родителя</summary>Для подростков регистрация требует согласия родителя или законного представителя.</details><details><summary>Кто видит работу</summary>Все, кто пользуется этим профилем браузера.</details><h2 style="font-size:32px;margin:30px 0 12px">Мои данные</h2><button class="btn" data-a="wipe">Удалить мои данные</button><div class="error" id="er" role="status"></div>`,
}

export { informationViews }
