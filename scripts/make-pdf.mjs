// Genera public/catalogo-koris.pdf desde la página /imprimir/.
// Uso: npm run dev   (en otra terminal)  y luego:
//      node scripts/make-pdf.mjs http://localhost:5173 [link-del-catalogo-web]
// Si no tienes Chromium de Playwright: npx playwright install chromium
import { chromium } from 'playwright';
import fs from 'node:fs';

const [base = 'http://localhost:5173', site] = process.argv.slice(2);
const OUT = 'public/catalogo-koris.pdf';
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.goto(`${base.replace(/\/$/, '')}/imprimir/${site ? `?url=${encodeURIComponent(site)}` : ''}`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });
await page.waitForTimeout(400);
// ¿alguna hoja se desborda?
const over = await page.evaluate(() =>
  [...document.querySelectorAll('.pg')].map((s, i) => ({ i, need: s.scrollHeight, has: s.clientHeight })).filter((x) => x.need > x.has + 1),
);
if (over.length) console.warn('OJO, hojas desbordadas:', over);
await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(OUT, Math.round(fs.statSync(OUT).size / 1024), 'KB');
