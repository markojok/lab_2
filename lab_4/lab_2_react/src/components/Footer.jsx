import { useEffect, useState } from 'react'

const STORAGE_KEY = 'systemInfo'
const USER_AGENT_KEY = 'userAgent'
const PLATFORM_KEY = 'platform'

function safeStorage() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function readJsonStorage(key) {
  const storage = safeStorage()
  if (!storage) return null
  try {
    const value = storage.getItem(key)
    return value ? JSON.parse(value) : null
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
    items.push({ key, value: storage.getItem(key) ?? '' })
  }
  return items.sort((a, b) => a.key.localeCompare(b.key))
}

function cloneJson(value) {
  if (value === null || value === undefined) return value ?? null
  try {
    return JSON.parse(JSON.stringify(value))
  } catch {
    return String(value)
  }
}

function collectArrayLike(list, mapper) {
  if (!list) return []
  const items = []
  const length = typeof list.length === 'number' ? list.length : 0
  for (let index = 0; index < length; index += 1) {
    items.push(mapper(list[index], index))
  }
  return items
}

function detectOs(userAgent, platform) {
  const source = `${userAgent} ${platform}`.toLowerCase()
  if (source.includes('windows nt 10.0') || source.includes('win')) return 'Windows'
  if (source.includes('mac os') || source.includes('macintosh') || source.includes('mac'))
    return 'macOS'
  if (source.includes('android')) return 'Android'
  if (source.includes('iphone') || source.includes('ipad') || source.includes('ios'))
    return 'iOS'
  if (source.includes('linux')) return 'Linux'
  if (source.includes('cros')) return 'ChromeOS'
  return platform || 'Unknown'
}

function detectBrowser(userAgent) {
  const ua = userAgent || ''
  if (ua.includes('Edg/')) return 'Microsoft Edge'
  if (ua.includes('OPR/') || ua.includes('Opera')) return 'Opera'
  if (ua.includes('Firefox/')) return 'Firefox'
  if (ua.includes('Chrome/')) return 'Chrome'
  if (ua.includes('Safari/') && !ua.includes('Chrome/')) return 'Safari'
  return 'Unknown'
}

export function collectSystemInfo() {
  if (typeof navigator === 'undefined') {
    return { userAgent: '', platform: '', os: 'Unknown', browser: 'Unknown' }
  }

  const nav = navigator
  const userAgent = nav.userAgent || ''
  const userAgentData = nav.userAgentData || null
  const platform =
    nav.platform ||
    (userAgentData && userAgentData.platform) ||
    nav.userAgentData?.platform ||
    nav.oscpu ||
    'Unknown'

  return {
    userAgent,
    platform,
    os: detectOs(userAgent, platform),
    browser: detectBrowser(userAgent),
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
      ? cloneJson({
          brands: userAgentData.brands || [],
          fullVersionList: userAgentData.fullVersionList || [],
          mobile: Boolean(userAgentData.mobile),
          platform: userAgentData.platform || '',
          platformVersion: userAgentData.platformVersion || '',
          architecture: userAgentData.architecture || '',
          bitness: userAgentData.bitness || '',
          model: userAgentData.model || '',
          uaFullVersion: userAgentData.uaFullVersion || '',
        })
      : null,
    plugins: collectArrayLike(nav.plugins, (plugin) => ({
      name: plugin?.name || '',
      filename: plugin?.filename || '',
      description: plugin?.description || '',
      version: plugin?.version || '',
    })),
    mimeTypes: collectArrayLike(nav.mimeTypes, (mimeType) => ({
      type: mimeType?.type || '',
      description: mimeType?.description || '',
      suffixes: mimeType?.suffixes || '',
      enabledPlugin: mimeType?.enabledPlugin?.name || '',
    })),
  }
}

function formatValue(value) {
  try {
    const parsed = JSON.parse(value)
    return JSON.stringify(parsed, null, 2)
  } catch {
    return value
  }
}

function Footer() {
  const [systemInfo, setSystemInfo] = useState({
    userAgent: '',
    platform: '',
    os: 'Unknown',
    browser: 'Unknown',
  })
  const [storageItems, setStorageItems] = useState([])

  useEffect(() => {
    const info = collectSystemInfo()
    const storage = safeStorage()

    if (storage) {
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(info))
        storage.setItem(USER_AGENT_KEY, info.userAgent)
        storage.setItem(PLATFORM_KEY, info.platform)
      } catch {
        return
      }
    }

    const savedInfo = readJsonStorage(STORAGE_KEY) || info
    setSystemInfo(savedInfo)
    setStorageItems(readAllStorage())
  }, [])

  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-6 py-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 sm:px-10">
      <p className="text-center">&copy; 2026 Хращевський Марко.</p>

      <section className="mt-6 grid gap-6 lg:grid-cols-2" aria-labelledby="system-info-title">
        <div>
          <h2 id="system-info-title" className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">
            Системна інформація
          </h2>
          <dl className="grid gap-2">
            <div>
              <dt className="font-medium">Операційна система</dt>
              <dd>{systemInfo.os || 'Недоступно'}</dd>
            </div>
            <div>
              <dt className="font-medium">Браузер</dt>
              <dd>{systemInfo.browser || 'Недоступно'}</dd>
            </div>
            <div>
              <dt className="font-medium">Платформа</dt>
              <dd>{systemInfo.platform || 'Недоступно'}</dd>
            </div>
            <div>
              <dt className="font-medium">User agent</dt>
              <dd className="break-words">{systemInfo.userAgent || 'Недоступно'}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">
            Усе збережене у localStorage
          </h2>
          {storageItems.length === 0 ? (
            <p>Немає записів</p>
          ) : (
            <dl className="grid gap-3">
              {storageItems.map((item) => (
                <div key={item.key} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                  <dt className="font-medium break-words">{item.key}</dt>
                  <dd className="mt-2">
                    <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words text-xs leading-relaxed">
                      {formatValue(item.value)}
                    </pre>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
    </footer>
  )
}

export default Footer
