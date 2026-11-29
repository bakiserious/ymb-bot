import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const B = 'http://localhost:8766';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
await p.addInitScript(() => { sessionStorage.setItem('nv-intro', '1'); window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
await p.goto(B + '/de/');
// filtre
await p.click('.filter__btn[data-guests="3"]');
ok(await p.$eval('.room[data-room="triple"]', e => e.classList.contains('is-fit')) && !(await p.$eval('.room[data-room="single"]', e => e.classList.contains('is-fit'))), 'filtre 3 kişi → üç kişilik oda öne çıkar');
await p.click('.filter__btn[data-guests="4"]');
ok(await p.$eval('[data-combo-note]', e => !e.hidden), '4+ kişi → kombinasyon notu');
// rezervasyon çekmecesi
await p.click('.mbar__btn--book');
ok(await p.$eval('#booking', e => !e.hidden), 'mobil çubuk → rezervasyon çekmecesi açılır');
await p.click('#booking button[value="wa"]');
ok(await p.$eval('#booking [data-err]', e => !e.hidden && e.textContent.length > 5), 'boş ad → hata mesajı');
const d = new Date(); d.setDate(d.getDate() + 20); const iso = x => x.toISOString().slice(0, 10);
const d2 = new Date(d); d2.setDate(d2.getDate() + 3);
await p.fill('#booking input[name=checkin]', iso(d)); await p.fill('#booking input[name=checkout]', iso(d2));
await p.fill('#booking input[name=name]', 'Anna Schmidt'); await p.selectOption('#booking select[name=room]', 'twin');
console.log('   özet:', await p.$eval('#booking [data-sum]', e => e.textContent));
await p.click('#booking button[value="wa"]');
const op = await p.evaluate(() => window.__opened);
ok(op.length === 1 && op[0].startsWith('https://wa.me/902125170660?text='), 'WhatsApp bağlantısı oluşur');
console.log('   mesaj:\n' + decodeURIComponent(op[0].split('text=')[1]).replace(/^/gm, '     '));
await p.keyboard.press('Escape');
ok(await p.$eval('#booking', e => e.hidden), 'Esc ile kapanır');
// oda kartından rezervasyon → oda ön seçili
await p.click('.room[data-room="french"] button[data-open="booking"]');
ok(await p.$eval('#booking select[name=room]', e => e.value === 'french'), 'oda kartı → oda ön seçili');
await p.keyboard.press('Escape');
// WhatsApp hazır mesajlar
await p.click('.mbar__btn--wa');
const chips = await p.$$eval('#wa .chip', a => a.map(x => x.href));
ok(chips.length === 5 && chips.every(h => h.includes('wa.me/902125170660')), '5 hazır WhatsApp mesajı');
await p.keyboard.press('Escape');
// menü
await p.click('.burger'); ok(await p.$eval('#menu', e => !e.hidden), 'tam ekran menü açılır'); await p.keyboard.press('Escape');
// taksi kartı
await p.click('button[data-open="taxi"]'); ok(await p.$eval('#taxi', e => !e.hidden && e.textContent.includes('Akbıyık Caddesi No:74')), 'taksi kartı'); await p.keyboard.press('Escape');
// dil değiştir
await p.click('.lang--menu a[data-lang="ru"]', { force: true }).catch(async () => { await p.click('.burger'); await p.click('.lang--menu a[data-lang="ru"]'); });
await p.waitForLoadState(); ok(p.url().endsWith('/ru/'), 'dil geçişi DE → RU: ' + p.url());
// oda sayfası galeri
await p.goto(B + '/en/rooms/twin-room/');
await p.click('.rgal__main'); ok(await p.$eval('#lightbox', e => !e.hidden), 'galeri ışık kutusu');
await p.click('.lb__nav--next'); console.log('   ', await p.$eval('.lb__cap', e => e.textContent)); await p.keyboard.press('Escape');
// harita
await p.goto(B + '/tr/konum-ulasim/'); await p.click('[data-load-map]'); ok(await p.$('[data-map] iframe') !== null, 'harita tıklayınca yüklenir');
// demo
await p.goto('file://' + process.cwd() + '/demo/hotel-novano-demo.html#/en/rooms/');
await p.waitForTimeout(800);
ok(await p.$$eval('.room', r => r.length) === 5, 'demo: odalar sayfası');
await p.click('.room[data-room="triple"] .room__name a'); await p.waitForTimeout(300);
ok((await p.textContent('h1')).includes('Triple'), 'demo: oda sayfasına gider');
await p.click('.lang--hdr a[data-lang="de"]', { force: true }); await p.waitForTimeout(300);
ok((await p.textContent('h1')).includes('Dreibett'), 'demo: dil değişir, aynı oda kalır');
console.log('hatalar:', errs);
await b.close();
