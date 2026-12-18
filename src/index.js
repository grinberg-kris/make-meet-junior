import './index.css'
import './signup'
import { createAura } from './aura'

const byId = (s) => document.getElementById(s),
    app = byId('app'),
    reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

let processMode = false
let background

function animateCount(counter) {
    const end = Number(counter.dataset.n)
    const start = performance.now()
    function frame(time) {
        const progress = Math.min(1, Math.max(0, (time - start) / 1300))
        counter.textContent = Math.round(end * (1 - (1 - progress) ** 3))
        if (progress < 1) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
}

function initPage() {
    document.querySelectorAll('.marquee div').forEach((line) => {
        const phrase = line.firstElementChild
        for (let i = 1; i < 4; i++) line.append(phrase.cloneNode(true))
    })
    drawMarkers()
    measureLayers()
    updateTimeline()
    const observer = new IntersectionObserver(
        (entries) => {
            for (const { target, isIntersecting } of entries) {
                if (!isIntersecting) continue
                observer.unobserve(target)
                if (target.classList.contains('count')) {
                    if (!reducedMotion) animateCount(target)
                } else target.classList.add('is-in')
            }
        },
        { threshold: 0.12, rootMargin: '0px 0px 15% 0px' }
    )
    document.querySelectorAll('.reveal,.count').forEach((element) => observer.observe(element))
    try {
        background = createAura(byId('aura'), reducedMotion)
    } catch {
        byId('aura').hidden = true
    }
}

function drawMarkers() {
    document.querySelectorAll('.marker').forEach((m) => {
        m.querySelectorAll('svg').forEach((s) => s.remove())
        const r = m.getBoundingClientRect(),
            w = Math.round(r.width),
            h = Math.round(r.height)
        if (!w) return
        const t = m.dataset.t
        let d = ''
        if (t == 'o') {
            const cx = w / 2,
                cy = h / 2,
                rx = w / 2 + 14,
                ry = h / 2 + 10
            for (let i = 0; i <= 44; i++) {
                const a = -2.6 + (i / 44) * 6.5,
                    q = 1 + Math.sin(i * 1.7) * 0.025 + (i / 44) * 0.05
                d +=
                    (i ? 'L' : 'M') +
                    (cx + Math.cos(a) * rx * q).toFixed(1) +
                    ' ' +
                    (cy + Math.sin(a) * ry * q).toFixed(1)
            }
        } else if (t == 'u') {
            d = `M-4 ${h + 4}`
            for (let i = 1; i <= 24; i++)
                d += `L${((i / 24) * (w + 8) - 4).toFixed(1)} ${(h + 4 + Math.sin(i * 0.9) * 3).toFixed(1)}`
            d += `M${w * 0.2} ${h + 14}L${w * 0.8} ${h + 11}`
        } else {
            d = `M-6 ${h * 0.58}L${w * 0.5} ${h * 0.5}L${w + 6} ${h * 0.44}`
        }
        m.insertAdjacentHTML(
            'beforeend',
            `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" pathLength="1"/></svg>`
        )
    })
}

function measureLayers() {
    document.querySelectorAll('[data-ly]').forEach((e) => {
        const r = e.getBoundingClientRect()
        e.dataset.dm = Math.round(r.width) + ' × ' + Math.round(r.height)
    })
}

const sections = [...document.querySelectorAll('[data-sec]')]
const timeline = byId('timeline')
const timelineTrack = document.createElement('div')
timelineTrack.className = 'timeline-track'
const bars = sections.map((section) => {
    const button = document.createElement('button')
    button.className = 'timeline-bar'
    button.textContent = section.dataset.sec
    button.addEventListener('click', () =>
        section.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })
    )
    timelineTrack.append(button)
    return button
})
const playhead = document.createElement('div')
playhead.className = 'timeline-head'
timelineTrack.append(playhead)
timeline.append(timelineTrack)

function updateTimeline() {
    const height = document.documentElement.scrollHeight
    sections.forEach((section, index) => {
        const top = section.getBoundingClientRect().top + scrollY
        bars[index].style.left = (top / height) * 100 + '%'
        bars[index].style.width = (section.offsetHeight / height) * 100 + '%'
    })
    updatePlayhead()
}
function updatePlayhead() {
    playhead.style.left =
        ((scrollY + innerHeight / 2) / document.documentElement.scrollHeight) * 100 + '%'
}
addEventListener(
    'scroll',
    () => {
        if (processMode) updatePlayhead()
    },
    { passive: true }
)
let resizeTimer
addEventListener('resize', () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
        drawMarkers()
        measureLayers()
        updateTimeline()
    }, 150)
})

function setMode(value) {
    processMode = value === '1'
    document.body.classList.toggle('mode-process', processMode)
    document.querySelectorAll('[data-action="mode"]').forEach((button) => {
        button.setAttribute('aria-pressed', button.dataset.value === value)
    })
    background?.set(Number(processMode))
    measureLayers()
    drawMarkers()
    updateTimeline()
}

const stepDetail = byId('step-detail')
const firstStep = document.createElement('template')
firstStep.content.append(...stepDetail.cloneNode(true).childNodes)

function selectStep(value) {
    document.querySelectorAll('.keycap').forEach((button) => {
        const selected = button.dataset.value === value
        button.classList.toggle('on', selected)
        button.setAttribute('aria-pressed', selected)
    })
    const template = value === '0' ? firstStep : byId('step-' + value)
    stepDetail.replaceChildren(template.content.cloneNode(true))
    measureLayers()
    updateTimeline()
}

function selectVersion(button) {
    const card = button.closest('.pro-card')
    card.querySelector('.scene').style.setProperty('--k', button.dataset.value)
    card.querySelectorAll('.version-switch button').forEach((option) => {
        option.setAttribute('aria-pressed', option === button)
    })
}

function slideWidth() {
    return track.children[1].offsetLeft - track.children[0].offsetLeft
}

const actions = {
    mode: (button) => setMode(button.dataset.value),
    menu: () => mobileMenuState(!document.body.classList.contains('menu-open')),
    step: (button) => selectStep(button.dataset.value),
    version: selectVersion,
    slide: (button) =>
        track.scrollBy({
            left: Number(button.dataset.value) * slideWidth(),
            behavior: reducedMotion ? 'instant' : 'smooth'
        }),
    close: () => {
        byId('folder-panel').hidden = true
    }
}

document.addEventListener('click', (e) => {
    const folder = e.target.closest('.folder')
    if (folder) {
        if (compact.matches) openFolder(folder.dataset.folder)
        return
    }
    if (compact.matches && !e.target.closest('#folder-panel'))
        byId('folder-panel').hidden = true
    if (e.target.closest('.menu-overlay a')) mobileMenuState(false)
    const button = e.target.closest('[data-action]')
    if (button) actions[button.dataset.action](button)
})
document.addEventListener('keydown', (e) => {
    if (e.key != 'Enter' && e.key != ' ' && e.key.indexOf('Arrow') != 0) return
    const f = e.target.closest('.folder')
    if (f) {
        if (e.key == 'Enter' || e.key == ' ') {
            e.preventDefault()
            openFolder(f.dataset.folder)
        }
        return
    }
    const h = e.target.closest('.handle')
    if (h && (e.key == 'ArrowLeft' || e.key == 'ArrowRight')) {
        e.preventDefault()
        const w = h.parentElement,
            v = Math.max(
                2,
                Math.min(
                    98,
                    (parseFloat(getComputedStyle(w).getPropertyValue('--w')) || 50) +
                        (e.key == 'ArrowLeft' ? -6 : 6)
                )
            )
        w.style.setProperty('--w', v + '%')
        h.setAttribute('aria-valuenow', Math.round(v))
    }
})

function openFolder(id) {
    const panel = byId('folder-panel')
    panel.replaceChildren(byId('folder-' + id).content.cloneNode(true))
    panel.hidden = false
}
let drag = null
let slider = null
document.addEventListener('pointerdown', (e) => {
    const f = e.target.closest('.folder')
    if (f) {
        if (compact.matches) return
        drag = {
            folder: f,
            pointerX: e.clientX,
            pointerY: e.clientY,
            left: f.getBoundingClientRect().left - f.parentElement.getBoundingClientRect().left,
            top: f.offsetTop,
            moved: false
        }
        try {
            f.setPointerCapture(e.pointerId)
        } catch (_) {}
        return
    }
    const w = e.target.closest('.compare')
    if (w) {
        if (compact.matches && e.pointerType === 'touch' && !e.target.closest('.handle')) return
        slider = w
        try {
            w.setPointerCapture(e.pointerId)
        } catch (_) {}
        moveSlider(e)
    }
})
const moveSlider = (e) => {
    const r = slider.getBoundingClientRect(),
        x = Math.max(2, Math.min(98, ((e.clientX - r.left) / r.width) * 100))
    slider.style.setProperty('--w', x + '%')
    const h = slider.querySelector('.handle')
    if (h) h.setAttribute('aria-valuenow', Math.round(x))
}
document.addEventListener('pointermove', (e) => {
    if (slider) {
        moveSlider(e)
        return
    }
    if (!drag) return
    const dx = e.clientX - drag.pointerX,
        dy = e.clientY - drag.pointerY
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true
    if (drag.moved) {
        const p = drag.folder.parentElement
        drag.folder.classList.add('dragging')
        drag.folder.style.left =
            Math.max(0, Math.min(p.clientWidth - drag.folder.offsetWidth, drag.left + dx)) +
            'px'
        drag.folder.style.top =
            Math.max(0, Math.min(p.clientHeight - drag.folder.offsetHeight, drag.top + dy)) +
            'px'
    }
})
const endDrag = () => {
    slider = null
    if (drag) {
        if (!drag.moved) openFolder(drag.folder.dataset.folder)
        drag = null
    }
}
document.addEventListener('pointerup', endDrag)
document.addEventListener('pointercancel', () => {
    slider = null
    drag = null
})

initPage()
const floating = document.querySelector('.dock')
floating.hidden = true
new IntersectionObserver(
    ([e]) => {
        floating.hidden = e.isIntersecting
    },
    { rootMargin: '-80px 0px 0px' }
).observe(document.querySelector('.hero-top'))
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (document.body.classList.contains('menu-open')) mobileMenuState(false)
        byId('folder-panel').hidden = true
    }
})
document.querySelectorAll('details').forEach((d) =>
    d.addEventListener('toggle', () => {
        measureLayers()
        updateTimeline()
    })
)
document.fonts.ready.then(() => {
    drawMarkers()
    measureLayers()
    updateTimeline()
})
const compact = matchMedia('(max-width:900px)'),
    singleCard = matchMedia('(max-width:680px)')
const menuPanel = byId('mobileMenu'),
    opener = document.querySelector('.burger'),
    track = byId('professions')

function mobileMenuState(open) {
    document.body.classList.toggle('menu-open', open)
    opener.setAttribute('aria-expanded', String(open))
    for (const el of app.children) if (el !== menuPanel) el.inert = open
    if (open) menuPanel.querySelector('.menu-close').focus({ preventScroll: true })
    else opener.focus({ preventScroll: true })
}
menuPanel.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return
    const links = menuPanel.querySelectorAll('button, a'),
        first = links[0],
        last = links[links.length - 1]
    if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
    }
})

function updateSlides() {
    const controls = document.querySelectorAll('.arrows button'),
        label = document.querySelector('.slide-status')
    controls[0].disabled = track.scrollLeft <= 1
    controls[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1
    if (!compact.matches) return
    const width = slideWidth(),
        count = track.children.length,
        n = singleCard.matches ? 1 : 2
    const first = Math.max(0, Math.min(count - n, Math.round(track.scrollLeft / width)))
    const next = first + 1 + (n === 1 ? '' : '–' + (first + n)) + ' / ' + count
    if (label.textContent !== next) label.textContent = next
}
track.addEventListener('scroll', updateSlides, { passive: true })
addEventListener('resize', updateSlides)
updateSlides()
compact.addEventListener('change', () => {
    if (document.body.classList.contains('menu-open')) mobileMenuState(false)
    drag = null
    slider = null
    byId('folder-panel').hidden = true
    document.querySelectorAll('.folder').forEach((f) => {
        f.classList.remove('dragging')
        f.style.left = ''
        f.style.top = (+f.style.getPropertyValue('--col') % 2 ? 44 : 8) + 'px'
    })
})
