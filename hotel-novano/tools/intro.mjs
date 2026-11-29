import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [out, width, height] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: +width, height: +height } });
const errs = []; p.on('console', m => errs.push(m.type() + ': ' + m.text())); p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
await p.goto('http://localhost:8765/tr/?gl=force');
const t0 = Date.now();
for (const ms of [400, 1500, 2300, 3200, 4500, 6000, 7500, 8800, 10500]) {
  const w = ms - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w);
  await p.screenshot({ path: `${out}/intro_${width}_${ms}.png` });
  console.log(ms, await p.evaluate(() => document.documentElement.className + ' | ' + (document.querySelector('[data-cap]')||{}).textContent + ' | gl=' + !!document.querySelector('#intro canvas')));
}
console.log(errs.slice(0, 12).join('\n'));
await b.close();
