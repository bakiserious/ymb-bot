// Hotel Novano — derleme: dist/ (yayına hazır çok sayfalı site) + demo/hotel-novano-demo.html (tek dosya)
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
import { SITE, ROOMS, LANGS, PAGES, SLUGS, DEFAULT_LANG } from './src/content/site.js';
import { makeCtx, renderBody, pageMeta, structuredData } from './src/templates.js';
import tr from './src/content/tr.js'; import en from './src/content/en.js'; import de from './src/content/de.js'; import ru from './src/content/ru.js';

const T = { tr, en, de, ru };
const DIST = 'dist', DEMO = 'demo';
const meta = JSON.parse(fs.readFileSync('src/img/meta.json', 'utf8'));
const V = Date.now().toString(36); // önbellek kırıcı
fs.rmSync(DIST, { recursive: true, force: true });
const mk = p => fs.mkdirSync(p, { recursive: true });
mk(`${DIST}/assets/img`); mk(`${DIST}/assets/js`); mk(`${DIST}/assets/css`); mk(`${DIST}/assets/fonts`); mk(`${DIST}/assets/media`); mk(DEMO);

// ---------- yazı tipleri ----------
const FONT_CSS = [
  ['node_modules/@fontsource/cormorant-garamond/400.css'],
  ['node_modules/@fontsource/cormorant-garamond/400-italic.css'],
  ['node_modules/@fontsource/cormorant-garamond/500.css'],
  ['node_modules/@fontsource-variable/manrope/wght.css'],
];
const KEEP = /-(latin|latin-ext|cyrillic)-/;
function fontFaces(urlFor) {
  let out = ''; const files = [];
  for (const [f] of FONT_CSS) {
    const css = fs.readFileSync(f, 'utf8'); const dir = path.dirname(f);
    for (const block of css.split('@font-face').slice(1)) {
      const m = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/); if (!m || !KEEP.test(m[1])) continue;
      const body = block.replace(/src:[^;]+;/, `src: url(${urlFor(path.join(dir, 'files', m[1]), m[1])}) format('woff2');`).replace(/\/\*[^*]*\*\//g, '');
      out += `@font-face${body.trim()}\n`; files.push([path.join(dir, 'files', m[1]), m[1]]);
    }
  }
  return { css: out.replace(/'Manrope Variable'/g, "'Manrope'"), files };
}

// ---------- statik site ----------
const staticFonts = fontFaces((src, name) => `/assets/fonts/${name}`);
staticFonts.files.forEach(([src, name]) => fs.copyFileSync(src, `${DIST}/assets/fonts/${name}`));
const cssRaw = staticFonts.css + fs.readFileSync('src/styles.css', 'utf8');
const css = (await esbuild.transform(cssRaw, { loader: 'css', minify: true })).code;
fs.writeFileSync(`${DIST}/assets/css/site.css`, css);
for (const f of fs.readdirSync('src/img')) if (!f.endsWith('.json') && !f.includes('-old')) fs.copyFileSync(`src/img/${f}`, `${DIST}/assets/img/${f}`);
fs.copyFileSync('src/media/night-facade.mp4', `${DIST}/assets/media/night-facade.mp4`);
fs.copyFileSync('src/img/favicon-old.png', `${DIST}/favicon.png`);

await esbuild.build({ entryPoints: ['src/tunnel.js'], bundle: true, minify: true, format: 'iife', globalName: 'NovanoTunnel', outfile: `${DIST}/assets/js/tunnel.js`, target: 'es2019', legalComments: 'none' });
for (const l of LANGS) {
  await esbuild.build({
    stdin: { resolveDir: 'src', contents: `import t from './content/${l}.js'; import { createApp } from './app.js';
      const s = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.appendChild(e); });
      createApp({ getT: () => t, getLang: () => '${l}', loadTunnel: () => s('/assets/js/tunnel.js?v=${V}').then(() => window.NovanoTunnel),
        assets: { start: () => '/assets/img/breakfast.webp', end: () => '/assets/img/hagia.webp' } }).mount();` },
    bundle: true, minify: true, format: 'iife', outfile: `${DIST}/assets/js/app.${l}.js`, target: 'es2019', legalComments: 'none',
  });
}

const imgStatic = (name, size) => {
  if (name === 'night-video') return '/assets/media/night-facade.mp4';
  if (name.startsWith('logo-')) return `/assets/img/${name}.webp`;
  return `/assets/img/${name}${size ? '-' + size : ''}.webp`;
};
const abs = u => SITE.domain + u;
const headScript = home => `<script>!function(h){h.classList.add('js');var s;try{s=sessionStorage.getItem('nv-intro')}catch(e){}${home ? `if(!s&&!matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('intro-on');else ` : ''}h.classList.add('no-intro','is-ready')}(document.documentElement)</script>`;

function doc(ctx) {
  const { title, desc } = pageMeta(ctx);
  const url = abs(ctx.url(ctx.page, ctx.room));
  const alts = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${abs(ctx.url(ctx.page, ctx.room, l))}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${abs(ctx.url(ctx.page, ctx.room, DEFAULT_LANG))}">`;
  const ogImg = ctx.page === 'room' ? ROOMS.find(r => r.id === ctx.room).imgs[0] || 'facade' : ctx.page === 'home' ? 'breakfast' : 'facade';
  const ld = structuredData(ctx, abs).map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('');
  const home = ctx.page === 'home';
  return `<!doctype html>
<html lang="${ctx.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc.replace(/"/g, '&quot;')}">
<link rel="canonical" href="${url}">${alts}
<meta name="theme-color" content="#15110e">
<meta property="og:type" content="${home ? 'website' : 'article'}"><meta property="og:site_name" content="Hotel Novano"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc.replace(/"/g, '&quot;')}"><meta property="og:url" content="${url}"><meta property="og:image" content="${abs(`/assets/img/${ogImg}.webp`)}"><meta property="og:locale" content="${ctx.t.locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/favicon.png">
<link rel="preload" href="/assets/fonts/cormorant-garamond-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${home ? '<link rel="preload" href="/assets/img/breakfast.webp" as="image" fetchpriority="high"><link rel="preload" as="image" imagesrcset="/assets/img/hagia-sm.webp 560w, /assets/img/hagia-md.webp 1024w, /assets/img/hagia.webp 1600w" imagesizes="100vw">' : ''}
<link rel="stylesheet" href="/assets/css/site.css?v=${V}">
${headScript(home)}
${ld}
<script src="/assets/js/app.${ctx.lang}.js?v=${V}" defer></script>
</head>
<body>
${renderBody(ctx)}
</body>
</html>`;
}

const pages = [];
for (const l of LANGS) {
  for (const p of PAGES) pages.push(makeCtx({ lang: l, T, page: p, img: imgStatic, imgMeta: meta }));
  for (const r of ROOMS) pages.push(makeCtx({ lang: l, T, page: 'room', room: r.id, img: imgStatic, imgMeta: meta }));
}
for (const ctx of pages) {
  const u = ctx.url(ctx.page, ctx.room); mk(DIST + u);
  fs.writeFileSync(`${DIST}${u}index.html`, doc(ctx));
}

// kök: dil seçimi (x-default)
fs.writeFileSync(`${DIST}/index.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hotel Novano — Boutique hotel in Sultanahmet, Istanbul</title><meta name="description" content="${en.meta.home[1]}">
${LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${abs(`/${l}/`)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${abs('/')}"><link rel="canonical" href="${abs('/')}">
<link rel="icon" href="/favicon.png"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#15110e;color:#f3ede3;font:16px/1.6 Georgia,serif;text-align:center}a{color:#e7a25a;margin:0 .6em}</style>
<script>(function(){var L=${JSON.stringify(LANGS)},n=(navigator.languages||[navigator.language||'en']).map(function(x){return String(x).slice(0,2).toLowerCase()});for(var i=0;i<n.length;i++){if(L.indexOf(n[i])>-1){location.replace('/'+n[i]+'/');return}}location.replace('/${DEFAULT_LANG}/')})()</script>
<noscript><meta http-equiv="refresh" content="0; url=/${DEFAULT_LANG}/"></noscript></head>
<body><p>Hotel Novano · Sultanahmet, İstanbul<br>${LANGS.map(l => `<a href="/${l}/" hreflang="${l}">${T[l].name}</a>`).join('')}</p></body></html>`);

// 404
const c404 = makeCtx({ lang: 'en', T, page: 'privacy', img: imgStatic, imgMeta: meta });
fs.writeFileSync(`${DIST}/404.html`, doc(c404).replace(/<section class="wrap prose sec">[\s\S]*?<\/section>/, `<section class="wrap sec"><p class="kicker">404</p><h1 class="display display--m">This page has moved.</h1><p class="lead">The Hotel Novano website has a new address structure. <a href="/en/">Home</a> · <a href="/tr/">Türkçe</a> · <a href="/de/">Deutsch</a> · <a href="/ru/">Русский</a></p></section>`).replace(/<link rel="canonical"[^>]+>/, '<meta name="robots" content="noindex">'));

// sitemap + robots
const sm = pages.map(ctx => `<url><loc>${abs(ctx.url(ctx.page, ctx.room))}</loc>${LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(ctx.url(ctx.page, ctx.room, l))}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(ctx.url(ctx.page, ctx.room, DEFAULT_LANG))}"/><changefreq>monthly</changefreq><priority>${ctx.page === 'home' ? '1.0' : ctx.page === 'room' || ctx.page === 'rooms' ? '0.9' : ctx.page === 'privacy' ? '0.2' : '0.7'}</priority></url>`).join('\n');
fs.writeFileSync(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm}\n</urlset>\n`);
fs.writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);

// .htaccess — 301 yönlendirmeleri (eski site → yeni sayfa) + önbellek
const e = SLUGS.en;
const REDIRECTS = [
  ['index.html', '/en/'], ['about.html', '/en/#main'], ['services.html', `/en/${e.info}/`], ['location.html', `/en/${e.location}/`],
  ['contact.html', `/en/${e.contact}/`], ['gallery.html', `/en/${e.gallery}/`], ['weather-detail.html', `/en/${e.concierge}/`],
  ['french-bed-room.html', `/en/${e.rooms}/${e.room.french}/`], ['twin-bed-room.html', `/en/${e.rooms}/${e.room.twin}/`],
  ['triple-room.html', `/en/${e.rooms}/${e.room.triple}/`], ['economic-room.html', `/en/${e.rooms}/${e.room.economy}/`], ['single-room.html', `/en/${e.rooms}/${e.room.single}/`],
];
fs.writeFileSync(`${DIST}/redirects.json`, JSON.stringify(REDIRECTS, null, 1));
fs.writeFileSync(`${DIST}/.htaccess`, `# Hotel Novano — Apache yapılandırması
Options -Indexes -MultiViews
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset utf-8
AddType image/webp .webp
AddType font/woff2 .woff2
AddType video/mp4 .mp4

RewriteEngine On
# HTTPS ve www olmadan tek adres
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^ https://hotelnovano.com%{REQUEST_URI} [L,R=301]

# Eski sayfalar → yeni sayfalar (301)
${REDIRECTS.map(([o, n]) => `RewriteRule ^${o.replace('.', '\\.')}$ ${n.replace('#main', '')} [L,R=301,NE]`).join('\n')}
RewriteRule ^images/.*$ / [L,R=301]

# Kök adres: tarayıcı diline göre (302 — dil tercihi değişebilir)
RewriteCond %{HTTP:Accept-Language} ^tr [NC]
RewriteRule ^$ /tr/ [L,R=302]
RewriteCond %{HTTP:Accept-Language} ^de [NC]
RewriteRule ^$ /de/ [L,R=302]
RewriteCond %{HTTP:Accept-Language} ^ru [NC]
RewriteRule ^$ /ru/ [L,R=302]

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml application/xml text/plain
</IfModule>
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType video/mp4 "access plus 1 year"
</IfModule>
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Strict-Transport-Security "max-age=31536000"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
</IfModule>
`);

// ---------- tek dosya demo ----------
const b64 = f => fs.readFileSync(f).toString('base64');
const demoFonts = fontFaces((src) => `data:font/woff2;base64,${b64(src)}`);
const demoCss = (await esbuild.transform(demoFonts.css + fs.readFileSync('src/styles.css', 'utf8'), { loader: 'css', minify: true })).code;
const assets = {};
for (const f of fs.readdirSync('src/img')) {
  if (!f.endsWith('.webp') || f.endsWith('-sm.webp') || f.endsWith('-md.webp')) continue;
  assets[f.replace('.webp', '')] = ['image/webp', b64(`src/img/${f}`)];
}
assets['night-video'] = ['video/mp4', b64('src/media/night-facade.mp4')];
const demoJs = (await esbuild.build({
  stdin: { resolveDir: 'src', contents: `import { run } from './tunnel.js'; export { run };` },
  bundle: true, minify: true, format: 'iife', globalName: 'NovanoTunnel', write: false, target: 'es2019', legalComments: 'none',
})).outputFiles[0].text;
const demoApp = (await esbuild.build({ entryPoints: ['src/demo.js'], bundle: true, minify: true, format: 'iife', write: false, target: 'es2019', legalComments: 'none' })).outputFiles[0].text;
const demoHtml = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Hotel Novano — Demo</title>
<meta name="description" content="Hotel Novano yeni web sitesi — tek dosyalık sunum demosu (TR · EN · DE · RU).">
<meta name="theme-color" content="#15110e">
<link rel="icon" href="data:image/png;base64,${b64('src/img/favicon-old.png')}">
<style>${demoCss}</style>
${headScript(true)}
</head>
<body>
<div id="app"></div>
<script id="nv-assets" type="application/json">${JSON.stringify({ meta, assets })}</script>
<script>${demoJs}</script>
<script>${demoApp}</script>
</body>
</html>`;
fs.writeFileSync(`${DEMO}/hotel-novano-demo.html`, demoHtml);

const size = p => (fs.statSync(p).size / 1024 / 1024).toFixed(2) + ' MB';
console.log(`dist: ${pages.length} sayfa · demo: ${size(`${DEMO}/hotel-novano-demo.html`)}`);
