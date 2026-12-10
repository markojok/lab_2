function safeStorage() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function readAllStorage() {
  const storage = safeStorage()
  if (!storage) return []

  const items = []
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index)
    if (key === null) continue
    items.push([key, storage.getItem(key) ?? ''])
  }
  return items.sort((a, b) => a[0].localeCompare(b[0]))
}

function collectSystemInfo() {
  const nav = navigator || {}
  const userAgent = nav.userAgent || ''
  const userAgentData = nav.userAgentData || null
  const platform =
    nav.platform ||
    (userAgentData && userAgentData.platform) ||
    nav.oscpu ||
    'Unknown'

  return {
    userAgent,
    platform,
    appName: nav.appName || '',
    appVersion: nav.appVersion || '',
    appCodeName: nav.appCodeName || '',
    product: nav.product || '',
    productSub: nav.productSub || '',
    vendor: nav.vendor || '',
    vendorSub: nav.vendorSub || '',
    language: nav.language || '',
    languages: Array.isArray(nav.languages) ? [...nav.languages] : [],
    cookieEnabled: Boolean(nav.cookieEnabled),
    onLine: Boolean(nav.onLine),
    doNotTrack: nav.doNotTrack ?? null,
    hardwareConcurrency: nav.hardwareConcurrency ?? null,
    deviceMemory: nav.deviceMemory ?? null,
    maxTouchPoints: nav.maxTouchPoints ?? 0,
    pdfViewerEnabled: Boolean(nav.pdfViewerEnabled),
    webdriver: Boolean(nav.webdriver),
    userAgentData: userAgentData
      ? {
          brands: userAgentData.brands || [],
          mobile: Boolean(userAgentData.mobile),
          platform: userAgentData.platform || '',
        }
      : null,
  }
}

function renderFooter() {
  const list = document.getElementById('local-storage-list')
  if (!list) return

  list.replaceChildren()
  const items = readAllStorage()
  if (items.length === 0) {
    const empty = document.createElement('p')
    empty.textContent = 'Немає записів'
    list.appendChild(empty)
    return
  }

  for (const [key, value] of items) {
    const row = document.createElement('div')
    const term = document.createElement('dt')
    const description = document.createElement('dd')
    const pre = document.createElement('pre')
    term.textContent = key
    try {
      pre.textContent = JSON.stringify(JSON.parse(value), null, 2)
    } catch {
      pre.textContent = value
    }
    description.appendChild(pre)
    row.appendChild(term)
    row.appendChild(description)
    list.appendChild(row)
  }
}

function preferredThemeForNow(now = new Date()) {
  const hour = now.getHours()
  return hour >= 7 && hour < 21 ? 'light' : 'dark'
}

function applyTheme(theme) {
  const isDark = theme === 'dark'
  document.body.classList.toggle('dark-mode', isDark)
  document.body.classList.toggle('dark', isDark)

  const toggle = document.getElementById('theme-toggle')
  if (toggle) {
    toggle.textContent = isDark ? 'Денна тема' : 'Нічна тема'
    toggle.setAttribute('aria-pressed', String(isDark))
  }
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark'
  applyTheme(nextTheme)
}

async function renderReviews() {
  const container = document.getElementById('reviews')
  if (!container) return

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/20/comments')
    if (!response.ok) throw new Error(`Статус ${response.status}`)
    const comments = await response.json()
    container.replaceChildren()

    if (!Array.isArray(comments) || comments.length === 0) {
      container.textContent = 'Коментарів не знайдено.'
      return
    }

    for (const comment of comments) {
      const card = document.createElement('article')
      const title = document.createElement('h3')
      const email = document.createElement('p')
      const body = document.createElement('p')
      title.textContent = comment.name || 'Без назви'
      email.textContent = comment.email || ''
      body.textContent = comment.body || ''
      email.className = 'review-email'
      card.appendChild(title)
      card.appendChild(email)
      card.appendChild(body)
      container.appendChild(card)
    }
  } catch (error) {
    container.textContent = `Не вдалося отримати коментарі: ${
      error instanceof Error ? error.message : 'невідома помилка'
    }`
  }
}

let contactFormDismissed = false
let contactTimer = null

function showContactForm() {
  if (contactFormDismissed) return
  const contactModal = document.getElementById('contact-modal')
  if (contactModal) contactModal.classList.remove('hidden')
}

function closeContactForm() {
  contactFormDismissed = true
  if (contactTimer !== null) window.clearTimeout(contactTimer)
  const contactModal = document.getElementById('contact-modal')
  if (contactModal) contactModal.classList.add('hidden')
}

function start() {
  const storage = safeStorage()
  const systemInfo = collectSystemInfo()

  if (storage) {
    try {
      storage.setItem('systemInfo', JSON.stringify(systemInfo))
      storage.setItem('userAgent', systemInfo.userAgent)
      storage.setItem('platform', systemInfo.platform)
    } catch {}
  }

  renderFooter()
  renderReviews()
  applyTheme(preferredThemeForNow())

  const themeToggle = document.getElementById('theme-toggle')
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme)

  const closeContact = document.getElementById('close-contact')
  if (closeContact) closeContact.addEventListener('click', closeContactForm)

  contactTimer = window.setTimeout(showContactForm, 60000)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start)
} else {
  start()
}
