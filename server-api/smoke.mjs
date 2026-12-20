import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createApi } from './app.mjs';
import { banners, brands, categories, products } from './catalog.mjs';

const imagePaths = new Set([
  ...products.flatMap(product => product.images),
  ...categories.flatMap(category => category.image ? [category.image] : []),
  ...brands.map(brand => brand.image),
  ...banners.map(banner => banner.image)
]);
for (const path of imagePaths) {
  assert(path?.startsWith('/images/') && path.endsWith('.webp'), 'Katalog görseli yerel WebP olmalı: ' + path);
  const contents = await readFile(new URL('../public' + path, import.meta.url));
  assert.equal(contents.toString('ascii', 8, 12), 'WEBP', path);
}
assert(products.length >= 100 && categories.length >= 10 && brands.length >= 8);
assert.equal(new Set(brands.map(brand => brand.image)).size, brands.length);
assert(brands.every(brand => products.some(product => !product.archive && product.brand === brand.slug)));
// Ürün adları kurgudur. Gerçek kulüp, üretici veya oyuncu adı içermez ve vitrin bağlantıları katalogda bulunur.
const slugs = new Set(products.map(product => product.slug));
assert.equal(slugs.size, products.length, 'Ürün adresleri benzersiz olmalı');
for (const { slug, name, description } of products) {
  assert(!/bursaspor|teksas|puma|adidas|nike|new balance|iheanacho|\bnb\b|\b1963\b/i.test([slug, name, description].join(' ')), 'Gerçek ad içeriyor: ' + name);
}
for (const file of ['category-order', 'campaigns']) {
  const data = JSON.parse(await readFile(new URL('data/' + file + '.json', import.meta.url), 'utf8'));
  const linked = Array.isArray(data) ? data.flatMap(item => item.slugs) : Object.values(data).flat();
  assert.deepEqual(linked.filter(slug => !slugs.has(slug)), [], file + ' katalogda olmayan ürüne bağlı');
}
for (const banner of banners) if (banner.to.startsWith('/urun/')) assert(slugs.has(banner.to.slice(6)), banner.to);
console.log(imagePaths.size + ' yerel katalog görseli bulundu.');

const staticDir = process.argv.includes('--static') ? '.output/public' : undefined;
const server = createApi({ staticDir }).listen(0, '127.0.0.1');
try {
  await new Promise(resolve => server.once('listening', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const get = path => fetch(origin + '/api' + path, { headers: { Origin: 'http://localhost:3000' } });
  const sample = 'uluabat-mavi-forma';
  for (const path of ['/health','/products?category=forma&page=2&limit=3&sort=price-asc','/products/'+sample,'/products/'+sample+'/related','/products/ruzgar-gunes-gozlugu-fume-yesili/colors','/categories','/categories/forma','/brands','/brands/yesil-hat','/brands/yesil-hat/products?limit=3','/campaigns','/campaigns/kamp','/banners','/home','/search?q=forma','/suggestions?q=atki']) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:3000');
    assert(await res.json(), path);
  }
  const colors = await (await get('/products/ruzgar-gunes-gozlugu-fume-yesili/colors')).json();
  assert(colors.some(color => color.label === 'Siyah / Kehribar'));
  const productsFor = async (category, filters = {}) => {
    const params = new URLSearchParams({category, limit:'500', ...filters});
    return (await get('/products?' + params)).json();
  };
  const videoResult = await productsFor('forma', { tag:'videolu,yeni' });
  assert(videoResult.facets.tags.includes('videolu'));
  assert.deepEqual(videoResult.items.map(product => product.slug), [sample]);
  const demoVideo = products.find(product => product.slug === sample)?.video;
  assert(demoVideo?.startsWith('/videos/') && demoVideo.endsWith('.mp4'));
  const videoBytes = await readFile(new URL('../public' + demoVideo, import.meta.url));
  assert.equal(videoBytes.toString('ascii', 4, 8), 'ftyp');
  for (const category of categories) {
    for (const child of category.children ?? []) {
      const path = category.slug + '/' + child.slug;
      const result = await productsFor(path);
      assert(result.total > 0, path + ' alt kategorisi boş');
    }
  }
  const training = await productsFor('erkek/antrenman', {color:'Yeşil'});
  assert(training.items.some(product => product.color === 'Nane Yeşili'));
  const blue = await productsFor('erkek/antrenman', {color:'Mavi'});
  assert(blue.items.some(product => product.color === 'Kobalt Mavi'));
  const greenWhite = await productsFor('erkek/antrenman', {color:'Yeşil-Beyaz'});
  assert(greenWhite.items.some(product => product.color === 'Yeşil / Beyaz'));
  const shirts = await productsFor('forma');
  assert(!shirts.facets.colors.includes('Kırmızı'));
  assert(!shirts.facets.seasons.includes('2023-2024'));
  assert(shirts.facets.features.includes('REKLAMLI'));
  assert(shirts.facets.features.includes('UZUN KOLLU'));
  const page = await (await get('/search?q=forma&page=2&limit=3&sort=price-asc')).json();
  assert.equal(page.page, 2);
  assert.equal(page.items.length, 3);
  assert(page.items.every((p, i) => i === 0 || page.items[i - 1].price <= p.price));
  for (const path of ['/products?max=abc', '/products?page=1.5', '/search?limit=0', '/search?min=20&max=10']) {
    const invalid = await get(path);
    assert.equal(invalid.status, 400, path);
    assert.equal((await invalid.json()).code, 'INVALID_QUERY', path);
  }
  assert.equal((await get('/products/bilinmeyen')).status, 404);
  console.log('16 katalog ucu, sayfalama, fiyat sırası, CORS ve hata durumları başarılı.');

  if (staticDir) {
    const [clientPage, errorPage] = await Promise.all(['200.html', '404.html'].map(file => readFile(`${staticDir}/${file}`, 'utf8')));
    const clientPaths = ['/', '/arama?q=forma', '/kategori/forma/', '/kategori/erkek/antrenman',
      `/urun/${sample}`, '/urun/%75luabat-mavi-forma', `/urun/${products.find(product => product.archive).slug}`,
      '/markalar', '/markalar/yesil-hat', '/koleksiyon/kamp', '/sepet', '/favorilerim', '/hesabim',
      '/hesabim/destek-taleplerim', '/hesabim/siparislerim/BS-ORNEK', '/siparis/teslimat', '/siparis/sonuc/BS-ORNEK'];
    const missingPaths = ['/olmayan-sayfa', '/kategori', '/kategori/', '/kategori/bilinmeyen',
      '/kategori/forma/bilinmeyen', '/kategori/erkek/antrenman/fazla', '/urun/bilinmeyen',
      '/markalar/bilinmeyen', '/koleksiyon/bilinmeyen', '/hesabim/bilinmeyen', '/siparis/bilinmeyen', '/images/bilinmeyen.webp'];
    for (const [paths, status, page] of [[clientPaths, 200, clientPage], [missingPaths, 404, errorPage]]) {
      for (const path of paths) {
        const response = await fetch(origin + path, { redirect: 'manual' });
        assert.equal(response.status, status, path);
        assert.equal(await response.text(), page, path);
      }
    }
    const info = await fetch(origin + '/hakkimizda/');
    assert.equal(info.status, 200);
    assert.match(await info.text(), /<h1\b[^>]*>Hakkımızda<\/h1>/);
    assert.equal((await fetch(origin + '/olmayan-sayfa', { method: 'HEAD' })).status, 404);
    console.log('Statik sunum: geçerli istemci rotaları, önceden üretilen bilgi sayfası ve GET/HEAD 404 başarılı.');
  }
} finally {
  server.close();
}
