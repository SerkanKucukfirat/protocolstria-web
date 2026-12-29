// GitHub Pages SPA yönlendirmesi yapmaz: her rota için index.html'in bir kopyası klasörüne konur.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const products = JSON.parse(readFileSync('src/data/products.json', 'utf8'))
const routes = ['kabin-urunleri', 'ev-devam-urunleri', 'teknoloji', 'uygulama', 'hakkimizda', 'iletisim', 'cerez-aydinlatma-metni', 'politikalar', 'politikalarimiz', ...products.map(p => `urunler/${p.slug}`)]
// Her sayfanın içeriği HTML'e önceden yazılır (dist-ssr/entry-server.js): Google ve ziyaretçi yazıyı
// JavaScript'i beklemeden görür, React tarayıcıda aynı ağacı devralır.
const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href)
const base = process.env.BASE_PATH ?? '/'
const shell = readFileSync('dist/index.html', 'utf8')
const page = r => shell.replace('<div id="root"></div>', `<div id="root">${render(base + r)}</div>`)
writeFileSync('dist/index.html', page(''))
for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true })
  writeFileSync(`dist/${r}/index.html`, page(r))
}
writeFileSync('dist/404.html', shell)

// Eski WordPress sitesinin (protocolstria.com) yeni sitede karşılığı farklı olan adresleri: yönlendirme sayfası.
const oldUrls = {
  'en': '', 'en/cabinet-products': 'kabin-urunleri', 'en/home-cleaning-products': 'ev-devam-urunleri',
  'en/about-us': 'hakkimizda', 'en/our-policies': 'politikalarimiz', 'yakinda-gelecek': '', 'en/coming-soon': '',
  'shop': '', 'en/store': '',
  'urunler': 'kabin-urunleri', // ürünlerin üst adresi: ürün listesine
}
for (const [from, to] of Object.entries(oldUrls)) {
  const url = base + (to ? to + '/' : '')
  mkdirSync(`dist/${from}`, { recursive: true })
  writeFileSync(`dist/${from}/index.html`, `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Protocol Stria</title><meta name="robots" content="noindex"><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0; url=${url}"><script>location.replace(${JSON.stringify(url)} + location.search + location.hash)</script></head><body><a href="${url}">Protocol Stria</a></body></html>`)
}
console.log(`prerendered ${routes.length} routes, ${Object.keys(oldUrls).length} redirects`)

// Arama motorları için sitemap.xml ve robots.txt: aynı rota listesinden üretilir, yeni bir ürün otomatik girer.
// "politikalar" aynı sayfanın ikinci adresi olduğu için listelenmez.
const SITE = 'https://protocolstria.com/'
const urls = ['', ...routes.filter(r => r !== 'politikalar')].map(r => SITE + (r ? r + '/' : ''))
writeFileSync(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n') +
    '\n</urlset>\n',
)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`)
console.log(`sitemap: ${urls.length} urls`)
