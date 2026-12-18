import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { createApi } from './app.mjs';
import { banners, categories, products } from './catalog.mjs';

const imagePaths = new Set([
  ...products.flatMap(product => product.images),
  ...categories.flatMap(category => category.image ? [category.image] : []),
  ...banners.map(banner => banner.image)
]);
for (const path of imagePaths) {
  assert(path.startsWith('/images/'), 'Katalog görseli yerel olmalı: ' + path);
  await access(new URL('../public' + path, import.meta.url));
}
console.log(imagePaths.size + ' yerel katalog görseli bulundu.');

const server = createApi().listen(0, '127.0.0.1');
try {
  await new Promise(resolve => server.once('listening', resolve));
  const url = 'http://127.0.0.1:' + server.address().port + '/api';
  const get = path => fetch(url + path, { headers: { Origin: 'http://localhost:3000' } });
  const sample = 'nb-2026-2027-700-yil-fetih-formasi';
  for (const path of ['/health','/products?category=forma&page=2&limit=3&sort=price-asc','/products/'+sample,'/products/'+sample+'/related','/products/bursaspor-plastik-gunes-gozlugu-erkek-9022-m06/colors','/categories','/categories/forma','/brands','/brands/yesil-hat','/brands/yesil-hat/products?limit=3','/campaigns','/campaigns/kamp','/banners','/home','/search?q=forma','/suggestions?q=atki']) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:3000');
    assert(await res.json(), path);
  }
  const colors = await (await get('/products/bursaspor-plastik-gunes-gozlugu-erkek-9022-m06/colors')).json();
  assert(colors.some(color => color.label === 'Siyah / Kehribar'));
  const page = await (await get('/search?q=forma&page=2&limit=3&sort=price-asc')).json();
  assert.equal(page.page, 2);
  assert.equal(page.items.length, 3);
  assert(page.items.every((p, i) => i === 0 || page.items[i - 1].price <= p.price));
  assert.equal((await get('/products?max=abc')).status, 400);
  assert.equal((await get('/products/bilinmeyen')).status, 404);
  console.log('16 katalog ucu, sayfalama, fiyat sırası, CORS ve hata durumları başarılı.');
} finally {
  server.close();
}
