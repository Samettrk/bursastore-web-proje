import express from 'express';
import cors from 'cors';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { banners, brands, campaigns, categories, colors, lookup, queryProducts, related } from './catalog.mjs';

export function createApi({ staticDir, origin } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use('/api', cors({ origin: origin ?? /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }));
  const router = express.Router();
  const found = (res, value) => value == null
    ? res.status(404).json({ code: 'NOT_FOUND', message: 'Katalog kaydı bulunamadı.' })
    : res.json(value);
  const numeric = ['page','limit','min','max'];
  const list = (req, res, overrides = {}) => {
    if (numeric.some(key => req.query[key] !== undefined && (typeof req.query[key] !== 'string' || !/^\d+(\.\d+)?$/.test(req.query[key])))) {
      return res.status(400).json({ code: 'INVALID_QUERY', message: 'Sayfa, limit ve fiyat değerleri sayısal olmalıdır.' });
    }
    return res.json(queryProducts({ ...req.query, ...overrides }));
  };

  router.get('/health', (_req, res) => res.json({ status: 'ok' }));
  router.get('/products', list);
  router.get('/products/:slug', (req, res) => found(res, lookup(req.params.slug)));
  router.get('/products/:slug/colors', (req, res) => found(res, colors(req.params.slug)));
  router.get('/products/:slug/related', (req, res) => found(res, related(req.params.slug)));
  router.get('/categories', (_req, res) => res.json(categories));
  router.get('/categories/:slug', (req, res) => found(res, categories.find(c => c.slug === req.params.slug)));
  router.get('/brands', (_req, res) => res.json(brands));
  router.get('/brands/:slug', (req, res) => found(res, brands.find(b => b.slug === req.params.slug)));
  router.get('/brands/:slug/products', (req, res) => brands.some(b => b.slug === req.params.slug)
    ? list(req, res, {brand:req.params.slug}) : found(res, null));
  router.get('/campaigns', (_req, res) => res.json(campaigns));
  router.get('/campaigns/:slug', (req, res) => found(res, campaigns.find(c => c.id === req.params.slug)));
  router.get('/banners', (_req, res) => res.json(banners));
  router.get('/home', (_req, res) => res.json(campaigns));
  router.get('/search', list);
  router.get('/suggestions', (req, res) => list(req, res, { limit: '6' }));
  router.use((_req, res) => found(res, null));
  app.use('/api', router);
  if (staticDir && existsSync(staticDir)) {
    const directory = resolve(staticDir);
    app.use(express.static(directory));
    app.get('/{*path}', (_req, res) => res.sendFile('200.html', { root: directory }));
  }
  return app;
}
