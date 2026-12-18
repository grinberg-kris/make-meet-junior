const form = document.getElementById('signup')
const button = form.querySelector('button')
const status = form.querySelector('output')
const email = form.elements.email
const endpoint = form.getAttribute('action')

button.disabled = !endpoint

form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (!endpoint || button.disabled) return

    button.disabled = true
    email.readOnly = true
    status.textContent = 'Отправляем…'
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' },
            signal: AbortSignal.timeout(15000)
        })
        if (!response.ok) throw new Error()
        form.reset()
        form.querySelector('.signup-row').hidden = true
        form.querySelector('small').hidden = true
        status.textContent = 'Спасибо! Напишем, когда откроются первые пробы.'
    } catch {
        status.textContent = 'Не удалось подтвердить отправку. Попробуй ещё раз чуть позже.'
        email.readOnly = false
        button.disabled = false
    }
})
