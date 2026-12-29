// The cookies seen with full consent on 29 December 2026 (IDE: from Google's own list, browsers here blocked it).
// Update this when a tag is added in GTM.
export type CookieRow = { name: string; purpose: string; party: string; time: string }
const GOOGLE = 'Google'
export const cookieGroups: { title: string; basis: string; rows: CookieRow[] }[] = [
  {
    title: 'Zorunlu',
    basis: 'Hukuki sebep: KVKK m. 5/2 (f), veri sorumlusunun meşru menfaati. Çerez tercihinizi hatırlamak için gereklidir.',
    rows: [{ name: 'cerez-tercihi', purpose: 'Çerez tercihinizi ve tarihini tarayıcınızda saklar.', party: 'Birinci taraf', time: '180 gün' }],
  },
  {
    title: 'Analiz',
    basis: 'Hukuki sebep: KVKK m. 5/1, açık rızanız. İzin vermezseniz çalışmaz.',
    rows: [
      { name: '_ga', purpose: 'Google Analytics: ziyaretçileri birbirinden ayırarak sayar.', party: `Birinci taraf (${GOOGLE})`, time: '13 ay' },
      { name: '_ga_KWJBW2EZKG', purpose: 'Google Analytics: ziyaretin durumunu tutar.', party: `Birinci taraf (${GOOGLE})`, time: '13 ay' },
      { name: '_clck', purpose: 'Microsoft Clarity: ziyaretçiyi tanır; tıklama ve kaydırma hareketlerini inceler.', party: 'Birinci taraf (Microsoft)', time: '1 yıl' },
      { name: '_clsk', purpose: 'Microsoft Clarity: aynı ziyaretteki sayfaları birleştirir.', party: 'Birinci taraf (Microsoft)', time: '1 gün' },
      { name: 'CLID', purpose: 'Microsoft Clarity: ziyaretçiyi Clarity kullanan sitelerde tanır.', party: 'Üçüncü taraf (clarity.ms)', time: '1 yıl' },
      { name: 'MUID, SRM_B', purpose: 'Microsoft: tarayıcıyı Microsoft sitelerinde tanır; Microsoft reklam amacıyla da kullanabilir.', party: 'Üçüncü taraf (clarity.ms, bing.com)', time: '13 ay' },
      { name: 'MR, SM, ANONCHK', purpose: 'Microsoft: MUID kimliğini yeniler ve eşler.', party: 'Üçüncü taraf (clarity.ms, bing.com)', time: '10 dakika – 7 gün' },
    ],
  },
  {
    title: 'Reklam',
    basis: 'Hukuki sebep: KVKK m. 5/1, açık rızanız. İzin vermezseniz çalışmaz.',
    rows: [
      { name: '_gcl_au, _gcl_ls', purpose: 'Google Ads: reklamlarımızın sonucunu ölçer.', party: `Birinci taraf (${GOOGLE})`, time: '90 gün' },
      { name: '_fbp', purpose: 'Meta Pixel: Facebook ve Instagram reklamlarımızı ölçer ve hedefler.', party: 'Birinci taraf (Meta)', time: '90 gün' },
      { name: 'lastExternalReferrer, lastExternalReferrerTime', purpose: 'Meta Pixel: siteye hangi adresten geldiğinizi tutar.', party: 'Birinci taraf (Meta)', time: 'Siz silene veya izni geri alana kadar' },
      { name: 'test_cookie, IDE', purpose: 'Google reklam ağı: ilgi alanınıza göre reklam gösterir ve ölçer.', party: 'Üçüncü taraf (doubleclick.net)', time: '15 dakika – 2 yıl' },
    ],
  },
]
