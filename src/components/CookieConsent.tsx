import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { applyChoice, onCookieSettings, pausePixel, readChoice, resumePixel, saveChoice, type Choice } from '../consent'

const NONE: Choice = { analytics: false, ads: false }
const ALL: Choice = { analytics: true, ads: true }

const PURPOSES = [
  { key: 'analytics', title: 'Analiz', who: 'Google Analytics, Microsoft Clarity, Ahrefs', text: 'Hangi sayfaların gezildiğini ve sitenin nasıl kullanıldığını ölçer.' },
  { key: 'ads', title: 'Reklam', who: 'Google Ads, Meta (Facebook, Instagram)', text: 'Reklamlarımızı ölçer ve ilgi alanınıza göre göstermemizi sağlar.' },
] as const

// First visit: the three equal choices of the KVKK guide. Later: opened from "Çerez ayarları" in the footer.
export default function CookieConsent() {
  const [view, setView] = useState<null | 'ask' | 'settings'>(null)
  const [reopened, setReopened] = useState(false)
  const [draft, setDraft] = useState<Choice>(NONE)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = readChoice()
    applyChoice(saved)
    if (!saved) setView('ask')
    return onCookieSettings(() => {
      const now = readChoice()
      setDraft(now ?? NONE)
      setReopened(now !== null)
      setView('settings')
      pausePixel()
    })
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('ck-open', view !== null)
    if (view === 'settings') box.current?.focus()
  }, [view])

  if (!view) return null
  const close = () => {
    setView(null)
    resumePixel()
  }
  const choose = (c: Choice) => {
    setView(null)
    saveChoice(c)
  }
  const settings = view === 'settings'
  return (
    <div
      className={`ck ${settings ? '' : 'ck-bar'}`}
      ref={box}
      role="dialog"
      aria-labelledby="ck-title"
      tabIndex={-1}
      data-lenis-prevent
      onKeyDown={e => e.key === 'Escape' && reopened && close()}
    >
      <p className="ck-title" id="ck-title">
        {settings ? 'Çerez tercihleri' : 'Çerez kullanımı'}
      </p>
      {reopened && (
        <button type="button" className="ck-x" onClick={close} aria-label="Değiştirmeden kapat">
          ×
        </button>
      )}
      {settings ? (
        <div className="ck-list">
          <div className="ck-row">
            <div>
              <b>Zorunlu</b>
              <p>Çerez tercihinizi hatırlar. Kapatılamaz.</p>
            </div>
            <span className="ck-always">Her zaman açık</span>
          </div>
          {PURPOSES.map(p => (
            <label className="ck-row" key={p.key}>
              <div>
                <b>{p.title}</b>
                <p>
                  {p.text} <span>{p.who}</span>
                </p>
              </div>
              <input type="checkbox" role="switch" checked={draft[p.key]} onChange={e => setDraft({ ...draft, [p.key]: e.target.checked })} />
            </label>
          ))}
        </div>
      ) : (
        <p className="ck-text">
          İzin verirseniz siteyi analiz etmek ve reklamlarımızı ilgi alanınıza göre göstermek için birinci ve üçüncü taraf çerezler (Google, Meta, Microsoft, Ahrefs)
          kullanırız. Seçiminizi dilediğiniz zaman sayfanın altındaki “Çerez ayarları”ndan değiştirebilirsiniz.
        </p>
      )}
      <Link className="ck-link" to="/cerez-aydinlatma-metni">
        Çerez Aydınlatma Metni
      </Link>
      <div className="ck-actions">
        <button type="button" onClick={() => choose(ALL)}>
          Kabul et
        </button>
        <button type="button" onClick={() => choose(NONE)}>
          Reddet
        </button>
        {settings ? (
          <button type="button" onClick={() => choose(draft)}>
            Seçimi kaydet
          </button>
        ) : (
          <button type="button" onClick={() => setView('settings')}>
            Tercihler
          </button>
        )}
      </div>
    </div>
  )
}
