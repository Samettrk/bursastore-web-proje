// @ts-check
/** @import { ColorChoice, Product } from '../app/types/catalog.js' */

// Renk seçenekleri aynı ürün ailesindeki ayrı katalog kayıtlarına gider.
/** @type {[string, [string, string][]][]} */
const families = [
  ['kordon-yarim-fermuarli-sweatshirt-', [['beyaz', 'Beyaz'], ['yesil', 'Yeşil']]],
  ['tezahurat-kapusonlu-sweatshirt-', [['yesil', 'Yeşil'], ['siyah', 'Siyah'], ['beyaz', 'Beyaz']]],
  ['rozet-baskili-tisort-', [['siyah', 'Siyah'], ['yesil', 'Yeşil']]],
  ['sis-fermuarli-hoodie-', [['turkuaz', 'Turkuaz'], ['mavi', 'Mavi'], ['siyah', 'Siyah / Füme'], ['yesil', 'Yeşil / Siyah']]],
  ['isinma-yarim-fermuarli-ust-', [['kobalt-mavi', 'Kobalt Mavi'], ['nane-yesili', 'Nane Yeşili'], ['siyah', 'Siyah / Füme'], ['yesil', 'Yeşil'], ['beyaz', 'Yeşil / Beyaz']]],
  ['saganak-antrenman-yagmurlugu-', [['nane-yesili', 'Nane Yeşili'], ['siyah', 'Siyah / Füme'], ['beyaz', 'Yeşil / Beyaz']]],
  ['pamuk-yolu-tisort-', [['beyaz', 'Beyaz'], ['yesil', 'Yeşil'], ['siyah', 'Siyah']]],
  ['sokak-arasi-sapka-', [['beyaz', 'Beyaz'], ['yesil', 'Yeşil'], ['siyah', 'Siyah']]],
  ['keskin-siper-sapka-', [['yesil', 'Yeşil'], ['siyah', 'Siyah']]],
  ['dalga-bez-toka-', [['beyaz', 'Beyaz'], ['siyah', 'Siyah']]],
  ['ruzgar-gunes-gozlugu-', [['fume-yesili', 'Siyah / Füme Yeşili'], ['kehribar', 'Siyah / Kehribar']]],
  ['cocuk-kumsal-polarize-gunes-gozlugu-', [['yesil', 'Yeşil / Füme'], ['seffaf', 'Şeffaf / Füme']]]
]
const groups = families.map(([prefix, options]) => options.map(([suffix, color]) => /** @type {[string, string]} */ ([prefix + suffix, color])))

export const photographedColors = new Map(/** @type {[string, string][]} */ ([
  ...groups.flat(),
  ['koseli-gunes-gozlugu-fume', 'Siyah / Füme'],
  ['koseli-gunes-gozlugu-fume-yesili', 'Siyah / Füme Yeşili'],
  ['kadin-kedi-gozu-gunes-gozlugu', 'Siyah / Füme'],
  ['yuvarlak-cerceve-gunes-gozlugu', 'Siyah / Füme'],
  ['metal-kopru-gunes-gozlugu', 'Siyah / Mor Füme']
]))

/** @param {Product} product @param {Product[]} catalog @returns {ColorChoice[]} */
export function relatedColors (product, catalog) {
  const group = groups.find(options => options.some(([slug]) => slug === product.slug))
  if (!group) return []
  return group.flatMap(([slug, label]) => {
    const item = catalog.find(entry => entry.slug === slug)
    return item ? [{ slug, label, image: item.images[0], stock: item.stock }] : []
  })
}

/** @param {string} slug */
export function phoneCaseColor (slug) {
  if (!slug.endsWith('-telefon-kilifi')) return null
  if (slug.includes('-derin-gol-')) return 'Mavi'
  if (slug.includes('-siyah-mozaik-')) return 'Siyah'
  if (/-(gece-maci|tribun-isigi|capraz-serit)-/.test(slug)) return 'Siyah / Yeşil'
  return 'Koyu Yeşil'
}

const filterLabels = new Map([
  ['Koyu Yeşil', 'Yeşil'], ['Füme Yeşili', 'Yeşil'], ['Fıstık Yeşili', 'Yeşil'],
  ['Nane Yeşili', 'Yeşil'], ['Neon Yeşil', 'Yeşil'], ['Çimen Yeşili', 'Yeşil'],
  ['Orman Yeşili', 'Yeşil'], ['Açık Yeşil', 'Yeşil'],
  ['Kobalt Mavi', 'Mavi'], ['Buz Mavisi', 'Mavi'],
  ['Yeşil / Beyaz', 'Yeşil-Beyaz'], ['Beyaz / Yeşil', 'Yeşil-Beyaz'],
  ['Yeşil / Siyah', 'Siyah / Yeşil']
])

/** @template {string | null} Label @param {Label} label @returns {string | Label} */
export const filterColor = label => label === null ? label : filterLabels.get(label) ?? label
