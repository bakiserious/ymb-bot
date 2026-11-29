// İzomorfik şablonlar: Node'da statik sayfa üretir, demoda tarayıcıda çalışır.
import { SITE, ROOMS, AMENITIES, SERVICES, DISTANCES, LANGS, SLUGS, GALLERY, CREDITS, PHRASES } from './content/site.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// ---------- ikonlar (tek çizgi, 24px ızgara) ----------
const I = {
  wa: '<path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Z"/><path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6.3.5.8 1.2 1.5 1.8.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.6-.1l1.8.9c.3.1.5.2.5.4 0 .3 0 1-.4 1.5-.4.5-1.3 1-2 1-.6 0-1.3.2-4-1-2.9-1.4-4.3-4.4-4.5-4.7-.1-.2-1-1.4-1-2.6 0-1.3.6-1.9.9-2.2Z" fill="currentColor" stroke="none"/>',
  phone: '<path d="M5 3.5h3.2l1.6 4-2 1.3a11 11 0 0 0 5.4 5.4l1.3-2 4 1.6V17a3 3 0 0 1-3 3A15.5 15.5 0 0 1 2 6.5a3 3 0 0 1 3-3Z"/>',
  bed: '<path d="M3 18V6M3 14h18v4M21 14v-2.5a3 3 0 0 0-3-3h-7v5.5"/><circle cx="7" cy="11" r="1.6"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  arrow: '<path d="M4 12h15M14 6.5l5.5 5.5L14 17.5"/>',
  close: '<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>',
  pin: '<path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 1 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="1"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
  taxi: '<path d="M4 16.5V12l1.8-4.5h12.4L20 12v4.5M4 16.5h16M4 16.5V19M20 16.5V19M9 5h6"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="m10 21 2-6 2.5 2.5V21M8 12l2-4.5h3.5l2 3.5 2.5 1M12 7.5 10.5 15"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  play: '<path d="M8 5.5v13l10-6.5Z"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
};
export const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[n]}</svg>`;

// ---------- yardımcılar ----------
export function makeCtx({ lang, T, page = 'home', room = null, mode = 'static', img, imgMeta }) {
  const t = T[lang];
  const url = (p, r = null, l = lang) => {
    const s = SLUGS[l];
    let path = `/${l}/`;
    if (p === 'room') path += `${s.rooms}/${s.room[r]}/`;
    else if (p !== 'home') path += `${s[p]}/`;
    return mode === 'demo' ? `#${path}` : path;
  };
  return { lang, T, t, page, room, mode, url, img, imgMeta: imgMeta || {} };
}

function pic(ctx, name, { alt = '', cls = '', eager = false, sizes = '100vw' } = {}) {
  const m = ctx.imgMeta[name] || { w: 1200, h: 900 };
  const src = ctx.img(name);
  const md = name === 'hagia' ? `, ${ctx.img(name, 'md')} 1024w` : '';
  const srcset = ctx.mode === 'static' && ctx.imgMeta[name] && !name.startsWith('night') ? ` srcset="${ctx.img(name, 'sm')} 560w${md}, ${src} ${m.w}w" sizes="${sizes}"` : '';
  return `<img class="${cls}" src="${src}"${srcset} width="${m.w}" height="${m.h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const waHref = text => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
const roomName = (ctx, id) => ctx.t.rooms.items[id].name;
const bedsText = (ctx, r) => r.beds.map(([k, n]) => ctx.t.rooms.beds[k](n)).join(' + ');
const walkMin = m => Math.max(1, Math.round(m / 75));

// ---------- çerçeve ----------
function header(ctx) {
  const { t } = ctx;
  const over = ctx.page === 'home';
  return `
<a class="skip" href="#main">${t.nav.skipToContent}</a>
<header class="hdr${over ? ' hdr--over' : ''}" data-hdr>
  <a class="hdr__logo" href="${ctx.url('home')}" aria-label="Hotel Novano — ${esc(t.nav.home)}">
    <img class="logo logo--ink" src="${ctx.img('logo-ink')}" width="520" height="243" alt="Hotel Novano">
    <img class="logo logo--ivory" src="${ctx.img('logo-ivory')}" width="520" height="243" alt="" aria-hidden="true">
  </a>
  <nav class="hdr__nav" aria-label="${esc(t.nav.menu)}">
    ${['rooms', 'location', 'concierge', 'info'].map(p => `<a href="${ctx.url(p)}"${ctx.page === p || (p === 'rooms' && ctx.page === 'room') ? ' aria-current="page"' : ''}>${t.nav[p]}</a>`).join('')}
  </nav>
  <div class="hdr__end">
    ${langSwitch(ctx, 'lang--hdr')}
    <button class="btn btn--ghost hdr__book" type="button" data-open="booking">${t.nav.book}</button>
    <button class="burger" type="button" data-open="menu" aria-controls="menu" aria-expanded="false"><span class="burger__lines" aria-hidden="true"></span><span class="burger__txt">${t.nav.menu}</span></button>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="${esc(t.nav.menu)}" hidden>
  <div class="menu__media" aria-hidden="true">${pic(ctx, 'breakfast-2', { cls: 'menu__img' })}</div>
  <div class="menu__body">
    <button class="menu__close" type="button" data-close>${icon('close')}<span>${t.nav.close}</span></button>
    <nav class="menu__nav">
      ${['home', 'rooms', 'location', 'concierge', 'info', 'gallery', 'contact'].map((p, i) => `<a href="${ctx.url(p)}" style="--i:${i}"><span class="menu__n">0${i + 1}</span>${t.nav[p]}</a>`).join('')}
    </nav>
    <div class="menu__foot">
      ${langSwitch(ctx, 'lang--menu')}
      <p><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a><br>${SITE.street}, ${SITE.district} / ${SITE.city}</p>
    </div>
  </div>
</div>`;
}

export function langSwitch(ctx, cls = '') {
  return `<div class="lang ${cls}" role="group" aria-label="${esc(ctx.t.nav.language)}">${LANGS.map(l =>
    `<a href="${ctx.url(ctx.page, ctx.room, l)}" hreflang="${l}" lang="${l}"${l === ctx.lang ? ' aria-current="true"' : ''} data-lang="${l}">${ctx.T[l].short}</a>`).join('')}</div>`;
}

function footer(ctx) {
  const { t } = ctx; const c = CREDITS.hagia;
  return `
<footer class="ftr">
  <div class="ftr__top wrap">
    <div class="ftr__brand"><img src="${ctx.img('logo-ivory')}" width="520" height="243" alt="Hotel Novano" loading="lazy"><p>${t.footer.tagline}</p></div>
    <address class="ftr__col"><strong>${t.contact.address}</strong>${SITE.street}<br>${SITE.district}, ${SITE.county} / ${SITE.city}<br><a href="${SITE.mapsUrl}" target="_blank" rel="noopener">${t.location.openMaps} ${icon('ext', 'ico--s')}</a></address>
    <div class="ftr__col"><strong>${t.contact.open}</strong>${t.contact.openVal}<br><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></div>
    <nav class="ftr__col ftr__nav" aria-label="Footer">${['rooms', 'location', 'concierge', 'info', 'gallery', 'contact', 'privacy'].map(p => `<a href="${ctx.url(p)}">${t.nav[p]}</a>`).join('')}</nav>
  </div>
  <div class="ftr__bot wrap">
    <span>© ${new Date().getFullYear()} Hotel Novano · ${t.footer.rights}</span>
    <a href="${SITE.tripadvisor}" target="_blank" rel="noopener">${t.footer.reviews} ${icon('ext', 'ico--s')}</a>
    <span class="ftr__credit">${t.footer.credit}: <a href="${c.source}" target="_blank" rel="noopener">${c.author}</a>, <a href="${c.licenseUrl}" target="_blank" rel="noopener">${c.license}</a></span>
  </div>
</footer>
<aside class="tabs" aria-label="${esc(t.nav.bookLong)}">
  <button type="button" class="tabs__tab tabs__tab--book" data-open="booking">${icon('cal')}<span>${t.nav.book}</span></button>
  <button type="button" class="tabs__tab tabs__tab--wa" data-open="wa">${icon('wa')}<span>${t.nav.whatsapp}</span></button>
</aside>
<nav class="mbar" aria-label="${esc(t.nav.bookLong)}">
  <a class="mbar__btn" href="${SITE.phoneHref}">${icon('phone')}<span>${t.nav.call}</span></a>
  <button class="mbar__btn mbar__btn--wa" type="button" data-open="wa">${icon('wa')}<span>${t.nav.whatsapp}</span></button>
  <button class="mbar__btn mbar__btn--book" type="button" data-open="booking">${icon('cal')}<span>${t.nav.book}</span></button>
</nav>
${drawers(ctx)}`;
}

function drawers(ctx) {
  const { t } = ctx;
  return `
<div class="scrim" data-scrim hidden></div>
<section class="drawer" id="booking" role="dialog" aria-modal="true" aria-labelledby="booking-title" hidden>
  <button class="drawer__close" type="button" data-close aria-label="${esc(t.nav.close)}">${icon('close')}</button>
  <p class="kicker">${t.nav.bookLong}</p>
  <h2 class="drawer__title" id="booking-title">${t.booking.title}</h2>
  <p class="drawer__lead">${t.booking.lead}</p>
  ${bookingForm(ctx, 'bk-d')}
</section>
<section class="drawer drawer--wa" id="wa" role="dialog" aria-modal="true" aria-labelledby="wa-title" hidden>
  <button class="drawer__close" type="button" data-close aria-label="${esc(t.nav.close)}">${icon('close')}</button>
  <p class="kicker">WhatsApp · ${SITE.phone}</p>
  <h2 class="drawer__title" id="wa-title">${t.wa.title}</h2>
  <p class="drawer__lead">${t.wa.lead}</p>
  ${waChips(ctx)}
</section>
<section class="taxi" id="taxi" role="dialog" aria-modal="true" aria-labelledby="taxi-title" hidden>
  <div class="taxi__card">
    <p class="taxi__hint" id="taxi-title">${icon('taxi')} ${t.location.taxiTitle}</p>
    <p class="taxi__say" lang="tr">${t.location.taxiSay}</p>
    <p class="taxi__addr" lang="tr"><strong>HOTEL NOVANO</strong>Akbıyık Caddesi No:74<br>Sultanahmet – Fatih<br>İSTANBUL</p>
    <p class="taxi__tel" lang="tr">Otel / Hotel: <a href="${SITE.phoneHref}">${SITE.phone}</a></p>
    ${ctx.lang !== 'tr' ? `<p class="taxi__tr">${t.location.taxiTr}</p>` : ''}
    <button class="btn btn--dark" type="button" data-close>${t.location.taxiClose}</button>
  </div>
</section>
<div class="lb" id="lightbox" role="dialog" aria-modal="true" aria-label="${esc(t.gallery.kicker)}" hidden>
  <button class="lb__close" type="button" data-close aria-label="${esc(t.gallery.close)}">${icon('close')}</button>
  <button class="lb__nav lb__nav--prev" type="button" data-lb="-1" aria-label="${esc(t.gallery.prev)}">${icon('arrow')}</button>
  <figure class="lb__fig"><img class="lb__img" alt=""><figcaption class="lb__cap"></figcaption></figure>
  <button class="lb__nav lb__nav--next" type="button" data-lb="1" aria-label="${esc(t.gallery.next)}">${icon('arrow')}</button>
</div>`;
}

function waChips(ctx) {
  const { t } = ctx;
  return `<ul class="chips" role="list">${t.wa.chips.map(([label, msg]) =>
    `<li><a class="chip" href="${waHref(msg)}" target="_blank" rel="noopener">${icon('wa')}<span>${label}</span>${icon('arrow', 'ico--s')}</a></li>`).join('')}</ul>`;
}

export function bookingForm(ctx, id) {
  const { t } = ctx; const b = t.booking;
  const opts = (from, to, sel) => Array.from({ length: to - from + 1 }, (_, i) => from + i).map(n => `<option${n === sel ? ' selected' : ''}>${n}</option>`).join('');
  return `
<form class="bk" id="${id}" novalidate data-booking>
  <div class="bk__row">
    <label class="fld"><span>${b.checkin}</span><input type="date" name="checkin" required></label>
    <label class="fld"><span>${b.checkout}</span><input type="date" name="checkout" required></label>
  </div>
  <div class="bk__row">
    <label class="fld"><span>${b.adults}</span><select name="adults">${opts(1, 8, 2)}</select></label>
    <label class="fld"><span>${b.children}</span><select name="children">${opts(0, 4, 0)}</select></label>
  </div>
  <label class="fld"><span>${b.room}</span><select name="room"><option value="">${b.anyRoom}</option>${ROOMS.map(r => `<option value="${r.id}" data-cap="${r.cap}">${roomName(ctx, r.id)} · ${t.rooms.cap(r.cap)}</option>`).join('')}</select></label>
  <p class="bk__combo" data-combo hidden>${b.noteNoRoom}</p>
  <label class="fld"><span>${b.name}</span><input type="text" name="name" autocomplete="name" required></label>
  <label class="fld"><span>${b.note}</span><textarea name="note" rows="2" placeholder="${esc(b.notePh)}"></textarea></label>
  <p class="bk__sum" data-sum aria-live="polite"></p>
  <p class="bk__err" data-err role="alert" hidden></p>
  <div class="bk__actions">
    <button class="btn btn--wa" type="submit" name="via" value="wa">${icon('wa')} ${b.sendWa}</button>
    <button class="btn btn--line" type="submit" name="via" value="mail">${icon('mail')} ${b.sendMail}</button>
    ${SITE.bookingEngineUrl ? `<a class="btn btn--dark" href="${SITE.bookingEngineUrl}" target="_blank" rel="noopener">${b.engine}</a>` : ''}
  </div>
  <p class="bk__fine"><a href="${ctx.url('privacy')}">${b.privacy}</a></p>
</form>`;
}

// ---------- parçalar ----------
const kicker = s => `<p class="kicker">${s}</p>`;
const sectionHead = (k, h, lead = '', tag = 'h2') => `<div class="shead">${kicker(k)}<${tag} class="title">${h}</${tag}>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;

function roomCard(ctx, r, { hx = 'h3' } = {}) {
  const { t } = ctx; const it = t.rooms.items[r.id];
  const media = r.imgs.length
    ? `<a class="room__media frame" href="${ctx.url('room', r.id)}" tabindex="-1" aria-hidden="true">${pic(ctx, r.imgs[0], { alt: it.name, sizes: '(min-width: 1000px) 33vw, 100vw' })}<span class="room__count">${r.imgs.length} ${t.rooms.photos}</span></a>`
    : `<a class="room__media frame room__media--empty" href="${ctx.url('room', r.id)}" tabindex="-1" aria-hidden="true"><span>${t.rooms.noPhotos.split('.')[0]}.</span></a>`;
  return `
<article class="room reveal" data-cap="${r.cap}" data-room="${r.id}">
  ${media}
  <div class="room__body">
    <p class="room__fit">${t.rooms.fit}</p>
    <${hx} class="room__name"><a href="${ctx.url('room', r.id)}">${it.name}</a></${hx}>
    <p class="room__short">${it.short}</p>
    <ul class="room__meta" role="list"><li>${icon('user')}${t.rooms.cap(r.cap)}</li><li>${icon('bed')}${bedsText(ctx, r)}</li></ul>
    <div class="room__actions">
      <a class="link" href="${ctx.url('room', r.id)}">${t.rooms.view} ${icon('arrow')}</a>
      <button class="btn btn--small btn--line" type="button" data-open="booking" data-room="${r.id}">${t.nav.book}</button>
    </div>
  </div>
</article>`;
}

function roomFilter(ctx) {
  const { t } = ctx;
  return `<div class="filter" role="group" aria-label="${esc(t.rooms.filter)}" data-filter>
  <span class="filter__label">${icon('user')} ${t.rooms.filter}</span>
  ${[0, 1, 2, 3, 4].map(n => `<button type="button" class="filter__btn" data-guests="${n}" aria-pressed="${n === 0}">${n === 0 ? t.rooms.all : n === 4 ? '4+' : n}</button>`).join('')}
</div>
<p class="filter__combo" data-combo-note hidden>${t.rooms.combo} <a class="link" href="${waHref(t.wa.chips[0][1])}" target="_blank" rel="noopener">${icon('wa')} WhatsApp</a></p>`;
}

function distances(ctx, n = DISTANCES.length) {
  const { t } = ctx;
  return `<ol class="dist" role="list">${DISTANCES.slice(0, n).map(([k, m]) => {
    const d = m >= 1000 ? `${(m / 1000).toLocaleString(ctx.lang === 'en' ? 'en' : ctx.lang, { maximumFractionDigits: 1 })} ${t.common.km}` : `${m} m`;
    const how = m <= 1600 ? t.location.walk(walkMin(m)) : m <= 5000 ? t.location.ride : t.location.fly;
    return `<li class="dist__row"><span class="dist__name">${t.places[k]}</span><span class="dist__line" aria-hidden="true"></span><span class="dist__m">${d}</span><span class="dist__how">${how}</span></li>`;
  }).join('')}</ol>`;
}

function dayCard(ctx, d, i, full = false) {
  const { t } = ctx;
  return `<article class="day reveal">
  <p class="day__n">${t.concierge.dayLabel(i + 1)}</p>
  <${full ? 'h2' : 'h3'} class="day__title">${d.title}</${full ? 'h2' : 'h3'}>
  <ol class="day__stops" role="list">${d.stops.map(([s, txt]) => `<li><strong>${s}</strong>${full ? `<span>${txt}</span>` : ''}</li>`).join('')}</ol>
</article>`;
}

function infoList(ctx) {
  return `<div class="acc">${ctx.t.info.items.map(([q, a], i) => `<details class="acc__item"${i === 0 ? ' open' : ''}><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div>`;
}

function directBlock(ctx) {
  const { t } = ctx;
  return `<section class="sec sec--direct">
  <div class="wrap">
    ${sectionHead(t.direct.kicker, t.direct.title)}
    <ol class="perks" role="list">${t.direct.items.map(([h, p], i) => `<li class="perk reveal"><span class="perk__n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
    <div class="cta-row"><button class="btn btn--dark" type="button" data-open="booking">${icon('cal')} ${t.nav.bookLong}</button><button class="btn btn--wa" type="button" data-open="wa">${icon('wa')} ${t.hero.ctaWa}</button></div>
  </div>
</section>`;
}

function pageHead(ctx, k, h, lead, imgName) {
  return `<section class="phead${imgName ? ' phead--img' : ''}">
  ${imgName ? `<div class="phead__media frame frame--dark">${pic(ctx, imgName, { eager: true, alt: '' })}</div>` : ''}
  <div class="phead__txt wrap">${kicker(k)}<h1 class="display">${h}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div>
</section>`;
}

// ---------- sayfalar ----------
function home(ctx) {
  const { t } = ctx;
  return `
<div class="intro" id="intro" aria-hidden="true">
  <img class="intro__photo" src="${ctx.img('breakfast')}" alt="" fetchpriority="high">
  <div class="intro__veil"></div>
  <p class="intro__cap" data-cap>${t.intro.c1}</p>
  <button class="intro__skip" type="button" data-skip>${t.intro.skip} ${icon('arrow', 'ico--s')}</button>
</div>
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media frame frame--dark">${pic(ctx, 'hagia', { eager: true, alt: t.places.hagia, cls: 'hero__img' })}</div>
  <div class="hero__txt reveal-h">
    ${kicker(t.hero.kicker)}
    <h1 class="display hero__title" id="hero-title">${t.hero.title}</h1>
    <p class="hero__sub">${t.hero.sub}</p>
    <div class="cta-row">
      <a class="btn btn--light" href="#rooms">${t.hero.ctaRooms} ${icon('arrow')}</a>
      <button class="btn btn--glass" type="button" data-open="wa">${icon('wa')} ${t.hero.ctaWa}</button>
    </div>
    <button class="hero__replay" type="button" data-replay hidden>${icon('play', 'ico--s')} ${t.intro.replay}</button>
  </div>
</section>
<section class="bar wrap" aria-label="${esc(t.bar.title)}">
  <form class="bar__form" data-bar>
    <p class="bar__title">${t.bar.title}</p>
    <label class="fld"><span>${t.booking.checkin}</span><input type="date" name="checkin"></label>
    <label class="fld"><span>${t.booking.checkout}</span><input type="date" name="checkout"></label>
    <label class="fld fld--s"><span>${t.rooms.filter}</span><select name="guests">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === 2 ? ' selected' : ''} value="${n}">${n}</option>`).join('')}</select></label>
    <button class="btn btn--dark" type="submit">${t.bar.check} ${icon('arrow')}</button>
  </form>
</section>
<section class="sec story">
  <div class="wrap story__grid">
    <figure class="story__fig frame reveal">${pic(ctx, 'breakfast', { alt: t.story.caption, sizes: '(min-width: 900px) 55vw, 100vw' })}<figcaption>${t.story.caption}</figcaption></figure>
    <div class="story__txt">
      ${kicker(t.story.kicker)}
      <h2 class="title">${t.story.title}</h2>
      <p>${t.story.p1}</p>
      <p>${t.story.p2}</p>
      <dl class="facts">${t.story.facts.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join('')}</dl>
    </div>
    <figure class="story__fig2 frame reveal">${pic(ctx, 'breakfast-3', { alt: '', sizes: '30vw' })}</figure>
  </div>
</section>
<section class="sec sec--rooms" id="rooms">
  <div class="wrap">
    ${sectionHead(t.rooms.kicker, t.rooms.title, t.rooms.lead)}
    ${roomFilter(ctx)}
    <div class="rooms" data-rooms>${ROOMS.map(r => roomCard(ctx, r)).join('')}</div>
  </div>
</section>
<section class="evening" aria-labelledby="ev-title">
  <div class="evening__media frame frame--dark">
    <video class="evening__video" muted loop playsinline preload="none" poster="${ctx.img('night-facade')}" data-src="${ctx.img('night-video')}" aria-hidden="true"></video>
  </div>
  <div class="evening__txt wrap">${kicker(t.evening.kicker)}<h2 class="title" id="ev-title">${t.evening.title}</h2><p>${t.evening.p}</p></div>
</section>
<section class="sec loc">
  <div class="wrap loc__grid">
    <div>${sectionHead(t.location.kicker, t.location.title, t.location.lead)}
      <div class="cta-row"><a class="btn btn--line" href="${ctx.url('location')}">${t.location.routesTitle} ${icon('arrow')}</a><button class="btn btn--ghost" type="button" data-open="taxi">${icon('taxi')} ${t.location.taxiBtn}</button></div>
    </div>
    <div class="loc__list"><p class="mini">${icon('pin', 'ico--s')} ${t.location.distTitle}</p>${distances(ctx, 9)}</div>
  </div>
</section>
<section class="sec sec--dark conc">
  <div class="wrap">
    ${sectionHead(t.concierge.kicker, t.concierge.title, t.concierge.lead)}
    <div class="days">${t.concierge.days.map((d, i) => dayCard(ctx, d, i)).join('')}</div>
    <div class="cta-row"><a class="btn btn--light" href="${ctx.url('concierge')}">${t.concierge.kicker}: ${t.concierge.tipsTitle.toLowerCase()} ${icon('arrow')}</a></div>
  </div>
</section>
${directBlock(ctx)}
<section class="sec info">
  <div class="wrap info__grid">
    ${sectionHead(t.info.kicker, t.info.title)}
    ${infoList(ctx)}
  </div>
</section>
${contactStrip(ctx)}`;
}

function contactStrip(ctx) {
  const { t } = ctx;
  return `<section class="sec contact-strip">
  <div class="wrap cs__grid">
    <figure class="cs__fig frame reveal">${pic(ctx, 'facade', { alt: 'Hotel Novano, Akbıyık Caddesi', sizes: '(min-width: 900px) 45vw, 100vw' })}</figure>
    <div>
      ${sectionHead(t.contact.kicker, t.contact.title, t.contact.lead)}
      <ul class="clist" role="list">
        <li>${icon('wa')}<a href="${waHref(t.wa.chips[4][1])}" target="_blank" rel="noopener">WhatsApp · ${SITE.phone}</a></li>
        <li>${icon('phone')}<a href="${SITE.phoneHref}">${SITE.phone}</a></li>
        <li>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li>${icon('pin')}<span>${SITE.street}, ${SITE.district}, ${SITE.county} / ${SITE.city}</span></li>
        <li>${icon('clock')}<span>${t.contact.open}: ${t.contact.openVal}</span></li>
      </ul>
    </div>
  </div>
</section>`;
}

function roomsPage(ctx) {
  const { t } = ctx;
  return `${pageHead(ctx, t.rooms.kicker, t.rooms.title, t.rooms.lead)}
<section class="sec sec--tight"><div class="wrap">${roomFilter(ctx)}<div class="rooms rooms--page" data-rooms>${ROOMS.map(r => roomCard(ctx, r, { hx: 'h2' })).join('')}</div></div></section>
${directBlock(ctx)}`;
}

function roomPage(ctx) {
  const { t } = ctx; const r = ROOMS.find(x => x.id === ctx.room); const it = t.rooms.items[r.id];
  const gal = r.imgs.length
    ? `<div class="rgal" data-gallery>
        <a class="rgal__main frame" href="${ctx.img(r.imgs[0])}" data-lb-item>${pic(ctx, r.imgs[0], { eager: true, alt: `${it.name} — 1`, sizes: '(min-width: 1000px) 62vw, 100vw' })}</a>
        <div class="rgal__thumbs">${r.imgs.slice(1).map((n, i) => `<a class="frame" href="${ctx.img(n)}" data-lb-item>${pic(ctx, n, { alt: `${it.name} — ${i + 2}`, sizes: '20vw' })}</a>`).join('')}</div>
      </div>`
    : `<div class="rgal rgal--empty frame"><p>${t.rooms.noPhotos}</p><a class="btn btn--wa" href="${waHref(t.wa.roomMsg(it.name))}" target="_blank" rel="noopener">${icon('wa')} ${t.rooms.ask}</a></div>`;
  return `
<section class="rhead wrap">
  <a class="crumb" href="${ctx.url('rooms')}">← ${t.common.allRooms}</a>
  ${kicker(t.rooms.kicker)}<h1 class="display display--m">${it.name}</h1><p class="lead">${it.short}</p>
</section>
<section class="wrap rlayout">
  ${gal}
  <aside class="rside">
    <ul class="room__meta room__meta--lg" role="list"><li>${icon('user')}${t.rooms.cap(r.cap)}</li><li>${icon('bed')}${bedsText(ctx, r)}</li></ul>
    ${r.confirm ? `<p class="pending">${t.rooms.pending}</p>` : ''}
    <button class="btn btn--dark btn--block" type="button" data-open="booking" data-room="${r.id}">${icon('cal')} ${t.rooms.book}</button>
    <a class="btn btn--wa btn--block" href="${waHref(t.wa.roomMsg(it.name))}" target="_blank" rel="noopener">${icon('wa')} ${t.rooms.ask}</a>
  </aside>
</section>
<section class="sec sec--tight wrap rdetail">
  <div><h2 class="title title--s">${t.rooms.descTitle}</h2><p class="lead lead--body">${it.desc}</p></div>
  <div><h2 class="title title--s">${t.rooms.amenTitle}</h2><ul class="ticks" role="list">${AMENITIES.map(a => `<li>${t.amen[a]}</li>`).join('')}</ul></div>
  <div><h2 class="title title--s">${t.rooms.servTitle}</h2><ul class="ticks" role="list">${SERVICES.map(a => `<li>${t.serv[a]}</li>`).join('')}</ul></div>
</section>
<section class="sec sec--tight"><div class="wrap"><h2 class="title title--s">${t.rooms.otherRooms}</h2><div class="rooms rooms--mini">${ROOMS.filter(x => x.id !== r.id).map(x => roomCard(ctx, x)).join('')}</div></div></section>`;
}

function locationPage(ctx) {
  const { t } = ctx;
  return `${pageHead(ctx, t.location.kicker, t.location.title, t.location.lead)}
<section class="sec sec--tight"><div class="wrap loc__grid">
  <div class="loc__list"><p class="mini">${icon('pin', 'ico--s')} ${t.location.distTitle}</p>${distances(ctx)}</div>
  <div class="mapbox frame" data-map data-src="${SITE.mapsEmbed}">
    <div class="mapbox__ph">${icon('pin')}<p class="mapbox__addr">Hotel Novano<br>${SITE.street}<br>${SITE.district}, ${SITE.county}</p>
      <button class="btn btn--dark" type="button" data-load-map>${t.location.mapLoad}</button>
      <p class="fine">${t.location.mapNote}</p>
      <a class="link" href="${SITE.mapsUrl}" target="_blank" rel="noopener">${t.location.openMaps} ${icon('ext', 'ico--s')}</a></div>
  </div>
</div></section>
<section class="sec sec--paper2"><div class="wrap">
  <h2 class="title">${t.location.routesTitle}</h2>
  <div class="routes">${t.location.routes.map(rt => `<article class="route reveal"><header><h3>${rt.from}</h3><span>${rt.km}</span></header>${rt.options.map(([h, p]) => `<div class="route__opt"><h4>${h}</h4><p>${p}</p></div>`).join('')}</article>`).join('')}</div>
  <p class="lead lead--body">${icon('walk')} ${t.location.lastStep}</p>
  <div class="cta-row"><button class="btn btn--dark" type="button" data-open="taxi">${icon('taxi')} ${t.location.taxiBtn}</button><a class="btn btn--wa" href="${waHref(t.wa.chips[1][1])}" target="_blank" rel="noopener">${icon('wa')} ${t.wa.chips[1][0]}</a></div>
</div></section>`;
}

function conciergePage(ctx) {
  const { t, lang } = ctx;
  return `${pageHead(ctx, t.concierge.kicker, t.concierge.title, t.concierge.lead)}
<section class="sec sec--tight"><div class="wrap days days--full">${t.concierge.days.map((d, i) => dayCard(ctx, d, i, true)).join('')}</div></section>
<section class="sec sec--paper2"><div class="wrap">
  <h2 class="title">${t.concierge.tipsTitle}</h2>
  <div class="tips">${t.concierge.tips.map(([h, p]) => `<article class="tip reveal"><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
</div></section>
<section class="sec sec--dark"><div class="wrap">
  ${sectionHead(t.concierge.kicker, t.concierge.phrasesTitle, t.concierge.phrasesLead)}
  <dl class="phrases">${PHRASES.map(([tr, lat, cyr], i) => `<div class="phrase reveal"><dt lang="tr">${tr}</dt><dd class="phrase__pron">${lang === 'ru' ? cyr : lat}</dd><dd class="phrase__mean">${lang === 'tr' ? T_EN(ctx).phrases[i] : t.phrases[i]}</dd></div>`).join('')}</dl>
</div></section>
${directBlock(ctx)}`;
}
const T_EN = ctx => ctx.T.en; // Türkçe sayfada cep Türkçesi anlamı İngilizce gösterilir (yabancı misafire göstermek için)

function infoPage(ctx) {
  const { t } = ctx;
  return `${pageHead(ctx, t.info.kicker, t.info.title)}
<section class="sec sec--tight"><div class="wrap info__grid">${infoList(ctx)}
  <div class="svc"><h2 class="title title--s">${t.rooms.servTitle}</h2><ul class="ticks" role="list">${SERVICES.map(a => `<li>${t.serv[a]}</li>`).join('')}</ul>
  <h2 class="title title--s">${t.rooms.amenTitle}</h2><ul class="ticks" role="list">${AMENITIES.map(a => `<li>${t.amen[a]}</li>`).join('')}</ul></div>
</div></section>
${directBlock(ctx)}`;
}

function galleryPage(ctx) {
  const { t } = ctx;
  const group = (title, names) => `<h2 class="title title--s gal__h">${title}</h2><div class="gal" data-gallery>${names.map(n => `<a class="gal__item frame" href="${ctx.img(n)}" data-lb-item>${pic(ctx, n, { alt: title, sizes: '(min-width: 900px) 33vw, 50vw' })}</a>`).join('')}</div>`;
  const roomImgs = ROOMS.flatMap(r => r.imgs.slice(0, 3));
  return `${pageHead(ctx, t.gallery.kicker, t.gallery.title)}
<section class="sec sec--tight"><div class="wrap">
  ${group(t.gallery.hotel, GALLERY.hotel)}
  ${group(t.gallery.breakfast, GALLERY.breakfast)}
  ${group(t.gallery.roomsT, roomImgs)}
</div></section>`;
}

function contactPage(ctx) {
  const { t } = ctx;
  return `${pageHead(ctx, t.contact.kicker, t.contact.title, t.contact.lead)}
<section class="sec sec--tight"><div class="wrap contact__grid">
  <div class="panel"><h2 class="title title--s">${t.booking.title}</h2><p>${t.booking.lead}</p>${bookingForm(ctx, 'bk-p')}</div>
  <div>
    <div class="panel panel--wa"><h2 class="title title--s">${t.wa.title}</h2><p>${t.wa.lead}</p>${waChips(ctx)}</div>
    <ul class="clist" role="list">
      <li>${icon('phone')}<a href="${SITE.phoneHref}">${SITE.phone}</a></li>
      <li>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
      <li>${icon('pin')}<span>${SITE.street}, ${SITE.district}, ${SITE.county} / ${SITE.city}</span></li>
      <li>${icon('clock')}<span>${t.contact.open}: ${t.contact.openVal}</span></li>
    </ul>
    <div class="cta-row"><button class="btn btn--ghost" type="button" data-open="taxi">${icon('taxi')} ${t.location.taxiBtn}</button></div>
  </div>
</div></section>`;
}

function privacyPage(ctx) {
  const { t } = ctx;
  return `<section class="wrap prose sec">${kicker(t.nav.privacy)}<h1 class="display display--m">${t.privacyPage.title}</h1>${t.privacyPage.body}</section>`;
}

const PAGE_FN = { home, rooms: roomsPage, room: roomPage, location: locationPage, concierge: conciergePage, info: infoPage, gallery: galleryPage, contact: contactPage, privacy: privacyPage };

export function renderBody(ctx) {
  return `${header(ctx)}<main id="main" class="page page--${ctx.page}">${PAGE_FN[ctx.page](ctx)}</main>${footer(ctx)}`;
}

// ---------- SEO ----------
export function pageMeta(ctx) {
  const { t } = ctx;
  if (ctx.page === 'room') {
    const it = t.rooms.items[ctx.room];
    return { title: `${it.name} — Hotel Novano Sultanahmet`, desc: `${it.short} ${strip(it.desc)}`.slice(0, 158) };
  }
  const [title, desc] = t.meta[ctx.page];
  return { title, desc };
}

export function structuredData(ctx, absUrl) {
  const { t } = ctx;
  const hotel = {
    '@context': 'https://schema.org', '@type': 'Hotel', '@id': `${SITE.domain}/#hotel`,
    name: SITE.name, url: absUrl(ctx.url('home')), telephone: SITE.phone, email: SITE.email,
    description: t.meta.home[1],
    image: [`${SITE.domain}/assets/img/facade.webp`, `${SITE.domain}/assets/img/breakfast.webp`, `${SITE.domain}/assets/img/french-1.webp`],
    logo: `${SITE.domain}/assets/img/logo-ink.png`,
    address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: `${SITE.district}, ${SITE.county}`, addressRegion: SITE.city, addressCountry: SITE.country },
    hasMap: SITE.mapsUrl, numberOfRooms: SITE.roomCount, smokingAllowed: false,
    availableLanguage: ['tr', 'en', 'de', 'ru'],
    amenityFeature: [...AMENITIES.slice(0, 4).map(a => t.amen[a]), t.serv.reception, t.serv.concierge, t.serv.luggage].map(n => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
    sameAs: [SITE.tripadvisor],
  };
  const out = [hotel];
  if (ctx.page === 'room') {
    const r = ROOMS.find(x => x.id === ctx.room); const it = t.rooms.items[r.id];
    out.push({
      '@context': 'https://schema.org', '@type': 'HotelRoom', name: it.name, description: strip(it.desc),
      url: absUrl(ctx.url('room', r.id)), containedInPlace: { '@id': `${SITE.domain}/#hotel` },
      occupancy: { '@type': 'QuantitativeValue', maxValue: r.cap, unitCode: 'C62' },
      bed: r.beds.map(([k, n]) => ({ '@type': 'BedDetails', numberOfBeds: n, typeOfBed: k === 'double' ? 'Double' : 'Single' })),
      amenityFeature: AMENITIES.map(a => ({ '@type': 'LocationFeatureSpecification', name: t.amen[a], value: true })),
      image: r.imgs.map(n => `${SITE.domain}/assets/img/${n}.webp`),
    });
  }
  if (ctx.page !== 'home') {
    const crumbs = [['home', null], ...(ctx.page === 'room' ? [['rooms', null]] : []), [ctx.page, ctx.room]];
    out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([p, r], i) => ({ '@type': 'ListItem', position: i + 1, name: p === 'room' ? t.rooms.items[r].name : t.nav[p], item: absUrl(ctx.url(p, r)) })) });
  }
  return out;
}
