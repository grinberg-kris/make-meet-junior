const noise = (i) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return v - Math.floor(v)
}
const waveform = (f, cy) => {
  let d = ''
  for (let i = 0; i < 64; i++) {
    const h = f(i)
    d += `M${(18 + i * 5.1).toFixed(1)} ${(cy - h).toFixed(1)}V${(cy + h).toFixed(1)}`
  }
  return d
}
const chip = `<g class="only-v1"><rect x="16" y="14" width="44" height="26" rx="13" fill="#101820"/><text x="38" y="31" text-anchor="middle" fill="#fff">v1</text></g><g class="only-v2"><rect x="16" y="14" width="44" height="26" rx="13" fill="#2B5BFF"/><text x="38" y="31" text-anchor="middle" fill="#fff">v2</text></g>`
const drawScene = {
  design: () =>
    `<rect width="360" height="240" rx="22" fill="#E3EEF8"/><g transform="translate(110 20)"><rect width="140" height="200" rx="10" fill="#fff" stroke="#B8D0DE" stroke-width="1.5"/><circle class="morph-grow" cx="52" cy="76" r="38" fill="#1B2FD0"/><circle class="only-v1" cx="104" cy="48" r="17" fill="#6FB6FF"/><rect class="only-v1" x="62" y="38" width="62" height="9" rx="4.5" fill="#101820" transform="rotate(16 93 42)"/><rect class="morph-tilt" x="14" y="148" width="112" height="14" rx="7" fill="#101820"/><rect class="only-v1" x="14" y="170" width="48" height="8" rx="4" fill="#7394AC"/><rect class="only-v2" x="14" y="170" width="76" height="8" rx="4" fill="#7394AC"/></g><g class="guides"><path d="M180 8V232M64 120H296"/><rect x="124" y="34" width="112" height="172" rx="3"/></g>${chip}<g class="only-v1" fill="none" stroke="#2B5BFF" stroke-width="3.5" stroke-linecap="round"><path d="M282 70c30-12 44 14 18 44"/></g><g class="only-v2" fill="none" stroke="#2B5BFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M284 100l10 10 22-26"/></g>`,
  illus: () =>
    `<rect width="360" height="240" rx="22" fill="#E3EEF8"/>${[0, 1, 2].map((i) => `<g transform="translate(${22 + i * 108} 14)"><rect width="96" height="62" rx="9" fill="#fff" stroke="#B8D0DE"/><path d="M${48 - i * 4} 10l16 16-16 16-16-16z" fill="${['#6FB6FF', '#2B5BFF', '#7394AC'][i]}"/><path d="M${48 - i * 4} 42q-8 8 ${i * 4 - 2} 14" fill="none" stroke="#101820" stroke-width="1.6"/></g>`).join('')}<path class="only-v1" d="M228 10c40-12 112-6 112 24s-72 50-112 38-30-50 0-62z" fill="none" stroke="#2B5BFF" stroke-width="3.5" stroke-linecap="round"/><path class="only-v2" d="M120 10c40-12 112-6 112 24s-72 50-112 38-30-50 0-62z" fill="none" stroke="#2B5BFF" stroke-width="3.5" stroke-linecap="round"/><rect x="22" y="92" width="316" height="132" rx="14" fill="#fff" stroke="#B8D0DE"/><path d="M180 104l36 36-36 36-36-36z" fill="#1B2FD0"/><path d="M180 176c-10 12 8 22-2 36" fill="none" stroke="#101820" stroke-width="3" stroke-linecap="round"/><g class="only-v1"><circle cx="112" cy="124" r="7" fill="#6FB6FF"/><circle cx="256" cy="156" r="9" fill="#2B5BFF"/><circle cx="82" cy="188" r="5" fill="#7394AC"/><path d="M118 200q20-18 40 0M222 120q16-14 34 0" fill="none" stroke="#7394AC" stroke-width="3" stroke-linecap="round"/><path d="M160 150l40 0M168 160h24" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><g class="guides"><path d="M180 98l42 42-42 42-42-42z"/></g><g transform="translate(0 76)">${chip}</g>`,
  edit: () =>
    `<rect width="360" height="240" rx="22" fill="#E3EEF8"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${14 + i * 34}" y="20" width="28" height="42" rx="4" fill="${['#7394AC', '#B8D0DE', '#354B60', '#DCEBFF', '#6FB6FF'][i % 5]}"/>`).join('')}${[0, 3, 7].map((i) => `<rect class="only-v1" x="${11 + i * 34}" y="17" width="34" height="48" rx="6" fill="none" stroke="#2B5BFF" stroke-width="3"/>`).join('')}${[2, 4, 8].map((i) => `<rect class="only-v2" x="${11 + i * 34}" y="17" width="34" height="48" rx="6" fill="none" stroke="#2B5BFF" stroke-width="3"/>`).join('')}<rect x="14" y="80" width="332" height="146" rx="14" fill="#101820"/>${[
      [96, '#2B5BFF'],
      [132, '#6FB6FF'],
      [168, '#7394AC'],
    ]
      .map(
        ([y, c]) =>
          `<g class="only-v1">${[
            [24, 70],
            [110, 50],
            [176, 90],
            [276, 56],
          ]
            .map(
              ([x, w]) =>
                `<rect x="${x}" y="${y}" width="${w}" height="26" rx="5" fill="${c}"/>`,
            )
            .join('')}</g><g class="only-v2">${[
            [24, 56],
            [84, 44],
            [134, 66],
            [206, 70],
          ]
            .map(
              ([x, w]) =>
                `<rect x="${x}" y="${y}" width="${w}" height="26" rx="5" fill="${c}"/>`,
            )
            .join('')}</g>`,
      )
      .join(
        '',
      )}<g class="morph-slide"><path d="M120 86V222" stroke="#fff" stroke-width="2"/><path d="M114 80h12l-6 10z" fill="#fff"/></g><g class="guides"><path d="M14 122H346M14 158H346M14 194H346"/></g><g transform="translate(284 150)">${chip}</g>`,
  sound: () =>
    `<rect width="360" height="240" rx="22" fill="#E3EEF8"/><rect x="14" y="14" width="332" height="126" rx="14" fill="#101820"/><path d="M16 77H344" stroke="#354B60" stroke-width="1.5"/><path class="only-v1" d="${waveform((i) => 5 + noise(i) * 34 * Math.sin(Math.PI * (0.08 + (0.84 * i) / 63)), 77)}" stroke="#6FB6FF" stroke-width="3" stroke-linecap="round" fill="none"/><path class="only-v2" d="${waveform((i) => 3 + 30 * Math.pow(Math.sin((Math.PI * i) / 63), 1.4) * (0.72 + 0.28 * Math.sin(i * 0.33)), 77)}" stroke="#6FB6FF" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="14" y="152" width="332" height="76" rx="14" fill="#fff"/><rect x="108" y="162" width="4" height="56" rx="2" fill="#B8D0DE"/><rect x="248" y="162" width="4" height="56" rx="2" fill="#B8D0DE"/><rect class="morph-up" x="98" y="182" width="24" height="14" rx="5" fill="#1B2FD0"/><rect class="morph-down" x="238" y="178" width="24" height="14" rx="5" fill="#2B5BFF"/><g class="guides"><path d="M14 50H346M14 104H346"/></g><g transform="translate(284 -4)">${chip}</g>`,
  script: () =>
    `<rect width="360" height="240" rx="22" fill="#E3EEF8"/><rect x="96" y="26" width="168" height="196" rx="10" fill="#DCEBFF" transform="rotate(4 180 124)"/><rect x="92" y="16" width="168" height="204" rx="10" fill="#fff" stroke="#B8D0DE" stroke-width="1.5"/>${Array.from({ length: 11 }, (_, i) => `<rect class="${i > 4 && i < 9 ? 'only-v1' : ''}" x="108" y="${34 + i * 16}" width="${[120, 96, 128, 110, 70, 124, 100, 118, 86, 112, 60][i]}" height="7" rx="3.5" fill="#101820" opacity=".78"/>`).join('')}<g class="only-v1" fill="none" stroke="#2B5BFF" stroke-width="3.5" stroke-linecap="round"><path d="M104 86H236M104 102H182M104 118H234"/><path d="M246 80v42M252 100l16-6"/></g><g class="only-v2" fill="none" stroke="#2B5BFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M238 70l7 7 14-17"/></g><g class="guides"><path d="M104 8V232M248 8V232"/></g><g transform="translate(284 -4)">${chip}</g>`,
}
const sceneLabels = {
  design: 'афиша: версия 1 и версия 2',
  illus: 'эскизы и чистовик',
  edit: 'лента дублей и таймлайн',
  sound: 'волна звука до и после',
  script: 'страница сцены с правками',
}
const scene = (k, v = 0, x = '') =>
  `<div class="scene" style="--k:${v}" data-sc="${k}"><svg viewBox="0 0 360 240" role="img" aria-label="${sceneLabels[k]}">${drawScene[k]()}</svg>${x}</div>`

export { scene }
