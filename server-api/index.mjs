import { createApi } from './app.mjs';

const port = Number(process.env.API_PORT || 3001);
const staticDir = process.argv.includes('--static') ? '.output/public' : undefined;
createApi({ staticDir, origin: process.env.API_ORIGIN }).listen(port, '127.0.0.1', () => {
  console.log(`Express katalog API · http://127.0.0.1:${port}/api/health`);
});
