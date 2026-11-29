// "Otel tarihe açılsın" — kahvaltı salonu fotoğrafından taş tünele, tünelin sonunda Ayasofya.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, Group, PlaneGeometry, BufferGeometry, Float32BufferAttribute,
  MeshBasicMaterial, MeshLambertMaterial, CanvasTexture, Texture, SRGBColorSpace, RepeatWrapping, ClampToEdgeWrapping,
  LinearMipmapLinearFilter, LinearFilter, AmbientLight, PointLight, Sprite, SpriteMaterial, AdditiveBlending, FogExp2, Color,
  Points, PointsMaterial, Vector3, Shape, ShapeGeometry, CylinderGeometry, DoubleSide, ACESFilmicToneMapping, Vector2,
} from 'three';

// ---------- sabitler ----------
const W = 1.7;          // tünel yarı genişliği
const H0 = 1.5;         // kemer başlangıç yüksekliği
const EYE = 1.5;        // göz yüksekliği
const LEN = 30;         // tünel uzunluğu
const Z0 = 2.5;         // tünelin kamera arkasındaki başlangıcı
const ARC = 32;         // kemer segment sayısı

// tekrarlanabilir rastgele sayı
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// ---------- prosedürel taş dokusu ----------
function makeStone(size, o) {
  const r = rng(o.seed);
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  const hC = document.createElement('canvas'); hC.width = hC.height = size;
  const h = hC.getContext('2d');
  g.fillStyle = o.mortar; g.fillRect(0, 0, size, size);
  h.fillStyle = '#1a1a1a'; h.fillRect(0, 0, size, size);
  const m = o.gap;
  const rows = [];
  let y = 0;
  while (y < size) { let rh = o.rowMin + r() * (o.rowMax - o.rowMin); if (size - (y + rh) < o.rowMin) rh = size - y; rows.push([y, rh]); y += rh; }
  for (const [ry, rh] of rows) {
    const brick = o.bands && r() < o.bands;
    if (brick) { // ince tuğla sıraları (Bizans almaşık örgüsü)
      const n = Math.max(2, Math.round(rh / (o.rowMin * .32)));
      for (let b = 0; b < n; b++) {
        const by = ry + b * rh / n, bh = rh / n; let bx = -r() * 60;
        while (bx < size) { const bw = (o.wMin * .55) + r() * 20; const j = (r() - .5) * 26;
          g.fillStyle = `rgb(${132 + j | 0},${70 + j * .6 | 0},${48 + j * .4 | 0})`; g.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
          h.fillStyle = 'rgb(170,170,170)'; h.fillRect(bx + 3, by + 3, bw - 6, bh - 6); bx += bw; }
      }
      continue;
    }
    let x = -r() * o.wMax;
    while (x < size) {
      const w = o.wMin + r() * (o.wMax - o.wMin);
      for (const ox of [0, -size, size]) {
        const bx = x + ox; if (bx + w < 0 || bx > size) continue;
        const [cr, cg, cb] = o.base; const j = (r() - .5) * o.jit; const warm = (r() - .5) * 10;
        g.fillStyle = `rgb(${cr + j + warm | 0},${cg + j | 0},${cb + j - warm | 0})`;
        g.fillRect(bx + m / 2, ry + m / 2, w - m, rh - m);
        // kenar karartması (eski taş)
        for (let k = 0; k < 5; k++) { g.strokeStyle = `rgba(20,12,6,${.10 - k * .018})`; g.lineWidth = 2; g.strokeRect(bx + m / 2 + k * 2, ry + m / 2 + k * 2, w - m - k * 4, rh - m - k * 4); }
        // yükseklik: yuvarlatılmış blok
        const hv = 150 + r() * 70;
        for (let k = 0; k < 6; k++) { const v = hv * (0.55 + k * .09) | 0; h.fillStyle = `rgb(${v},${v},${v})`; h.fillRect(bx + m / 2 + k * 1.6, ry + m / 2 + k * 1.6, w - m - k * 3.2, rh - m - k * 3.2); }
      }
      x += w;
    }
  }
  // gözenek ve leke
  const N = size * size / 45;
  for (let i = 0; i < N; i++) {
    const px = r() * size, py = r() * size, s = 1 + r() * 2.4, a = r() * .16;
    g.fillStyle = r() < .5 ? `rgba(30,18,10,${a})` : `rgba(255,236,210,${a * .6})`; g.fillRect(px, py, s, s);
    h.fillStyle = `rgba(0,0,0,${a * 1.4})`; h.fillRect(px, py, s, s);
  }
  for (let i = 0; i < 26; i++) { // büyük lekeler
    const px = r() * size, py = r() * size, rad = 30 + r() * 120;
    const gr = g.createRadialGradient(px, py, 0, px, py, rad); gr.addColorStop(0, `rgba(40,25,12,${.05 + r() * .09})`); gr.addColorStop(1, 'rgba(40,25,12,0)');
    g.fillStyle = gr; g.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  }
  // normal haritası
  const hd = h.getImageData(0, 0, size, size).data;
  const nC = document.createElement('canvas'); nC.width = nC.height = size;
  const nx = nC.getContext('2d'); const nd = nx.createImageData(size, size); const out = nd.data;
  const k = o.strength;
  for (let yy = 0; yy < size; yy++) {
    const ym = ((yy - 1 + size) % size) * size, yp = ((yy + 1) % size) * size, y0 = yy * size;
    for (let xx = 0; xx < size; xx++) {
      const xm = (xx - 1 + size) % size, xp = (xx + 1) % size;
      const dx = (hd[(y0 + xp) * 4] - hd[(y0 + xm) * 4]) / 255 * k;
      const dy = (hd[(yp + xx) * 4] - hd[(ym + xx) * 4]) / 255 * k;
      const l = Math.hypot(dx, dy, 1); const i = (y0 + xx) * 4;
      out[i] = (-dx / l * .5 + .5) * 255; out[i + 1] = (dy / l * .5 + .5) * 255; out[i + 2] = (1 / l * .5 + .5) * 255; out[i + 3] = 255;
    }
  }
  nx.putImageData(nd, 0, 0);
  return { map: c, normal: nC };
}

function tex(canvasOrImg, renderer, { srgb = true, repeat = true } = {}) {
  const t = canvasOrImg instanceof HTMLCanvasElement ? new CanvasTexture(canvasOrImg) : new Texture(canvasOrImg);
  if (srgb) t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = repeat ? RepeatWrapping : ClampToEdgeWrapping;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

// ---------- tünel kesiti ----------
function profile(inset = 0) {
  const w = W - inset, R = W - inset, pts = [];
  pts.push([-w, 0, 1, 0]);
  for (let i = 0; i <= ARC; i++) {
    const a = Math.PI - (i / ARC) * Math.PI;
    const x = Math.cos(a) * R, y = H0 + Math.sin(a) * R;
    pts.push([x, y, -Math.cos(a), -Math.sin(a)]);
  }
  pts.push([w, 0, -1, 0]);
  // sol duvar normalini düzelt
  pts[1][2] = 1; pts[1][3] = 0; pts[pts.length - 2][2] = -1; pts[pts.length - 2][3] = 0;
  return pts;
}

// Üçgen ekleyici: istenen normale göre sarım yönünü kendisi düzeltir
function builder() {
  const pos = [], nor = [], uv = [];
  const A = new Vector3(), B = new Vector3(), C = new Vector3();
  return {
    tri(a, b, c, na, nb, nc, ua, ub, uc) {
      A.set(...b).sub(new Vector3(...a)); B.set(...c).sub(new Vector3(...a)); C.crossVectors(A, B);
      const want = new Vector3(na[0] + nb[0] + nc[0], na[1] + nb[1] + nc[1], na[2] + nb[2] + nc[2]);
      if (C.dot(want) < 0) { [b, c] = [c, b]; [nb, nc] = [nc, nb]; [ub, uc] = [uc, ub]; }
      pos.push(...a, ...b, ...c); nor.push(...na, ...nb, ...nc); uv.push(...ua, ...ub, ...uc);
    },
    quad(a, b, c, d, na, nb, nc, nd, ua, ub, uc, ud) { this.tri(a, b, c, na, nb, nc, ua, ub, uc); this.tri(a, c, d, na, nc, nd, ua, uc, ud); },
    geo() { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); return g; },
  };
}

function tunnelGeometry() {
  const p = profile(); const b = builder(); const T = 2.2;
  let s = 0; const S = [0];
  for (let i = 1; i < p.length; i++) { s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); S.push(s); }
  const z0 = Z0, z1 = -LEN;
  for (let i = 0; i < p.length - 1; i++) {
    const [x0, y0, nx0, ny0] = p[i], [x1, y1, nx1, ny1] = p[i + 1];
    const n0 = [nx0, ny0, 0], n1 = [nx1, ny1, 0];
    b.quad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], n0, n1, n1, n0,
      [S[i] / T, z0 / T], [S[i + 1] / T, z0 / T], [S[i + 1] / T, z1 / T], [S[i] / T, z1 / T]);
  }
  return b.geo();
}

function ribGeometry(zc, depth = .42, inset = .16) {
  const p = profile(), q = profile(inset), b = builder(); const T = 1.1;
  const zf = zc + depth / 2, zb = zc - depth / 2;
  let s = 0;
  for (let i = 0; i < p.length - 1; i++) {
    const ds = Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]);
    const [qx0, qy0, nx0, ny0] = q[i], [qx1, qy1, nx1, ny1] = q[i + 1];
    const n0 = [nx0, ny0, 0], n1 = [nx1, ny1, 0];
    b.quad([qx0, qy0, zf], [qx1, qy1, zf], [qx1, qy1, zb], [qx0, qy0, zb], n0, n1, n1, n0, [s / T, 0], [(s + ds) / T, 0], [(s + ds) / T, depth / T], [s / T, depth / T]);
    const [px0, py0] = p[i], [px1, py1] = p[i + 1];
    for (const [z, nz] of [[zf, 1], [zb, -1]]) {
      const n = [0, 0, nz];
      b.quad([px0, py0, z], [px1, py1, z], [qx1, qy1, z], [qx0, qy0, z], n, n, n, n, [s / T, .4], [(s + ds) / T, .4], [(s + ds) / T, .4 + inset / T], [s / T, .4 + inset / T]);
    }
    s += ds;
  }
  return b.geo();
}

function archShape(inset = 0) {
  const sh = new Shape(); const pts = profile(inset);
  sh.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
  sh.closePath();
  return sh;
}

function flameTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 88, 2, 32, 76, 52);
  gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(.18, 'rgba(255,210,120,.95)'); gr.addColorStop(.45, 'rgba(240,120,40,.55)'); gr.addColorStop(1, 'rgba(200,60,10,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(56, 52, 58, 96, 32, 124); g.bezierCurveTo(6, 96, 8, 52, 32, 4); g.fill();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
function glowTexture(inner = 'rgba(255,190,110,.55)') {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(1, 'rgba(255,150,60,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

function loadImage(src) {
  return new Promise((res, rej) => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

const ease = {
  io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  inC: t => t * t * t,
  sine: t => -(Math.cos(Math.PI * t) - 1) / 2,
};
const clamp01 = v => Math.max(0, Math.min(1, v));
const seg = (t, a, b) => clamp01((t - a) / (b - a));

// ---------- ana ----------
export async function run({ container, startSrc, endSrc, onPhase = () => {}, onDone = () => {} }) {
  const [startImg, endImg] = await Promise.all([loadImage(startSrc), loadImage(endSrc)]);
  const canvas = document.createElement('canvas');
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  if (!renderer.getContext()) throw new Error('webgl');
  const DPR_MAX = Math.min(window.devicePixelRatio || 1, 2);
  let dpr = DPR_MAX; renderer.setPixelRatio(dpr);
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;
  container.appendChild(canvas);

  const scene = new Scene();
  scene.background = new Color(0x070504);
  scene.fog = new FogExp2(0x0c0705, 0.052);
  const camera = new PerspectiveCamera(60, 1, 0.03, 80);

  // dokular
  const small = Math.min(innerWidth, innerHeight) < 500;
  const wallT = makeStone(small ? 512 : 1024, { seed: 7, base: [146, 132, 112], jit: 40, mortar: '#4a3d31', gap: 7, bands: .28, rowMin: small ? 46 : 92, rowMax: small ? 70 : 140, wMin: small ? 80 : 160, wMax: small ? 160 : 320, strength: 5 });
  const floorT = makeStone(512, { seed: 21, base: [104, 90, 76], jit: 26, mortar: '#211812', gap: 6, rowMin: 110, rowMax: 170, wMin: 140, wMax: 240, strength: 4 });
  const wallMat = new MeshLambertMaterial({ map: tex(wallT.map, renderer), normalMap: tex(wallT.normal, renderer, { srgb: false }), normalScale: new Vector2(1.1, 1.1), side: DoubleSide });
  const floorMat = new MeshLambertMaterial({ map: tex(floorT.map, renderer), normalMap: tex(floorT.normal, renderer, { srgb: false }), side: DoubleSide });
  floorMat.map.repeat.set(1.4, 13); floorMat.normalMap.repeat.set(1.4, 13);

  scene.add(new Mesh(tunnelGeometry(), wallMat));
  const floor = new Mesh(new PlaneGeometry(2 * W, LEN + Z0), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.002, (Z0 - LEN) / 2); scene.add(floor);
  for (let z = -1.2; z > -LEN + 1; z -= 3.6) scene.add(new Mesh(ribGeometry(z), wallMat));
  scene.add(new Mesh(ribGeometry(-LEN + .25, .5, .26), wallMat));

  // Ayasofya kapısı
  const endTex = tex(endImg, renderer, { repeat: false });
  const portalGeo = new ShapeGeometry(archShape(0.2), 48);
  { // UV: kemer kutusuna "cover" yerleşim
    const bw = 2 * (W - .2), bh = H0 + W - .2, ia = endImg.width / endImg.height, ba = bw / bh;
    let su = 1, sv = 1; if (ia > ba) su = ba / ia; else sv = ia / ba;
    const p = portalGeo.attributes.position, uv = portalGeo.attributes.uv;
    for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + bw / 2) / bw, v = p.getY(i) / bh; uv.setXY(i, .5 + (u - .5) * su, .5 + (v - .5) * sv * .96 + .02); }
  }
  const portalMat = new MeshBasicMaterial({ map: endTex, fog: false, toneMapped: false, color: new Color(0.55, 0.55, 0.6) });
  const portal = new Mesh(portalGeo, portalMat); portal.position.z = -LEN + .05; scene.add(portal);
  const dusk = new PointLight(0x8aa0ff, 0, 9, 2); dusk.position.set(0, 2.2, -LEN + 1.5); scene.add(dusk);

  // meşaleler
  scene.add(new AmbientLight(0x3a2618, 0.55));
  const flameTex = flameTexture(), glowTex = glowTexture();
  const ironMat = new MeshLambertMaterial({ color: 0x1b1410 });
  const torches = [];
  for (let k = 0, z = -2.6; z > -LEN + 2; z -= 3.6, k++) {
    const side = k % 2 ? 1 : -1, x = side * (W - .05);
    const g = new Group(); g.position.set(x, 1.85, z);
    const arm = new Mesh(new CylinderGeometry(.025, .025, .34, 8), ironMat); arm.rotation.z = side * Math.PI / 2.6; arm.position.x = -side * .12; g.add(arm);
    const cup = new Mesh(new CylinderGeometry(.075, .035, .12, 10, 1, true), ironMat); cup.position.set(-side * .24, .14, 0); g.add(cup);
    const flame = new Sprite(new SpriteMaterial({ map: flameTex, blending: AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    flame.scale.set(.2, .38, 1); flame.position.set(-side * .24, .36, 0); g.add(flame);
    const glow = new Sprite(new SpriteMaterial({ map: glowTex, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: .55 }));
    glow.scale.set(1.7, 1.7, 1); glow.position.set(-side * .2, .3, 0); g.add(glow);
    const light = new PointLight(0xffa860, 7, 7.5, 2); light.position.set(-side * .45, .35, 0); g.add(light);
    scene.add(g);
    torches.push({ flame, glow, light, seed: k * 13.37, base: 7 });
  }

  // toz
  const dustN = 220, dp = new Float32Array(dustN * 3); const rr = rng(5);
  for (let i = 0; i < dustN; i++) { dp[i * 3] = (rr() - .5) * 2 * W * .9; dp[i * 3 + 1] = .2 + rr() * 2.8; dp[i * 3 + 2] = -rr() * LEN; }
  const dustGeo = new BufferGeometry(); dustGeo.setAttribute('position', new Float32BufferAttribute(dp, 3));
  const dust = new Points(dustGeo, new PointsMaterial({ size: .025, color: 0xffd8a8, transparent: true, opacity: .55, blending: AdditiveBlending, depthWrite: false, map: glowTexture('rgba(255,230,190,1)') }));
  scene.add(dust);

  // fotoğraf duvarı (taş bloklara bölünmüş)
  const startTex = tex(startImg, renderer, { repeat: false });
  const wall = new Group(); scene.add(wall);
  const D = 1.15; // kamera-duvar mesafesi
  let tiles = [], seams = null;

  function buildWall() {
    wall.clear(); tiles = [];
    const vh = 2 * D * Math.tan(camera.fov * Math.PI / 360), vw = vh * camera.aspect;
    const ia = startImg.width / startImg.height, va = vw / vh;
    let su = 1, sv = 1; if (va > ia) sv = ia / va; else su = va / ia;
    const rows = camera.aspect < 1 ? 9 : 6, th = vh / rows, tw = th * (camera.aspect < 1 ? 1.7 : 2.1);
    const rnd = rng(11);
    const lines = [];
    for (let r = 0; r < rows; r++) {
      const y0 = -vh / 2 + r * th, off = (r % 2) * tw * .5 + rnd() * tw * .2;
      for (let x = -vw / 2 - off; x < vw / 2; x += tw) {
        const x0 = Math.max(x, -vw / 2), x1 = Math.min(x + tw, vw / 2); if (x1 - x0 < .002) continue;
        const geo = new PlaneGeometry(x1 - x0, th);
        const uv = geo.attributes.uv;
        const U = xx => .5 + ((xx + vw / 2) / vw - .5) * su, V = yy => .5 + ((yy + vh / 2) / vh - .5) * sv;
        // PlaneGeometry uv sırası: (0,1) (1,1) (0,0) (1,0)
        uv.setXY(0, U(x0), V(y0 + th)); uv.setXY(1, U(x1), V(y0 + th)); uv.setXY(2, U(x0), V(y0)); uv.setXY(3, U(x1), V(y0));
        const mat = new MeshBasicMaterial({ map: startTex, transparent: true, fog: false, toneMapped: false });
        const m = new Mesh(geo, mat);
        const cx = (x0 + x1) / 2, cy = y0 + th / 2;
        m.position.set(cx, EYE + cy, 0);
        const d = Math.hypot(cx / (vw / 2), cy / (vh / 2)) / Math.SQRT2;
        tiles.push({ m, home: m.position.clone(), delay: .05 + d * .55 + rnd() * .12, dir: new Vector3(cx || .01, cy, 0).normalize(), spin: new Vector3(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(2.4), push: .5 + rnd() * .6 });
        wall.add(m);
        lines.push([x0, y0, x1, y0 + th]);
      }
    }
    // ışıklı derz çizgileri
    const c = document.createElement('canvas'); const S = 1024; c.width = S; c.height = Math.round(S / camera.aspect);
    const g = c.getContext('2d'); g.strokeStyle = 'rgba(255,170,80,1)'; g.lineWidth = 3; g.shadowColor = 'rgba(255,140,40,1)'; g.shadowBlur = 18;
    const sx = S / vw, sy = c.height / vh;
    for (const [a, b, e, f] of lines) g.strokeRect((a + vw / 2) * sx, (vh / 2 - f) * sy, (e - a) * sx, (f - b) * sy);
    const st = new CanvasTexture(c); st.colorSpace = SRGBColorSpace;
    seams = new Mesh(new PlaneGeometry(vw, vh), new MeshBasicMaterial({ map: st, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }));
    seams.position.set(0, EYE, .004); wall.add(seams);
  }

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = camera.aspect < 1 ? 74 : 58; camera.updateProjectionMatrix();
    if (!started) buildWall();
  }
  let started = false;
  resize();
  addEventListener('resize', resize);
  camera.position.set(0, EYE, D); camera.lookAt(0, EYE, 0);
  renderer.compile(scene, camera);
  renderer.render(scene, camera);

  // ---------- zaman çizelgesi ----------
  const T_OPEN = 1.05, T_WALK0 = 1.55, T_WALK1 = 8.0, T_END = 8.5;
  const zStart = D;
  const portalZ = -LEN + .05, bw = 2 * (W - .2), bh = H0 + W - .2, ia = endImg.width / endImg.height, ba = bw / bh;
  const tanH = Math.tan(camera.fov * Math.PI / 360), va = camera.aspect;
  let dEnd;
  if (va < ia) { const su = ia > ba ? ba / ia : 1; const fw = va / ia; dEnd = (fw * bw / su) / (2 * tanH * va); }
  else { const sv = ia > ba ? 1 : ia / ba; const fh = ia / va; dEnd = (fh * bh * sv * .96) / (2 * tanH); }
  dEnd = Math.max(1.3, Math.min(dEnd, 6));
  const zEnd = portalZ + dEnd;
  let t0 = 0, raf = 0, phase = 0, frames = 0, slow = 0, last = 0, stopped = false, doneCalled = false;
  const P = new Vector3();

  const finish = () => { if (doneCalled) return; doneCalled = true; onDone(); };

  function frame(now) {
    if (stopped) return;
    if (!t0) { t0 = now; last = now; }
    const t = (now - t0) / 1000, dt = Math.min(.05, (now - last) / 1000); last = now;

    // uyarlanabilir çözünürlük
    frames++; if (frames > 10 && dt > .028) slow++;
    if (frames === 50 && slow > 22 && dpr > 1.2) { dpr = Math.max(1, dpr * .7); renderer.setPixelRatio(dpr); resize(); }

    // derzler ve duvarın açılması
    seams.material.opacity = seg(t, .25, T_OPEN) * (1 - seg(t, T_OPEN + .15, T_OPEN + .7));
    for (const tl of tiles) {
      const p = ease.inC(seg(t, T_OPEN + tl.delay, T_OPEN + tl.delay + 1.0));
      if (p <= 0) continue;
      tl.m.position.copy(tl.home).addScaledVector(tl.dir, p * 2.6);
      tl.m.position.z = tl.home.z + p * tl.push * 1.3;
      tl.m.rotation.set(tl.spin.x * p, tl.spin.y * p, tl.spin.z * p);
      tl.m.material.opacity = 1 - seg(p, .55, 1);
      tl.m.visible = p < 1;
    }
    if (phase === 0 && t > T_OPEN + .5) { phase = 1; onPhase('c2'); }

    // yürüyüş
    const w = ease.io(seg(t, T_WALK0, T_WALK1));
    const z = zStart + (zEnd - zStart) * w;
    const walked = zStart - z;
    const bob = Math.sin(walked * Math.PI * 2 / .78) * .022 * (w > 0 && w < 1 ? 1 : 0);
    camera.position.set(Math.sin(walked * Math.PI / .78) * .014, EYE + bob, z);
    P.set(0, EYE + .04 + Math.sin(walked * .35) * .05, z - 8); camera.lookAt(P);
    camera.rotation.z += Math.sin(walked * Math.PI / .78) * .003;
    if (phase === 1 && w > .62) { phase = 2; onPhase('c3'); }

    // meşale titremesi
    const s = now / 1000;
    for (const tc of torches) {
      const n = .78 + .12 * Math.sin(s * 9.1 + tc.seed) + .07 * Math.sin(s * 23.7 + tc.seed * 2) + .05 * Math.sin(s * 3.3 + tc.seed);
      tc.light.intensity = tc.base * n; tc.flame.scale.set(.19 + .02 * n, .34 + .08 * n, 1); tc.flame.material.opacity = .85 + .15 * n; tc.glow.material.opacity = .42 * n;
    }
    // toz süzülmesi
    dust.rotation.y = Math.sin(s * .05) * .02; dust.position.y = Math.sin(s * .3) * .05;

    // çıkışa yaklaşırken alacakaranlık ışığı
    const near = seg(w, .55, 1);
    dusk.intensity = near * 9;
    portalMat.color.setScalar(.55 + near * .5);
    renderer.toneMappingExposure = 1.05 + seg(t, T_WALK1 - .6, T_END) * 1.4;
    scene.fog.density = .052 - near * .03;

    renderer.render(scene, camera);
    if (t >= T_WALK1 - .1) finish();
    if (t < T_END + 1.1) raf = requestAnimationFrame(frame); else cleanup();
  }

  function cleanup() {
    stopped = true; cancelAnimationFrame(raf); removeEventListener('resize', resize);
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.map && m.map.dispose(); m.normalMap && m.normalMap.dispose(); m.dispose(); }); } });
    renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  }

  return {
    start() { started = true; raf = requestAnimationFrame(frame); },
    stop() { if (!stopped) cleanup(); },
  };
}
