// @ts-check
/** @import { Banner, Brand, Campaign, Category, ColorChoice, PageResult, Product, ProductCard } from '../app/types/catalog.js' */
import activeProducts from './data/products.json' with { type: 'json' };
import archivedProducts from './data/archive.json' with { type: 'json' };
import categoryData from './data/categories.json' with { type: 'json' };
import brandData from './data/brands.json' with { type: 'json' };
import bannerData from './data/banners.json' with { type: 'json' };
import campaignData from './data/campaigns.json' with { type: 'json' };
import categoryOrder from './data/category-order.json' with { type: 'json' };
import { filterColor, photographedColors, phoneCaseColor, relatedColors } from './colors.mjs';

/** @param {Product} product @returns {Product} */
const withColor = product => ({...product,color:photographedColors.get(product.slug) || phoneCaseColor(product.slug) || product.color});
export const active = activeProducts.map(withColor);
export const archived = archivedProducts.map(withColor);
export const products = [...active, ...archived];
/** @type {Category[]} */
export const categories = categoryData;
/** @type {Brand[]} */
export const brands = brandData;
/** @type {Banner[]} */
export const banners = bannerData;
/** @type {Record<string, string[] | undefined>} */
const order = categoryOrder;
const bySlug = new Map(products.map(p => [p.slug, p]));
const byId = new Map(products.map(p => [p.id, p]));
/** @param {string} slug */
export const lookup = slug => bySlug.get(slug);
/** @param {string} slug @returns {ColorChoice[] | null} */
export function colors(slug) {
  const product = lookup(slug);
  return product ? relatedColors(product, products) : null;
}

/** @param {Product} product @returns {ProductCard} */
export const card = ({ description, details, images, reviews, primaryCategory, video, ...product }) => ({
  ...product, image: images[0], hoverImage: images[1] ?? null
});

/** @type {Campaign[]} */
export const campaigns = campaignData.map(({ slugs, ...section }) => ({
  ...section, products: slugs.map(lookup).filter(product => product !== undefined).map(card)
}));

/** @param {unknown} value */
const normalize = value => String(value ?? '').toLocaleLowerCase('tr').replaceAll('ı', 'i')
  .normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9 ]/g, ' ').trim();
/** @param {unknown} value */
const text = value => typeof value === 'string' ? value : '';
/** @param {unknown} value @param {number} fallback */
const positive = (value, fallback) => /^\d+$/.test(text(value)) ? Math.max(1, Number(value)) : fallback;
/** @param {unknown} value @param {number} fallback */
const minOr = (value, fallback) => text(value) && Number.isFinite(Number(value)) ? Number(value) : fallback;
/** @param {(string | null)[]} values */
const distinct = values => [...new Set(values.filter(value => value !== null).filter(Boolean))];
/** @param {(string | null)[]} values */
const sortedLabels = values => distinct(values).sort((a, b) => a.localeCompare(b, 'tr'));
/** @param {Product} product */
const productTags = product => [
  ...product.tags.filter(tag => tag !== 'indirimli' && tag !== 'videolu'),
  ...((product.oldPrice ?? 0) > product.price ? ['indirimli'] : []),
  ...(product.video ? ['videolu'] : [])
];

/** @type {Record<string, ((left: Product, right: Product) => number) | undefined>} */
const sorters = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'newest': (a, b) => b.createdAt.localeCompare(a.createdAt),
  'bestsellers': (a, b) => b.sales - a.sales,
  'rating': (a, b) => b.rating - a.rating,
  'name-asc': (a,b) => a.name.localeCompare(b.name, 'tr'),
  'name-desc': (a,b) => b.name.localeCompare(a.name, 'tr'),
  'stock': (a,b) => Number(b.stock > 0) - Number(a.stock > 0)
};

/** @param {Record<string, unknown>} query @returns {PageResult<ProductCard>} */
export function queryProducts(query = {}) {
  const category = text(query.category);
  const ids = text(query.ids);
  let matches = query.archive === '1' ? archived : active;
  if (category) {
    const ranked = Object.hasOwn(order, category) ? order[category] : undefined;
    if (query.archive === undefined && ranked?.length) matches = ranked.map(lookup).filter(product => product !== undefined);
    else {
      matches = matches.filter(p => p.categories.includes(category));
      if (query.archive === undefined && !matches.length) matches = archived.filter(p => p.categories.includes(category));
    }
  }
  if (ids) matches = [...new Set(ids.split(',').map(Number))].map(id => byId.get(id)).filter(product => product !== undefined);
  const brand = text(query.brand), words = normalize(query.q).split(/\s+/).filter(Boolean);
  const size = text(query.size), color = text(query.color), feature = text(query.feature);
  const tags = text(query.tag).split(',').filter(Boolean), season = text(query.season);
  const min = minOr(query.min, 0), max = minOr(query.max, Infinity);
  matches = matches.filter(p => {
    if (brand && p.brand !== brand) return false;
    if (!words.length) return true;
    const index = normalize([p.name, p.color, p.categories.join(' '), p.brand].join(' '));
    return words.every(word => index.includes(word));
  });
  const requestedColors = color.split(',');
  const facets = {
    sizes: distinct(matches.flatMap(p => p.sizes.filter(s => s.stock > 0).map(s => s.label))),
    colors: sortedLabels(matches.map(p => filterColor(p.color))),
    features: sortedLabels(matches.flatMap(p => p.features)),
    seasons: distinct(matches.map(p => p.season)).sort().reverse(),
    tags: sortedLabels(matches.flatMap(productTags))
  };
  matches = matches.filter(p => {
    if (p.price < min || p.price > max) return false;
    if (size && !size.split(',').some(label => p.sizes.some(s => s.label === label && s.stock > 0))) return false;
    if (color && (p.color === null || (!requestedColors.includes(p.color) && !requestedColors.includes(filterColor(p.color) ?? '')))) return false;
    if (season && p.season !== season) return false;
    if (tags.length && !tags.every(tag => productTags(p).includes(tag))) return false;
    if (feature && !p.features.includes(feature)) return false;
    return query.available !== '1' || p.stock > 0;
  });
  const sort = text(query.sort);
  const compare = Object.hasOwn(sorters, sort) ? sorters[sort] : undefined;
  if (compare) matches.sort(compare);
  const limit = Math.min(500, positive(query.limit, 24));
  const page = Math.min(100000, positive(query.page, 1));
  const start = (page - 1) * limit;
  return { total: matches.length, page, limit, sizes: facets.sizes, facets, items: matches.slice(start, start + limit).map(card) };
}

/** @param {string} slug @returns {ProductCard[] | null} */
export const related = slug => {
  const product = lookup(slug);
  if (!product) return null;
  const [category] = product.categories;
  return active.filter(p => p.slug !== slug && p.categories.includes(category)).slice(0, 8).map(card);
};
