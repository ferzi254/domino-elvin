/* Ümumi söhbət: hər kəsin girə bildiyi bir yazışma otağı, sahibi yoxdur. Hər telefon özünü «nəbz» ilə elan edir, mesaj hamıya birbaşa gedir, heç yerdə saxlanmır.
   Yeni gələnə son mesajları otaqdakılardan biri göndərir. Mirayın cavablarını və Sona ilə qeybətini də otaqdakılardan yalnız biri (id-si ən kiçik olan) yazır ki, iki dəfə çıxmasın */
(function (g) {
  const KOD = 'UMUMI-SOHBET-1', NEBZ = 6000, YOX = 20000, COX = 60, TARIX = 40, UZUN = 200, MIRAY = 'proqram', SONA = 'sona', GIZLI = 'basa-sal-gizli', RAZI = 'basa-sal-sohbet', ZR = g.ZARAFAT, SM = g.SMAYLIK;
  const temiz = (t, n) => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
  /* Miray və Sona adından yalnız öz cavabları keçir: başqası onların adından istədiyini yaza bilməsin */
  const QEYB = (k) => [...ZR.QEYBET.flat(), ...ZR.QIRILDI].filter((x) => x[0] === k).map((x) => x[1]), PR = { proqram: 'Miray', sona: 'Sona' }, CAVAB = { proqram: [...ZR.MOVZU.flatMap((m) => m.c), ...ZR.SUAL, ...ZR.UMUMI, ...ZR.SMAYLIK, ...QEYB('M'), ...ZR.ADLILAR('M')], sona: [...QEYB('S'), ...ZR.ADLILAR('S')] };
  for (const k in CAVAB) CAVAB[k] = CAVAB[k].map((c) => c.split('{ad}')); const onundur = (id, t) => CAVAB[id].some(([a, b]) => (b === undefined ? t === a : t.length >= a.length + b.length && t.length <= a.length + b.length + 20 && t.startsWith(a) && t.endsWith(b)));
  function qur(d) { // d: {$, h, men, ad, sv, kimlik, bildir, sor, adla, L (localStorage), yenile, qos, gozle, sakit} (son üçü testdə)
    const { h, men } = d, oy = new Map(), tez = new Map(), cavabli = new Map(), gorulen = new Set(), z = { islenen: new Set() }; let bag = null, b0 = null, xett = false, t = null, sonN = 0, l = [], tarixT = 0, zarT = null, q = null, sonYazi = 0, qeybSay = 0, gelis = 0; const v = (d.gozle || 1400) / 1400, vq = d.sakit || 1, bot = (id) => Object.hasOwn(PR, id), islQ = new Set();
    const gizli = new Set((() => { try { return JSON.parse(d.L.getItem(GIZLI) || '[]').filter((x) => typeof x === 'string'); } catch { return []; } })());
    const gonder = (m) => { if (bag && bag.gonder) bag.gonder(m); }, ozum = () => ({ id: men, ad: temiz(d.ad(), 20), sv: d.sv() });
    const tezdir = (id) => { const i = Date.now(), x = (tez.get(id) || []).filter((y) => i - y < 8000 * (bot(id) ? vq : 1)); tez.set(id, x); if (x.length >= (bot(id) ? 3 : 6)) return true; x.push(i); return false; }; // 8 saniyədə 6 mesaj, Mirayınkı bir
    /* Siyahıya sal. id yazanın, menim: bu telefondan gedib. Eyni mesaj bir dəfə */
    function elave(x, id, ad, menim, bas) {
      if (!x || typeof x.m !== 'string' || !x.m || x.m.length > 60 || gorulen.has(x.m)) return false; const m = temiz(x.t, UZUN), pr = bot(id); if (!m || (pr && !onundur(id, m))) return false;
      if (!bas && tezdir(id)) return false; gorulen.add(x.m); if (gorulen.size > 600) gorulen.delete(gorulen.values().next().value);
      const y = { m: x.m, id, ad: pr ? PR[id] : temiz(ad, 20) || 'Oyunçu', t: m, v: Date.now(), menim: !!menim }; if (bas) { bas.push(y); return true; }
      l = [...l, y].slice(-150); sonYazi = y.v; if (!pr) { qeybSay = 0; if (!gizli.has(id)) zarafat(y); return true; }
      if (!menim) { q = null; clearTimeout(zarT); zarT = null; z.say = 0; z.son = y.v; } let k = l.length; while (k && bot(l[k - 1].id)) k--; if (l.length - k > 16) l = [...l.slice(0, k), ...l.slice(-16)]; return true; // qeybət adamların yazdığını sıxışdırmasın
    }
    const novbeci = () => ![...oy.keys()].some((id) => id < men);
    const birini = (x) => x[Math.floor(Math.random() * x.length)];
    function botYaz(id, t) { const x = { m: d.kimlik() + d.kimlik(), t, pr: id === SONA ? 2 : 1 }; if (!xett || !elave(x, id, '', true)) return; gonder({ t: 'yazi', ...ozum(), x }); ciz(); }
    const sonra = (id, t) => { zarT = setTimeout(() => { zarT = null; botYaz(id, t); }, 1400 * v * (1 + Math.random())); };
    function zarafat(y) {
      const kesildi = !!q; q = null; if (!novbeci() || zarT) { z.say = (z.say || 0) + 1; return; } const sm = !!SM.tap(y.t), m = !sm && ZR.movzu(y.t), kim = sm ? '' : ZR.muraciet(y.t), cagir = !!kim || (!!m && m.ad === 'proqram');
      /* Mirayın və ya Sonanın adı çəkilib: adı çəkilən özü, mesajda deyilənə uyğun cavab verir */
      if (kim) { if (y.v - (z.adli || 0) < 2500 * v) return; z.adli = z.son = y.v; z.say = 0; return sonra(kim === 'S' ? SONA : MIRAY, ZR.adli(y.t, kim, { ad: y.ad }, z.islenen, (n) => Math.floor(Math.random() * n))); }
      if (kesildi && !cagir) { const [k, t] = birini(ZR.QIRILDI); z.say = 0; z.son = y.v; return sonra(k === 'S' ? SONA : MIRAY, t.replace('{ad}', () => y.ad)); }
      if (!ZR.vaxtdir(z, y.t, y.v, Math.random(), { ara: 9000 * v, az: 2, cox: 4 })) return;
      sonra(MIRAY, ZR.cavab(y.t, { ad: y.ad, smaylik: sm }, z.islenen, (n) => Math.floor(Math.random() * n)));
    }
    /* Sakitlikdə qeybət: gələndən bir az sonra, sonra getdikcə seyrək (45 saniyədən 4 dəqiqəyə qədər) */
    function qeybet(i) {
      if (!novbeci() || !xett || zarT) { q = null; return; }
      if (!q) {
        const son = Math.max(sonYazi, gelis), bos = qeybSay ? Math.min(240, 25 + 20 * qeybSay) : l.some((x) => !bot(x.id)) ? 25 : 6; if (i - son < bos * 1000 * vq) return;
        if (islQ.size >= ZR.QEYBET.length) islQ.clear(); const n = birini(ZR.QEYBET.map((_, k) => k).filter((k) => !islQ.has(k))); islQ.add(n); qeybSay++; q = { l: ZR.QEYBET[n], i: 0, t: i, ad: birini([d.ad(), ...[...oy.values()].filter((o) => !gizli.has(o.id)).map((o) => o.ad)]) };
      }
      if (i < q.t) return; const [k, t] = q.l[q.i++]; const y = q; botYaz(k === 'S' ? SONA : MIRAY, t.replace('{ad}', () => temiz(y.ad, 20))); if (q) { if (q.i >= q.l.length) q = null; else q.t = i + (2200 + 45 * q.l[q.i][1].length) * vq; }
    }
    function nebz() { sonN = Date.now(); gonder({ t: 'nebz', ...ozum(), l: l.filter((x) => x.menim && sonN - x.v < 30000).slice(-3).map((x) => ({ m: x.m, t: x.t, ...(bot(x.id) ? { pr: x.id === SONA ? 2 : 1 } : {}) })) }); } // son mesajlarım da gedir: yolda itibsə, çatsın
    function gelen(m) {
      if (!m || typeof m !== 'object' || typeof m.id !== 'string' || !m.id || m.id.length > 60 || m.id === men || bot(m.id)) return;
      if (m.t === 'cix') { oy.delete(m.id); return ciz(); }
      if (m.t === 'tarix') { cavabli.set(m.kime, Date.now()); if (m.kime !== men || Date.now() - tarixT > 3500 || !Array.isArray(m.l)) return; const v0 = tarixT, bas = []; tarixT = 0; for (const x of m.l.slice(-TARIX)) if (x && typeof x.id === 'string') elave(x, x.id.slice(0, 60), x.ad, false, bas); l = [...l.filter((x) => x.v < v0), ...bas, ...l.filter((x) => x.v >= v0)]; return ciz(); } // ayrı düşəndə yazılanlar öz yerinə
      if (!['salam', 'nebz', 'yazi'].includes(m.t)) return; let o = oy.get(m.id); const teze = !o; if (!o) { if (oy.size >= COX) return; o = { id: m.id }; oy.set(m.id, o); }
      o.ad = temiz(m.ad, 20) || 'Oyunçu'; o.sv = Math.min(999, Math.max(0, Math.floor(+m.sv) || 0)); o.son = Date.now();
      const al = (x) => { if (x) elave(x, x.pr === 2 ? SONA : x.pr ? MIRAY : m.id, o.ad); };
      if (m.t === 'nebz') { if (Array.isArray(m.l) && Date.now() - tarixT > 2500) m.l.slice(0, 3).forEach(al); if (teze) sonN = Math.min(sonN, Date.now() - NEBZ + 1000); }
      else if (m.t === 'yazi') al(m.x);
      else { sonN = Math.min(sonN, Date.now() - NEBZ + Math.random() * 800); const son = Date.now(); if (l.length) setTimeout(() => { if (bag && l.length && !((cavabli.get(m.id) || 0) >= son)) gonder({ t: 'tarix', id: men, kime: m.id, l: l.filter((x) => !gizli.has(x.id)).slice(-TARIX).map((x) => ({ m: x.m, id: x.id, ad: x.ad, t: x.t })) }); }, 200 + Math.random() * 1600); }
      ciz();
    }
    const salam = () => { tarixT = Date.now(); gonder({ t: 'salam', ...ozum() }); nebz(); };
    function tik() { const i = Date.now(); for (const [id, o] of oy) if (i - o.son > YOX) oy.delete(id); if (cavabli.size > 200) cavabli.clear(); if (tez.size > 200) tez.clear(); if (xett && i - sonN > NEBZ) nebz(); qeybet(i); ciz(); }
    async function gir() {
      if (bag) return ciz(); if (!d.qos && !g.BAGLANTI.varmi) return d.bildir('Söhbət yalnız https ünvanda işləyir.'); const y = bag = {}; ciz();
      const b = await (d.qos || g.BAGLANTI.qos)(KOD, 'meydan', (m) => { if (b0 && bag === b0) gelen(m); }, () => { if (!b0 || bag !== b0) return; const x = b0.hazir(); if (x && !xett) { xett = true; salam(); } else xett = x; ciz(); });
      if (bag !== y) return b.bagla(); bag = b0 = b; clearInterval(t); t = setInterval(tik, Math.max(50, 1000 * vq)); gelis = Date.now(); qeybSay = 0; if (b.hazir()) { xett = true; salam(); } ciz();
    }
    function cix() { if (!bag) return; const b = bag; gonder({ t: 'cix', id: men }); bag = b0 = null; xett = false; clearInterval(t); clearTimeout(zarT); zarT = q = null; oy.clear(); tez.clear(); if (b.bagla) setTimeout(() => b.bagla(), 400); }
    function yaz(m) {
      m = temiz(m, UZUN); if (!m) return false; if (!xett) { d.bildir('Əlaqə qurulur, bir az gözlə.'); return false; } const x = { m: d.kimlik() + d.kimlik(), t: m };
      if (!elave(x, men, d.ad(), true)) { d.bildir('Bir az yavaş yaz.'); return false; } gonder({ t: 'yazi', ...ozum(), x }); sonN = Math.min(sonN, Date.now() - NEBZ + 1500); ciz(); const u = d.$('#shl'); if (u) u.scrollTop = 1e6; return true;
    }

    const deyis = (el, x) => { if (el && el._h !== x) { el._h = x; el.innerHTML = x; return true; } return false; }, sv = (n) => (n > 0 ? ` <em class="svn" title="Səviyyə">${n}</em>` : ''), razi = () => !!d.L.getItem(RAZI) && !!d.ad();
    const XEBER = 'Burada tanımadığın adamlar da olur. Telefon nömrəni, ünvanını və soyadını yazma.';
    const gorunus = () => `<header class="bas qurbas"><button data-act="get" data-v="oyun">‹ Oyunlar</button><h1>Söhbət otağı</h1></header><div class="tor">${!razi()
      ? `<section class="genis"><h2>Girməzdən əvvəl</h2><p>${XEBER}</p><p class="ust10">Kimsə xoşuna gəlməsə, adına toxunub onu gizlədə bilərsən.</p><button class="d esas ust10" data-act="sh-gir">Daxil ol</button></section>`
      : `<section class="genis shyaz"><h2 id="shbas"></h2><ul id="shl" class="shl"></ul><div id="shsm" class="smpanel" hidden><div class="smtab" role="tablist" aria-label="Smaylik mövzuları">${SM.MOVZU.map((m, i) => `<button type="button" role="tab" data-act="sh-smtab" data-v="${i}" aria-label="${h(m.ad)}">${m.l[0].svg}</button>`).join('')}</div><div class="smler"></div></div><form class="sira shform" data-form="sh-yazi"><button type="button" class="smac" data-act="sh-smac" aria-label="Smayliklər" aria-expanded="false">${SM.MOVZU[0].l[0].svg}</button><input name="t" maxlength="${UZUN}" placeholder="Mesaj yaz" aria-label="Mesaj" autocomplete="off" enterkeyhint="send"><button class="d esas">Göndər</button></form><p class="izah ust10">${XEBER}</p></section><section class="genis"><h2>Burada olanlar</h2><ul id="shoy" class="shoy"></ul></section>`}</div>`;
    const ic = (t) => { const s = SM.tap(t); return s ? `${s.svg}<span>${h(s.ad)}</span>` : h(t); };
    const setir = (x) => `<li class="${x.id === men ? 'oz' : bot(x.id) ? 'pr ' + x.id : ''}${SM.tap(x.t) ? ' sm' : ''}">${x.id === men ? '' : bot(x.id) ? `<b>${PR[x.id]}</b>` : `<button data-act="sh-gizlet" data-v="${h(x.id)}" aria-label="${h(x.ad)}: gizlət">${h(x.ad)}</button>`}${ic(x.t)}</li>`;
    /* Smayliklər: otaqdakı bölmənin eynisi */
    let smNo = 0;
    function smCiz(no) { smNo = no; const p = d.$('#shsm'); if (!p) return; [...p.querySelectorAll('[role=tab]')].forEach((b, i) => b.setAttribute('aria-selected', i === no)); const s = p.querySelector('.smler'); deyis(s, SM.MOVZU[no].l.map((x) => `<button type="button" data-act="sh-sm" data-v=":${h(x.ad)}:">${x.svg}<span>${h(x.ad)}</span></button>`).join('')); s.scrollTop = 0; }
    function smAc() { const p = d.$('#shsm'), ac = p.hidden; if (ac) { smCiz(smNo); d.$('.shform input').blur(); } p.hidden = !ac; p.parentNode.classList.toggle('smacik', ac); d.$('.shform .smac').setAttribute('aria-expanded', ac); d.$('#shl').scrollTop = 1e6; }
    function ciz() {
      const u = d.$('#shl'); if (!u) return; deyis(d.$('#shbas'), !xett ? 'Qoşulur…' : oy.size ? `Burada ${oy.size + 1} nəfər var` : 'Hələ yalnız sən varsan');
      const asagi = u.scrollHeight - u.scrollTop - u.clientHeight < 60, q = l.filter((x) => !gizli.has(x.id));
      if (deyis(u, q.length ? q.map(setir).join('') : '<li class="bos">Hələ mesaj yoxdur. Birinci sən salam ver!</li>') && asagi) u.scrollTop = 1e6;
      deyis(d.$('#shoy'), [`<li><span>${h(temiz(d.ad(), 20))} (sən)${sv(d.sv())}</span></li>`, ...[...oy.values()].map((o) => `<li class="${gizli.has(o.id) ? 'gizli' : ''}"><span>${h(o.ad)}${sv(o.sv)}</span><button class="link" data-act="sh-gizlet" data-v="${h(o.id)}">${gizli.has(o.id) ? 'Göstər' : 'Gizlət'}</button></li>`)].join(''));
    }
    async function gizlet(id) {
      if (gizli.has(id)) gizli.delete(id); else { const a = (oy.get(id) || l.find((x) => x.id === id) || { ad: '?' }).ad; if (!await d.sor(`${a} gizlədilsin? Yazdıqlarını görməyəcəksən.`, 'Gizlət')) return; gizli.add(id); }
      try { d.L.setItem(GIZLI, JSON.stringify([...gizli].slice(-300))); } catch {} ciz();
    }
    if (g.document && document.addEventListener) document.addEventListener('visibilitychange', () => { if (!document.hidden && bag && bag.oyat) { bag.oyat(); if (xett) salam(); } });
    const act = { 'sh-gir': () => d.adla(() => { d.L.setItem(RAZI, '1'); d.yenile(); }), 'sh-gizlet': gizlet, 'sh-smac': smAc, 'sh-smtab': (x) => smCiz(+x), 'sh-sm': yaz };
    return { act, gorunus, ac: () => { if (razi()) gir(); }, cix, yaz, icinde: () => !!bag, yazilar: () => l, adamlar: () => [...oy.values()] };
  }
  g.SOHBET = { qur, KOD, MIRAY, SONA, onundur };
})(typeof window !== 'undefined' ? window : globalThis);
