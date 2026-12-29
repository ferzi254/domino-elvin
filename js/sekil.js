/* Şəkildən söz oxutma (Tesseract, Azərbaycan dili). Mühərrik ilk dəfə internetdən yüklənir, sonra yaddaşda qalır.
   Yol: hərfləri tap → maillik və hərf boyu → kəs, düzəlt, böyüt → kölgəni və fonu sil → oxu → şübhəlidirsə bir də oxu → lüğətlə yoxla. */
(function (g) {
  const UNVAN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  // Oxunuş: hərf boyu (piksel) və səhifə rejimi. 1-ci: səpələnmiş yazı; 2-ci: bütöv blok — yalnız yazının KECID-dən azı əmin oxunanda
  const BIR = [22, '11'], IKI = [26, '6'], KECID = 0.94;
  let yukleme = null, isci = null, isciDil = '', xeber = () => {};

  const skript = () => yukleme || (yukleme = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = UNVAN; s.crossOrigin = 'anonymous'; s.onload = ok;
    s.onerror = () => { yukleme = null; s.remove(); no(new Error('internet')); };
    document.head.append(s);
  }));

  const orta = (x) => [...x].sort((a, b) => a - b)[x.length >> 1] || 0;

  /* ---------- Şəklin hazırlanması ---------- */
  function boz(w, h, cek) {
    const k = document.createElement('canvas'); k.width = w; k.height = h;
    const c = k.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; cek(c);
    const im = c.getImageData(0, 0, w, h), d = im.data, v = new Uint8Array(w * h);
    for (let i = 0, j = 0; j < v.length; i += 4, j++) v[j] = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
    return { k, c, im, v };
  }
  function yumsalt(v, w, h) { // 1-2-1 süzgəci: xırda küyü götürür
    const t = new Uint8Array(v.length), o = new Uint8Array(v.length);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) t[i] = (v[x ? i - 1 : i] + 2 * v[i] + v[x < w - 1 ? i + 1 : i] + 2) >> 2;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) o[i] = (t[y ? i - w : i] + 2 * t[i] + t[y < h - 1 ? i + w : i] + 2) >> 2;
    return o;
  }

  /* Hər xananın fonu (ətrafın medianı) çıxılır: kölgə itir, tünd fonda açıq yazı da eyni cür görünür. 0 = fon, 255 = yazı */
  function murekkeb(v, w, h, xana) {
    const nx = Math.ceil(w / xana), ny = Math.ceil(h / xana), H = new Uint16Array(nx * ny * 64);
    for (let y = 0, i = 0; y < h; y++) { const cy = (y / xana | 0) * nx; for (let x = 0; x < w; x++, i++) H[(cy + (x / xana | 0)) * 64 + (v[i] >> 2)]++; }
    const fon = new Float32Array(nx * ny), guc = new Float32Array(nx * ny), ses = new Float32Array(nx * ny), hc = new Uint32Array(64), hf = new Uint32Array(64);
    for (let cy = 0, i = 0; cy < ny; cy++) for (let cx = 0; cx < nx; cx++, i++) {
      hc.fill(0); hf.fill(0); let n = 0;
      for (let b = Math.max(0, cy - 1); b <= Math.min(ny - 1, cy + 1); b++) for (let a = Math.max(0, cx - 1); a <= Math.min(nx - 1, cx + 1); a++) for (let q = 0, j = (b * nx + a) * 64; q < 64; q++) { hc[q] += H[j + q]; n += H[j + q]; }
      let m = 0, t = 0; while (m < 63 && (t += hc[m]) < n / 2) m++;
      fon[i] = m * 4 + 4 - 4 * Math.min(1, (t - n / 2) / Math.max(1, hc[m]));
      for (let q = 0; q < 64; q++) hf[Math.abs(q - m)] += hc[q];
      let s = 0; for (t = 0; s < 63 && (t += hf[s]) < n * 0.6;) s++;
      ses[i] = (s + (n * 0.6 - (t - hf[s])) / Math.max(1, hf[s])) * 4;
      let p = 63; for (t = 0; p > 0 && (t += hf[p]) < n * 0.015;) p--;
      guc[i] = p * 4;
    }
    const kuy = Math.max(3, orta(ses)), umumi = [...guc].sort((a, b) => a - b)[Math.floor(guc.length * 0.9)];
    for (let i = 0; i < guc.length; i++) guc[i] = Math.max(guc[i], umumi * 0.22, kuy * 5, 14); // boş xanada küy yazıya çevrilməsin
    const o = new Uint8Array(w * h), sag = nx > 1 ? 1 : 0, as = ny > 1 ? nx : 0;
    const yer = (x, n) => { const u = Math.max(0, Math.min(n - 1, (x + 0.5) / xana - 0.5)), i = Math.max(0, Math.min(n - 2, u | 0)); return [i, n > 1 ? u - i : 0]; };
    const X = Array.from({ length: w }, (_, x) => yer(x, nx)), ix = Int32Array.from(X, (a) => a[0]), ip = Float32Array.from(X, (a) => a[1]);
    for (let y = 0, i = 0; y < h; y++) {
      const [r, q] = yer(y, ny);
      for (let x = 0; x < w; x++, i++) {
        const a = r * nx + ix[x], p = ip[x], k1 = (1 - p) * (1 - q), k2 = p * (1 - q), k3 = (1 - p) * q, k4 = p * q;
        const f = fon[a] * k1 + fon[a + sag] * k2 + fon[a + as] * k3 + fon[a + as + sag] * k4;
        const s = guc[a] * k1 + guc[a + sag] * k2 + guc[a + as] * k3 + guc[a + as + sag] * k4;
        const alt = Math.min(kuy * 2, s * 0.4), z = (Math.abs(v[i] - f) - alt) / (s * 0.8 - alt);
        o[i] = z <= 0 ? 0 : z >= 1 ? 255 : z * 255;
      }
    }
    return o;
  }

  /* Bir-birinə toxunan piksellərdən hissələr (təxminən hərflər). et: piksel → hissənin nömrəsi */
  function hisseler(m, w, h, hedd) {
    const et = new Int32Array(w * h), ata = [0], C = [];
    const tap = (a) => { while (ata[a] !== a) a = ata[a] = ata[ata[a]]; return a; };
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      if (m[i] < hedd) continue;
      let e = x ? et[i - 1] : 0;
      if (y) for (let d = x ? -1 : 0; d <= (x < w - 1 ? 1 : 0); d++) {
        const q = et[i - w + d]; if (!q || q === e) continue;
        if (!e) e = q; else { const a = tap(e), b = tap(q); if (a !== b) ata[Math.max(a, b)] = Math.min(a, b); }
      }
      if (!e) { e = ata.length; ata.push(e); }
      et[i] = e;
    }
    const no = new Int32Array(ata.length);
    for (let e = 1; e < ata.length; e++) { const k = tap(e); if (!no[k]) no[k] = C.push({ x0: w, y0: h, x1: 0, y1: 0, n: 0, no: C.length + 1 }); no[e] = no[k]; }
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (et[i]) {
      const c = C[(et[i] = no[et[i]]) - 1]; c.n++;
      if (x < c.x0) c.x0 = x; if (x > c.x1) c.x1 = x; if (y < c.y0) c.y0 = y; if (y > c.y1) c.y1 = y;
    }
    for (const c of C) { c.w = c.x1 - c.x0 + 1; c.h = c.y1 - c.y0 + 1; }
    return { C, et };
  }

  // Hərfə oxşayanlar: yanında oxşar boylu qonşusu olan hissələr (yan: şəkil 90° çevrilibsə, qonşu üst-altdadır)
  function herfler(C, h, yan) {
    const [X0, X1, Y0, Y1, E, B] = yan ? ['y0', 'y1', 'x0', 'x1', 'h', 'w'] : ['x0', 'x1', 'y0', 'y1', 'w', 'h'];
    let a = C.filter((c) => c[B] >= 6 && c[B] < h * 0.8 && c[E] >= 2 && c[E] < c[B] * 12 && c.n >= 12 && c.n > c.w * c.h * 0.08 && !(c[E] > 3 * c[B] && c.n > c.w * c.h * 0.75));
    if (a.length > 5000) a = a.sort((p, q) => q.n - p.n).slice(0, 5000);
    a.sort((p, q) => p[X0] - q[X0]);
    const enBoy = Math.max(0, ...a.map((c) => c[B])), qonsulu = new Set();
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
      const p = a[i], q = a[j], u = Math.max(p[B], q[B]), k = Math.min(p[B], q[B]), ara = q[X0] - p[X1];
      if (ara > enBoy * 1.1) break;
      if (ara <= u * 1.1 && ara > -k * 0.5 && k >= u * 0.4 && Math.min(p[Y1], q[Y1]) - Math.max(p[Y0], q[Y0]) > 0.4 * k) qonsulu.add(p).add(q);
    }
    // hərfləri bitişmiş (bulanıq) sözlər qonşusuz da sayılır
    const L = a.filter((c) => qonsulu.has(c)), enli = a.filter((c) => !qonsulu.has(c) && c[E] > c[B] * 1.3 && c.n < c.w * c.h * 0.85), b = orta(L.map((c) => c[B]));
    return L.length < 4 ? [...L, ...enli] : [...L, ...enli.filter((c) => c[B] > b * 0.6 && c[B] < b * 3)];
  }

  // Sətirlərin mailliyi (dərəcə): sətir profili ən kəskin olan bucaq
  function meyl(et, C, w, h, L) {
    const sec = new Uint8Array(C.length + 1), X = [], Y = [], ad = Math.max(1, Math.ceil(L.reduce((a, c) => a + c.n, 0) / 50000));
    for (const c of L) sec[c.no] = 1;
    for (let i = 0, n = 0; i < et.length; i++) if (sec[et[i]] && ++n % ad === 0) { X.push(i % w); Y.push(i / w | 0); }
    const u = Math.ceil(Math.hypot(w, h)), P = new Uint32Array(2 * u + 2);
    const xal = (a) => {
      P.fill(0); const s = Math.sin(a * Math.PI / 180), c = Math.cos(a * Math.PI / 180); let t = 0;
      for (let i = 0; i < X.length; i++) P[(Y[i] * c - X[i] * s + u) | 0]++;
      for (let i = 1; i < P.length; i++) { const d = P[i] - P[i - 1]; t += d * d; }
      return t;
    };
    let b = 0, bx = xal(0) * 1.03;
    const yoxla = (a) => { const x = xal(a); if (x > bx) { bx = x; b = a; } };
    for (let a = -15; a <= 15; a += 0.5) yoxla(a);
    const m = b; for (let a = m - 0.4; a < m + 0.45; a += 0.1) yoxla(a);
    return Math.abs(b) < 0.25 ? 0 : b;
  }

  // Dəftər xətləri: uzun və nazik üfüqi zolaqlar silinir, hərfin üstündən keçən yer qalır
  function xettSil(o, w, h, hb) {
    const uzun = hb * 5, qalin = Math.max(3, Math.round(hb * 0.3)), xett = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0, bas = -1, bos = 0; x <= w; x++) {
      if (x < w && o[y * w + x] >= 50) { if (bas < 0) bas = x; bos = 0; } else if (bas >= 0 && (++bos > 2 || x === w)) { if (x - bas > uzun) xett.fill(1, y * w + bas, y * w + x); bas = -1; }
    }
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (xett[y * w + x]) {
      let a = y, b = y; while (a > 0 && o[(a - 1) * w + x] >= 40) a--; while (b < h - 1 && o[(b + 1) * w + x] >= 40) b++;
      if (b - a < qalin) for (let j = a; j <= b; j++) o[j * w + x] = 0;
      y = b;
    }
  }

  function analiz(b, uzunluq) {
    const m = Math.min(2, uzunluq / Math.max(b.width, b.height)), w = Math.max(1, Math.round(b.width * m)), h = Math.max(1, Math.round(b.height * m));
    const { v } = boz(w, h, (c) => c.drawImage(b, 0, 0, w, h));
    const { C, et } = hisseler(murekkeb(yumsalt(v, w, h), w, h, 25), w, h, 110);
    return { m, w, h, et, C, L: herfler(C, h, false), D: herfler(C, w, true), fon: orta(v.filter((_, i) => i % 97 === 0)) };
  }

  /* Şəkli öyrənir və istənilən hərf boyunda təmiz ağ-qara kətan verən funksiya qaytarır */
  function hazirla(b) {
    let a = analiz(b, 1600);
    // çox iri yazı: kiçildilmiş şəkildə daha düzgün görünür
    if (a.L.length < 12 || orta(a.L.map((c) => c.h)) > 70) { const k = analiz(b, 480), en = (z) => z.L.reduce((s, c) => s + c.w, 0) / z.w; if (k.L.length >= 2 && en(k) > en(a)) a = k; }
    const { m, w, h, et, C, L, fon } = a, varmi = L.length >= 2;
    const boy = varmi ? orta(L.map((c) => c.h)) / m : 0, aci = L.length >= 4 ? meyl(et, C, w, h, L) : 0;
    return { boy, aci, n: L.length, yan: a.D.length > 8 && a.D.length > L.length * 1.6, cek(hedef, donme = 0) {
      const r = (aci + donme) * Math.PI / 180, s = Math.sin(r), c = Math.cos(r), pay = boy * 2;
      const kunc = (varmi ? L.map((l) => [l.x0 / m, l.y0 / m, l.x1 / m, l.y1 / m]) : [[0, 0, b.width, b.height]]).flatMap(([p, q, t, u]) => [[p, q], [t, q], [p, u], [t, u]]);
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const [p, q] of kunc) { const x = p * c + q * s, y = q * c - p * s; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      x0 -= pay; y0 -= pay; x1 += pay; y1 += pay;
      const olc = Math.min(Math.max(0.1, Math.min(4, boy ? hedef / boy : 1800 / Math.max(b.width, b.height))), Math.sqrt(6e6 / ((x1 - x0) * (y1 - y0))));
      const W = Math.max(16, Math.round((x1 - x0) * olc)), H = Math.max(16, Math.round((y1 - y0) * olc)), hb = boy * olc || hedef;
      const q = boz(W, H, (k) => { k.fillStyle = `rgb(${fon},${fon},${fon})`; k.fillRect(0, 0, W, H); k.setTransform(olc * c, -olc * s, olc * s, olc * c, -x0 * olc, -y0 * olc); k.drawImage(b, 0, 0); });
      const o = murekkeb(yumsalt(q.v, W, H), W, H, Math.max(16, Math.round(hb * 1.6)));
      let ink = [];
      if (boy) {
        xettSil(o, W, H, hb);
        const z = hisseler(o, W, H, 70), qalan = new Uint8Array(z.C.length + 1);
        const p = z.C.filter((c) => c.h <= hb * 5 && c.w <= hb * 14 && c.n >= hb * hb * 0.012); // çərçivə, vərəq kənarı, toz düşür
        ink = herfler(p, H, false);
        // hərflər və onların yanındakı nöqtə-quyruqlar qalır, qalan hər şey ağardılır
        for (const c of p) if (ink.length < 3 || ink.some((l) => l === c || (c.x0 < l.x1 + hb && c.x1 > l.x0 - hb && c.y0 < l.y1 + hb * 0.8 && c.y1 > l.y0 - hb * 0.8))) qalan[c.no] = 1;
        const yer = new Uint8Array(o.length);
        for (let i = 0; i < o.length; i++) if (qalan[z.et[i]]) for (let d = -2; d <= 2; d++) { yer[i + d] = 1; yer[i + d * W] = 1; }
        for (let i = 0; i < o.length; i++) if (!yer[i] || (z.et[i] && !qalan[z.et[i]])) o[i] = 0;
      }
      const d = q.im.data; for (let i = 0, j = 0; j < o.length; i += 4, j++) { d[i] = d[i + 1] = d[i + 2] = 255 - o[j]; d[i + 3] = 255; }
      q.c.putImageData(q.im, 0, 0);
      return { k: q.k, hb, olc, ink };
    } };
  }

  /* ---------- Lüğət ---------- */
  let LUG = null;
  function luget() {
    if (LUG) return LUG;
    const S = g.SOZLER || {}, hamisi = new Set(), sadeler = new Map();
    const gez = (x) => { if (typeof x === 'string') g.KOK.parcala(x).forEach((p) => { if (p.length > 1) hamisi.add(p); }); else if (Array.isArray(x)) x.forEach(gez); };
    (S.KATEQORIYALAR || []).forEach((k) => gez(k.sozler)); gez(S.UMUMI); Object.values(S.SINEMA || {}).forEach(gez);
    for (const p of hamisi) { const s = g.KOK.sade(p); sadeler.set(s, sadeler.has(s) ? '' : p); } // '' = birqiymətli deyil
    return (LUG = { hamisi, sadeler, siyahi: [...hamisi].filter((p) => p.length >= 5) });
  }
  // Mühərrikin tez-tez qarışdırdığı hərflər ucuz sayılır
  const OXSAR = new Set('yq qy nv vn yv vy uv vu mn nm iı ıi əe eə əa aə oö öo uü üu sş şs cç çc gğ ğg gq qg lı ıl li il tl lt ft tf rv vr zx xz ui iu hb bh kh hk bv vb'.split(' '));
  function ferq(a, b, hedd) {
    if (Math.abs(a.length - b.length) > 1) return 9;
    let p = Array.from({ length: b.length + 1 }, (_, j) => j), pp = null;
    for (let i = 1; i <= a.length; i++) {
      const s = [i]; let en = i;
      for (let j = 1; j <= b.length; j++) {
        let x = Math.min(p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : OXSAR.has(a[i - 1] + b[j - 1]) ? 0.5 : 1), p[j] + 1, s[j - 1] + 1);
        if (pp && a[i - 2] === 'v' && /[vyn]/.test(a[i - 1]) && b[j - 1] === 'm') x = Math.min(x, pp[j - 1] + 0.5); // «vv», «vy» ← «m»
        s.push(x); en = Math.min(en, x);
      }
      if (en > hedd + 0.5) return 9;
      pp = p; p = s;
    }
    return p[b.length];
  }
  /* Əmin oxunan sözə toxunulmur. Şübhəli söz yalnız lüğətdə tək yaxın qarşılığı varsa düzəlir və şübhəli (sarı) qalır. */
  function duzelt(w) {
    const { hamisi, sadeler, siyahi } = luget(), m = w.t.match(/^([^\p{L}]*)(\p{L}+)([^\p{L}]*)$/u);
    if (!m) return w;
    const a = g.KOK.kicik(m[2]);
    if (hamisi.has(a)) return { ...w, e: a.length > 3 && w.e >= 35 ? Math.max(w.e, 72) : w.e, l: 1 };
    if (w.e >= 70 || a.length < 4) return w;
    let y = sadeler.get(g.KOK.sade(a)), en = 9;
    if (!y && a.length >= 5) {
      const hedd = a.length < 7 ? 0.5 : w.e < 55 ? 1.5 : 1; let iki = 9; y = '';
      for (const b of siyahi) { const f = ferq(a, b, hedd); if (f < en) { iki = en; en = f; y = b; } else if (f < iki) iki = f; }
      if (en > hedd || iki - en < 0.5 || a.startsWith(y) || y.startsWith(a)) y = ''; // sonda artıq hərf şəkilçi ola bilər
    }
    if (!y) return w;
    const boyuk = m[2] === m[2].toUpperCase() ? y.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase() : m[2][0] !== a[0] ? y[0].replace('i', 'İ').replace('ı', 'I').toUpperCase() + y.slice(1) : y;
    return { ...w, t: m[1] + boyuk + m[3], e: Math.min(65, Math.max(50, w.e)), l: 1, d: w.t };
  }

  /* ---------- Oxuma ---------- */
  const herf = (t) => (t.match(/\p{L}/gu) || []).length;
  // Mühərrikin sətirləri: aralı sütunlar ayrılır, ölçü birinci kətana gətirilir
  function setirlere(L, hb, k) {
    const o = [];
    for (const l of L) {
      let s = [], son = null;
      for (const w of l.words) {
        const b = w.bbox; if (son !== null && b.x0 - son > hb * 2.2 && s.length) { o.push(s); s = []; }
        son = b.x1; s.push({ t: w.text, e: w.confidence, x0: b.x0 * k, y0: b.y0 * k, x1: b.x1 * k, y1: b.y1 * k });
      }
      if (s.length) o.push(s);
    }
    return o;
  }
  // Yazının nə qədəri əmin oxunub (0–1)
  function ortum(S, ink) {
    const W = S.flat().filter((w) => w.e >= 60 && /[\p{L}\d]/u.test(w.t)); let c = 0, t = 0;
    for (const p of ink) { const x = (p.x0 + p.x1) / 2, y = (p.y0 + p.y1) / 2; t += p.n; if (W.some((w) => x >= w.x0 && x <= w.x1 && y >= w.y0 - 4 && y <= w.y1 + 4)) c += p.n; }
    return t ? c / t : 1;
  }
  const xal = (w) => w.e + (w.l && !w.d ? 25 : w.d ? 10 : 0);
  const sxal = (s) => { let a = 0, b = 0; for (const w of s) { const n = herf(w.t); a += n * xal(w); b += n; } return b ? a / b : 0; };
  // İki oxunuş fərqlidirsə, söz əmin sayılmır (sarı qalır) və lüğətlə bir də yoxlanır
  const ferqli = (w, f) => (!f || w.l ? w : w.e < 80 ? duzelt({ ...w, e: Math.min(w.e, 65) }) : { ...w, e: 65 });
  // Eyni yerdəki iki sözdən yaxşısı; biri o birinin kəsilmiş halıdırsa, uzunu
  function yaxsi(a, b) {
    const x = g.KOK.acar(a.t), y = g.KOK.acar(b.t), f = x !== y;
    if (f && y.includes(x) && b.e >= 60 && b.x1 - b.x0 > (a.x1 - a.x0) * 1.08) return ferqli(b, f);
    if (f && x.includes(y) && a.e >= 60 && a.x1 - a.x0 > (b.x1 - b.x0) * 1.08) return ferqli(a, f);
    return ferqli(xal(b) > xal(a) ? b : a, f);
  }
  // İki oxunuş birləşir: eyni yerdəki sətirlərdən yaxşısı qalır, söz sayı eynidirsə söz-söz seçilir
  function birlesdir(P, Q) {
    const kob = (s) => ({ x0: Math.min(...s.map((w) => w.x0)), y0: Math.min(...s.map((w) => w.y0)), x1: Math.max(...s.map((w) => w.x1)), y1: Math.max(...s.map((w) => w.y1)) });
    const p = P.map((s) => ({ s, k: kob(s) })), cavab = [];
    for (const s of Q) {
      const k = kob(s), u = p.filter((z) => { const en = Math.min(k.x1, z.k.x1) - Math.max(k.x0, z.k.x0), hu = Math.min(k.y1, z.k.y1) - Math.max(k.y0, z.k.y0); return en > 0.4 * Math.min(k.x1 - k.x0, z.k.x1 - z.k.x0) && hu > 0.5 * Math.min(k.y1 - k.y0, z.k.y1 - z.k.y0); });
      if (!u.length) { if (s.some((w) => herf(w.t) > 2) && sxal(s) >= 60) cavab.push({ s, k }); continue; }
      const kohne = u.flatMap((z) => z.s);
      if (u.length === 1 && kohne.length === s.length) u[0].s = kohne.map((w, i) => yaxsi(w, s[i]));
      else if (sxal(s) > sxal(kohne)) { u[0].s = s.map((w) => ferqli(w, true)); u.slice(1).forEach((z) => { z.s = []; }); }
    }
    return [...p, ...cavab].filter((z) => z.s.length).map((z) => z.s);
  }
  // Nömrə, nöqtə-işarə və mənasız qırıntılar atılır
  function temizle(S) {
    // siyahı nişanı: «1.», «•» (bəzən tək hərf kimi oxunur: «e», «o»)
    const nis = (s) => s.length > 1 && s[0].t.length <= 3 && herf(s[0].t) <= 1, n = S.filter(nis).length;
    if (n >= 3 && n >= S.length * 0.5) S = S.map((s) => (nis(s) ? s.slice(1) : s));
    return S.map((s) => s.filter((w) => {
      const a = g.KOK.kicik(w.t).replace(/[^\p{L}]/gu, ''), n = a.length;
      return n && !(n < 4 && w.e < 25) && !(n > 7 && new Set(a).size < n / 3) && !(w.e < 5 && !w.l);
    })).filter((s) => s.length);
  }

  // Yan çəkilmiş şəkil: hərflər yanaşı yox, üst-üstə düzülübsə 90° çevrilir
  function cevir(b) {
    const k = document.createElement('canvas'); k.width = b.height; k.height = b.width;
    const c = k.getContext('2d'); c.translate(b.height, 0); c.rotate(Math.PI / 2); c.drawImage(b, 0, 0);
    return k;
  }

  async function isciAl(dil) {
    if (isci && isciDil === dil) return;
    if (isci) { const k = isci; isci = null; await k.terminate(); }
    isci = await g.Tesseract.createWorker(dil.split('+'), 1, { logger: (m) => xeber(m.status === 'recognizing text' ? 'oxu' : 'yukle', m.progress || 0) });
    isciDil = dil;
  }

  /* → [[{t, e}]] : sətirlər, hər sətirdə sözlər və etibarlılıq (0–100) */
  async function oxu(fayl, dil, irelileyis) {
    let bas = 0, pay = 0.6;
    xeber = (mer, p) => irelileyis && irelileyis(mer, mer === 'oxu' ? bas + pay * p : p);
    await skript(); await isciAl(dil);
    const b = await createImageBitmap(fayl); let H = hazirla(b);
    if (H.yan) H = hazirla(cevir(b));
    let ilk = 0;
    const oxut = async ([boy, psm], don) => {
      const q = H.cek(boy, don), k = (ilk = ilk || q.olc) && ilk / q.olc;
      await isci.setParameters({ tessedit_pageseg_mode: psm, user_defined_dpi: '300' });
      const { data } = await isci.recognize(q.k);
      const S = setirlere(data.lines, q.hb, k).map((s) => s.map(duzelt));
      return { S, o: ortum(S, q.ink.map((p) => ({ n: p.n, x0: p.x0 * k, x1: p.x1 * k, y0: p.y0 * k, y1: p.y1 * k }))) };
    };
    let bir = await oxut(BIR, 0), iki = null;
    if (bir.o < KECID) {
      bas = 0.6; pay = 0.4;
      iki = await oxut(IKI, 0);
      // heç nə oxunmadı: bəlkə şəkil başıaşağıdır
      if (Math.max(bir.o, iki.o) < 0.5) {
        const t = await oxut(BIR, 180);
        if (t.o > Math.max(bir.o, iki.o) + 0.3) { bir = t; iki = t.o < KECID ? await oxut(IKI, 180) : null; }
      }
    }
    b.close();
    // çox oxuyan əsas götürülür ki, sözlər şəkildəki sıra ilə gəlsin
    const S = !iki ? bir.S : iki.o > bir.o + 0.2 ? birlesdir(iki.S, bir.S) : birlesdir(bir.S, iki.S);
    return temizle(S).map((s) => s.map(({ t, e }) => ({ t, e })));
  }

  const temiz = (t) => t.replace(/[^\p{L}\s'’-]/gu, ' ').replace(/(^|\s)['’-]+|['’-]+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  const bicim = (t) => { const k = g.KOK.kicik(t); return t === t.toUpperCase() || t.slice(1) !== k.slice(1) ? k : t; };

  /* Oxunan sətirlərdən təmiz söz siyahısı. rejim: 'setir' | 'soz' */
  function sozler(setirler, rejim) {
    const gorulen = new Set(), cavab = [];
    const qoy = (t, e) => {
      t = temiz(t); const a = g.KOK.acar(t);
      if (a.replace(/ /g, '').length < 2 || gorulen.has(a) || g.KOK.KOMEKCI.has(a)) return;
      gorulen.add(a); cavab.push({ t: t.split(' ').map(bicim).join(' '), e: Math.round(e), sec: e >= 45 });
    };
    for (const s of setirler) {
      const ss = s.filter((w) => temiz(w.t));
      if (!ss.length) continue;
      if (rejim === 'setir') qoy(ss.map((w) => w.t).join(' '), Math.min(...ss.map((w) => w.e)));
      else ss.forEach((w) => qoy(w.t, w.e));
    }
    return cavab;
  }
  // Siyahıdırsa sətir-sətir, mətndirsə söz-söz
  const rejimTap = (setirler) => { const d = setirler.filter((s) => s.length); return d.length && d.reduce((a, s) => a + s.length, 0) / d.length <= 2.2 ? 'setir' : 'soz'; };

  g.SEKIL = { oxu, sozler, rejimTap, duzelt };
})(window);
