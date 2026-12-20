import { chromium, request } from 'playwright';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const publicDirectory = resolve('public');
const comparisonImages = new Map();

async function useDemoImages(context, origin) {
  const referenceOrigin = new URL(origin).origin;
  const placeholder = resolve(publicDirectory, 'images/placeholder.svg');
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.resourceType() !== 'image') {
      return url.origin === referenceOrigin ? route.continue() : route.abort();
    }
    const pathname = url.pathname;
    if (!comparisonImages.has(pathname)) {
      const relative = /^\/images\/[a-z0-9_./-]+\.(?:svg|webp)$/i.test(pathname) && !pathname.includes('..') ? '.' + pathname : '';
      const asset = relative ? resolve(publicDirectory, relative) : placeholder;
      comparisonImages.set(pathname, access(asset).then(() => asset, () => placeholder));
    }
    const path = await comparisonImages.get(pathname);
    await route.fulfill({ path, contentType: path.endsWith('.webp') ? 'image/webp' : 'image/svg+xml' });
  });
}

const origins = { new:process.env.BASE_URL || 'http://127.0.0.1:3111' };
if (process.env.OLD_URL) origins.old = process.env.OLD_URL;
const dir = resolve('.verification/comparison');
await mkdir(dir,{recursive:true});
const category = JSON.parse(await readFile('server-api/data/categories.json','utf8'));
const products = (await Promise.all(['products','archive'].map(name=>readFile(`server-api/data/${name}.json`,'utf8')))).flatMap(source=>JSON.parse(source));
const categoryPaths = category.flatMap(item=>[`/kategori/${item.slug}`,...(item.children ?? []).map(child=>`/kategori/${item.slug}/${child.slug}`)]);
const brands = JSON.parse(await readFile('server-api/data/brands.json','utf8'));
const brandPaths = brands.map(brand => `/markalar/${brand.slug}`);
const accountPaths = ['/hesabim/siparislerim/BS-ORNEK','/hesabim/destek-taleplerim','/hesabim/hediye-ceklerim','/hesabim/para-puanlarim','/hesabim/iade-taleplerim','/hesabim/stok-bildirimlerim'];
const missingPaths = ['/kategori','/kategori/','/urun/bulunamayan-urun','/kategori/bulunamayan-kategori',
  '/kategori/forma/bulunamayan-alt-kategori','/markalar/bulunamayan-marka','/koleksiyon/bulunamayan-koleksiyon'];
const shared = [
  '/','/arama?q=forma','/katalog-arsivi','/en-cok-satanlar','/koleksiyon/kamp','/koleksiyon/antrenman','/sepet','/favorilerim',
  '/giris','/uye-ol','/sifremi-unuttum','/hesabim','/hesabim/bilgilerim','/hesabim/adreslerim','/hesabim/siparislerim',
  '/siparis/teslimat','/siparis/odeme','/siparis/sonuc/BS-ORNEK','/hakkimizda','/sik-sorulan-sorular','/bize-ulasin','/iade-ve-degisim',
  '/gizlilik-ve-guvenlik','/uyelik-sozlesmesi','/mesafeli-satis-sozlesmesi','/siparis-ve-teslimat','/kvkk','/magazalarimiz','/kargom-nerede','/olmayan-sayfa'
];
const newOnly = ['/markalar','/markalar/yesil-hat','/siparis/kargo','/hesabim/yorumlarim','/kullanim-kosullari',
  '/kategori/bebek/kundak','/kategori/aksesuar/futbol-topu'];
const clean = route => (route === '/' ? 'anasayfa' : route.slice(1)).replace(/[^a-z0-9]+/gi,'-').slice(0,120);
const routes = [...new Set([...shared,...newOnly,...categoryPaths,...products.map(p=>'/urun/'+p.slug),...brandPaths,...accountPaths,...missingPaths])];
const contexts = Object.fromEntries(await Promise.all(Object.entries(origins).map(async ([key,baseURL])=>[key,await request.newContext({baseURL,timeout:20000})])));
const statuses = [];
let index = 0;
async function audit() {
  for (let cursor; (cursor=index++)<routes.length;) {
    const route=routes[cursor];
    const result = await Promise.all(Object.entries(contexts).map(async ([key,client])=>{
      try {
        const response=await client.get(route,{maxRedirects:0});
        const title=(await response.text()).match(/<title>(.*?)<\/title>/is)?.[1] ?? '';
        const status=response.status();
        await response.dispose();
        return [key,{status,title}];
      } catch(error) { return [key,{status:0,error:String(error)}]; }
    }));
    statuses[cursor]={route,...Object.fromEntries(result)};
    if ((cursor+1)%100===0) console.log('Karşılaştırılan HTTP rotası:',cursor+1);
  }
}
await Promise.all(Array.from({length:6},audit));
await writeFile(resolve(dir,'routes.json'),JSON.stringify(statuses,null,2) + '\n');
for(const client of Object.values(contexts))await client.dispose();

const samples=process.argv.includes('--http-only') ? [] : [
  ...shared.filter(path=>!path.startsWith('/siparis/')&&!path.startsWith('/hesabim')),
  '/kategori/forma','/kategori/erkek/antrenman','/kategori/kadin','/kategori/cocuk/forma','/kategori/bebek',
  '/kategori/telefon-kiliflari','/kategori/sapka','/kategori/ev-tekstili/koltuk','/kategori/outlet',
  ...[products[0],products.find(p=>p.categories.includes('telefon-kiliflari')),products.find(p=>p.categories.includes('ev-tekstili/koltuk'))].filter(Boolean).map(p=>'/urun/'+p.slug),
  ...newOnly
];
const visual=[];
if(samples.length){
  const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL || 'chrome'});
  try {
    for(const [width,height] of [[390,844],[820,1180],[1440,900]]) {
      const devices=await Promise.all(Object.entries(origins).map(async ([key,origin])=>[key,origin,await browser.newContext({viewport:{width,height},locale:'tr-TR',reducedMotion:'reduce'})]));
      for (const [key, origin, context] of devices) if (key === 'old') await useDemoImages(context, origin);
      const tabs=await Promise.all(devices.map(async ([key,origin,context])=>[key,origin,await context.newPage()]));
      for(const route of samples) {
        await Promise.all(tabs.map(async ([key,origin,page])=>{
          if (key==='old' && newOnly.includes(route)) return;
          try {
            const response=await page.goto(new URL(route,origin).href,{waitUntil:'domcontentloaded',timeout:20000});
            if (key === 'new' && response?.ok()) {
              await page.locator('html[data-shop-ready=true]').waitFor({timeout:15000});
            }
            await page.locator('main').first().waitFor({state:'visible',timeout:8000}).catch(()=>{});
            await page.evaluate(async()=>{ await document.fonts.ready; const visible = [...document.images].filter(img=>img.getBoundingClientRect().top<innerHeight && img.getBoundingClientRect().bottom>0); await Promise.all(visible.map(async img=>{img.loading='eager'; try {await img.decode();} catch {}})); }).catch(()=>{});
            const documentWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
            const imageErrors=await page.evaluate(async () => {
              const visible = node => { const bounds = node.getBoundingClientRect(); return bounds.width > 0 && bounds.height > 0 && bounds.top < innerHeight && bounds.bottom > 0; };
              const images = [...document.images].filter(visible);
              const backgroundPaths = new Set([...document.querySelectorAll('[style]')].filter(visible).flatMap(node =>
                [...node.style.backgroundImage.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(match => match[1])));
              const errors = await Promise.all([...backgroundPaths].map(async src => {
                const image = new Image(); image.src = src;
                try { await image.decode(); return null; } catch { return src; }
              }));
              return [...images.filter(img => img.complete && !img.naturalWidth).map(img => img.getAttribute('src')), ...errors.filter(Boolean)];
            });
            const screenshot=resolve(dir,`${width}-${key}-${clean(route)}.jpg`);
            await page.screenshot({path:screenshot,type:'jpeg',quality:78,animations:'disabled',timeout:20000});
            const {pathname, search} = new URL(page.url());
            visual.push({route,finalRoute:pathname + search,site:key,width,height,documentWidth,imageErrors,status:response?.status(),screenshot:screenshot.split(/[\\/]/).at(-1)});
          } catch(error) {visual.push({route,site:key,width,height,error:String(error)});}
        }));
      }
      for(const [,,context] of devices) await context.close();
      console.log(`Ekran boyutu tamamlandı: ${width}×${height}`);
    }
  } finally {await browser.close();}
  await writeFile(resolve(dir,'visual.json'),JSON.stringify(visual,null,2)+'\n');
}
console.log(JSON.stringify({ routes:statuses.length, statuses:statuses.reduce((counts,item)=>{ const key=item.old ? item.old.status+'/'+item.new.status : item.new.status; counts[key]=(counts[key]||0)+1; return counts; },{}), screenshots:visual.filter(item=>item.screenshot).length, failures:visual.filter(item=>item.error).length },null,2));
