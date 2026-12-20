// @ts-check
/** @import { Express, Request, RequestHandler, Response } from 'express' */
/** @import { RouteParameters } from 'express-serve-static-core' */
/** @import { ApiError, CatalogResponses } from '../app/types/catalog.js' */
import express from 'express';
import cors from 'cors';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { banners, brands, campaigns, categories, colors, lookup, queryProducts, related } from './catalog.mjs';

/** @param {Express} app @param {string} directory */
function serveStaticSite(app, directory) {
  const files = { root: directory };
  /** @type {RequestHandler} */
  const servePage = (_req, res) => res.sendFile('200.html', files);
  /** @type {RequestHandler} */
  const notFound = (_req, res) => res.status(404).sendFile('404.html', files);
  /** @param {(params: { slug: string, child?: string }) => unknown} exists @returns {RequestHandler<{ slug: string, child?: string }>} */
  const catalogPage = exists => (req, res, next) => {
    const serve = exists(req.params) ? servePage : notFound;
    return serve(req, res, next);
  };

  app.use(express.static(directory));
  app.get([
    '/', '/arama', '/en-cok-satanlar', '/katalog-arsivi', '/markalar', '/magazalarimiz', '/kargom-nerede',
    '/bize-ulasin', '/giris', '/uye-ol', '/sifremi-unuttum', '/sepet', '/favorilerim',
    '/hesabim', '/hesabim/bilgilerim', '/hesabim/adreslerim', '/hesabim/siparislerim', '/hesabim/yorumlarim',
    '/hesabim/destek-taleplerim', '/hesabim/hediye-ceklerim', '/hesabim/para-puanlarim',
    '/hesabim/iade-taleplerim', '/hesabim/stok-bildirimlerim',
    // Sipariş kayıtları oturum açıldıktan sonra tarayıcıda doğrulanır.
    '/hesabim/siparislerim/:id', '/siparis/sonuc/:id', '/siparis/teslimat', '/siparis/kargo', '/siparis/odeme'
  ], servePage);
  app.get('/urun/:slug', catalogPage(({ slug }) => lookup(slug)));
  app.get('/markalar/:slug', catalogPage(({ slug }) => brands.some(brand => brand.slug === slug)));
  app.get('/koleksiyon/:slug', catalogPage(({ slug }) => campaigns.some(campaign => campaign.id === slug)));
  app.get('/kategori/:slug{/:child}', catalogPage(({ slug, child }) => {
    const category = categories.find(item => item.slug === slug);
    return category && (!child || category.children?.some(item => item.slug === child));
  }));
  app.get('/{*path}', notFound);
}

/** @param {{ staticDir?: string, origin?: import('cors').CorsOptions['origin'] }} [options] */
export function createApi({ staticDir, origin } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use('/api', cors({ origin: origin ?? /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }));
  const router = express.Router();
  /**
   * @template {keyof CatalogResponses} Path
   * @param {Path} path
   * @param {RequestHandler<RouteParameters<Path>, CatalogResponses[NoInfer<Path>] | ApiError>} handler
   */
  const get = (path, handler) => router.get(path, handler);
  /** @param {Response<ApiError>} res */
  const notFound = res => res.status(404).json({ code: 'NOT_FOUND', message: 'Katalog kaydı bulunamadı.' });
  /**
   * @template Result
   * @param {Response<Result | ApiError>} res
   * @param {NoInfer<Result> | null | undefined} value
   */
  const found = (res, value) => value == null ? notFound(res) : res.json(value);
  /** @param {unknown} value */
  const positiveInteger = value => typeof value === 'string' && /^\d+$/.test(value)
    && Number.isSafeInteger(Number(value)) && Number(value) > 0;
  /** @param {unknown} value */
  const price = value => typeof value === 'string' && /^\d+(\.\d+)?$/.test(value) && Number.isFinite(Number(value));
  /**
   * @param {Request} req
   * @param {Response<CatalogResponses['/products'] | ApiError>} res
   * @param {Record<string, string>} [overrides]
   */
  const list = (req, res, overrides = {}) => {
    const { page, limit, min, max } = req.query;
    if ([page, limit].some(value => value !== undefined && !positiveInteger(value))
      || [min, max].some(value => value !== undefined && !price(value))
      || (min !== undefined && max !== undefined && Number(min) > Number(max))) {
      return res.status(400).json({ code: 'INVALID_QUERY', message: 'Sayfa, limit ve fiyat aralığını kontrol edin.' });
    }
    return res.json(queryProducts({ ...req.query, ...overrides }));
  };

  get('/health', (_req, res) => res.json({ status: 'ok' }));
  get('/products', (req, res) => list(req, res));
  get('/products/:slug', (req, res) => found(res, lookup(req.params.slug)));
  get('/products/:slug/colors', (req, res) => found(res, colors(req.params.slug)));
  get('/products/:slug/related', (req, res) => found(res, related(req.params.slug)));
  get('/categories', (_req, res) => res.json(categories));
  get('/categories/:slug', (req, res) => found(res, categories.find(c => c.slug === req.params.slug)));
  get('/brands', (_req, res) => res.json(brands));
  get('/brands/:slug', (req, res) => found(res, brands.find(b => b.slug === req.params.slug)));
  get('/brands/:slug/products', (req, res) => brands.some(b => b.slug === req.params.slug)
    ? list(req, res, {brand:req.params.slug}) : notFound(res));
  get('/campaigns', (_req, res) => res.json(campaigns));
  get('/campaigns/:slug', (req, res) => found(res, campaigns.find(c => c.id === req.params.slug)));
  get('/banners', (_req, res) => res.json(banners));
  get('/home', (_req, res) => res.json(campaigns));
  get('/search', (req, res) => list(req, res));
  get('/suggestions', (req, res) => list(req, res, { limit: '6' }));
  /** @type {RequestHandler<Record<string, string>, ApiError>} */
  const apiNotFound = (_req, res) => notFound(res);
  router.use(apiNotFound);
  app.use('/api', router);
  if (staticDir && existsSync(staticDir)) {
    serveStaticSite(app, resolve(staticDir));
  }
  return app;
}
