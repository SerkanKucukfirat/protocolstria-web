// Cookie consent (KVKK): nothing that measures or advertises is loaded before the visitor allows it.
// The choice is kept in this browser and asked again after 180 days, or when VERSION goes up
// (raise it when a new kind of cookie or a new purpose is added).
export type Choice = { analytics: boolean; ads: boolean }

const KEY = 'cerez-tercihi'
const VERSION = 1
const DAYS = 180
const GTM = 'GTM-W38F3VDG'
const PIXEL = '1656298508845019'
// GTM tags that belong to one purpose only; they are blocked when that purpose is not allowed.
// "googtag" is the Google Analytics tag in this container, so it is not an ad tag here.
const AD_TAGS = ['gclidw', 'awct', 'sp', 'flc', 'fls']
const ANALYTICS_TAGS = ['gaawe', 'html', 'sandboxedScripts']
// Real visitors only: previews and local builds send nothing
const isLive = () => /(^|\.)protocolstria\.com$/.test(location.hostname)

const ANALYTICS_STORAGE = /^(_ga|_gid|_gat|_cl(ck|sk)$)/
const ADS_STORAGE = /^(_gcl|_gac|_fb[pc]$|lastExternalReferrer)/

type Win = Window & {
  dataLayer?: unknown[]
  fbq?: ((...a: unknown[]) => void) & Record<string, unknown>
  _fbq?: unknown
  clarity?: ((...a: unknown[]) => void) & { q?: unknown[] }
}

export function readChoice(): Choice | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (!v || v.version !== VERSION || Date.now() - v.time > DAYS * 864e5) return null
    return { analytics: v.analytics === true, ads: v.ads === true }
  } catch {
    return null
  }
}

let loaded = false

export function saveChoice(c: Choice) {
  const before = readChoice()
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, time: Date.now(), ...c }))
  } catch {
    // storage closed: the choice holds for this page only
  }
  // scripts that already run cannot be taken back, so a changed choice starts the page afresh
  if (loaded && before && (before.analytics !== c.analytics || before.ads !== c.ads)) {
    clean(c)
    location.reload()
    return
  }
  resumePixel()
  applyChoice(c)
}

/** Runs on every page load: removes what is not allowed (also cookies from before this window existed), loads what is. */
export function applyChoice(c: Choice | null) {
  clean(c)
  if (!c || loaded || !isLive() || (!c.analytics && !c.ads)) return
  loaded = true
  if (c.analytics) loadGtm(c)
  if (c.ads) loadPixel()
}

function clean(c: Choice | null) {
  const drop = (name: string) => (!c?.analytics && ANALYTICS_STORAGE.test(name)) || (!c?.ads && ADS_STORAGE.test(name))
  const parts = location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]
  for (const pair of document.cookie.split('; ')) {
    const name = pair.split('=')[0]
    if (drop(name)) for (const d of domains) document.cookie = `${name}=; path=/; max-age=0${d}`
  }
  try {
    for (const name of Object.keys(localStorage)) if (drop(name)) localStorage.removeItem(name)
  } catch {
    // storage closed: nothing to remove
  }
}

function addScript(src: string) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

function loadGtm(c: Choice) {
  const w = window as Win
  const layer = (w.dataLayer = w.dataLayer ?? [])
  // Google reads the consent commands only as an "arguments" object
  const gtag: (...a: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments)
  }
  const ads = c.ads ? 'granted' : 'denied'
  const analytics = c.analytics ? 'granted' : 'denied'
  gtag('consent', 'default', { ad_storage: ads, ad_user_data: ads, ad_personalization: ads, analytics_storage: analytics })
  gtag('set', 'ads_data_redaction', !c.ads)
  if (c.analytics) {
    // Microsoft Clarity (loaded by GTM) takes the same answer from its own queue
    const clarity: Win['clarity'] = (w.clarity = w.clarity ?? ((...a: unknown[]) => void (clarity!.q = clarity!.q ?? []).push(a)))
    clarity('consentv2', { ad_Storage: ads, analytics_Storage: analytics })
  }
  layer.push({ 'gtm.blocklist': [...(c.ads ? [] : AD_TAGS), ...(c.analytics ? [] : ANALYTICS_TAGS)] })
  layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM}`)
}

function loadPixel() {
  const w = window as Win
  if (!w.fbq) {
    const n = function (...a: unknown[]) {
      const f = n as unknown as { callMethod?: (...x: unknown[]) => void; queue: unknown[] }
      if (f.callMethod) f.callMethod(...a)
      else f.queue.push(a)
    } as NonNullable<Win['fbq']>
    Object.assign(n, { push: n, loaded: true, version: '2.0', queue: [] })
    w.fbq = n
    w._fbq = w._fbq ?? n
    addScript('https://connect.facebook.net/en_US/fbevents.js')
  }
  w.fbq('init', PIXEL)
  w.fbq('track', 'PageView')
}

// The Pixel reports every button click by itself. It rests while the settings window is open,
// so that the click that takes the permission back is not sent.
const pixelConsent = (state: 'revoke' | 'grant') => {
  if (loaded) (window as Win).fbq?.('consent', state)
}
export const pausePixel = () => pixelConsent('revoke')
export const resumePixel = () => pixelConsent('grant')

const OPEN = 'cerez-ayarlari'
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN))
export const onCookieSettings = (fn: () => void) => {
  window.addEventListener(OPEN, fn)
  return () => window.removeEventListener(OPEN, fn)
}
