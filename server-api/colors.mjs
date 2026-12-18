// Renk seçenekleri aynı ürün ailesindeki ayrı katalog kayıtlarına gider.
const groups = [
  ['sweat-yakali-yarim-fer-bursaspor-', [['beyaz', 'Beyaz'], ['yesil', 'Yeşil']]],
  ['kapsonlu-uc-ip-sweat-teksas-', [['yesil', 'Yeşil'], ['siyah', 'Siyah'], ['beyaz', 'Beyaz']]],
  ['t-shirt-arma-1963-', [['siyah-2026', 'Siyah'], ['yesil-2026', 'Yeşil']]],
  ['nb-ful-zip-hoodie-', [['turkuaz-2026-2027', 'Turkuaz'], ['mavi-2026-2027', 'Mavi'], ['siyah-2026-2027', 'Siyah / Füme'], ['yesil-2026-2027', 'Yeşil / Siyah']]],
  ['nb-antreman-sweat-', [['royal-mavi-2026-2027', 'Royal Mavi'], ['neon-yesil-2026-2027', 'Mint Yeşili'], ['siyah-2026-2027', 'Siyah / Füme'], ['yesil-2026-2027', 'Yeşil'], ['beyaz-2026-2027', 'Yeşil / Beyaz']]],
  ['nb-antreman-yagmurluk-', [['neon-yesil-2026-2027', 'Mint Yeşili'], ['siyah-2026-2027', 'Siyah / Füme'], ['beyaz-2026-2027', 'Yeşil / Beyaz']]],
  ['nb-kamp-pamuklu-t-shirt-', [['beyaz-2026-2027', 'Beyaz'], ['yesil-2026-2027', 'Yeşil'], ['siyah-2026-2027', 'Siyah']]],
  ['bursaspor-arma-', [['beyaz-sapka', 'Beyaz'], ['yesil-sapka', 'Yeşil'], ['siyah-sapka', 'Siyah']]],
  ['nb-sapka-bursaspor-bs-', [['yesil-2026', 'Yeşil'], ['siyah-2026', 'Siyah']]],
  ['bez-toka-', [['beyaz-2026', 'Beyaz'], ['siyah-2026', 'Siyah']]],
  ['bursaspor-plastik-gunes-gozlugu-erkek-9022-', [['m06', 'Siyah / Füme Yeşili'], ['m119', 'Siyah / Kehribar']]],
  ['bursaspor-polarize-gunes-gozlugu-cocuk-9507-', [['bs05', 'Yeşil / Füme'], ['bs03', 'Şeffaf / Füme']]]
].map(([prefix, options]) => options.map(([suffix, color]) => [prefix + suffix, color]))

export const photographedColors = new Map([
  ...groups.flat(),
  ['bursaspor-plastik-gunes-gozlugu-erkek-9003-c06', 'Siyah / Füme'],
  ['bursaspor-plastik-gunes-gozlugu-erkek-9070-c01', 'Siyah / Füme Yeşili'],
  ['bursaspor-plastik-gunes-gozlugu-bayan-9076-c06', 'Siyah / Füme'],
  ['bursaspor-plastik-gunes-gozlugu-unisex-9050-c06', 'Siyah / Füme'],
  ['bursaspor-plastik-gunes-gozlugu-unisex-9251-c06', 'Siyah / Mor Füme']
])

export function relatedColors (product, catalog) {
  const group = groups.find(options => options.some(([slug]) => slug === product.slug))
  if (!group) return []
  return group.flatMap(([slug, label]) => {
    const item = catalog.find(entry => entry.slug === slug)
    return item ? [{ slug, label, image: item.images[0], stock: item.stock }] : []
  })
}

export function phoneCaseColor (slug) {
  if (!slug.includes('telefon-kilifi-iphone')) return null
  if (slug.includes('-fetih-')) return 'Mavi'
  if (slug.includes('-timsah-')) return 'Koyu Yeşil'
  if (slug.includes('-siyah-logo-')) return 'Siyah'
  if (/iheanacho|siyah-yesil-cizgili/.test(slug)) return 'Siyah / Yeşil'
  return 'Koyu Yeşil'
}
