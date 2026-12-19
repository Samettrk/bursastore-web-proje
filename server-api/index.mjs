import { createApi } from './app.mjs';

const port = Number(process.env.API_PORT || 3001);
const staticDir = process.argv.includes('--static') ? '.output/public' : undefined;
// Express 5 dinleme hatasını da bu işleve iletir.
createApi({ staticDir, origin: process.env.API_ORIGIN }).listen(port, '127.0.0.1', error => {
  if (error) {
    console.error(error.code === 'EADDRINUSE'
      ? `${port} portunda başka bir sunucu çalışıyor. Önce onu durdurun, sonra API'yi yeniden başlatın.`
      : error.message);
    process.exitCode = 1;
    return;
  }
  console.log(`Express katalog API · http://127.0.0.1:${port}/api/health`);
});
