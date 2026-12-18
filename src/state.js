const byId = (s) => document.getElementById(s),
  app = byId('app')
const state = { u: null, t: {}, f: 'all', m: 0, topic: 'Образ' }
try {
  Object.assign(
    state,
    JSON.parse(localStorage.getItem('junior-site') || 'null') || {},
  )
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem('junior-site', JSON.stringify(state))
  } catch (e) {}
}
function escapeText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export { state, app, byId, save, escapeText }
