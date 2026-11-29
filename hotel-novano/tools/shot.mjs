// Kullanım: node tools/shot.mjs <outdir> <width> <path...>   (intro atlanır)
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [out, width, ...paths] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +width, height: +width < 600 ? 844 : 900 }, deviceScaleFactor: 1 });
const errs = [];
p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
await p.addInitScript(() => { try { sessionStorage.setItem('nv-intro', '1'); } catch (e) {} });
for (const path of paths) {
  await p.goto('http://localhost:8765' + path, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-in')); });
  await p.evaluate(async () => { await Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 3000); }); })); });
  await p.waitForTimeout(400);
  const name = path.replace(/\//g, '_') || 'root';
  await p.screenshot({ path: `${out}/${width}${name}.png`, fullPage: true });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(path, 'overflowX:', ov);
}
console.log('console:', errs.slice(0, 10));
await b.close();
