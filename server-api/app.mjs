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
  const positiveInteger = value => typeof value === 'string' && /^\d+$/.test(value)
    && Number.isSafeInteger(Number(value)) && Number(value) > 0;
  const price = value => typeof value === 'string' && /^\d+(\.\d+)?$/.test(value) && Number.isFinite(Number(value));
  const list = (req, res, overrides = {}) => {
    const { page, limit, min, max } = req.query;
    if ([page, limit].some(value => value !== undefined && !positiveInteger(value))
      || [min, max].some(value => value !== undefined && !price(value))
      || (min !== undefined && max !== undefined && Number(min) > Number(max))) {
      return res.status(400).json({ code: 'INVALID_QUERY', message: 'Sayfa, limit ve fiyat aralığını kontrol edin.' });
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
