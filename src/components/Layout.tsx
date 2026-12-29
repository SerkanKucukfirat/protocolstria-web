import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CAREER_URL, CONTACT, lineProducts, lines } from '../data'
import { reduced } from './motion'
import CookieConsent from './CookieConsent'
import { openCookieSettings } from '../consent'
import { LogoNewYear, Snowfall } from './NewYear'
import { Arrow, Logo, RoundLogo } from './ui'
import { Cursor, Grain, useMagnetic } from './fx'

// Heocademy eğitim platformu (Slimwell sitesindeki ile aynı adres)
const HEOCADEMY_URL = 'https://slimwell.heocademy.com'

let lenis: Lenis | null = null

function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return
    lenis = new Lenis({ lerp: 0.12 })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t: number) => lenis?.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

// Her sayfa en üstten açılır; sayfa değişirken kısa bir perde kalkar (ilk açılışta yok).
function usePageChange(curtain: RefObject<HTMLDivElement | null>) {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    window.scrollTo(0, 0)
    lenis?.scrollTo(0, { immediate: true, force: true })
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    if (first.current) first.current = false
    else if (curtain.current && !reduced())
      gsap.fromTo(curtain.current, { yPercent: 0 }, { yPercent: -100, duration: 0.4, ease: 'power2.inOut' })
    return () => window.clearTimeout(id)
  }, [pathname, curtain])
}

// Teklif formu her yerden açılabilsin
const QuoteCtx = createContext<(subject?: string) => void>(() => {})
export const useQuote = () => useContext(QuoteCtx)

function Header({ onQuote }: { onQuote: () => void }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    setOpen(false)
    setDrop(false)
  }, [pathname])
  useEffect(() => {
    document.documentElement.classList.toggle('locked', open)
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open])
  return (
    <header className={`hdr ${solid ? 'solid' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="hdr-in">
        <Link to="/" className="hdr-logo" aria-label="Protocol Stria ana sayfa">
          <RoundLogo />
          <Logo />
          <LogoNewYear />
        </Link>
        <nav className="hdr-nav" aria-label="Ana menü">
          <div className={`hdr-drop ${drop ? 'show' : ''}`} onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button type="button" aria-expanded={drop} onClick={() => setDrop(d => !d)}>
              Ürünler <span className="chev" aria-hidden />
            </button>
            <div className="drop-panel">
              {(['kabin', 'ev'] as const).map(l => (
                <div key={l}>
                  <Link to={`/${lines[l].slug}`} className="drop-head">
                    {lines[l].short} <Arrow />
                  </Link>
                  {lineProducts(l).map(p => (
                    <Link key={p.slug} to={`/urunler/${p.slug}`}>
                      <span lang="en">{p.name}</span>
                      <small lang="en">{p.sub}</small>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <NavLink to="/teknoloji">Teknoloji</NavLink>
          <NavLink to="/uygulama">Uygulama</NavLink>
          <NavLink to="/hakkimizda">Hakkımızda</NavLink>
          <a href={HEOCADEMY_URL} target="_blank" rel="noreferrer" className="hdr-academy">
            <span className="hdr-academy-dot" aria-hidden />
            Heocademy
          </a>
          <NavLink to="/iletisim">İletişim</NavLink>
        </nav>
        <button type="button" className="btn btn-sm hdr-cta" onClick={onQuote}>
          Teklif alın
        </button>
        <button type="button" className="burger" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <i />
          <i />
        </button>
      </div>
      <div className="mnav" inert={!open}>
        <div className="mnav-in">
          <p className="eyebrow">Ürünler</p>
          <Link to={`/${lines.kabin.slug}`}>Kabin Ürünleri</Link>
          <Link to={`/${lines.ev.slug}`}>Ev Devam Ürünleri</Link>
          <p className="eyebrow">Protocol STRIA</p>
          <Link to="/teknoloji">Teknoloji</Link>
          <Link to="/uygulama">Uygulama</Link>
          <Link to="/hakkimizda">Hakkımızda</Link>
          <a href={HEOCADEMY_URL} target="_blank" rel="noreferrer">
            Heocademy
          </a>
          <a href={CAREER_URL} target="_blank" rel="noreferrer">
            Kariyer
          </a>
          <Link to="/iletisim">İletişim</Link>
          <button type="button" className="btn" onClick={onQuote}>
            Merkeziniz için teklif alın <Arrow />
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer({ onQuote }: { onQuote: () => void }) {
  return (
    <footer className="ftr">
      <div className="wrap ftr-top">
        <div className="ftr-brand">
          <RoundLogo />
          <p>Kore biyoteknolojisi ile geliştirilen Exosome ve lipozomal içerik teknolojileri. Ventura Medikal Kozmetik A.Ş. · Slimwell Group</p>
          <button type="button" className="btn btn-line" onClick={onQuote}>
            Merkeziniz için teklif alın <Arrow />
          </button>
        </div>
        <div>
          <p className="eyebrow">Ürünler</p>
          <Link to={`/${lines.kabin.slug}`}>Kabin Ürünleri</Link>
          <Link to={`/${lines.ev.slug}`}>Ev Devam Ürünleri</Link>
          <a href={CONTACT.catalog} target="_blank" rel="noreferrer">
            PDF Katalog
          </a>
        </div>
        <div>
          <p className="eyebrow">Protocol STRIA</p>
          <Link to="/teknoloji">Teknoloji</Link>
          <Link to="/uygulama">Uygulama</Link>
          <Link to="/hakkimizda">Hakkımızda</Link>
          <a href={HEOCADEMY_URL} target="_blank" rel="noreferrer">
            Heocademy
          </a>
          <a href={CAREER_URL} target="_blank" rel="noreferrer">
            Kariyer
          </a>
          <Link to="/politikalar">Politikalarımız</Link>
          <Link to="/cerez-aydinlatma-metni">Çerez Aydınlatma Metni</Link>
          <button type="button" className="ck-foot" onClick={openCookieSettings}>
            Çerez ayarları
          </button>
        </div>
        <div>
          <p className="eyebrow">İletişim</p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp {CONTACT.whatsapp}
          </a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
            @protocol.stria
          </a>
        </div>
      </div>
      <div className="wrap ftr-word" aria-hidden>
        <Logo />
      </div>
      <div className="wrap ftr-bottom">
        <span>© {new Date().getFullYear()} Protocol Stria · Slimwell Group</span>
        <span>{CONTACT.address}</span>
      </div>
    </footer>
  )
}

// Sunucu tarafı olmadığı için form, doldurulan bilgilerle WhatsApp'ı ya da e-postayı açar.
function QuoteModal({ subject, onClose }: { subject: string; onClose: () => void }) {
  const [sent, setSent] = useState<null | 'wa' | 'mail'>(null)
  useEffect(() => {
    document.documentElement.classList.add('locked')
    lenis?.stop()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => {
      document.documentElement.classList.remove('locked')
      lenis?.start()
      window.removeEventListener('keydown', esc)
    }
  }, [onClose])
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === 'mail' ? 'mail' : 'wa'
    const rows = [
      'Protocol Stria teklif talebi',
      subject && `Konu: ${subject}`,
      `Ad Soyad: ${f.get('name')}`,
      `Telefon: ${f.get('phone')}`,
      `Merkez: ${f.get('center')}`,
      `İl / İlçe: ${f.get('city')}`,
      f.get('msg') ? `Mesaj: ${f.get('msg')}` : '',
    ].filter(Boolean)
    const text = rows.join('\n')
    const url =
      via === 'wa'
        ? `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`
        : `mailto:${CONTACT.email}?subject=${encodeURIComponent('Protocol Stria teklif talebi')}&body=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener')
    setSent(via)
  }
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="İletişim formu" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <button type="button" className="modal-x" onClick={onClose} aria-label="Kapat">
          ×
        </button>
        <p className="eyebrow">İletişim formu</p>
        <h2 className="h3">Merkeziniz için teklif alın</h2>
        <p className="muted">Merkeziniz için profesyonel bakım ürünleri hakkında bilgi almak üzere formu doldurabilirsiniz.</p>
        {sent ? (
          <p className="sent">
            {sent === 'wa' ? 'WhatsApp yeni sekmede açıldı; mesajı göndermeniz yeterli.' : 'E-posta uygulamanız açıldı; e-postayı göndermeniz yeterli.'} Ekibimiz en kısa sürede size dönüş yapacaktır.
          </p>
        ) : (
          <form onSubmit={submit} className="form">
            <label>
              Adınız Soyadınız
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Telefon Numaranız
              <input name="phone" required type="tel" autoComplete="tel" />
            </label>
            <label>
              Merkez İsmi
              <input name="center" required />
            </label>
            <label>
              İl / İlçe
              <input name="city" required />
            </label>
            <label className="full">
              Mesajınız (isteğe bağlı)
              <textarea name="msg" rows={3} defaultValue={subject ? `${subject} hakkında bilgi almak istiyorum.` : ''} />
            </label>
            <label className="check full">
              <input type="checkbox" required /> <span>
                Kişisel verilerimin <Link to="/politikalar" onClick={onClose}>KVKK Aydınlatma Metni</Link> kapsamında işlenmesini kabul ediyorum.
              </span>
            </label>
            <div className="form-actions full">
              <button className="btn" value="wa">
                WhatsApp ile gönder <Arrow />
              </button>
              <button className="btn btn-line dark" value="mail">
                E-posta ile gönder
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

// WhatsApp düğmesinin üstünde durur; sayfa kaydırılınca simgeye küçülür
function CareerButton() {
  const [small, setSmall] = useState(false)
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 240)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a className={`career-float ${small ? 'is-small' : ''}`} href={CAREER_URL} target="_blank" rel="noreferrer" aria-label="Kariyer: açık pozisyonlar (Kariyer.net)">
      <span className="career-label">Kariyer</span>
      <svg viewBox="0 0 24 24" aria-hidden>
        <rect x="3" y="7.5" width="18" height="12" rx="2.2" />
        <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5c5.5 2.700 12.5 2.700 18 0M12 13.200v2" />
      </svg>
    </a>
  )
}

// Her sayfada sağ altta sabit duran, dikkat çekmek için zıplayan WhatsApp düğmesi
function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={`${CONTACT.whatsappHref}?text=${encodeURIComponent('Merhaba bilgi almak istiyorum')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp’tan yazın"
    >
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  )
}

export default function Layout() {
  const curtain = useRef<HTMLDivElement>(null)
  const [quote, setQuote] = useState<string | null>(null)
  useSmoothScroll()
  usePageChange(curtain)
  useMagnetic()
  const openQuote = (s?: string) => setQuote(s ?? '')
  return (
    <QuoteCtx.Provider value={openQuote}>
      <a href="#main" className="skip">
        Ana içeriğe atla
      </a>
      <Snowfall />
      <Header onQuote={() => openQuote()} />
      <main id="main">
        <Outlet />
      </main>
      <Footer onQuote={() => openQuote()} />
      <CareerButton />
      <WhatsAppButton />
      <CookieConsent />
      <div ref={curtain} className="curtain" aria-hidden>
        <RoundLogo />
      </div>
      {quote !== null && <QuoteModal subject={quote} onClose={() => setQuote(null)} />}
      <Grain />
      <Cursor />
    </QuoteCtx.Provider>
  )
}
