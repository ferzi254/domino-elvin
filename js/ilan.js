/* «İlan» mini oyunu: bir meydanda iki ilan. Hər telefon oyunu eyni qayda ilə özü hesablayır, dönüşlər hansı addımda edildiyi ilə göndərilir;
   otağı quran telefon gec çatan dönüşü öz addımına qoyub yenidən hesablayır ki, internetin gecikməsi heç kimi uduzdurmasın */
(function (g) {
  const EN = 15, UZ = 20, SAY = EN * UZ, YEM = 3, XAL = 3, GEC = 7; // GEC: gec çatan dönüşün qəbul olunduğu addım sayı
  const SURET = [[150, 210], [150, 180], [Infinity, 155]];           // addım sayı, addımın müddəti (ms): getdikcə sürətlənir
  const addimda = (ms) => { if (ms < 0) return -1; let n = 0; for (const [k, m] of SURET) { if (ms < k * m) return n + ms / m; n += k; ms -= k * m; } return n; };
  const geri = (x) => SAY - 1 - x;
  const ireli = (x, d) => { let s = Math.floor(x / EN), u = x % EN; if (d === 0) s--; else if (d === 1) u++; else if (d === 2) s++; else u--; return ((s + UZ) % UZ) * EN + ((u + EN) % EN); };
  function tesaduf(st) { st.r = (st.r + 0x6d2b79f5) | 0; let t = Math.imul(st.r ^ (st.r >>> 15), 1 | st.r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function yemQoy(st) {
    const dolu = new Set([...st.i[0].b, ...st.i[1].b, ...st.y.map((y) => y[0])]), bos = []; for (let x = 0; x < SAY; x++) if (!dolu.has(x)) bos.push(x);
    if (bos.length) st.y.push([bos[Math.floor(tesaduf(st) * bos.length)], Math.floor(tesaduf(st) * 4)]);
  }
  /* n: addım, r: təsadüf, i: ilanlar (b gövdə başdan, d yön, x xal, z boşalan quyruq), y: yemlər, s: nəticə (null gedir, -1 heç-heçə, 0/1 udan), k: hərənin toqquşması */
  function yeni(toxum) {
    const b = [0, 1, 2, 3].map((k) => (UZ - 5 + k) * EN + 4), st = { n: 0, r: toxum | 0, i: [{ b, d: 0, x: 0, z: -1 }, { b: b.map(geri), d: 2, x: 0, z: -1 }], y: [], s: null, k: ['', ''] };
    while (st.y.length < YEM) yemQoy(st); return st;
  }
  /* Bir addım. don: [oyunçu 0-ın yönü, oyunçu 1-in yönü], dönmürsə undefined. Divardan keçən qarşı tərəfdən çıxır */
  function addim(e, don) {
    if (e.s !== null) return e;
    const st = { n: e.n + 1, r: e.r, i: e.i.map((x, k) => ({ b: x.b, d: don[k] === undefined || don[k] === (x.d + 2) % 4 ? x.d : don[k], x: x.x, z: -1 })), y: e.y.slice(), s: null, k: ['', ''] };
    st.i.forEach((x) => { const bas = ireli(x.b[0], x.d), j = st.y.findIndex((y) => y[0] === bas); if (j >= 0) { st.y.splice(j, 1); x.x++; x.b = [bas, ...x.b]; } else { x.z = x.b[x.b.length - 1]; x.b = [bas, ...x.b.slice(0, -1)]; } });
    st.i.forEach((x, k) => { const o = st.i[1 - k]; st.k[k] = x.b.indexOf(x.b[0], 1) > 0 ? 'oz' : o.b[0] === x.b[0] ? 'bas' : o.b.includes(x.b[0]) ? 'reqib' : ''; });
    const [a, b] = st.k; if (a && b) st.s = st.i[0].x === st.i[1].x ? -1 : st.i[0].x > st.i[1].x ? 0 : 1; else if (a || b) st.s = a ? 1 : 0;
    while (st.y.length < YEM && st.y.length < SAY - st.i[0].b.length - st.i[1].b.length) yemQoy(st);
    return st;
  }
  const hesabla = (st, donus, n) => { while (st.n < n && st.s === null) { const d = []; for (const [k, a, y] of donus) if (a === st.n + 1) d[k] = y; st = addim(st, d); } return st; };

  /* ---- Otağı quran telefon: əsl oyun ---- */
  function hakim(no, toxum, indi) {
    const h = { no, bas: indi + 3200, esas: yeni(toxum), g: [], a: [0, 0], son: [0, 0], evvel: indi };
    const cari = (t) => Math.floor(addimda(t - h.bas));
    h.gor = (t) => hesabla(h.esas, h.g, cari(t));
    h.donus = (k, l, t) => { // l: [[sıra, addım, yön], ...]
      if (!Array.isArray(l)) return false; let var_ = false;
      for (const x of l.slice(0, 12)) { if (!Array.isArray(x) || x[0] !== h.a[k] + 1 || !Number.isInteger(x[1]) || ![0, 1, 2, 3].includes(x[2])) continue; const n = Math.max(h.esas.n + 1, h.son[k] + 1, Math.min(x[1], Math.max(0, cari(t)) + 4)); h.a[k]++; h.son[k] = n; h.g.push([k, n, x[2]]); var_ = true; }
      return var_;
    };
    h.tik = (t) => { if (t - h.evvel > 1200) h.bas += t - h.evvel; h.evvel = t; h.esas = hesabla(h.esas, h.g, cari(t) - GEC); h.g = h.g.filter((x) => x[1] > h.esas.n); return h.esas.s !== null; }; // telefon yatıbsa, oyun da dayanıb
    h.paket = (t) => ({ no, ms: t - h.bas, b: h.esas, g: h.g, a: h.a });
    return h;
  }

  /* Mirayın ilanı: hər addımda yemə yaxın və geniş yer qalan tərəfi seçir. Hərdən qabağındakını görmür ki, udmaq mümkün olsun */
  function agil(st, k, zer = Math.random) {
    const m = st.i[k], r = st.i[1 - k], dolu = new Set([...m.b.slice(0, -1), ...r.b.slice(0, -1)]), yem = new Set(st.y.map((y) => y[0])), qab = [0, 1, 2, 3].filter((y) => y !== (r.d + 2) % 4).map((y) => ireli(r.b[0], y));
    if (zer() < (dolu.has(ireli(m.b[0], m.d)) ? 0.04 : 0.12)) return m.d; let en = -Infinity, sec = m.d;
    for (const y of [m.d, (m.d + 1) % 4, (m.d + 3) % 4]) {
      const b = ireli(m.b[0], y); if (dolu.has(b)) continue; const uz = new Map([[b, 0]]), l = [b]; let ya = 40;
      for (let i = 0; i < l.length && l.length < 90; i++) { if (ya === 40 && yem.has(l[i])) ya = uz.get(l[i]); for (let d = 0; d < 4; d++) { const n = ireli(l[i], d); if (!dolu.has(n) && !uz.has(n)) { uz.set(n, uz.get(l[i]) + 1); l.push(n); } } }
      const bal = -ya - (l.length < m.b.length + 6 ? 100 - l.length : 0) - (qab.includes(b) ? 12 : 0) + (y === m.d ? 0.5 : 0) + zer(); if (bal > en) { en = bal; sec = y; }
    }
    return sec;
  }

  /* ---- Hər telefonda: görünüş ---- */
  function oyuncu(no, men) {
    const o = { no, p: null, bas: null, g: [], sira: 0, sonN: 0 };
    o.paket = (p, t) => { if (o.p && p.ms <= o.p.ms) return; if (!o.p && men >= 0) o.sira = p.a[men]; o.p = p; const c = t - p.ms; o.bas = o.bas === null || c < o.bas || c - o.bas > 1200 ? c : o.bas + (c - o.bas) * 0.02; if (men >= 0) o.g = o.g.filter((x) => x[0] > p.a[men]); };
    o.vaxt = (t) => (o.bas === null ? null : t - o.bas);
    o.gor = (t) => { if (!o.p) return null; const f = Math.min(addimda(t - o.bas), o.p.b.n + GEC + 9), n = Math.floor(f), st = hesabla(o.p.b, [...o.p.g, ...o.g.map((x) => [men, Math.max(x[1], o.p.b.n + 1), x[2]])], n); return { st, f: st.n < n || f < 0 ? 1 : f - n }; };
    o.don = (d, t) => { const v = men >= 0 && o.gor(t); if (!v || v.st.s !== null || o.g.length > 5) return false; const son = o.g.length ? o.g[o.g.length - 1] : null, var_ = son && son[1] > v.st.n, y = var_ ? son[2] : v.st.i[men].d; if (d === y || d === (y + 2) % 4) return false; if (o.g.filter((x) => x[1] > v.st.n).length > 2) return false; o.sonN = Math.max(v.st.n + 1, o.sonN + 1); o.g.push([++o.sira, o.sonN, d]); return true; };
    return o;
  }

  /* Meydanın şəkli. cevir: ikinci oyunçu da öz ilanını aşağıda görsün */
  const RENG = ['#ffc02e', '#4fd8ff'], YEMR = ['#ff4a3d', '#ff8a1f', '#b26bff', '#ff5fa2'];
  function cek(c, st, f, cevir) {
    const x = c.getContext('2d'), k = c.width / EN, yer = (a) => { if (cevir) a = geri(a); return [(a % EN + 0.5) * k, (Math.floor(a / EN) + 0.5) * k]; };
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#103a2a'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#143f2f'; for (let a = 0; a < SAY; a++) if ((a % EN + Math.floor(a / EN)) % 2) x.fillRect((a % EN) * k, Math.floor(a / EN) * k, k, k);
    for (const [a, n] of st.y) { const [u, v] = yer(a); x.fillStyle = YEMR[n]; x.beginPath(); x.arc(u, v + k * 0.05, k * 0.34, 0, 7); x.fill(); x.strokeStyle = '#7ddc7a'; x.lineWidth = k * 0.1; x.beginPath(); x.moveTo(u, v - k * 0.28); x.lineTo(u + k * 0.14, v - k * 0.45); x.stroke(); }
    const ara = (a, b, h) => { const [p, q] = yer(a), [r, s] = yer(b); return Math.abs(p - r) > 1.5 * k || Math.abs(q - s) > 1.5 * k ? [r, s] : [p + (r - p) * h, q + (s - q) * h]; }; // a-dan b-yə
    st.i.forEach((i, n) => {
      const l = i.b.map(yer); l[0] = ara(i.b[1], i.b[0], f); if (i.z >= 0) l.push(ara(i.z, i.b[i.b.length - 1], f));
      x.strokeStyle = RENG[n]; x.lineWidth = k * 0.74; x.lineCap = x.lineJoin = 'round'; x.beginPath(); l.forEach((p, j) => { const o = l[j - 1]; if (!o || Math.abs(o[0] - p[0]) > 1.5 * k || Math.abs(o[1] - p[1]) > 1.5 * k) { x.moveTo(p[0], p[1]); x.lineTo(p[0] + 0.01, p[1]); } else x.lineTo(p[0], p[1]); }); x.stroke();
      const [u, v] = l[0], d = cevir ? (i.d + 2) % 4 : i.d, [dx, dy] = [[0, -1], [1, 0], [0, 1], [-1, 0]][d];
      for (const s of [-1, 1]) { const p = u + dx * k * 0.12 - dy * s * k * 0.19, q = v + dy * k * 0.12 + dx * s * k * 0.19; x.fillStyle = '#fff'; x.beginPath(); x.arc(p, q, k * 0.15, 0, 7); x.fill(); x.fillStyle = '#10292c'; x.beginPath(); x.arc(p + dx * k * 0.05, q + dy * k * 0.05, k * 0.08, 0, 7); x.fill(); }
      if (st.s !== null && st.k[n]) { x.strokeStyle = '#ff2d2d'; x.lineWidth = k * 0.2; x.beginPath(); for (let a = 0; a < 8; a++) { const q = a * Math.PI / 4; x.moveTo(u + Math.cos(q) * k * 0.55, v + Math.sin(q) * k * 0.55); x.lineTo(u + Math.cos(q) * k * 1.05, v + Math.sin(q) * k * 1.05); } x.stroke(); }
    });
  }

  /* Joystik yerində sabitdir, yön barmağın harada durmasına görə yox, hara sürüşməsinə görə seçilir. c: {x, y} hesabın başladığı nöqtə, d yön (0 yuxarı, 1 sağa, 2 aşağı, 3 sola, null hələ yoxdur).
     Barmaq HISS piksel sürüşən kimi ilan ora dönür və hesab həmin nöqtədən təzədən başlayır: növbəti dönüşə də qısa sürüşdürmə bəs edir, barmağı qaldırmaq lazım deyil.
     Çəpinə sürüşəndə yön titrəməsin deyə bir oxun o birindən aydın çox olması gözlənir */
  const HISS = 10;
  function cubuq(c, px, py) {
    const x = px - c.x, y = py - c.y, a = Math.abs(x), b = Math.abs(y); if (Math.max(a, b) < HISS) return c;
    if (Math.max(a, b) < Math.min(a, b) * 1.25 && Math.hypot(x, y) < HISS * 2.2) return c; // tam çəpdir: bir az da gözlə
    c.d = a > b ? (x > 0 ? 1 : 3) : y > 0 ? 2 : 0; c.x = px; c.y = py; return c;
  }

  function qur(d) {
    const { $, h, SES } = d; let H = null, V = null, secilen = [], goz = 0, yaySon = 0, donSon = 0, xalSon = [0, 0], reqem = -1, bitib = false;
    const menim = (D) => (D && D.il && D.il.l ? D.il.l.indexOf(d.men) : -1), indi = () => Date.now();
    /* Sahib: əmrlər. true — vəziyyət dəyişib */
    function emr(R, id, a, v, { sah, on, bildir }) {
      const M = R.il, i = M && M.l ? M.l.indexOf(id) : -1, var_ = (y) => on.some((o) => o.id === y);
      const bas = (l) => { H = null; R.ilno = (R.ilno || 0) + 1; R.rejim = R.hal = 'ilan'; R.faul = null; R.il = { hal: 'hazir', no: R.ilno, l, hz: [false, false], son: null }; return true; };
      if (a === 'ilan' && sah && R.hal === 'lobbi') { if (on.length < 2) { bildir('Oyun üçün ən azı 2 nəfər qoşulmalıdır.'); return false; } if (on.length === 2) return bas(on.map((o) => o.id)); R.rejim = R.hal = 'ilan'; R.il = { hal: 'kim', no: 0 }; return true; }
      if (R.hal !== 'ilan' || !M) return false;
      if (a === 'ilankim' && sah && M.hal === 'kim' && Array.isArray(v) && v.length === 2 && v[0] !== v[1] && v.every(var_)) return bas(v);
      if (a === 'ilanbasqa' && sah && M.hal !== 'kim') { H = null; R.il = { hal: 'kim', no: M.no }; return true; }
      if (a === 'ilanhazir' && i >= 0 && M.hal === 'hazir' && !M.hz[i]) { M.hz[i] = true; if (M.hz.every(Boolean)) { M.hal = 'gedir'; H = hakim(M.no, Math.floor(Math.random() * 2147483647), indi()); } return true; }
      if (a === 'ilanyeni' && M.hal === 'son' && (sah || i >= 0)) { if (!M.l.every(var_)) { if (sah) bildir('Oyunçulardan biri otaqda deyil.'); return false; } return bas([M.l[1], M.l[0]]); }
      return false;
    }
    /* Qonağın dönüşləri */
    function donusGeldi(m) { const R = d.R(); if (!H || !R || !R.il || m.no !== H.no) return; const k = R.il.l.indexOf(m.id); if (k >= 0 && H.donus(k, m.g, indi())) yolla(); }
    function yolla() { const p = H.paket(indi()); yaySon = indi(); d.gonder({ t: 'il', ...p }); paketGeldi(JSON.parse(JSON.stringify(p))); }
    function paketGeldi(p) { const D = d.D(); if (!D || !D.il || D.il.no !== p.no || !p.b) return; if (!V || V.no !== p.no) { V = oyuncu(p.no, menim(D)); xalSon = p.b.i.map((x) => x.x); reqem = -1; bitib = false; } V.paket(p, indi()); }
    function sahibLoop() {
      const R = d.R(); if (!H || !R || R.hal !== 'ilan' || !R.il || R.il.hal !== 'gedir') { H = null; return; }
      const b = R.il.l.indexOf('miray'), g_ = b >= 0 && H.gor(indi()); if (g_ && g_.s === null && H.addim_ !== g_.n) { H.addim_ = g_.n; const y = agil(g_, b); if (y !== g_.i[b].d && H.donus(b, [[H.a[b] + 1, g_.n + 1, y]], indi())) yolla(); }
      if (H.tik(indi())) { const e = H.esas, M = R.il; M.hal = 'son'; M.son = { q: e.s, k: e.k, x: e.i.map((x) => x.x), b: { ...e, r: 0 } }; const o = e.s >= 0 && R.oy.find((x) => x.id === M.l[e.s]); if (o) o.xal += XAL; H = null; d.yay(); } else if (indi() - yaySon > 300) yolla();
    }
    const dongu = setInterval(() => { if (H) sahibLoop(); const D = d.D(); if (cub && cub.d !== null) don(cub.d); if (V && V.g.length && D && D.hal === 'ilan' && indi() - donSon > 350) donYolla(); }, 40); // yolda itən dönüş təkrar gedir
    function donYolla() { donSon = indi(); const D = d.D(); if (d.sahib()) { if (H && H.donus(menim(D), V.g, indi())) yolla(); } else d.gonder({ t: 'ild', id: d.men, no: V.no, g: V.g }); }
    function don(y) { const D = d.D(), i = menim(D); if (!V || i < 0 || D.hal !== 'ilan' || D.il.hal !== 'gedir' || V.no !== D.il.no) return; if (V.don(i ? (y + 2) % 4 : y, indi())) donYolla(); }

    function olcu(c) { const b = c.parentNode.getBoundingClientRect(), alt = menim(d.D()) >= 0 ? 160 : 92, k = Math.max(10, Math.floor(Math.min((b.width - 4) / EN, (innerHeight - b.top - (d.D().il.hal === 'son' ? 260 : alt)) / UZ))), q = Math.min(3, devicePixelRatio || 1); c.style.width = k * EN + 'px'; c.style.height = k * UZ + 'px'; const e = Math.round(k * q) * EN; if (c.width !== e) { c.width = e; c.height = Math.round(k * q) * UZ; } }
    function kadr() {
      goz = 0; const D = d.D(), c = $('#ilanm'); if (!c || !D || D.hal !== 'ilan') return; const i = menim(D);
      if (D.il.hal === 'son') { if (D.il.son) cek(c, D.il.son.b, 1, i === 1); return; }
      goz = requestAnimationFrame(kadr); const v = V && V.no === D.il.no && V.gor(indi()), say = $('#ilansay'); if (!v) return;
      const t = V.vaxt(indi()), s = t < 0 ? Math.ceil(-t / 1000) : 0; if (s !== reqem) { reqem = s; say.textContent = s ? Math.min(3, s) : ''; say.hidden = !s; if (s) SES.cal('saniye'); else SES.cal('kec'); }
      v.st.i.forEach((x, k) => { if (x.x > xalSon[k]) { xalSon[k] = x.x; if (k === i || i < 0) { SES.cal('tapdi'); if (k === i) SES.titre(35); } } const e = $(`#ilanx${k}`); if (e && e.textContent !== String(x.x)) e.textContent = x.x; });
      if (v.st.s !== null && !bitib) { bitib = true; SES.cal('partlayis'); if (i >= 0 && v.st.k[i]) SES.titre([200, 80, 200]); }
      cek(c, v.st, v.f, i === 1);
    }

    function ekran(D) {
      const M = D.il, i = menim(D), adi = (k) => d.adi(M.l[k]), alt = d.menyu();
      if (M.hal === 'kim') {
        const on = D.oy.filter((o) => o.on && !o.bot); secilen = secilen.filter((x) => on.some((o) => o.id === x));
        return `<div class="gemiler">${d.sahib() ? `<h1>Kim oynayır?</h1><p class="qayda">İki nəfər seçin, qalanlar izləyəcək.</p><div class="gkim">${on.map((o) => `<button class="d ikinci" data-act="o-ilansec" data-v="${h(o.id)}" aria-pressed="${secilen.includes(o.id)}">${h(o.ad)}</button>`).join('')}</div><button class="d esas" data-act="o-ilanbasla" ${secilen.length === 2 ? '' : 'disabled'}>Başla</button>` : '<h1>İlan</h1><p class="qayda">Otaq sahibi iki oyunçu seçir…</p>'}${alt}</div>`;
      }
      const sira = i === 1 ? [1, 0] : [0, 1], xal = (k) => (M.son ? M.son.x[k] : 0), lovhe = `<div class="ilanxal">${sira.map((k) => `<span class="r${k}"><b>${k === i ? 'Sən' : adi(k)}</b> <i id="ilanx${k}">${xal(k)}</i></span>`).join('')}</div>`;
      if (M.hal === 'hazir') return `<div class="gemiler"><h1>İlan</h1>${i < 0 ? `<p class="qayda">${adi(0)} ilə ${adi(1)} oynayır.</p>` : `<p class="qayda">Sənin ilanın <b class="ilanreng r${i}">${i ? 'mavidir' : 'sarıdır'}</b> və aşağıdan başlayır.</p><ul class="ilanqayda"><li>Barmağını joystikin və ya meydanın üstündə istədiyin tərəfə qısaca sürüşdür: ilan dərhal ora dönür. Barmağını qaldırmaq lazım deyil.</li><li>Yemə tez çatan böyüyür.</li><li>Özünə və ya rəqibin gövdəsinə dəyən uduzur.</li><li>Kənardan çıxan qarşı tərəfdən girir.</li></ul>`}
        ${i >= 0 && !M.hz[i] ? '<button class="d esas" data-act="o-ilanhazir" data-v="ilanhazir">Hazıram</button>' : ''}<p class="qayda">${M.l.map((x, k) => (M.hz[k] ? '' : k === i ? '' : `${adi(k)} hələ hazır deyil`)).filter(Boolean).join('<br>') || (i >= 0 && !M.hz[i] ? 'Rəqib hazırdır, səni gözləyir.' : '')}</p>${alt}</div>`;
      if (M.hal === 'gedir') return `<div class="ilanlar${i >= 0 ? ' oynayan' : ''}">${lovhe}<div class="ilanyer"><canvas id="ilanm" role="img" aria-label="Oyun meydanı"></canvas><div id="ilansay" hidden></div></div>${i >= 0 ? `<div id="ilanpad"><div id="ilancub" role="img" aria-label="Joystik">${[0, 1, 2, 3].map((y) => `<svg viewBox="0 0 24 24" aria-hidden="true" style="--y:${y * 90}deg"><path d="M12 6l7 9H5z"/></svg>`).join('')}<i class="r${i}"></i></div></div>` : alt}</div>`;
      const s = M.son, q = s.q, ud = q === i, uduz = q < 0 ? 0 : 1 - q, seb = q < 0 ? 'İlanlar toqquşdu, xallar bərabərdir.' : s.k[0] && s.k[1] ? 'İlanlar toqquşdu, çox yem yeyən uddu.' : `${uduz === i ? 'Sən' : adi(uduz)} ${s.k[uduz] === 'oz' ? (uduz === i ? 'özünə dəydin.' : 'özünə dəydi.') : uduz === i ? 'rəqibin gövdəsinə dəydin.' : 'rəqibin gövdəsinə dəydi.'}`;
      return `<div class="gemiler"><h1>${q < 0 ? 'Heç-heçə' : i < 0 ? `${adi(q)} uddu!` : ud ? `Uddun! +${XAL}` : 'Uduzdun'}</h1><p class="qayda" role="status">${seb}</p>${lovhe}<div class="ilanyer"><canvas id="ilanm" role="img" aria-label="Son vəziyyət"></canvas></div>${i >= 0 || d.sahib() ? '<button class="d esas" data-act="o-et" data-v="ilanyeni">Yenidən oyna</button>' : ''}${d.sahib() && D.oy.filter((o) => o.on).length > 2 ? '<button class="d ikinci" data-act="o-et" data-v="ilanbasqa">Başqa oyunçular</button>' : ''}<div class="oxal">${d.xallar()}</div>${alt}</div>`;
    }
    function yenile() { const D = d.D(); if (!D || D.hal !== 'ilan' || !$('#osehne')) return; d.deyis($('#osehne'), ekran(D)); const c = $('#ilanm'); if (c) { olcu(c); if (goz) cancelAnimationFrame(goz); goz = requestAnimationFrame(kadr); } }
    function geldi(evvel, D) {
      const M = D.il, e = evvel && evvel.hal === 'ilan' && evvel.il && evvel.il.no === M.no ? evvel.il : null, i = menim(D);
      if (M.hal === 'gedir' && H && (!V || V.no !== M.no)) setTimeout(() => { if (H) yolla(); }, 0);
      if (e && e.hal !== 'son' && M.hal === 'son') { if (!bitib) SES.cal('partlayis'); setTimeout(() => SES.cal(i >= 0 && M.son.q !== i ? 'bitdi' : 'qalib'), 600); }
    }
    // Joystik (meydanın üstündə çəkmək də olur) və klaviatura
    let cub = null; const oyunda = () => { const D = d.D(); return D && D.hal === 'ilan' && D.il.hal === 'gedir' && menim(D) >= 0; };
    function cubCek() { // altlıq yerindən tərpənmir, başlıq seçilən yönə əyilir
      const e = $('#ilancub'); if (!e) return; const c = cub, y = c && c.d !== null ? [[0, -1], [1, 0], [0, 1], [-1, 0]][c.d] : null; e.classList.toggle('tutulub', !!c); e.dataset.d = y ? c.d : '';
      e.lastElementChild.style.transform = y ? `translate(${y[0] * 26}px, ${y[1] * 26}px)` : '';
    }
    addEventListener('pointerdown', (e) => {
      if (!oyunda() || !e.target.closest || !e.target.closest('.ilanlar') || e.target.closest('button')) return;
      cub = { x: e.clientX, y: e.clientY, d: null, id: e.pointerId }; cubCek();
    });
    addEventListener('pointermove', (e) => { if (!cub || e.pointerId !== cub.id) return; if (!oyunda()) { cub = null; return; } const k = cub.d; for (const q of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) cubuq(cub, q.clientX, q.clientY); cubuq(cub, e.clientX, e.clientY); if (cub.d !== null) don(cub.d); if (cub.d !== k) cubCek(); }); // aradakı nöqtələr də sayılır: cəld sürüşdürmə itmir
    for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { if (cub && e.pointerId === cub.id) { cub = null; cubCek(); } });
    addEventListener('keydown', (e) => { const y = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key]; if (y === undefined || !oyunda() || /INPUT|TEXTAREA/.test(e.target.tagName || '')) return; e.preventDefault(); don(y); });
    addEventListener('resize', () => { const c = $('#ilanm'); if (c && d.D() && d.D().hal === 'ilan') { olcu(c); if (!goz) goz = requestAnimationFrame(kadr); } });
    const act = { 'o-ilanhazir': () => { SES.oyat(); d.et('ilanhazir'); }, 'o-ilansec': (v) => { secilen = secilen.includes(v) ? secilen.filter((x) => x !== v) : [...secilen, v].slice(-2); yenile(); }, 'o-ilanbasla': () => d.et('ilankim', secilen) };
    return { emr, yenile, geldi, paketGeldi, donusGeldi, act, dongu, gor: () => V && V.gor(indi()) };
  }
  g.ILAN = { EN, UZ, GEC, XAL, addimda, geri, yeni, addim, hesabla, hakim, oyuncu, cubuq, agil, qur };
})(typeof window !== 'undefined' ? window : globalThis);
