import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const distDir = path.resolve(process.cwd(), 'dist');
const ssrDir = path.resolve(process.cwd(), 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

function inlineBuiltCss(html: string): string {
  // Find built stylesheet links emitted by Vite (e.g. /assets/index-XXXX.css) and inline them
  // directly into <head> so SSR HTML paints 100% styled on the first byte with zero FOUC.
  return html.replace(
    /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/gi,
    (match, hrefPath: string) => {
      const cssFile = path.join(distDir, hrefPath.replace(/^\/+/, ''));
      if (fs.existsSync(cssFile)) {
        const cssContent = fs.readFileSync(cssFile, 'utf-8');
        return `<style data-inline-ssr-css>${cssContent}</style>`;
      }
      return match;
    }
  );
}

async function prerender() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built client template at ${templatePath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing built SSR entry at ${ssrEntryPath}`);
  }

  let template = fs.readFileSync(templatePath, 'utf-8');
  template = inlineBuiltCss(template);
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  // 1. Pre-render homepage (/)
  const homeHtml = render('/');
  const finalHome = template.replace('<!--app-html-->', homeHtml);
  fs.writeFileSync(templatePath, finalHome, 'utf-8');

  // 2. Pre-render dedicated conversion tracking route (/thank-you)
  const thankYouDir = path.join(distDir, 'thank-you');
  fs.mkdirSync(thankYouDir, { recursive: true });
  const thankYouAppHtml = render('/thank-you');
  const finalThankYou = template
    .replace(
      '<title>Deposit Claim – Claim Up To 3x Your Tenancy Deposit Back</title>',
      '<title>Thank You – Your Deposit Claim Check | Deposit Claim</title>'
    )
    .replace(
      '<meta name="robots" content="index, follow" />',
      '<meta name="robots" content="noindex, nofollow" />'
    )
    .replace('<!--app-html-->', thankYouAppHtml);
  fs.writeFileSync(path.join(thankYouDir, 'index.html'), finalThankYou, 'utf-8');

  // Clean up temporary SSR server bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log('✓ Pre-rendered SSR HTML with inlined critical CSS for / and /thank-you');
}

prerender().catch((err) => {
  console.error('SSR Pre-render error:', err);
  process.exit(1);
});
