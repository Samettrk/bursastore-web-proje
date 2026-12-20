import { readFileSync } from 'node:fs';
import { filterColor, photographedColors, phoneCaseColor, relatedColors } from './colors.mjs';

const json = name => JSON.parse(readFileSync(new URL(`data/${name}.json`, import.meta.url), 'utf8'));
const withColor = product => ({...product,color:photographedColors.get(product.slug) || phoneCaseColor(product.slug) || product.color});
export const active = json('products').map(withColor);
export const archived = json('archive').map(withColor);
export const products = [...active, ...archived];
export const categories = json('categories');
export const brands = json('brands');
export const banners = json('banners');
const order = json('category-order');
const bySlug = new Map(products.map(p => [p.slug, p]));
const byId = new Map(products.map(p => [p.id, p]));
export const lookup = slug => bySlug.get(slug);
export const colors = slug => lookup(slug) ? relatedColors(lookup(slug), products) : null;

export const card = ({ description, details, images, reviews, primaryCategory, video, ...product }) => ({
  ...product, image: images[0], hoverImage: images[1] ?? null
});

export const campaigns = json('campaigns').map(({ slugs, ...section }) => ({
  ...section, products: slugs.map(lookup).filter(Boolean).map(card)
}));

const normalize = value => String(value ?? '').toLocaleLowerCase('tr').replaceAll('ı', 'i')
  .normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9 ]/g, ' ').trim();
const text = value => typeof value === 'string' ? value : '';
const positive = (value, fallback) => /^\d+$/.test(text(value)) ? Math.max(1, Number(value)) : fallback;
const minOr = (value, fallback) => text(value) && Number.isFinite(Number(value)) ? Number(value) : fallback;
const distinct = values => [...new Set(values.filter(Boolean))];
const sortedLabels = values => distinct(values).sort((a, b) => a.localeCompare(b, 'tr'));
const productTags = product => [
  ...product.tags.filter(tag => tag !== 'indirimli' && tag !== 'videolu'),
  ...(product.oldPrice > product.price ? ['indirimli'] : []),
  ...(product.video ? ['videolu'] : [])
];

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

export function queryProducts(query = {}) {
  const category = text(query.category);
  const ids = text(query.ids);
  let matches = query.archive === '1' ? archived : active;
  if (category) {
    const ranked = Object.hasOwn(order, category) ? order[category] : undefined;
    if (query.archive === undefined && ranked?.length) matches = ranked.map(lookup).filter(Boolean);
    else {
      matches = matches.filter(p => p.categories.includes(category));
      if (query.archive === undefined && !matches.length) matches = archived.filter(p => p.categories.includes(category));
    }
  }
  if (ids) matches = [...new Set(ids.split(',').map(Number))].map(id => byId.get(id)).filter(Boolean);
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
    if (color && !requestedColors.includes(p.color) && !requestedColors.includes(filterColor(p.color))) return false;
    if (season && p.season !== season) return false;
    if (tags.length && !tags.every(tag => productTags(p).includes(tag))) return false;
    if (feature && !p.features.includes(feature)) return false;
    return query.available !== '1' || p.stock > 0;
  });
  const sort = text(query.sort);
  if (Object.hasOwn(sorters, sort)) matches.sort(sorters[sort]);
  const limit = Math.min(500, positive(query.limit, 24));
  const page = Math.min(100000, positive(query.page, 1));
  const start = (page - 1) * limit;
  return { total: matches.length, page, limit, sizes: facets.sizes, facets, items: matches.slice(start, start + limit).map(card) };
}

export const related = slug => {
  const product = lookup(slug);
  if (!product) return null;
  return active.filter(p => p.slug !== slug && p.categories.includes(product.categories.at(0))).slice(0, 8).map(card);
};
