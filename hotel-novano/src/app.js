// İstemci etkileşimleri — olay yetkilendirme (delegation) ile; demo yönlendiricisiyle de çalışır.
import { SITE, ROOMS } from './content/site.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* gizli mod */ } },
};
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

export function createApp({ getT, getLang, loadTunnel, assets }) {
  const state = { layer: null, trigger: null, lb: { items: [], i: 0 }, guests: Number(store.get('nv-guests')) || 0, dates: JSON.parse(store.get('nv-dates') || 'null') };
  const html = document.documentElement;

  // ---------- katmanlar (menü, çekmeceler, taksi kartı, galeri) ----------
  function open(id, trigger) {
    const el = document.getElementById(id); if (!el) return;
    if (state.layer) close(true);
    state.layer = el; state.trigger = trigger || document.activeElement;
    el.hidden = false; el.classList.add('is-open');
    if (id === 'booking' || id === 'wa') $('[data-scrim]').hidden = false;
    html.style.overflow = 'hidden';
    if (trigger && trigger.setAttribute && trigger.hasAttribute('aria-expanded')) trigger.setAttribute('aria-expanded', 'true');
    if (id === 'booking') prepBooking(el, trigger);
    const f = el.querySelector('input, select, button:not([data-close]), a[href]') || el.querySelector('[data-close]');
    setTimeout(() => f && f.focus({ preventScroll: true }), 60);
  }
  function close(silent) {
    const el = state.layer; if (!el) return;
    el.hidden = true; el.classList.remove('is-open'); $('[data-scrim]').hidden = true;
    html.style.overflow = '';
    $$('[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    state.layer = null;
    if (!silent && state.trigger && state.trigger.focus) state.trigger.focus({ preventScroll: true });
  }

  // ---------- rezervasyon formu ----------
  function prepBooking(el, trigger) {
    const form = $('form[data-booking]', el);
    const room = trigger && trigger.dataset && trigger.dataset.room;
    if (room) form.room.value = room;
    if (state.guests && state.guests < 9) form.adults.value = Math.min(8, state.guests);
    initDates(form);
    update(form);
  }
  function initDates(form) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    form.checkin.min = iso(today);
    if (state.dates && !form.checkin.value) { if (parse(state.dates[0]) >= today) { form.checkin.value = state.dates[0]; form.checkout.value = state.dates[1]; } }
    syncOut(form);
  }
  function syncOut(form) {
    if (!form.checkin.value) return;
    const nx = parse(form.checkin.value); nx.setDate(nx.getDate() + 1);
    form.checkout.min = iso(nx);
    if (!form.checkout.value || parse(form.checkout.value) <= parse(form.checkin.value)) form.checkout.value = iso(nx);
  }
  function nights(form) {
    if (!form.checkin.value || !form.checkout.value) return 0;
    return Math.round((parse(form.checkout.value) - parse(form.checkin.value)) / 864e5);
  }
  function update(form) {
    const t = getT(); const n = nights(form);
    const guests = Number(form.adults.value) + Number(form.children.value);
    const sel = ROOMS.find(r => r.id === form.room.value);
    const sum = $('[data-sum]', form);
    sum.textContent = n > 0 ? `${fmt(form.checkin.value)} → ${fmt(form.checkout.value)} · ${t.booking.nights(n)} · ${t.common.guestsN(guests)}` : '';
    $('[data-combo]', form).hidden = !(guests > 3 || (sel && guests > sel.cap));
    $('[data-err]', form).hidden = true;
  }
  const fmt = s => parse(s).toLocaleDateString(getLang(), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  function submitBooking(form, via) {
    const t = getT(); const err = $('[data-err]', form);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const n = nights(form);
    form.checkin.removeAttribute('aria-invalid'); form.checkout.removeAttribute('aria-invalid'); form.name.removeAttribute('aria-invalid');
    if (!form.checkin.value || parse(form.checkin.value) < today || n < 1) {
      err.textContent = t.booking.errDates; err.hidden = false; form.checkin.setAttribute('aria-invalid', 'true'); form.checkin.focus(); return;
    }
    if (!form.name.value.trim()) { err.textContent = t.booking.errName; err.hidden = false; form.name.setAttribute('aria-invalid', 'true'); form.name.focus(); return; }
    const sel = form.room.value;
    const d = {
      checkin: fmt(form.checkin.value), checkout: fmt(form.checkout.value), nights: t.booking.nights(n),
      adults: form.adults.value, children: Number(form.children.value), name: form.name.value.trim(), note: form.note.value.trim(),
      room: sel ? t.rooms.items[sel].name : t.booking.anyRoom,
    };
    state.dates = [form.checkin.value, form.checkout.value]; store.set('nv-dates', JSON.stringify(state.dates));
    const msg = t.booking.msg(d);
    if (via === 'mail') location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${t.booking.subject} — ${d.checkin}`)}&body=${encodeURIComponent(msg)}`;
    else window.open(`https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }

  // ---------- oda filtresi ----------
  function applyFilter(g) {
    state.guests = g; store.set('nv-guests', String(g));
    $$('[data-filter]').forEach(f => $$('.filter__btn', f).forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.guests) === Math.min(g, 4)))));
    $$('[data-rooms]').forEach(list => {
      list.classList.toggle('is-filtered', g > 0);
      $$('.room', list).forEach((el, i) => {
        const cap = Number(el.dataset.cap);
        const fit = g > 0 && g <= 3 && cap >= g && cap - g <= 1;
        el.classList.toggle('is-fit', fit);
        el.style.order = g > 0 ? (fit ? cap - g : 10 + i) : '';
      });
    });
    $$('[data-combo-note]').forEach(n => { n.hidden = g < 4; });
  }

  // ---------- galeri ----------
  function lbShow(i) {
    const { items } = state.lb; state.lb.i = (i + items.length) % items.length;
    const a = items[state.lb.i]; const img = $('.lb__img');
    img.src = a.getAttribute('href'); img.alt = ($('img', a) || {}).alt || '';
    $('.lb__cap').textContent = `${img.alt ? img.alt + ' · ' : ''}${state.lb.i + 1} / ${items.length}`;
  }

  // ---------- tıklama ----------
  document.addEventListener('click', e => {
    const t = e.target;
    const o = t.closest('[data-open]');
    if (o) { e.preventDefault(); open(o.dataset.open, o); return; }
    if (t.closest('[data-close]') || t.closest('[data-scrim]')) { close(); return; }
    if (state.layer && state.layer.id === 'menu' && t.closest('.menu__nav a, .lang a')) close(true);
    const fb = t.closest('.filter__btn');
    if (fb) { applyFilter(Number(fb.dataset.guests)); return; }
    const li = t.closest('[data-lb-item]');
    if (li) {
      e.preventDefault();
      const gal = li.closest('[data-gallery]');
      state.lb.items = $$('[data-lb-item]', gal); open('lightbox', li); lbShow(state.lb.items.indexOf(li)); return;
    }
    const nav = t.closest('[data-lb]');
    if (nav) { lbShow(state.lb.i + Number(nav.dataset.lb)); return; }
    if (t.closest('[data-load-map]')) {
      const box = t.closest('[data-map]');
      box.innerHTML = `<iframe src="${box.dataset.src}" title="Google Maps — Hotel Novano" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
      return;
    }
    if (t.closest('[data-replay]')) { store.set('nv-intro', ''); playIntro(true); return; }
    if (t.closest('[data-skip]')) { endIntro(); return; }
    if (t.closest('.lb') && !t.closest('.lb__img, .lb__nav')) close();
  });
  document.addEventListener('submit', e => {
    const f = e.target;
    if (f.matches('[data-booking]')) { e.preventDefault(); submitBooking(f, (e.submitter && e.submitter.value) || 'wa'); }
    if (f.matches('[data-bar]')) {
      e.preventDefault();
      const g = Number(f.guests.value);
      if (f.checkin.value && f.checkout.value && parse(f.checkout.value) > parse(f.checkin.value)) { state.dates = [f.checkin.value, f.checkout.value]; store.set('nv-dates', JSON.stringify(state.dates)); }
      applyFilter(g);
      const rooms = document.getElementById('rooms'); rooms && rooms.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  });
  document.addEventListener('input', e => { const f = e.target.form; if (f && f.matches('[data-booking]')) { if (e.target.name === 'checkin') syncOut(f); update(f); } });
  document.addEventListener('change', e => {
    const f = e.target.form;
    if (f && f.matches('[data-booking]')) { if (e.target.name === 'checkin') syncOut(f); update(f); }
    if (f && f.matches('[data-bar]') && e.target.name === 'checkin' && f.checkin.value) {
      const nx = parse(f.checkin.value); nx.setDate(nx.getDate() + 1); f.checkout.min = iso(nx);
      if (!f.checkout.value || parse(f.checkout.value) <= parse(f.checkin.value)) f.checkout.value = iso(nx);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (html.classList.contains('intro-on')) endIntro(); else close(); }
    if (state.layer && state.layer.id === 'lightbox') { if (e.key === 'ArrowRight') lbShow(state.lb.i + 1); if (e.key === 'ArrowLeft') lbShow(state.lb.i - 1); }
    if (e.key === 'Tab' && state.layer) { // odak tuzağı
      const f = $$('a[href], button:not([disabled]), input, select, textarea', state.layer).filter(x => x.offsetParent !== null);
      if (!f.length) return; const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); } else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });
  let tx = 0;
  document.addEventListener('touchstart', e => { if (state.layer && state.layer.id === 'lightbox') tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => { if (state.layer && state.layer.id === 'lightbox') { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) lbShow(state.lb.i + (dx < 0 ? 1 : -1)); } }, { passive: true });

  // ---------- kaydırma ----------
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { const h = $('[data-hdr]'); if (h) h.classList.toggle('is-solid', scrollY > 60); ticking = false; });
  }, { passive: true });

  // ---------- giriş tüneli ----------
  let tunnelRun = null, capTimer = 0;
  function caption(key) {
    const c = $('[data-cap]'); if (!c) return;
    c.classList.add('is-out');
    clearTimeout(capTimer); capTimer = setTimeout(() => { c.textContent = getT().intro[key]; c.classList.remove('is-out'); }, 380);
  }
  function endIntro() {
    const intro = $('#intro'); if (!intro || !html.classList.contains('intro-on')) return;
    store.set('nv-intro', '1');
    html.classList.remove('intro-on'); html.classList.add('is-ready');
    intro.classList.add('is-done');
    setTimeout(() => { if (tunnelRun) { tunnelRun.stop(); tunnelRun = null; } intro.classList.remove('is-gl'); }, 1000);
    const r = $('[data-replay]'); if (r && canGL()) r.hidden = false;
  }
  // Donanım hızlandırması yoksa (yazılımsal GL) ya da cihaz çok zayıfsa hafif CSS girişi oynatılır
  const canGL = () => {
    try {
      if (/[?&]gl=force/.test(location.search)) return true;
      if (navigator.deviceMemory && navigator.deviceMemory < 2) return false;
      const c = document.createElement('canvas'); const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return false;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const r = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
      const lose = gl.getExtension('WEBGL_lose_context'); lose && lose.loseContext();
      return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r);
    } catch (e) { return false; }
  };
  async function playIntro(replay) {
    const intro = $('#intro'); if (!intro) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!replay && (store.get('nv-intro') || reduce)) { html.classList.remove('intro-on'); html.classList.add('no-intro', 'is-ready'); const r = $('[data-replay]'); if (r && canGL() && !reduce) r.hidden = false; return; }
    html.classList.remove('no-intro', 'is-ready'); html.classList.add('intro-on');
    intro.classList.remove('is-done'); scrollTo(0, 0);
    const c = $('[data-cap]'); if (c) { c.textContent = getT().intro.c1; c.classList.remove('is-out'); }
    const fallback = () => { const p = $('.intro__photo'); p && (p.style.animation = 'kb 2.4s linear both'); setTimeout(() => caption('c3'), 700); setTimeout(endIntro, 1700); };
    if (!canGL()) return fallback();
    try {
      const mod = await loadTunnel();
      tunnelRun = await mod.run({ container: intro, startSrc: assets.start(), endSrc: assets.end(), onPhase: caption, onDone: endIntro });
      if (!html.classList.contains('intro-on')) { tunnelRun.stop(); tunnelRun = null; return; }
      intro.classList.add('is-gl'); tunnelRun.start();
    } catch (err) { console.warn('intro', err); fallback(); }
  }

  // ---------- sayfa bağlama (her render sonrası) ----------
  let io = null, vio = null;
  function mount() {
    const h = $('[data-hdr]'); if (h) h.classList.toggle('is-solid', scrollY > 60);
    if (state.guests) applyFilter(state.guests);
    $$('form[data-booking]').forEach(f => { initDates(f); update(f); });
    $$('form[data-bar]').forEach(f => {
      const today = iso(new Date()); f.checkin.min = today; f.checkout.min = today;
      if (state.dates) { f.checkin.value = state.dates[0]; f.checkout.value = state.dates[1]; }
      if (state.guests) f.guests.value = Math.min(6, state.guests);
    });
    if ('IntersectionObserver' in window) {
      io && io.disconnect();
      io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
      $$('.reveal:not(.is-in)').forEach(el => io.observe(el));
      vio && vio.disconnect();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      vio = new IntersectionObserver(es => es.forEach(en => {
        const v = en.target;
        if (en.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}); } else v.pause();
      }), { rootMargin: '200px 0px' });
      $$('video[data-src]').forEach(v => vio.observe(v));
    } else html.classList.add('no-io');
    if ($('#intro')) playIntro(false); else { html.classList.remove('intro-on'); html.classList.add('is-ready'); }
  }

  return { mount, close, open };
}
