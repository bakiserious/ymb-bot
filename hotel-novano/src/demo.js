// Tek dosya demo: aynı şablonları tarayıcıda çalıştıran küçük bir hash yönlendiricisi.
import { makeCtx, renderBody } from './templates.js';
import { createApp } from './app.js';
import { LANGS, SLUGS, ROOMS } from './content/site.js';
import tr from './content/tr.js'; import en from './content/en.js'; import de from './content/de.js'; import ru from './content/ru.js';

const T = { tr, en, de, ru };
const data = JSON.parse(document.getElementById('nv-assets').textContent);
const urls = {};
for (const [k, [type, b]] of Object.entries(data.assets)) {
  const bin = atob(b); const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  urls[k] = URL.createObjectURL(new Blob([u8], { type }));
}
const img = name => urls[name] || urls[name.replace(/-sm$/, '')] || '';

let ctx = null;
function parse(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const lang = LANGS.includes(parts[0]) ? parts[0] : 'tr';
  const s = SLUGS[lang];
  let page = 'home', room = null;
  if (parts[1]) {
    if (parts[1] === s.rooms && parts[2]) { room = Object.keys(s.room).find(k => s.room[k] === parts[2]) || null; page = room ? 'room' : 'rooms'; }
    else page = Object.keys(s).find(k => k !== 'room' && s[k] === parts[1]) || 'home';
  }
  return { lang, page, room };
}

const app = createApp({
  getT: () => T[ctx.lang], getLang: () => ctx.lang,
  loadTunnel: () => Promise.resolve(window.NovanoTunnel),
  assets: { start: () => img('breakfast'), end: () => img('hagia') },
});

function render() {
  const h = location.hash;
  if (h && !h.startsWith('#/')) { // sayfa içi bağlantı (#rooms gibi)
    const el = document.getElementById(h.slice(1));
    history.replaceState(null, '', ctx ? ctx.url(ctx.page, ctx.room) : '#/tr/');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const r = parse(h);
  ctx = makeCtx({ lang: r.lang, T, page: r.page, room: r.room, mode: 'demo', img, imgMeta: data.meta });
  app.close(true);
  document.documentElement.lang = r.lang;
  const t = T[r.lang];
  document.title = r.page === 'room' ? `${t.rooms.items[r.room].name} — Hotel Novano` : t.meta[r.page][0];
  document.getElementById('app').innerHTML = renderBody(ctx);
  window.scrollTo(0, 0);
  app.mount();
}
addEventListener('hashchange', render);
render();
