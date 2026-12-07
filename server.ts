import app from './api/index';
import fs from 'fs';
import path from 'path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = parseInt(process.env.PORT || '3000', 10);

export default app;

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        watch: {
          ignored: ['**/data/**', '**/data/db.json', '**/.git/**'],
        },
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    // Server-Side Rendering handler in dev mode
    app.use('*', async (req: Request, res: Response, next: NextFunction) => {
      if (req.originalUrl.startsWith('/api')) {
        return next();
      }
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);

        // Inline compiled CSS directly into SSR head so first paint is 100% styled (zero FOUC)
        try {
          const cssTransformed = await vite.transformRequest('/src/index.css?direct');
          if (cssTransformed?.code) {
            template = template.replace(
              /<link\s+rel="stylesheet"\s+href="\/src\/index\.css"\s*\/?>/i,
              `<style data-dev-ssr-css>${cssTransformed.code}</style>`
            );
          }
        } catch (cssErr) {
          console.warn('Dev SSR CSS inline skipped:', cssErr);
        }

        const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
        const appHtml = render(url);

        let html = template.replace('<!--app-html-->', appHtml);
        if (url.split('?')[0].replace(/\/+$/, '') === '/thank-you') {
          html = html
            .replace(
              '<title>Deposit Claim – Claim Up To 3x Your Tenancy Deposit Back</title>',
              '<title>Thank You – Your Deposit Claim Check | Deposit Claim</title>'
            )
            .replace(
              '<meta name="robots" content="index, follow" />',
              '<meta name="robots" content="noindex, nofollow" />'
            );
        }

        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath, { index: 'index.html' }));

    app.get('/thank-you', (_req: Request, res: Response) => {
      const thankYouHtml = path.join(distPath, 'thank-you', 'index.html');
      if (fs.existsSync(thankYouHtml)) {
        return res.sendFile(thankYouHtml);
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });

    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Deposit Claim SSR Server running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Fatal server startup failure:', err);
    process.exit(1);
  });
}
