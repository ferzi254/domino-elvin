/* Otaq rejimi: hər kəs öz telefonunda. Otağı açan telefon oyunu idarə edir (sahib), qalanları əmr göndərir və vəziyyəti göstərir. */
window.OTAQ_QUR = function (d) {
  'use strict';
  const { S, $, $$, h, K, SES, O, yaz, ciz, get, bildir, sor, secim, acarHtml, vaxtYaz, tesaduf, kimlik, REJIM } = d;
  const YER = 'basa-sal-otaq', HERF = 'ABCDEFGHKMNPQRSTUVXYZ23456789';
  const SM = window.SMAYLIK, TS = window.TERS, ZR = window.ZARAFAT, MS = window.MASA, OY = window.OYUNLAR, PR = window.PROFIL, MINI = ['cesaret', 'ters', 'gemi', 'ilan', ...Object.keys(MS.OYUN)];
  const ILKOYUN = window.MARKA && window.MARKA.domino ? 'domino' : ''; // «Domino Elvin»də otaq söz oyunu ilə yox, domino ilə açılır
  let men = localStorage.getItem('basa-sal-men');
  if (!men) { men = kimlik() + kimlik(); localStorage.setItem('basa-sal-men', men); }
  let bag = null, rol = '', kod = '', ad = '', xett = false, saatT = null, oyaq = null, linkKod = '', yerli = false; // yerli: otaqsız oyun, hər şey bu telefonda gedir, şəbəkəyə heç nə göndərilmir
  let R = null;            // sahibin əsl vəziyyəti
  let D = null, sonHal = 0; // ekranda göstərilən vəziyyət (hamıda eyni)
  let E = {};              // sahibin öz işi: cari söz, son tarixlər
  const oxu = () => { try { return JSON.parse(localStorage.getItem(YER) || 'null'); } catch { return null; } };
  const saxla = () => { try { localStorage.setItem(YER, JSON.stringify({ rol, kod, ad, yerli, vaxt: Date.now(), R: rol === 'sahib' ? R : null, oy: D ? D.oy.map((o) => ({ id: o.id, ad: o.ad })) : [] })); } catch {} };
  /* Çıxandan sonra təkrar girmək üçün son otaq. Otağı quran üçün oyunun vəziyyəti də qalır ki, eyni kodla yenidən aça bilsin */
  const SONYER = 'basa-sal-sonotaq';
  const sonOtaq = () => { try { const x = JSON.parse(localStorage.getItem(SONYER) || 'null'); return x && /^[A-Z0-9]{6}$/.test(x.kod) && (x.rol !== 'sahib' || x.R) ? x : null; } catch { return null; } };
  const sonYaz = (x, oy) => { try { localStorage.setItem(SONYER, JSON.stringify({ rol: x.rol, kod: x.kod, ad: x.ad, R: x.R || null, kim: (oy || []).filter((o) => o.id !== men).map((o) => o.ad).slice(0, 5) })); } catch {} };
  /* Bağlanmadan qalmış otaq və ya otaqsız oyun: 30 dəqiqə ərzində ana səhifədəki düymə ilə qaldığı yerə qayıdılır */
  function yarimciq() { const e = bag ? null : oxu(); return e && Date.now() - e.vaxt < 30 * 60000 && e.ad && (e.rol !== 'sahib' || e.R) && (!e.yerli || (e.R && e.R.hal !== 'lobbi')) ? e : null; }
  function qayitHtml() {
    const e = yarimciq(); if (!e) return ''; const kim = (e.oy || []).filter((o) => o.id !== men).map((o) => o.ad).slice(0, 3).join(', ');
    return `<button class="otaqac qayit" data-act="o-davam"><span><b>${e.yerli ? `Oyuna qayıt: ${h(OY.ad(e.R.oyun))}` : `Otağa qayıt: ${h(e.kod)}`}</b><small>${kim ? h(kim) + ' ilə' : e.yerli ? 'Oyun bağlanmayıb' : 'Otaqdan çıxmamısan'}</small></span><i>›</i></button>`;
  }
  const sahib = () => rol === 'sahib';
  const tap = (l, id) => l.find((x) => x.id === id);
  const komandali = (r) => r.bolgu === 'komanda' && !r.oyun && !MINI.includes(r.rejim); // çarx və mini oyunlarda komanda yoxdur

  const ozSozlu = (r) => r.veren === 'oyuncu' && !r.oyun && !MINI.includes(r.rejim); // sözləri oyunçular yazır

  /* ================= Oyunun idarəsi (yalnız sahibin telefonunda) ================= */
  const onlayn = () => R.oy.filter((o) => o.on && !o.bot);
  /* Otaqda tək olanda «İlan» və «Gəmi döyüşü»ndə rəqib proqramın özüdür. Miray yalnız oyun gedəndə siyahıya düşür, otaqda və sayda görünmür */
  const MIRAY = 'miray', miniOyun = () => (R.hal === 'gemi' ? R.gm : R.hal === 'ilan' ? R.il : null);
  function mirayGir() { if (onlayn().length === 1 && !tap(R.oy, MIRAY)) R.oy = [...R.oy, { id: MIRAY, ad: 'Miray', xal: R.mxal || 0, k: '', on: true, bot: true }]; }
  function mirayCix() { const o = tap(R.oy, MIRAY), M = miniOyun(); if (o && (!M || M.hal === 'kim')) { R.mxal = o.xal; R.oy = R.oy.filter((x) => x !== o); } }
  /* Mirayın gedişləri: bir az fikirləşib edir ki, insan kimi görünsün. İlanını js/ilan.js sürür */
  function mirayTik(t) {
    const M = miniOyun(), i = M && M.l ? M.l.findIndex((x) => (x.id || x) === MIRAY) : -1, gemi_ = R.hal === 'gemi';
    const is = i < 0 ? '' : gemi_ ? (M.hal === 'duz' && !M.l[i].hazir ? 'duz' : M.hal === 'gedir' && M.nov === i ? `vur${M.son ? M.son.no : 0}` : '') : M.hal === 'hazir' && !M.hz[i] ? 'hazir' : '';
    if (!is) { E.mir = null; return; } const n = `${M.no}/${is}`; if (!E.mir || E.mir.n !== n) { E.mir = { n, t: t + 1200 + tesaduf(1200) }; return; } if (t < E.mir.t) return; E.mir = null;
    if (is === 'duz') emr(MIRAY, 'gemihazir', window.GEMI.tesadufi()); else if (gemi_) emr(MIRAY, 'gemivur', window.GEMI.agil(M.l[1 - i].v, M.l[1 - i].bat)); else emr(MIRAY, 'ilanhazir');
  }
  function komandaDuzelt() {
    while (R.kom.length < 2) R.kom.push({ id: kimlik(), ad: `${R.kom.length + 1}-ci komanda`, xal: 0, son: '' });
    R.oy.forEach((o) => { if (!tap(R.kom, o.k)) o.k = [...R.kom].sort((a, b) => R.oy.filter((x) => x.k === a.id).length - R.oy.filter((x) => x.k === b.id).length)[0].id; });
  }
  const xalYeri = (id) => { const o = tap(R.oy, id); return o && komandali(R) ? tap(R.kom, o.k) : o; };
  function siradaki() {
    const l = onlayn(); if (!l.length) return '';
    if (!komandali(R)) { const i = R.oy.findIndex((o) => o.id === R.e); for (let a = 1; a <= R.oy.length; a++) { const o = R.oy[(i + a + R.oy.length) % R.oy.length]; if (o.on) return o.id; } return ''; }
    komandaDuzelt();
    const indi = tap(R.oy, R.e), ki = indi ? R.kom.findIndex((k) => k.id === indi.k) : -1;
    if (ki >= 0) R.kom[ki].son = indi.id;
    for (let a = 1; a <= R.kom.length; a++) { const k = R.kom[(ki + a + R.kom.length) % R.kom.length], u = l.filter((o) => o.k === k.id); if (u.length) return u[(u.findIndex((o) => o.id === k.son) + 1) % u.length].id; }
    return '';
  }
  const qalan = () => (R.hal === 'gedir' ? Math.max(0, E.son - Date.now()) : R.qaliq);
  function yay() {
    if (!R) return; const ozum = tap(R.oy, men); if (ozum) { ozum.sv = PR.sv(); ozum.sk = PR.sk(); }
    mirayCix(); R.n++; R.rejim = R.hal === 'lobbi' ? S.rejim : R.rejim;
    if (R.hal === 'lobbi') { R.vaxt = S.vaxt[S.rejim]; R.sv = S.seviyye; R.veren = S.veren[S.rejim]; if (komandali(R)) komandaDuzelt(); }
    const m = { ...R, gx: undefined, mx: undefined, tq: 1, t: 'hal', qaliq: qalan(), trq: R.tr && R.tr.hal === 'tap' ? Math.max(0, E.trSon - Date.now()) : 0, dcq: R.dc && E.dcSon ? Math.max(0, E.dcSon - Date.now()) : 0, oy: R.oy.map((o) => ({ ...o })), kom: R.kom.map((k) => ({ ...k })) };
    if (ozSozlu(R)) { m.vs = {}; S.verilen.forEach((v) => { m.vs[v.kim] = (m.vs[v.kim] || 0) + 1; }); m.vsay = S.verilen.length; m.sozvar = hovuz().length > 0; }
    m.soz = E.soz && ['gedir', 'faul', 'pauza'].includes(R.hal) ? { kime: gorenler(), t: E.soz.t, kok: E.soz.kok || '', kim: E.soz.v ? E.soz.v.kim : '' } : null;
    E.gonderildi = Date.now(); bag.gonder(m); saxla(); halGeldi(JSON.parse(JSON.stringify(m)));
  }
  // Sözü izah edən və (komanda oyununda) qaydaya nəzarət edən rəqiblər görür
  function gorenler() { const e = tap(R.oy, R.e); return R.oy.filter((o) => o.id === R.e || (E.soz && E.soz.v && E.soz.v.kim === o.id) || (komandali(R) && e && o.k !== e.k)).map((o) => o.id); }

  /* Növbədəki oyunçuya düşə bilən sözlər. Oyunçular yazanda sözü bilməyən ən azı bir tapan qalmalıdır */
  function hovuz() {
    if (!ozSozlu(R)) return d.hovuz();
    const e = tap(R.oy, R.e), tapan = R.oy.filter((o) => o.on && e && o.id !== e.id && (!komandali(R) || o.k === e.k));
    const l = S.verilen.filter((v) => { const y = tap(R.oy, v.kim); return !y || v.kim === R.e || (komandali(R) ? !e || y.k !== e.k : tapan.some((o) => o.id !== v.kim)); }), b = l.filter((v) => v.kim !== R.e);
    return (b.length ? b : l).map((v) => ({ a: K.acar(v.t), t: v.t, v }));
  }
  function basla() {
    const l = onlayn();
    if (l.length < 2) return bildir('Oyun üçün ən azı 2 nəfər qoşulmalıdır.');
    R.rejim = S.rejim; R.vaxt = S.vaxt[S.rejim]; R.veren = S.veren[S.rejim];
    if (R.rejim === 'cesaret') { R.hal = 'carx'; R.carx = null; R.dc = null; return yay(); }
    if (komandali(R)) {
      komandaDuzelt();
      const dolu = R.kom.map((k) => l.filter((o) => o.k === k.id).length).filter(Boolean);
      if (dolu.length < 2 || dolu.some((x) => x < 2)) return bildir('Hər komandada ən azı 2 nəfər olmalıdır (cəmi 4). Az adamla «Hər kəs özü üçün» seçin.');
    }
    if (!ozSozlu(R) && !hovuz().length) return bildir('Söz qalmayıb. Aşağıdakı «Sıfırla» düyməsini basın və ya mənbə seçin.');
    novbeVer(siradaki());
  }
  function novbeVer(id) { R.e = id; R.hal = 'hazir'; R.netice = []; R.mesaj = []; R.faul = null; R.qaliq = R.vaxt * 1000; R.kart = R.kart || 0; E.soz = null; yay(); }
  function yeniSoz() {
    const hv = hovuz(); if (!hv.length) return bitir('Sözlər bitdi');
    E.soz = hv[tesaduf(hv.length)]; if (E.soz.v) S.verilen = S.verilen.filter((v) => v !== E.soz.v); else d.islenen().add(E.soz.a);
    yaz(); R.kart++; R.mesaj = [];
  }
  const dayan = () => { R.qaliq = qalan(); };
  const davam = () => { E.son = Date.now() + R.qaliq; R.hal = 'gedir'; };
  function xalYaz(x, isare) {
    const e = xalYeri(R.e), f = x.kim && x.kim !== R.e ? xalYeri(x.kim) : null;
    if (x.n === 'tapdi') { if (e) e.xal += isare; if (f && f !== e) f.xal += isare; }
    if (x.n === 'faul-' && e) e.xal -= isare;
  }
  function qeyd(n, kim) { const x = { t: E.soz.t, n, kim: kim || '' }; R.netice.push(x); xalYaz(x, 1); }
  function tapildi(kim) { qeyd('tapdi', kim); R.faul = null; yeniSoz(); }
  function bitir(basliq) { if (R.hal !== 'son') { dayan(); R.hal = 'son'; R.basliq = basliq; R.faul = null; const e = R.e; R.nov = siradaki(); R.e = e; } }
  function faul(f) { dayan(); R.hal = 'faul'; R.faul = f; E.faulT = f.mik ? 0 : Date.now() + 1900; }
  function faulTetbiq() {
    R.faul = null; davam();
    const cz = d.ayar(R.rejim, 'cerime'); if (cz !== 'xeber') { qeyd(cz === 'minus' ? 'faul-' : 'faul'); yeniSoz(); }
  }
  /* Yazılan təxmin sözün özüdürmü? Şəkilçi və hərf işarəsi (ə/e, ş/s) fərqi keçir, kök kifayət etmir */
  function dogruTexmin(metn, soz) {
    const ds = K.parcala(metn).map(K.sade), ps = K.parcala(soz).filter((p) => !K.KOMEKCI.has(p)).map(K.sade);
    if (ds.join('') && ds.join('') === K.parcala(soz).map(K.sade).join('')) return true; // bitişik və ya olduğu kimi yazılıb
    return ps.length > 0 && ps.every((p) => ds.some((x) => x === p || (p.length > 2 && x.startsWith(p) && x.length - p.length <= 4) || (p.length > 4 && x.length >= Math.max(3, p.length - (ps.length > 1 ? 3 : 2)) && p.startsWith(x))));
  }

  /* «Tərs səs»: növbəsi çatan cümlə deyir, qalanlar tərsini eşidib əslini yazışmada yazı və ya səslə göndərir */
  const TERSVAXT = 90, sesMeta = (x) => (x && typeof x.id === 'string' && x.id.length < 41 && x.n > 0 && x.n <= 14 && x.san > 0 && x.san < 9 ? { id: x.id, n: Math.floor(x.n), san: +x.san } : null);
  function tersVer(id) { R.rejim = 'ters'; R.hal = 'ters'; R.e = id; R.faul = null; E.soz = null; R.tr = { hal: 'yaz', no: ((R.tr && R.tr.no) || 0) + 1, ses: null, kim: '', xal: 0, bas: R.yazNo }; yay(); }
  function tersBitir(kim, xal) { const o = tap(R.oy, kim), e = R.e; if (o) o.xal += xal; R.tr = { ...R.tr, hal: 'son', kim: o ? kim : '', xal: o ? xal : 0 }; R.nov = siradaki(); R.e = e; }

  /* Yazışmada proqramın özü (adı Miray) hərdənbir məzəli cavab yazır. Söz tutulan və ya cəld oyun gedəndə susur ki, sözü açmasın, mane olmasın */
  const zarOlar = () => ['lobbi', 'ters', 'hazir', 'son', 'carx', 'secim', 'dc', 'gemi', 'masa'].includes(R.hal);
  function zarQur(o, t) {
    const z = E.zar = E.zar || { islenen: new Set() }, kim = SM.tap(t) ? '' : ZR.muraciet(t); if (z.vaxt || !zarOlar()) return;
    /* Mirayın və ya Sonanın adı çəkilib: adı çəkilən özü, mesajda deyilənə uyğun cavab verir */
    if (kim && Date.now() - (z.adli || 0) > 2500) { z.adli = z.son = Date.now(); z.say = 0; z.kim = kim; z.metn = ZR.adli(t, kim, { ad: o.ad }, z.islenen, tesaduf); z.vaxt = Date.now() + 1200 + tesaduf(1400); return; }
    if (!ZR.vaxtdir(z, t, Date.now())) return; z.kim = 'M';
    z.metn = ZR.cavab(t, { ad: o.ad, smaylik: !!SM.tap(t), ters: R.hal === 'ters' && R.tr.hal === 'tap' && o.id !== R.e }, z.islenen, tesaduf); z.vaxt = Date.now() + 1400 + tesaduf(1800);
  }
  function zarYaz() { E.zar.vaxt = 0; if (!zarOlar()) return false; R.yazNo++; R.yaz = [...R.yaz, { no: R.yazNo, id: 'proqram', ad: E.zar.kim === 'S' ? 'Sona' : 'Miray', t: E.zar.metn, pr: true }].slice(-50); return true; }

  function emr(id, a, v, kart, mid) {
    if (!R) return;
    const o = tap(R.oy, id), sah = id === men, izah = id === R.e; if (!o) return;
    const mini = { sah, bildir, get on() { return R.oy.filter((x) => x.on); } }; if (sah && R.hal === 'lobbi' && (a === 'ilan' || a === 'gemi')) mirayGir();
    const gedir = R.hal === 'gedir' && kart === R.kart, secilen = R.carx && id === R.carx.id;
    if (a === 'basla' && sah && R.hal === 'lobbi') return basla();
    if (a === 'sozver' && ozSozlu(R) && ['lobbi', 'hazir', 'son'].includes(R.hal)) { // oyunçu oyun üçün söz yazdı
      const t = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 60), k = K.acar(t);
      if (!k || S.verilen.length >= 400 || S.verilen.some((x) => K.acar(x.t) === k)) return;
      S.verilen.push({ t, kim: id }); yaz();
    }
    else if (a === 'hazir' && R.hal === 'hazir' && (izah || sah)) { if (!hovuz().length) return; R.hal = 'say'; E.sayT = Date.now() + 2600; }
    else if (a === 'otur' && R.hal === 'hazir' && sah) return novbeVer(siradaki());
    else if (a === 'tapdi' && gedir && izah) tapildi(tap(R.oy, v) ? v : '');
    else if (a === 'kec' && gedir && izah) { qeyd('kec'); yeniSoz(); }
    else if (a === 'faul' && gedir) faul({ kim: o.ad });
    else if (a === 'mikfaul' && gedir && izah) faul({ mik: true, d: String(v.d).slice(0, 40), k: String(v.k).slice(0, 40) });
    else if (a === 'faulcavab' && R.hal === 'faul' && R.faul.mik && (izah || sah)) {
      if (v === 'men') faulTetbiq(); else if (v === 'sehv') { R.faul = null; davam(); } else { davam(); tapildi(tap(R.oy, v) ? v : ''); }
    }
    else if (a === 'mesaj' && gedir) {
      const t = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 80); if (!t) return;
      if (izah) {
        if (R.rejim !== 'soz') return;
        const x = K.yoxla(t, E.soz.t, E.soz.kok);
        if (x.length) faul({ d: x[0].deyilen, k: x[0].kok }); else R.mesaj.push({ ad: o.ad, t, ip: true });
      } else {
        if (gorenler().includes(id)) return;
        if (dogruTexmin(t, E.soz.t)) tapildi(id); else R.mesaj.push({ ad: o.ad, t });
      }
      R.mesaj = R.mesaj.slice(-8);
    }
    else if (a === 'ters' && sah && R.hal === 'lobbi') { if (onlayn().length < 2) return bildir('Otaqda «Tərs səs» üçün ən azı 2 nəfər lazımdır. Bir telefonla oynamaq üçün oyunun öz səhifəsindən başlayın.'); R.rejim = 'ters'; return tersVer(siradaki()); }
    else if (a === 'tersses' && izah && R.hal === 'ters' && R.tr.hal === 'yaz') { const m = sesMeta(v); if (!m) return; R.tr = { ...R.tr, hal: 'tap', ses: m, bas: R.yazNo }; E.trSon = Date.now() + (TERSVAXT + m.san) * 1000; }
    else if (a === 'terskec' && R.hal === 'ters' && R.tr.hal === 'yaz' && (izah || sah)) return tersVer(siradaki());
    else if (a === 'tersbitir' && R.hal === 'ters' && R.tr.hal === 'tap' && (izah || sah)) tersBitir('', 0);
    else if (a === 'duz' && izah && R.hal === 'ters' && (R.tr.hal === 'tap' || (R.tr.hal === 'son' && !R.tr.kim))) { // vaxt bitəndən sonra da son cavabı saymaq olar
      const x = R.yaz.find((y) => y.no === v && y.no > R.tr.bas && y.id !== R.e && !y.pr); if (!x) return;
      R.yaz = R.yaz.map((y) => (y === x ? { ...y, duz: true } : y)); tersBitir(x.id, R.tr.hal === 'tap' && E.trSon - Date.now() > TERSVAXT * 500 ? 2 : 1);
    }
    else if (a === 'tersnov' && R.hal === 'ters' && R.tr.hal === 'son' && (sah || id === R.nov)) { const n = tap(R.oy, R.nov); return tersVer(n && n.on ? n.id : siradaki()); }
    else if (a === 'yazi') { // otağın yazışması: istənilən vaxt, hamı
      const ses = v && typeof v === 'object' ? sesMeta(v.ses) : null; if (ses && (R.hal !== 'ters' || izah)) return;
      const t = ses ? 'Səsli cavab' : String(v || '').replace(/\s+/g, ' ').trim().slice(0, 200), indi = Date.now(), m = typeof mid === 'string' ? mid.slice(0, 40) : '';
      if (m && (R.yazQ.includes(m) || R.yaz.some((x) => x.m === m))) return yay(); // təkrar gələn mesaj: çatdığını yenidən bildir
      const tez = E.yazS = E.yazS || {}; tez[id] = (tez[id] || []).filter((x) => indi - x < 4000); if (!t || tez[id].length >= 14) return; // həddən tez yazılanı telefon özü sonra təkrar göndərir
      tez[id].push(indi); if (m) R.yazQ = [...R.yazQ, m].slice(-30);
      if (E.soz && ['gedir', 'faul', 'pauza'].includes(R.hal)) {
        // Yazışma ilə söz açılmasın: izah edən yazarsa, fauldur, tapan düz yazarsa, tapılmış sayılır
        const x = gorenler().includes(id) ? K.yoxla(SM.metn(t, true), E.soz.t, E.soz.kok) : [];
        if (izah && R.rejim === 'sinema') return yay();
        if (x.length) { if (!izah || R.hal !== 'gedir') return yay(); faul({ d: x[0].deyilen, k: x[0].kok }); return yay(); }
        if (R.hal === 'gedir' && !gorenler().includes(id) && !SM.tap(t) && dogruTexmin(t, E.soz.t)) { tapildi(id); return yay(); }
      }
      R.yazNo++; R.yaz = [...R.yaz, { no: R.yazNo, id, ad: o.ad, t, m, ...(ses ? { ses } : {}) }].slice(-50); zarQur(o, t);
    }
    else if (a === 'pauza' && R.hal === 'gedir' && (izah || sah)) { dayan(); R.hal = 'pauza'; }
    else if (a === 'davam' && R.hal === 'pauza' && (izah || sah)) davam();
    else if (a === 'bitir' && R.hal === 'pauza' && (izah || sah)) { qeyd('kec'); bitir('Növbə bitdi'); }
    else if (a === 'duzelt' && R.hal === 'son' && sah && R.netice[v]) { const x = R.netice[v]; xalYaz(x, -1); x.n = x.n === 'tapdi' ? 'kec' : 'tapdi'; xalYaz(x, 1); }
    else if (a === 'novbeti' && R.hal === 'son' && (sah || id === R.nov)) { const n = tap(R.oy, R.nov); if (!ozSozlu(R) && !hovuz().length) { bildir('Sözlər bitib. Menyuda «Sıfırla» düyməsini basın.'); return; } return novbeVer(n && n.on ? n.id : siradaki()); }
    else if (a === 'lobbi' && sah) { R.hal = 'lobbi'; R.faul = null; R.dc = null; R.carx = null; R.tr = null; R.gm = R.gx = R.il = R.ms = R.mx = null; E.soz = null; }
    else if (a === 'danis') { if (!window.DANISIQ.emr(R, id, v)) return; }
    else if (a in MS.OYUN || /^m(qur|sec|davam|yeni|evez|g)$/.test(a)) { if (!MS.emr(R, id, a, v, { sah, on: onlayn() })) return; E.soz = null; } // js/masa.js
    else if (/^ilan/.test(a)) { if (!ilan.emr(R, id, a, v, mini)) return; E.soz = null; }
    else if (/^gemi/.test(a)) { if (!window.GEMI.emr(R, id, a, v, mini)) return; E.soz = null; }
    else if (a === 'firlat' && (R.hal === 'carx' || (R.hal === 'secim' && (sah || secilen)))) {
      const l = onlayn(); if (l.length < 2) return bildir('Çarx üçün ən azı 2 nəfər lazımdır.');
      const i = tesaduf(l.length); R.carx = { l: l.map((x) => ({ id: x.id, ad: x.ad })), i, id: l[i].id, ad: l[i].ad, kenar: tesaduf(700) / 1000 - 0.35, no: ((R.carx && R.carx.no) || 0) + 1 };
      R.dc = null; R.hal = 'firlanir'; E.firT = Date.now() + 4900;
    }
    else if (a === 'dc' && ['secim', 'dc'].includes(R.hal) && (secilen || sah)) {
      const nov = v === 'cesaret' ? 'cesaret' : 'dogru';
      if (R.veren === 'oyuncu') { R.dc = { nov, t: '', oz: true, no: Date.now() }; R.hal = 'dc'; E.dcSon = 0; return yay(); }
      const hv = d.cesaretHovuz(nov);
      if (!hv.length) { d.cesaretHovuz(nov, true).forEach((x) => d.islenen().delete(x.a)); return emr(id, a, v, kart); }
      const x = hv[tesaduf(hv.length)]; d.islenen().add(x.a); yaz(); R.dc = { nov, t: window.CESARET_METN(x.t, R.oy.filter((y) => y.on && y.id !== R.carx.id).map((y) => y.ad)), no: Date.now() }; R.hal = 'dc'; E.dcSon = 0;
    }
    else if (a === 'dcyaz' && R.hal === 'dc' && R.dc.oz && !R.dc.t && id !== R.carx.id) { // sualı oyunçulardan biri yazdı
      const t = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 200); if (!t) return;
      R.dc = { ...R.dc, t, kim: o.ad };
    }
    else if (a === 'dcvaxt' && R.hal === 'dc' && !E.dcSon && (secilen || sah)) E.dcSon = Date.now() + R.vaxt * 1000;
    else if ((a === 'dcoldu' || a === 'dcimtina') && R.hal === 'dc' && (secilen || sah)) { const y = xalYeri(R.carx.id); if (a === 'dcoldu' && y) y.xal++; R.hal = 'carx'; R.dc = null; E.dcSon = 0; }
    else return;
    yay();
  }

  function qonaqdan(m) {
    if (!R || typeof m.id !== 'string' || m.id.length > 60) return;
    let o = tap(R.oy, m.id);
    if (m.t === 'salam' || m.t === 'nebz') {
      if (m.t === 'salam') R.qov = R.qov.filter((x) => x !== m.id);
      if (R.qov.includes(m.id)) return yay();
      const evvel = o && o.on;
      if (!o) {
        if (R.oy.length >= 24) return;
        let t = String(m.ad || 'Oyunçu').replace(/\s+/g, ' ').trim().slice(0, 20) || 'Oyunçu'; const esas = t.slice(0, 17);
        for (let i = 2; R.oy.some((x) => K.kicik(x.ad) === K.kicik(t)); i++) t = `${esas} ${i}`;
        const g = E.getden && E.getden[m.id]; // çıxıb qayıdanın xalı və komandası itməsin
        o = { id: m.id, ad: t, xal: g ? g.xal : 0, k: g && tap(R.kom, g.k) ? g.k : '', on: true }; R.oy.push(o); if (komandali(R)) komandaDuzelt();
      }
      o.on = true; E.gorulen[m.id] = Date.now(); const sv = Math.min(999, Math.floor(+m.sv) || 0), sk = typeof m.sk === 'string' ? (PR.sekilmi(m.sk) ? m.sk : '') : o.sk || ''; let teze = false; if (sv > 0 && sv !== o.sv) { o.sv = sv; teze = true; } if (sk !== (o.sk || '')) { o.sk = sk; teze = true; } if (teze && evvel && m.t !== 'salam') yay();
      if (!evvel || m.t === 'salam') yay();
    } else if (m.t === 'cix' && o) { if (R.hal === 'lobbi') { R.oy = R.oy.filter((x) => x.id !== m.id); (E.getden = E.getden || {})[m.id] = o; } else o.on = false; yay(); }
    else if (m.t === 'ses' && o) { if (R.hal === 'ters' && sesAl(m, m.id)) bag.gonder({ t: 'ses', s: m.s, k: m.k, n: m.n, d: m.d }); }
    else if (m.t === 'sesver' && o) sesVer(m);
    else if (m.t === 'ild' && o) ilan.donusGeldi(m);
    else if (m.t === 'rtc' && o && String(m.o || m.c || '').length < 12000) { if (m.kime === men) canli.geldi(m); else bag.gonder({ t: 'rtc', id: m.id, kime: m.kime, n: m.n, k: m.k, q: m.q, o: m.o, c: m.c }); }
    else if (m.t === 'et' && o) { E.gorulen[m.id] = Date.now(); if (typeof m.q === 'string') { bag.gonder({ t: 'oldu', kime: m.id, q: m.q.slice(0, 60) }); E.etq = E.etq || new Set(); if (E.etq.has(m.q)) return; E.etq.add(m.q); if (E.etq.size > 300) E.etq.delete(E.etq.values().next().value); } emr(m.id, m.a, m.v, m.kart, m.m); }
  }
  function sahibTik() {
    const t = Date.now(); let deyis = false;
    R.oy.forEach((o) => { if (o.id !== men && !o.bot && o.on && t - (E.gorulen[o.id] || 0) > 16000) { o.on = false; deyis = true; if (R.sd) R.sd = R.sd.filter((x) => x.id !== o.id); } });
    mirayTik(t); if (MS.tik(R, t, E, undefined, yerli ? 0 : MS.AVTO)) deyis = true; elanTik(t);
    if (R.hal === 'say' && t >= E.sayT) { davam(); yeniSoz(); deyis = true; }
    else if (R.hal === 'gedir' && t >= E.son) { R.netice.push({ t: E.soz.t, n: 'vaxt', kim: '' }); bitir('Vaxt bitdi'); deyis = true; }
    else if (R.hal === 'faul' && E.faulT && t >= E.faulT) { E.faulT = 0; faulTetbiq(); deyis = true; }
    else if (R.hal === 'ters' && R.tr.hal === 'tap' && t >= E.trSon) { tersBitir('', 0); deyis = true; }
    else if (R.hal === 'firlanir' && t >= E.firT) { R.hal = 'secim'; deyis = true; }
    else if (R.hal === 'lobbi' && (R.rejim !== S.rejim || R.vaxt !== S.vaxt[S.rejim] || R.sv !== S.seviyye || R.veren !== S.veren[S.rejim])) deyis = true;
    if (E.zar && E.zar.vaxt && t >= E.zar.vaxt && zarYaz()) deyis = true;
    if (deyis || t - E.gonderildi > 4000) yay();
  }

  /* ================= Ümumi otaqlar =================
     Ümumi otağın sahibi hamının bildiyi ortaq kanala qısa elan yazır: otağın kodu, oyun, sahibin adı, neçə nəfər var. Siyahını açan telefon «kim var?» soruşur, sahiblər cavab verir.
     Privat (şifrəli) otaq ora heç nə yazmır */
  const MEYDAN = 'UMUMI-OTAQLAR-1', acixlar = new Map(), qisaAd = (x) => String(x || 'Oyunçu').replace(/\s+/g, ' ').trim().slice(0, 20) || 'Oyunçu'; let elan = null, dinl = null, dinlXett = false, dinlT = null;
  function elanTik(t) {
    if (!R.acix) { if (elan) elanBagla(); return; }
    if (!elan) { const oz = elan = {}; window.BAGLANTI.qos(MEYDAN, 'sahib', (m) => { if (m.t === 'kim' && elan) E.elanT = Math.min(E.elanT || 0, Date.now() - 6000 + tesaduf(500)); }, () => { E.elanT = 0; }).then((b) => { if (elan !== oz) b.bagla(); else elan = b; }); return; }
    if (!elan.gonder || t - (E.elanT || 0) < 6000 || t - (E.elanS || 0) < 900) return; E.elanT = E.elanS = t; elan.gonder({ t: 'elan', kod, oyun: R.oyun || S.rejim, ad, sv: PR.sv(), say: onlayn().length, gedir: R.hal !== 'lobbi' });
  }
  function elanBagla() { const b = elan; elan = null; if (b && b.gonder) b.gonder({ t: 'elan', kod, bagli: true }).then(() => setTimeout(() => b.bagla(), 400)); }
  function elanAl(m) { // başqasının yazdığı məlumatdır: hər sahə yoxlanır
    if (!m || m.t !== 'elan' || typeof m.kod !== 'string' || !/^[A-Z0-9]{6}$/.test(m.kod)) return; if (m.bagli) acixlar.delete(m.kod); else if (typeof m.oyun === 'string' && m.oyun in OY.hamisi && m.say > 0 && m.say < 25 && (acixlar.has(m.kod) || acixlar.size < 60)) acixlar.set(m.kod, { kod: m.kod, oyun: m.oyun, ad: qisaAd(m.ad), sv: Math.min(999, Math.floor(+m.sv) || 0), say: Math.floor(m.say), gedir: !!m.gedir, son: Date.now() }); umumiCiz();
  }
  const svHtml = (o) => (o.sv > 0 ? ` <em class="svn" title="Səviyyə">${+o.sv}</em>` : '');
  function umumiCiz() {
    const u = $('#umumi'); if (!u) return; const id = u.dataset.oyun, l = [...acixlar.values()].filter((x) => !id || x.oyun === id).sort((a, b) => a.gedir - b.gedir || b.say - a.say);
    deyis(u, l.length ? l.map((x) => `<button data-act="o-umumi" data-v="${x.kod}"><span class="oyts" data-oyun="${x.oyun}">${OY.hamisi[x.oyun].sekil}</span><span><b>${h(x.ad)}${svHtml(x)}</b><small>${id ? '' : `${OY.ad(x.oyun)}, `}${x.say} nəfər${x.gedir ? ', oyun gedir' : ', gözləyir'}</small></span><i>Qoşul</i></button>`).join('') : `<p class="izah">${dinlXett ? 'Hələ açıq otaq yoxdur. Birincisini sən yarat.' : 'Siyahı yüklənir…'}</p>`);
  }
  function umumiYoxla() { // siyahı ekranda olanda kanalı dinləyir, ekrandan gedəndə bağlayır
    if (bag || !$('#umumi') || !window.BAGLANTI.varmi) { const b = dinl; dinl = null; dinlXett = false; clearInterval(dinlT); acixlar.clear(); if (b && b.bagla) b.bagla(); return; } umumiCiz(); if (dinl) return;
    const oz = dinl = {}; let b = null; dinlT = setInterval(() => { const t = Date.now(); let d = false; acixlar.forEach((x, k) => { if (t - x.son > 16000) { acixlar.delete(k); d = true; } }); if (d) umumiCiz(); }, 2000);
    window.BAGLANTI.qos(MEYDAN, 'qonaq', (m) => { if (dinl === b) elanAl(m); }, (x) => setTimeout(() => { if (dinl !== b || !b) return; if (x) b.gonder({ t: 'kim' }); setTimeout(() => { if (dinl === b) { dinlXett = x; umumiCiz(); } }, 1500); }, 0)).then((y) => { if (dinl !== oz) return y.bagla(); dinl = b = y; });
  }
  /* Oyunun öz səhifəsindəki otaq hissəsi */
  const DUNYA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.900 9h-3a16 16 0 0 0-1.300-5.600A8 8 0 0 1 18.900 11zM12 4.200c.8 1.100 1.700 3.400 1.900 6.800h-3.800c.2-3.400 1.100-5.700 1.900-6.800zM5.100 13h3a16 16 0 0 0 1.300 5.600A8 8 0 0 1 5.100 13zm3-2h-3a8 8 0 0 1 4.300-5.600A16 16 0 0 0 8.100 11zM12 19.800c-.8-1.100-1.700-3.400-1.900-6.800h3.800c-.2 3.400-1.100 5.700-1.900 6.800zm2.600-1.200a16 16 0 0 0 1.300-5.600h3a8 8 0 0 1-4.300 5.600z"/></svg>', QIFIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zm2 0h6V7a3 3 0 0 0-6 0zm3 4a1.500 1.500 0 0 0-.8 2.800V19h1.600v-2.200A1.500 1.500 0 0 0 12 14z"/></svg>';
  const yaratHtml = (id) => `<section class="genis"><h2>Dostlarla oyna</h2><div class="otaqyarat"><button data-act="o-ac" data-v="acix:${id}">${DUNYA}<b>Ümumi otaq</b><small>Şifrəsizdir, kim istəsə, girib oynayır</small></button><button data-act="o-ac" data-v="sifre:${id}">${QIFIL}<b>Privat otaq</b><small>Şifrəlidir, yalnız çağırdığın adamlar girir</small></button></div></section>`;
  const siyahiYeri = (id) => `<section><h2>Açıq ümumi otaqlar</h2><div id="umumi" data-oyun="${id}" aria-live="polite"><p class="izah">Siyahı yüklənir…</p></div></section>`;
  const sifreHtml = () => `<section><h2>Şifrə ilə qoşul</h2><p class="izah">Otağı yaradanın ekranındakı şifrəni yazın.</p><form class="sira" data-form="o-qos"><input name="kod" class="kodxana" maxlength="8" value="${h(linkKod)}" placeholder="Şifrə" aria-label="Otağın şifrəsi" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="d ${linkKod ? 'esas' : 'ikinci'}">Qoşul</button></form></section>`;
  function oyunOtaq(id) {
    /* Otaqda olanda da seçim görünür: başqa otağa keçmək əvvəlkini bağlayır (o-ac soruşur) */
    if (bag) return `<div class="tor"><section class="genis"><h2>Otaqdasınız: ${h(kod)}</h2><div class="sira">${sahib() && R && R.hal === 'lobbi' ? `<button class="d esas" data-act="o-oyunsec" data-v="${id}">Bu oyunu otaqda seç</button>` : ''}<button class="d ikinci" data-act="get" data-v="otaq">Otağa qayıt</button></div></section>${yaratHtml(id)}</div>`;
    const tez = !OY.hamisi[id].mini ? '' : `<section class="genis tezoyna"><button class="d esas" data-act="${id === 'ters' ? 'ters-tek' : 'o-tek'}" data-v="${id}">${id === 'ters' ? 'Bir telefonda oyna' : 'Dərhal oyna'}</button><p class="izah">${id === 'ters' ? 'Biri cümlə deyir, telefon onu tərsinə səsləndirir, qalanlar əslini tapır.' : `Otaq lazım deyil, ${id === 'gemi' || id === 'ilan' ? 'rəqibin Miray olacaq' : 'boş yerlərdə Miray və dostları oynayır'}.`}</p></section>`;
    return `<div class="tor">${yaratHtml(id)}${tez}${siyahiYeri(id)}${sifreHtml()}</div>`;
  }
  /* «Ümumi otaq»: bu oyunda gözləyən açıq otaq varsa, ora girir, yoxdursa, yenisini açır. Beləcə tanımayan adamlar bir yerə yığılır */
  let axtarir = false;
  async function umumiGir(id, a) {
    if (axtarir || bag) return; axtarir = true; const son = Date.now() + 5000; if (!dinlXett) bildir('Açıq otaq axtarılır…');
    while (!dinlXett && Date.now() < son && $('#umumi')) await new Promise((ok) => setTimeout(ok, 100)); axtarir = false; if (bag || !$('#umumi')) return; // səhifədən çıxıb
    const x = [...acixlar.values()].filter((y) => (!id || y.oyun === id) && !y.gedir && y.say < 24).sort((p, q) => q.say - p.say)[0];
    if (x) gir('qonaq', x.kod, a); else gir('sahib', kodSec(), a, undefined, { acix: true, oyun: id && !REJIM[id] ? id : '' }); ciz(true); bildir(x ? `${x.ad} açan otağa qoşulursan` : 'Açıq otaq yox idi, yenisini açdın');
  }
  const kodSec = () => Array.from({ length: 6 }, () => HERF[tesaduf(HERF.length)]).join('');

  /* ================= Qoşulma ================= */
  const et = (a, v, m) => { const kart = D ? D.kart : 0; if (sahib()) emr(men, a, v, kart, m); else if (bag) { const q = kimlik() + kimlik(), x = { t: 'et', id: men, a, v, kart, m, q }; bag.gonder(x); if (D && D.tq && a !== 'yazi') etNovbe.push({ x, say: 1, son: Date.now() }); } };
  /* Yolda itən əmr: sahib hər əmrə «oldu» deyir, təsdiq gəlməyən təkrar gedir (yazışmanın öz növbəsi var) */
  let etNovbe = [];
  function etCek() { const t = Date.now(); etNovbe = etNovbe.filter((y) => y.say < 5 || t - y.son < 1200); etNovbe.forEach((y) => { if (t - y.son < 1200) return; y.son = t; y.say++; bag.gonder(y.x); }); }
  /* Səs otağın vəziyyətinə yazılmır: hissə-hissə ayrıca gedir, çatmayan hissəni telefon özü istəyir */
  const SESLER = new Map(), HISSE = 6000;
  const sesYeri = (s, n, kim) => { let x = SESLER.get(s); if (!x) { x = { n, kim, p: Array(n).fill(null), pcm: null, son: Date.now(), say: 0 }; SESLER.set(s, x); if (SESLER.size > 16) SESLER.delete(SESLER.keys().next().value); } return x; };
  function sesAl(m, kim = '') {
    if (typeof m.s !== 'string' || m.s.length > 40 || typeof m.d !== 'string' || m.d.length > HISSE || !(m.n > 0 && m.n <= 14) || !(m.k >= 0 && m.k < m.n)) return false;
    const x = sesYeri(m.s, m.n, kim); if (x.n !== m.n || x.p[m.k]) return false;
    x.p[m.k] = m.d; x.kim = x.kim || kim; x.son = Date.now(); if (sesHazir(m.s)) tersYenile(); return true;
  }
  const sesHazir = (s) => { const x = SESLER.get(s); return !!x && x.p.every(Boolean); };
  const sesPcm = (s) => { const x = SESLER.get(s); if (!x.pcm) x.pcm = TS.boyut(TS.b64ac(x.p.join(''))); return x.pcm; };
  async function sesYolla(s, hansi) { const x = SESLER.get(s); if (x) for (const k of hansi || x.p.keys()) { if (!bag || !bag.gonder) return; if (x.p[k]) { bag.gonder({ t: 'ses', id: men, s, k, n: x.n, d: x.p[k] }); await new Promise((ok) => setTimeout(ok, 40)); } } }
  const sesVer = (m) => { if (SESLER.has(m.s) && Array.isArray(m.k)) sesYolla(m.s, m.k.slice(0, 14)); };
  function sesPaket(pcm) {
    const t = TS.b64(TS.kicilt(pcm)), id = kimlik() + kimlik(), p = t.match(new RegExp(`.{1,${HISSE}}`, 'g')); SESLER.set(id, { n: p.length, kim: men, p, pcm: null, son: 0, say: 0 });
    return { id, n: p.length, san: Math.max(0.1, Math.round((pcm.length / TS.TEZLIK) * 10) / 10) };
  }
  function sesIste() { // çatmayan hissələr
    if (!D || D.hal !== 'ters') return; const l = D.yaz.slice(-8).filter((x) => x.ses).map((x) => [x.ses, x.id]); if (D.tr.ses) l.push([D.tr.ses, D.e]);
    for (const [m, kim] of l) { const x = sesYeri(m.id, m.n, kim); if (sesHazir(m.id) || kim === men || Date.now() - x.son < 2000 || x.say > 15) continue; x.son = Date.now(); x.say++; bag.gonder({ t: 'sesver', id: men, kime: kim, s: m.id, k: [...x.p.keys()].filter((k) => !x.p[k]) }); }
  }
  async function oyaqSaxla() { try { if (navigator.wakeLock && !document.hidden && bag) oyaq = await navigator.wakeLock.request('screen'); } catch {} }
  async function gir(yeniRol, yeniKod, yeniAd, evvelki, yeni = {}) {
    if (!yeni.yerli && !window.BAGLANTI.varmi) return bildir('Otaq yalnız https ünvanda işləyir. Oyunun internetdəki ünvanını açın.');
    if (bag) return;
    yerli = !!yeni.yerli; document.body.classList.toggle('yerli', yerli); document.body.classList.add('otaqda'); rol = yeniRol; kod = yeniKod; ad = yeniAd; etNovbe = []; D = null; R = null; xett = yerli; sonHal = Date.now(); E = { gorulen: {}, gonderildi: 0 };
    const oz = {}; bag = oz;
    const b = yerli ? { gonder: async () => true, bagla() {}, oyat() {} } : await window.BAGLANTI.qos(kod, rol, (m) => { if (bag !== b) return; if (sahib()) qonaqdan(m); else if (m.t === 'hal') halGeldi(m); else if (m.t === 'il') ilan.paketGeldi(m); else if (m.t === 'rtc') { if (m.kime === men) canli.geldi(m); } else if (m.t === 'oldu') { if (m.kime === men) etNovbe = etNovbe.filter((y) => y.x.q !== m.q); } else if (m.t === 'ses') sesAl(m); else if (m.t === 'sesver' && m.kime === men) sesVer(m); }, (x) => {
      if (bag !== b && bag !== oz) return; const teze = x && !xett; xett = x; xettYaz();
      if (teze) setTimeout(() => { if (bag !== b) return; if (sahib()) yay(); else bag.gonder({ t: 'salam', id: men, ad, sv: PR.sv(), sk: PR.sk() }); }, 0);
    });
    if (bag !== oz) return b.bagla();
    bag = b;
    if (sahib()) {
      R = evvelki || { ep: kimlik(), n: 0, hal: 'lobbi', oy: [], kom: [], bolgu: 'tek', e: '', nov: '', netice: [], mesaj: [], qov: [], kart: 0, qaliq: 0, carx: null, dc: null, faul: null, acix: !!yeni.acix, oyun: yeni.oyun || ILKOYUN }; // acix: ümumi otaqdır, oyun: seçilmiş mini oyun (boşdursa, söz oyunu)
      if (evvelki) { R.sd = null; R.n += 1000; R.oy.forEach((o) => { o.on = o.id === men || !!o.bot; }); if (['say', 'gedir', 'faul', 'pauza'].includes(R.hal)) { R.hal = 'hazir'; R.netice = []; R.faul = null; R.qaliq = R.vaxt * 1000; } if (['firlanir', 'secim', 'dc'].includes(R.hal)) { R.hal = 'carx'; R.dc = null; } if (R.hal === 'ilan' && R.il.hal === 'gedir') R.il = { ...R.il, no: R.ilno = R.ilno + 1, hal: 'hazir', hz: [false, false] }; if (R.hal === 'ters') R.tr = { ...R.tr, hal: 'yaz', ses: null, kim: '' }; }
      R.yaz = R.yaz || []; R.yazQ = R.yazQ || []; R.yazNo = R.yazNo || 0; if (ILKOYUN && !R.oyun && R.hal === 'lobbi') R.oyun = ILKOYUN;
      if (!tap(R.oy, men)) R.oy.unshift({ id: men, ad, xal: 0, k: '', on: true });
      yay();
    } else bag.gonder({ t: 'salam', id: men, ad, sv: PR.sv(), sk: PR.sk() });
    saxla(); oyaqSaxla();
    let say = 0;
    clearInterval(saatT); saatT = setInterval(() => { if (sahib()) sahibTik(); else if (++say % 25 === 0) { bag.gonder({ t: 'nebz', id: men, ad, sv: PR.sv(), sk: PR.sk() }); saxla(); } tik(); }, 200);
    if (yerli) { if (evvelki && R.hal === 'lobbi') cix(); } else if (!D || D.hal === 'lobbi') get('otaq');
  }
  function cix(sebeb, qovulub) {
    // Səhv yazılmış kod yadda qalmasın: yalnız həqiqətən qoşulduğu otaq saxlanır
    if (qovulub) { const x = sonOtaq(); if (x && x.kod === kod) localStorage.removeItem(SONYER); } else if (D && !yerli) sonYaz({ rol, kod, ad, R: sahib() ? { ...R, hal: 'lobbi', faul: null, dc: null, carx: null, tr: null, gm: null, gx: null, il: null, ms: null, mx: null, sd: null } : null }, D.oy);
    if (bag && bag.gonder) { const b = bag; (sahib() ? b.gonder({ t: 'hal', bagli: true, ep: R.ep, n: R.n + 1 }) : b.gonder({ t: 'cix', id: men })).then(() => setTimeout(() => b.bagla(), 400)); }
    const qayit = yerli && R ? R.oyun : ''; elanBagla(); canli.cix(false); tersLegv(); SESLER.clear(); smAc(false); yazPanel.hidden = yazDuyme.hidden = true; yazGorulen = -1; yazBildir = 0; yazNovbe = []; sonAcar = ''; $('input', yazPanel).value = ''; deyis(yazSiyahi, '');
    bag = null; clearInterval(saatT); saatT = null; kulak.dayan(); R = D = null; rol = kod = ''; acarCari = ''; localStorage.removeItem(YER); canli.ciz();
    if (oyaq) { oyaq.release().catch(() => {}); oyaq = null; }
    O.hidden = true; O.innerHTML = ''; document.body.classList.remove('oyunda', 'yerli', 'otaqda', 'sozde'); ustYer(); yerli = false; if (qayit) d.oynaAc(qayit); else get('oyun'); if (sebeb) bildir(sebeb);
  }

  /* ================= Ekran (hamıda) ================= */
  let acarCari = '', bucaq = 0, sonNo = 0, sonSan = -1, mikHal = '', mikGonderildi = false, sayT = 0, sonReqem = 0, dcSan = -1;
  /* Telefonda mikrofonu eyni anda iki iş işlədə bilmir: canlı danışıqda söz özü tutulmur, «Faul» düyməsi qalır */
  const MOBIL = SES.ALMA || /Android|Mobile/.test(navigator.userAgent), danisiqda = () => MOBIL && canli.canli();
  const mikYaz = () => { const m = $('#mik'); if (m && danisiqda() && D && D.e === men && D.rejim === 'soz' && S.mikrofon) { m.textContent = 'Canlı danışıqda söz özü tutulmur, «Faul» düyməsi işləyir'; m.className = 'xeta'; m.hidden = false; } else d.mikGoster(m, mikHal); };
  let mikToxunus = 0; // Safari mikrofonu yalnız toxunuş anında açır, ona görə düymədə açılır, sahibin cavabı gözlənmir
  const kulak = SES.dinleyici((v, kohne, turkce, yarimciq) => {
    if (!D || D.hal !== 'gedir' || D.e !== men || !D.soz || mikGonderildi) return;
    const m = $('#mik'); if (m) { m.className = 'isleyir'; m.textContent = 'Eşitdim: ' + K.parcala(v[0]).slice(-6).join(' '); }
    SES.yazildi(D.soz.t, v[0]);
    const yox = (t, i) => K.yoxla(t, D.soz.t, D.soz.kok, turkce ? (i ? 0.7 : 1) : 0, yarimciq), evvel = Math.max(0, ...kohne.map((t, i) => yox(t, i).length));
    for (const [i, t] of v.entries()) { const x = yox(t, i); if (x.length > evvel) { mikGonderildi = true; const s = x[x.length - 1]; return et('mikfaul', { d: s.deyilen, k: s.kok }); } }
  }, (k) => { mikHal = k; mikYaz(); });

  function halGeldi(m) {
    if (D && m.ep === D.ep && m.n <= D.n) return;
    if (m.bagli) return cix('Otaq sahibi otağı bağladı.');
    if (!sahib() && m.qov.includes(men)) return cix('Sizi otaqdan çıxardılar.', true);
    const evvel = D; D = m; D.son = Date.now() + m.qaliq; D.dcSon = m.dcq ? Date.now() + m.dcq : 0; D.trSon = Date.now() + (m.trq || 0); sonHal = Date.now(); if (!evvel && !sahib()) saxla();
    if (!tap(D.oy, men)) { if (!sahib()) bag.gonder({ t: 'salam', id: men, ad }); return; }
    const say = (x) => (x ? x.netice.filter((q) => q.n === 'tapdi').length : 0), kecid = (hal) => D.hal === hal && (!evvel || evvel.hal !== hal);
    if (kecid('faul')) { SES.cal('faul'); SES.titre([300, 100, 300, 100, 500]); }
    else if (evvel && say(D) > say(evvel) && D.hal !== 'son') { SES.cal('tapdi'); SES.titre(40); }
    if (kecid('son') && evvel) { SES.cal('bitdi'); SES.titre([200, 100, 200, 100, 400]); }
    if (D.e === men && (kecid('hazir') || kecid('say') || kecid('faul'))) yazPanel.hidden = true; // öz növbəsində ekran açıq olsun
    if (kecid('hazir') && D.e === men) SES.titre([150, 80, 150]);
    if (kecid('secim')) { SES.cal('qalib'); if (D.carx.id === men) SES.titre([150, 80, 150]); }
    if (kecid('say')) { sayT = Date.now(); sonReqem = 0; }
    if (D.hal === 'ters') {
      const te = (evvel && evvel.hal === 'ters' && evvel.tr) || {};
      if (ys && (te.no !== D.tr.no || (ys.nov === 'cumle' ? D.tr.hal !== 'yaz' : D.tr.hal === 'yaz'))) tersLegv();
      if (te.no !== D.tr.no && D.e === men) { cumle = TS.CUMLE[tesaduf(TS.CUMLE.length)]; SES.titre([150, 80, 150]); }
      if (te.hal && te.hal !== D.tr.hal && D.tr.hal === 'tap') yazAcik.ters = true; // cavab vaxtı yazışma açıq olsun
      if (te.hal && te.hal !== D.tr.hal && D.tr.hal === 'son') { SES.cal(D.tr.kim ? 'qalib' : 'bitdi'); SES.titre(80); }
    } else if (ys) tersLegv();
    if (D.hal === 'gemi') gemi.geldi(evvel, D);
    if (D.hal === 'ilan') ilan.geldi(evvel, D);
    if (D.hal === 'masa') masa.geldi(evvel, D);
    qazan(evvel);
    // Mikrofon yalnız izah edənin telefonunda
    if (D.e === men && D.rejim === 'soz' && S.mikrofon && !danisiqda() && ['say', 'gedir', 'faul'].includes(D.hal)) {
      if (!evvel || !['say', 'gedir', 'faul'].includes(evvel.hal)) kulak.basla();
      if (!evvel || evvel.kart !== D.kart || (evvel.hal === 'faul' && D.hal === 'gedir')) { kulak.kes(); mikGonderildi = false; }
    } else if (!(D.e === men && ['hazir', 'pauza'].includes(D.hal) && Date.now() - mikToxunus < 5000)) kulak.dayan();
    goster();
  }
  /* Ekran yenilənəndə yarımçıq yazılan mətn itməsin */
  function deyisYazi(el, html) {
    if (!el || el._h === html) return;
    const i = $('input[id]', el), yazi = i && i.value, fokus = i && document.activeElement === i; deyis(el, html);
    const t = i && $('#' + i.id, el); if (t) { t.value = yazi; if (fokus) t.focus({ preventScroll: true }); }
  }
  /* Oyun üçün söz yazmaq (hər kəs öz telefonunda) */
  const verSay = () => `Sizin yazdığınız: <b>${(D.vs && D.vs[men]) || 0}</b>, cəmi hazır söz: <b>${D.vsay || 0}</b>`;
  const verForm = (idli) => `<form class="sira verform" data-form="o-sozver"><input ${idli ? 'id="osozver"' : ''} name="t" maxlength="60" autocomplete="off" placeholder="Oyun üçün söz yazın" aria-label="Oyun üçün söz" enterkeyhint="send"><button class="d ikinci">Əlavə et</button></form>`;
  const verYeri = () => (ozSozlu(D) ? `<div class="veryer">${verForm(true)}<p>${verSay()}</p></div>` : '');
  const rolum = () => (D.e === men ? 'izah' : D.soz && D.soz.kime.includes(men) ? 'reqib' : 'tapan');
  const xallar = (r = D) => { if (yerli) return ''; const l = [...(komandali(r) ? r.kom : r.oy)].sort((a, b) => b.xal - a.xal); return `<ol class="xallar">${l.map((x) => `<li><span>${h(x.ad)}</span><b>${+x.xal}</b></li>`).join('')}</ol>`; };
  const adi = (id) => h((tap(D.oy, id) || { ad: '?' }).ad);
  const deyis = (el, html) => { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } };

  /* ---- Yazışma: ekranlar dəyişəndə yazılan mətn itməsin deyə ayrıca paneldədir ---- */
  document.body.insertAdjacentHTML('beforeend', `<button id="yazduyme" data-act="o-yazac" aria-label="Yazışma" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v2h10V8zm0 4v2h7v-2z"/></svg><b hidden></b></button>
    <div id="yazpanel" role="dialog" aria-label="Yazışma" hidden><header><h2><button type="button" class="yazbas" data-act="o-yazbas" aria-expanded="false">Yazışma <b hidden></b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></h2><button data-act="o-yazbagla" aria-label="Yazışmanı bağla">×</button></header><ul aria-live="polite"></ul><div id="smpanel" hidden><div class="smtab" role="tablist" aria-label="Smaylik mövzuları">${SM.MOVZU.map((m, i) => `<button type="button" role="tab" data-act="o-smtab" data-v="${i}" aria-label="${m.ad}" title="${m.ad}">${m.l[0].svg}</button>`).join('')}</div><div class="smler"></div></div><form class="sira" data-form="o-yazi"><button type="button" class="smac" data-act="o-smac" aria-label="Smayliklər" aria-expanded="false">${SM.MOVZU[0].l[0].svg}</button><input name="t" maxlength="200" autocomplete="off" placeholder="Mesaj yazın" aria-label="Mesaj" enterkeyhint="send"><button class="d esas">Göndər</button></form></div>`);
  const yazDuyme = $('#yazduyme'), yazPanel = $('#yazpanel'), yazSiyahi = $('#yazpanel ul');
  /* Oyunun öz smaylikləri: mövzular və həmin mövzunun şəkilləri */
  const smPanel = $('#smpanel'); let smNo = 0;
  function smCiz(no) {
    smNo = no; for (const [i, b] of [...smPanel.querySelectorAll('[role=tab]')].entries()) b.setAttribute('aria-selected', i === no);
    const l = $('.smler', smPanel); deyis(l, SM.MOVZU[no].l.map((x) => `<button type="button" data-act="o-sm" data-v=":${h(x.ad)}:">${x.svg}<span>${h(x.ad)}</span></button>`).join('')); l.scrollTop = 0;
  }
  function smAc(ac) {
    if (smPanel.hidden === !ac) return; if (ac) smCiz(smNo);
    smPanel.hidden = !ac; yazPanel.classList.toggle('smacik', ac); $('.smac').setAttribute('aria-expanded', ac); yazYer(); yazSiyahi.scrollTop = 1e6;
    if (ac && yazIcinde()) { yazPanel.scrollIntoView({ block: 'end' }); }
  }
  $('input', yazPanel).addEventListener('focus', () => smAc(false)); // klaviatura ilə birlikdə yer qalmır
  /* Otağın səhifəsində yazışma bölmə kimi açıqdır, oyunda və başqa bölmələrdə isə düymə ilə açılan panel olur. Eyni element köçürülür ki, yazılan mətn itməsin */
  const yazAcik = { lobbi: false, ters: true }; // «Tərs səs»də cavab yazışmada verilir, ona görə orada açıq başlayır
  function yazBagli() { const ac = !yazIcinde() || yazAcik[D && D.hal === 'ters' ? 'ters' : 'lobbi']; if (!ac && !smPanel.hidden) smAc(false); yazPanel.classList.toggle('bagli', !ac); $('.yazbas', yazPanel).setAttribute('aria-expanded', ac); }
  function yazAc(ac) { yazAcik[D.hal === 'ters' ? 'ters' : 'lobbi'] = ac; if (!ac) $('input', yazPanel).blur(); yazBagli(); if (ac) { yazPanel.scrollIntoView({ block: 'end' }); yazSiyahi.scrollTop = 1e6; } yazYenile(); }
  const yazIcinde = () => yazPanel.classList.contains('icinde');
  function yerlesdir() {
    const y = D && (D.hal === 'lobbi' ? $('#oyazyer') : D.hal === 'ters' && $('#tyazyer'));
    if (y) {
      if (yazPanel.parentNode !== y) { yazPanel.classList.add('icinde'); document.body.classList.toggle('sahibdir', sahib()); yazPanel.removeAttribute('style'); yazPanel.hidden = y.hidden = false; y.append(yazPanel); yazSiyahi.scrollTop = 1e6; }
      yazBagli();
      yazYenile();
    } else if (yazIcinde()) { yazPanel.classList.remove('icinde'); yazPanel.hidden = true; document.body.append(yazPanel); yazBagli(); if (D) yazYenile(); }
    canli.ciz();
  }
  const yazGorunur = () => { if (yazPanel.hidden || yazPanel.classList.contains('bagli')) return false; if (!yazIcinde()) return true; const r = yazSiyahi.getBoundingClientRect(); return r.bottom > 60 && r.bottom < innerHeight - (D.hal === 'ters' ? 80 : sahib() ? 150 : 60); };
  document.addEventListener('scroll', () => { if (D && yazIcinde()) yazYenile(); }, { passive: true, capture: true });
  /* Göndərilən mesaj sahibdən «çatdı» cavabı gələnə qədər növbədə qalır və təkrar göndərilir: internet kəsiləndə yazı itmir */
  let yazNovbe = [], yazVaxt = [], sonAcar = '';
  function yazCek() {
    if (!D || !yazNovbe.length) return; const indi = Date.now();
    yazNovbe = yazNovbe.filter((x) => !(D.yazQ || []).includes(x.m) && !D.yaz.some((y) => y.m === x.m));
    for (const x of [...yazNovbe]) {
      if (x.xeta || (!sahib() && !xett) || indi - x.son < 2500) continue;
      if (x.say >= 8) { x.xeta = true; continue; }
      yazVaxt = yazVaxt.filter((v) => indi - v < 4500); if (yazVaxt.length >= 10) break; // sıra pozulmasın: çox sürətli yazılan növbəsini gözləyir
      yazVaxt.push(indi);
      x.say++; x.son = indi; if (!D.yazQ) yazNovbe = yazNovbe.filter((y) => y !== x); // köhnə versiyalı sahib cavab vermir
      et('yazi', x.ses ? { ses: x.ses } : x.t, x.m);
    }
    yazNovbe = yazNovbe.filter((x) => !(D.yazQ || []).includes(x.m)); yazYenile();
  }
  let yazGorulen = -1; // -1: otağa indi girib, əvvəlki mesajlar yeni sayılmır
  const duzOlar = (x) => D.hal === 'ters' && D.e === men && x.no > D.tr.bas && x.id !== men && !x.pr && (D.tr.hal === 'tap' || (D.tr.hal === 'son' && !D.tr.kim));
  const mesajHtml = (x, oz, alt = '') => { const sm = SM.tap(x.t);
    if (D.hal === 'ters' || x.ses || x.duz) alt = (x.duz ? '<em class="duzdur">Düz tapdı</em>' : duzOlar(x) ? `<button class="d duzver" data-act="o-duz" data-v="${x.no}">Düz tapdı</button>` : '') + alt;
    if (x.ses) return `<li class="${oz ? 'oz' : ''}">${oz ? '' : `<b>${h(x.ad)}</b>`}<button class="sescal" data-act="o-sescal" data-v="${h(x.ses.id)}">▶ Səsli cavab, ${Math.ceil(x.ses.san)} s</button>${alt}</li>`;
    return `<li class="${oz ? 'oz' : ''}${x.pr ? 'pr' : ''}${sm ? ' sm' : ''}${alt ? ' gozleyir' : ''}">${oz ? '' : `<b>${h(x.ad)}</b>`}${sm ? sm.svg : ''}<span>${h(sm ? sm.ad : x.t)}</span>${alt}</li>`; };
  function yazYenile() {
    const l = D.yaz || [], son = l.length ? l[l.length - 1].no : 0, evvelki = yazGorulen;
    if (yazGorulen < 0) yazGorulen = son;
    const gorunur = yazGorunur(); const bas = yazIcinde() && $('.yazbas', yazPanel).getBoundingClientRect(); yazDuyme.hidden = gorunur || (D.hal === 'ters' && yazIcinde()) || (!!bas && bas.top > 0 && bas.bottom < innerHeight - (sahib() ? 150 : 60)); // başlıq görünürsə, ayrıca düymə lazım deyil
    const kartda = ['gedir', 'faul', 'pauza'].includes(D.hal); yazDuyme.classList.toggle('kartda', kartda); document.body.classList.toggle('sozde', kartda); // söz kartı ekrandadırsa, profil işarəsi gizlənir
    mikDuyme();
    const altda = yazSiyahi.scrollHeight - yazSiyahi.scrollTop - yazSiyahi.clientHeight < 60, html = l.map((x) => mesajHtml(x, x.id === men)).join('') + yazNovbe.map((x) => mesajHtml(x, true, x.xeta ? `<button class="link" data-act="o-yaztekrar" data-v="${x.m}">Göndərilmədi. Yenidən göndər</button>` : Date.now() - x.vaxt > 1200 ? '<small>göndərilir…</small>' : ' ')).join('') || '<li class="bos">Hələ mesaj yoxdur. İlk siz yazın.</li>';
    if (yazSiyahi._h !== html) { deyis(yazSiyahi, html); if (altda || yazNovbe.length || (l.length && l[l.length - 1].id === men)) yazSiyahi.scrollTop = 1e6;
      const s = yazNovbe[yazNovbe.length - 1] || l[l.length - 1], a = s ? s.m || 'n' + s.no : ''; if (a && a !== sonAcar && yazSiyahi.lastElementChild) yazSiyahi.lastElementChild.classList.add('gelen'); sonAcar = a; }
    if (gorunur) yazGorulen = son;
    const yeni = l.filter((x) => x.no > yazGorulen && x.id !== men).length, b = $('b', yazDuyme), b2 = $('.yazbas b', yazPanel); b.hidden = !yeni; b.textContent = yeni > 9 ? '9+' : yeni; b2.hidden = !yeni; b2.textContent = b.textContent + ' yeni';
    const x = l[l.length - 1]; // oyun gedərkən ekranı bağlamasın deyə yalnız say göstərilir
    if (x && evvelki >= 0 && x.no > yazBildir && x.no > yazGorulen && x.id !== men && !['say', 'gedir', 'faul'].includes(D.hal)) bildir(`${x.ad}: ${SM.metn(x.t).slice(0, 80)}`);
    yazBildir = Math.max(yazBildir, son);
  }
  let yazBildir = 0;
  /* Klaviatura açılanda panel onun üstündə qalsın */
  const vv = window.visualViewport;
  const yazYer = () => { if (yazPanel.hidden || yazIcinde() || !vv) return; const kl = innerHeight - vv.height > 120, ac = !smPanel.hidden, hh = kl ? vv.height : Math.min(vv.height * (ac ? 0.86 : 0.62), ac ? 640 : 520); yazPanel.style.height = hh + 'px'; yazPanel.style.top = vv.offsetTop + vv.height - hh + 'px'; };
  if (vv) { vv.addEventListener('resize', yazYer); vv.addEventListener('scroll', yazYer); }

  /* Bitən oyunun xalı bu telefonun sahibinin profilinə yazılır. Səhifə yenilənəndə əvvəlki hal yoxdur, ona görə eyni oyun təkrar yazılmır */
  function qazan(e) {
    if (!e) return; const M = { masa: D.ms, gemi: D.gm, ilan: D.il }[D.hal], K0 = { masa: e.ms, gemi: e.gm, ilan: e.il }[D.hal];
    if (M && K0 && M.hal === 'son' && K0.hal !== 'son' && M.no === K0.no) {
      const i = M.l.findIndex((x) => x.id === men); if (i < 0) return; const uddu = D.hal === 'masa' ? M.qalib.includes(i) : D.hal === 'gemi' ? M.qalib === i : M.son.q === i;
      if (!uddu && M.teslim) return; // təslim olmaqla xal yığmaq olmur
      PR.oyun(D.hal === 'masa' ? M.oyun : D.hal, { uddu, hed: M.hed, acar: `${D.ep}/${D.hal}${M.no}`, insan: M.l.some((x) => x.id !== men && !x.bot && !(tap(D.oy, x.id) || { bot: true }).bot) });
    } else if (D.hal === 'ters' && e.tr && e.tr.hal === 'tap' && D.tr.hal === 'son' && D.tr.no === e.tr.no && D.tr.kim) { if (D.tr.kim === men || D.e === men) PR.soz('ters', D.tr.kim === men ? +D.tr.xal || 1 : 1); }
    else if (D.hal === 'son' && e.hal !== 'son') PR.soz(D.rejim, D.netice.filter((x) => x.n === 'tapdi' && (D.e === men || x.kim === men)).length);
    else if (D.rejim === 'cesaret' && e.rejim === 'cesaret') { const a = tap(D.oy, men), b = tap(e.oy, men); if (a && b && a.xal === b.xal + 1) PR.soz('cesaret', 1); }
  }
  const menyu = (sinif = 'link') => (yerli ? `<button class="${sinif}" data-act="o-cix">Oyundan çıx</button>` : sahib() ? `<button class="${sinif}" data-act="o-et" data-v="lobbi">Otağın menyusu</button>` : '<button class="link" data-act="o-cix">Otaqdan çıx</button>');

  /* ---- «Tərs səs» ekranı ---- */
  let ys = null, cumle = ''; // ys: bu telefonda yazılan səs
  function tersLegv() { TS.legv(); ys = null; mikDuyme(); }
  function mikDuyme() { // aşağıdakı zolağın mikrofonu: cavab verə bilən oyunçuda görünür
    const olar = !!(D && D.hal === 'ters' && D.tr.hal !== 'yaz' && D.e !== men && !D.tr.kim), b = $('#tersmik'); $('input', yazPanel).placeholder = olar ? 'Cavab' : 'Mesaj yazın'; if (!b) return;
    const yazir = !!ys && ys.nov === 'cavab', t = !yazir ? 'Səslə cavab ver' : ys.hal === 'acilir' ? 'Mikrofon açılır…' : `Göndər (${Math.ceil(ys.san || 0)} s)`;
    b.hidden = !olar; b.classList.toggle('yazir', yazir); if ($('b', b).textContent !== t) $('b', b).textContent = t;
  }
  function tersYenile() { if (D && D.hal === 'ters' && $('#osehne')) { deyisYazi($('#osehne'), tersEkran()); mikDuyme(); } }
  async function sesYaz(nov) {
    if (ys && ys.hal === 'yazir') return ys.y && ys.y.dayan(); if (ys && ys.hal === 'acilir') return;
    const oz = ys = { nov, hal: 'acilir', san: 0 }, ctx = SES.kontekst(); tersYenile();
    try {
      const y = await TS.yaz(ctx, (s) => { if (ys !== oz) return; oz.san = s; if (oz.hal === 'acilir') { oz.hal = 'yazir'; tersYenile(); } const e = $('#tsan'); if (e) e.textContent = `${Math.min(TS.MAX, s).toFixed(1)} s`; if (nov === 'cavab') mikDuyme(); });
      oz.y = y; const p = await y.soz; if (ys !== oz) return;
      if (!p) { ys = null; bildir('Səs eşidilmədi. Mikrofona yaxın danışın.'); }
      else if (nov === 'cumle') ys = { nov, hal: 'hazir', duz: p, ters: TS.cevir(p) };
      else { ys = null; const m = sesPaket(p); yazNovbe.push({ m: kimlik() + kimlik(), t: 'Səsli cavab', ses: m, say: 0, son: 0, vaxt: Date.now() }); sesYolla(m.id); yazCek(); }
    } catch (x) {
      if (ys !== oz) return; ys = null;
      bildir(TS.xeta(x));
    }
    tersYenile(); mikDuyme();
  }
  async function tersGonder() { if (!ys || ys.hal !== 'hazir') return; const m = sesPaket(ys.ters); ys = { ...ys, hal: 'gedir', m, son: Date.now() }; tersYenile(); await sesYolla(m.id); et('tersses', m); }
  function tersEkran() {
    const x = D.tr, oz = D.e === men, var_ = x.ses && sesHazir(x.ses.id), dinle = (v, ad_, sinif = 'ikinci') => `<button class="d ${sinif}" data-act="o-tersoyna" data-v="${v}" ${var_ ? '' : 'disabled'}>${ad_}</button>`;
    const alt = menyu();
    let ic;
    if (x.hal === 'yaz' && !oz) ic = `<p>Tərs səs</p><h1>${adi(D.e)}</h1><p class="qayda">cümlə deyir. Sən onu tərsinə eşidəcəksən, əslini tapmalısan.</p>${sahib() ? '<button class="link" data-act="o-et" data-v="terskec">Bu oyunçunu keç</button>' : ''}`;
    else if (x.hal === 'yaz') {
      const y = ys && ys.nov === 'cumle' ? ys.hal : '';
      ic = `<p>Sənin növbən</p><h1>Bir cümlə de</h1>` + (y === 'hazir' ? `<p class="qayda">Qarşı tərəf bunu tərsinə eşidəcək.</p><div class="ikili"><button class="d ikinci" data-act="o-tersoyna" data-v="ozduz">Düz dinlə</button><button class="d ikinci" data-act="o-tersoyna" data-v="ozters">Tərs dinlə</button></div><button class="d esas" data-act="o-tersgonder">Göndər</button><button class="link" data-act="o-tersyaz">Yenidən yaz</button>`
        : y === 'gedir' ? '<p class="qayda">Göndərilir…</p>'
        : `<p class="tcumle">${h(cumle)}</p><button class="link" data-act="o-terscumle">Başqa cümlə</button><p class="qayda">Bunu və ya öz cümləni de, ən çox ${TS.MAX} saniyə. Başqaları əslini eşitməsin.</p><button class="d ${y ? 'faul' : 'esas'}" data-act="o-tersyaz" ${y === 'acilir' ? 'disabled' : ''}>${y === 'yazir' ? 'Dayandır <span id="tsan">0.0 s</span>' : y ? 'Mikrofon açılır…' : 'Danışmağa başla'}</button>${y ? '' : '<button class="link" data-act="o-et" data-v="terskec">Növbəmi keç</button>'}`);
    } else if (x.hal === 'tap') ic = `<div class="tsaat"><span id="tsaat" role="timer"></span><span id="txal"></span></div>` + (oz ? `<h1>Cavabları gözlə</h1><p class="qayda">Düz cavabın yanında «Düz tapdı» bas.</p>${dinle('ters', 'Tərsini dinlə')}<button class="link" data-act="o-et" data-v="tersbitir">Tapan yoxdur, bitir</button>`
      : `<h1>Nə dedi?</h1><div class="tdinle">${dinle('ters', var_ ? 'Tərs səsi dinlə' : 'Səs gəlir…', 'esas')}${dinle('yavas', 'Yavaş')}</div><p class="qayda">Aşağıdakı mikrofona bas və əslini de. İstəsən, yazışmada yaz.</p>`);
    else ic = `<p>${x.kim ? 'Düz tapdı' : 'Vaxt bitdi'}</p><h1>${x.kim ? `${adi(x.kim)} +${+x.xal}` : 'Tapan olmadı'}</h1><div class="ikili">${dinle('duz', 'Əslini dinlə', 'esas')}${dinle('ters', 'Tərsini dinlə')}</div><div class="oxal">${xallar()}</div>${sahib() || D.nov === men ? `<button class="d esas" data-act="o-et" data-v="tersnov">Növbəti: ${D.nov === men ? 'sən' : adi(D.nov)}</button>` : `<p>Növbəti: <b>${adi(D.nov)}</b></p>`}`;
    return `<div class="ters">${ic}${x.hal === 'tap' ? '' : alt}</div>`;
  }

  /* ---- «Gəmi döyüşü» ekranı: js/gemi.js ---- */
  const gemi = window.GEMI.qur({ menyu, $, h, SES, men, sahib, D: () => D, adi, xallar: () => xallar(), deyis: deyisYazi, et, bildir, sor });
  /* ---- «İlan» ekranı: js/ilan.js ---- */
  const ilan = window.ILAN.qur({ menyu, $, h, SES, men, sahib, D: () => D, R: () => R, yay, gonder: (m) => bag && bag.gonder(m), adi, xallar: () => xallar(), deyis: deyisYazi, et });

  /* ---- Domino, nərd və kart oyunlarının ekranı: js/masa.js ---- */
  const masa = MS.qur({ menyu, $, h, SES, men, sahib, D: () => D, xallar: () => xallar(), deyis: deyisYazi, et, bildir, avto: () => (yerli ? 0 : MS.AVTO) });

  /* ---- Canlı danışıq: js/danisiq.js ---- */
  /* ---- Ümumi söhbət, yalnız yazışma: js/sohbet.js ---- */
  const SH = window.SOHBET.qur({ $, h, men, ad: PR.ad, sv: PR.sv, kimlik, bildir, sor, adla: (fn) => adla(fn), L: localStorage, yenile: () => ciz(true) });
  const canli = window.CANLI = window.DANISIQ.qur({ $, h, men, D: () => D, et, bildir, kimlik, adi, evvel: () => { if (MOBIL) kulak.dayan(); }, deyisdi: () => { if (D && $('#mik')) mikYaz(); }, gonder: (m) => { if (!bag || !bag.gonder) return; bag.gonder(m); } });

  /* Yuxarıdakı düymələr (profil, yazışma, canlı danışıq) oyun ekranının içində durur və onunla birlikdə sürüşür: ekrana yapışıb qalmır. Oyun bağlananda səhifəyə qayıdır */
  const prDuyme = $('#prduyme'), danDuyme = $('#danduyme');
  function ustYer() { const hara = !O.hidden && document.body.classList.contains('otaqda') ? O : document.body; for (const e of [danDuyme, yazDuyme, prDuyme]) if (e && e.parentNode !== hara) hara.append(e); }
  function goster() {
    document.body.dataset.rejim = (D.hal === 'lobbi' && D.oyun) || D.rejim; if (D.hal !== 'lobbi') yerlesdir(); yazYenile(); canli.uygun(); canli.ciz();
    if (D.hal === 'lobbi') {
      acarCari = '';
      if (!O.hidden) { O.hidden = true; O.innerHTML = ''; document.body.classList.remove('oyunda'); ustYer(); get('otaq'); } else if (d.gorunus() === 'otaq') { if ($('#ooy')) lobbiYenile(); else ciz(); }
      return;
    }
    if (d.pencere().open) d.pencere().close();
    O.hidden = false; O.className = 'otaqda'; document.body.classList.add('oyunda');
    const carxda = ['carx', 'firlanir', 'secim', 'dc'].includes(D.hal), meydanda = ['gedir', 'faul', 'pauza'].includes(D.hal);
    const acar = [D.ep, carxda ? 'carx' : ['ters', 'gemi', 'ilan', 'masa'].includes(D.hal) ? D.hal : meydanda ? `m${D.kart}${rolum()}` : D.hal + D.e + (D.hal === 'say' ? '' : D.n * 0)].join('|');
    if (acar !== acarCari) {
      const kohne = $('#otexmin'), yazi = kohne ? kohne.value : '', fokus = kohne && document.activeElement === kohne;
      acarCari = acar; sonSan = -1;
      O.innerHTML = '<p id="oxett" role="status" hidden></p>' + (meydanda || D.hal === 'say' ? '' : '<button id="ogeri" data-act="o-geri">‹ Geri</button>') + (carxda ? carxEkran() : meydanda ? meydan() : D.hal === 'say' ? '<div class="hazir"><h1 class="reqem" id="oreqem">3</h1></div>' : '<div id="osehne"></div>') + (D.hal === 'ters' ? '<section id="tyazyer"></section><div id="tersalt"><button class="d esas" id="tersmik" data-act="o-sesyaz" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zm-7 9a7 7 0 0 0 6 6.900V22h2v-4.100A7 7 0 0 0 19 11h-2a5 5 0 0 1-10 0z"/></svg><b></b></button><button class="d ikinci" id="tercanli"></button></div>' : '') + '<div id="oust"></div>';
      const teze = $('#otexmin'); if (teze && fokus) { teze.value = yazi; teze.focus({ preventScroll: true }); }
      if (meydanda) { mikYaz(); const s = $('#soz'); if (s) d.sozOlcu(s, s.textContent); }
    }
    if (D.hal === 'hazir') deyisYazi($('#osehne'), hazirEkran());
    if (D.hal === 'son') deyisYazi($('#osehne'), sonEkran());
    if (D.hal === 'ters') { yerlesdir(); tersYenile(); }
    if (D.hal === 'gemi') gemi.yenile();
    if (D.hal === 'ilan') ilan.yenile();
    if (D.hal === 'masa') masa.yenile();
    if (meydanda) {
      $('#hesab').textContent = D.netice.filter((x) => x.n === 'tapdi').length;
      deyis($('#omesaj'), D.mesaj.map((m) => `<li class="${m.ip ? 'ip' : ''}"><b>${h(m.ad)}:</b> ${h(m.t)}</li>`).join(''));
      const s = $('#oson'), x = D.netice[D.netice.length - 1];
      if (s) deyis(s, x ? `${x.n === 'tapdi' ? (x.kim ? adi(x.kim) + ' tapdı' : 'Tapıldı') : x.n === 'kec' ? 'Keçildi' : 'Faul'}: <b>${h(x.t)}</b>` : '');
    }
    deyisYazi($('#oust'), ustEkran());
    if (carxda) carxDondur();
    ustYer(); xettYaz(); tik();
  }
  function hazirEkran() {
    const e = tap(D.oy, D.e) || { ad: '?' }, k = komandali(D) && tap(D.kom, e.k), oz = D.e === men, sin = D.rejim === 'sinema', men_ = tap(D.oy, men), bizim = k && men_.k === e.k;
    return `<div class="hazir"><p>${k ? h(k.ad) + ': ' : ''}${sin ? 'göstərir' : 'izah edir'}</p><h1>${oz ? 'Sənin növbən!' : h(e.ad)}</h1>
      <p class="qayda">${oz ? (sin ? 'Danışma, yalnız hərəkətlə göstər.' : 'Sözün özünü və kökünü demə, yazma.') + ' Ekranını heç kimə göstərmə.' : k && !bizim ? 'Bu dəfə nəzarətçisən: sözü görəcəksən, qayda pozulsa, «Faul» bas.' : 'Tapan sənsən. Ucadan de və ya telefonunda yaz.'}</p>
      ${ozSozlu(D) && !D.sozvar ? `<p><b>Söz gözlənilir.</b> ${oz ? 'Başqaları yazsın, ya da özün yaz.' : 'Söz yaz.'}</p>` : oz ? '<button class="d esas" data-act="o-et" data-v="hazir">Hazıram</button>' : `<p>${h(e.ad)} hazır olanda başlayacaq</p>`}
      ${verYeri()}
      ${sahib() ? `<div class="sira">${oz ? '' : '<button class="link" data-act="o-et" data-v="otur">Bu oyunçunu keç</button>'}<button class="link" data-act="o-et" data-v="lobbi">Otağın menyusu</button></div>` : ''}
      <div class="oxal">${xallar()}</div></div>`;
  }
  function meydan() {
    const r = rolum(), sin = D.rejim === 'sinema', sz = D.soz || { t: '' }, qal = D.oy.filter((o) => o.on && o.id !== D.e && o.id !== sz.kim);
    const yaza = r === 'tapan' || (r === 'izah' && !sin);
    return `<div class="meydan"><header>${r === 'izah' || sahib() ? '<button class="link" data-act="o-et" data-v="pauza">Pauza</button>' : '<span></span>'}<div id="saat" role="timer"></div><div class="hesab"><b id="hesab">0</b> tapıldı</div></header>
      <div class="zolaq"><i id="zolaq"></i></div>
      <div class="kart gelir">${r === 'tapan' ? `<h1 class="tap">Tap!</h1><p class="sakit">${adi(D.e)} ${sin ? 'göstərir' : 'izah edir'}</p><p class="sakit" id="oson"></p>`
        : `${r === 'reqib' ? `<p class="sakit">${sz.kim === men ? 'Bu sözü sən yazmısan.' : 'Rəqibin sözü.'} Səssiz ol, qaydaya bax.</p>` : ''}<h1 id="soz">${h(sz.t)}</h1>${sin ? '' : `<p>Demək olmaz: ${[...new Set(K.kokler(sz.t, sz.kok).map((x) => x.k))].map((k) => h(k) + '…').join(', ')}</p>`}`}</div>
      <ul id="omesaj" aria-live="polite"></ul>
      ${r === 'izah' && !sin && S.mikrofon ? '<p id="mik">Mikrofon açılır…</p>' : ''}
      ${yaza ? `<form class="sira oyaz" data-form="o-mesaj"><input id="otexmin" name="t" maxlength="80" autocomplete="off" autocapitalize="off" placeholder="${r === 'izah' ? 'İstəsən, ipucunu yaz' : 'Təxminini yaz'}" aria-label="${r === 'izah' ? 'İpucu' : 'Təxmin'}"><button class="d ikinci">Göndər</button></form>` : ''}
      ${r === 'izah' ? (komandali(D) || qal.length < 2
        ? `<div class="duymeler iki"><button class="d ikinci" data-act="o-et" data-v="kec">Keç</button><button class="d esas" data-act="o-tapdi" data-v="${komandali(D) || !qal[0] ? '' : h(qal[0].id)}">Tapdı</button></div>`
        : `<div class="kimtapdi"><span>Kim tapdı?</span>${qal.map((o) => `<button class="d esas" data-act="o-tapdi" data-v="${h(o.id)}">${h(o.ad)}</button>`).join('')}<button class="d ikinci" data-act="o-et" data-v="kec">Keç</button></div>`)
        : `<button class="d faul ofaul" data-act="o-et" data-v="faul">${sin ? 'Danışdı! Faul' : 'Faul'}</button>`}</div>`;
  }
  function ustEkran() {
    if (D.hal === 'pauza') return `<div class="pauza"><div><h1>Pauza</h1>${D.e === men || sahib() ? '<div class="sutun"><button class="d esas" data-act="o-et" data-v="davam">Davam et</button><button class="d ikinci" data-act="o-et" data-v="bitir">Növbəni bitir</button></div>' : ''}</div></div>`;
    if (D.hal === 'faul') {
      const f = D.faul, qal = D.oy.filter((o) => o.on && o.id !== D.e && !(D.soz && D.soz.kim === o.id));
      // Başqalarına deyilən söz göstərilmir ki, tapmaca açılmasın
      const gorur = rolum() !== 'tapan';
      return `<div class="olmaz" role="alert"><div><h1>Olmaz!</h1><p>${f.kim ? `${h(f.kim)} faul verdi.` : gorur ? `«${h(f.d)}» qadağandır. Kök: <b>${h(f.k)}</b>` : 'Qadağan söz işləndi.'}</p>
        ${f.mik && D.e === men ? `<div class="sutun"><button class="d ag" data-act="o-faul" data-v="men">Mən dedim</button>${komandali(D) ? '<button class="d ag" data-act="o-faul" data-v="">Qarşıdakı tapdı</button>' : qal.map((o) => `<button class="d ag" data-act="o-faul" data-v="${h(o.id)}">${h(o.ad)} tapdı</button>`).join('')}<button class="link" data-act="o-faul" data-v="sehv">Səhv eşitdi, davam et</button></div>` : f.mik ? `<p>${adi(D.e)} cavab verir…</p>${sahib() ? '<button class="link" data-act="o-faul" data-v="sehv">Davam et</button>' : ''}` : ''}</div></div>`;
    }
    if (D.hal === 'secim' || D.hal === 'dc') {
      const oz = D.carx.id === men, ola = oz || sahib(), c = D.dc;
      return `<div class="okart"><div class="netice">${!c ? `<p class="ust">Çarx seçdi</p><h2 class="boyuk">${oz ? 'Səni!' : h(D.carx.ad)}</h2>${ola ? `${oz ? '' : '<p class="izah">Öz telefonunda seçir. İstəsəniz, siz də seçə bilərsiniz.</p>'}<div class="ikili"><button class="d dogru" data-act="o-dc" data-v="dogru">Doğru</button><button class="d cesaret" data-act="o-dc" data-v="cesaret">Cəsarət</button></div><button class="link" data-act="o-et" data-v="firlat">Yenidən fırlat</button>` : '<p class="izah">Doğru, yoxsa cəsarət? Seçir…</p>'}`
        : `<p class="ust">${h(D.carx.ad)}: ${c.nov === 'dogru' ? 'doğru' : 'cəsarət'}</p>${c.oz ? ozSual(c, oz) : `<h2 class="tapsiriq">${h(c.t)}</h2>`}
          ${c.nov === 'cesaret' && (ola || D.dcSon) ? `<button class="d ikinci saat" id="odcsaat" data-act="o-et" data-v="dcvaxt" ${D.dcSon ? 'disabled' : ''}>Vaxtı başlat (${vaxtYaz(D.vaxt)})</button>` : ''}
          ${ola ? `<div class="sutun"><button class="d esas" data-act="o-et" data-v="dcoldu">${c.nov === 'dogru' ? 'Cavab verdi' : 'Yerinə yetirdi'} (+1)</button><div class="sira">${c.oz && !c.t ? '' : `<button class="link" data-act="o-dc" data-v="${c.nov}">${c.oz ? 'Başqasını versinlər' : 'Başqasını ver'}</button>`}<button class="link" data-act="o-et" data-v="dcimtina">İmtina etdi</button></div></div>` : ''}`}</div></div>`;
    }
    return '';
  }
  /* Sualı oyunçular verəndə: seçilən gözləyir, qalanları yazır və ya ucadan deyir */
  function ozSual(c, oz) {
    const ad_ = c.nov === 'dogru' ? 'Sual' : 'Tapşırıq', i = c.nov === 'dogru' ? 'Sualı' : 'Tapşırığı';
    if (c.t) return `<h2 class="tapsiriq">${h(c.t)}</h2><p class="izah">${i} verdi: ${h(c.kim)}</p>`;
    return oz ? `<h2 class="tapsiriq">${i} oyunçular verir</h2><p class="izah">Yazsalar, burada görünəcək. Ucadan da deyə bilərlər.</p>`
      : `<h2 class="tapsiriq">${i} siz verin</h2><p class="izah">Ucadan deyin və ya yazın, hamı görsün.</p><form class="sira ozsual" data-form="o-dcyaz"><input id="odcyaz" name="t" maxlength="200" autocomplete="off" placeholder="${ad_} yazın" aria-label="${ad_}" enterkeyhint="send"><button class="d ikinci">Göndər</button></form>`;
  }
  const AD = { tapdi: 'Tapıldı', kec: 'Keçildi', faul: 'Faul', 'faul-': 'Faul, −1', vaxt: 'Vaxt bitdi' };
  function sonEkran() {
    const n = D.netice.filter((x) => x.n === 'tapdi').length, davamci = sahib() || D.nov === men;
    return `<div class="son"><p>${h(D.basliq)}: ${adi(D.e)}</p><h1>${n} söz tapıldı</h1><div class="tor">
      <section><h2>Bu növbə</h2>${sahib() ? '<p class="izah">Səhv yazılıbsa, sözə toxunub düzəldin.</p>' : ''}<ul class="neticeler">${D.netice.map((x, i) => `<li><button ${sahib() ? `data-act="o-duzelt" data-v="${i}"` : 'disabled'} class="${x.n === 'tapdi' ? 'ok' : ''}"><span>${h(x.t)}</span><em>${AD[x.n]}${x.n === 'tapdi' && x.kim ? ': ' + adi(x.kim) : ''}</em></button></li>`).join('')}</ul></section>
      <section><h2>Xallar</h2>${xallar()}</section>${ozSozlu(D) ? `<section><h2>Növbəti sözlər</h2>${verYeri()}</section>` : ''}</div>
      <div class="sutun">${davamci ? `<button class="d esas" data-act="o-et" data-v="novbeti">Növbəti: ${D.nov === men ? 'sən' : adi(D.nov)}</button>` : `<p>Növbəti: <b>${adi(D.nov)}</b></p>`}${menyu('d ikinci')}</div></div>`;
  }
  const carxSiyahi = () => (D.carx && D.hal !== 'carx' ? D.carx.l : D.oy.filter((o) => o.on));
  function carxEkran() {
    return `<div class="ocarx"><div class="carx"><svg viewBox="-104 -104 208 208" role="img" aria-label="Çarx"><g id="odisk"></g><circle r="13" fill="#fff"/></svg><i class="ox"></i></div>
      <button class="d esas" id="ofirlat" data-act="o-et" data-v="firlat">Çarxı fırlat</button><div class="oxal" id="ocxal"></div>${menyu()}</div>`;
  }
  function carxDondur() {
    const disk = $('#odisk'), l = carxSiyahi(); if (!disk) return;
    deyis(disk, d.carxHtml(l)); deyis($('#ocxal'), xallar()); $('#ofirlat').disabled = D.hal !== 'carx';
    const c = D.carx; if (!c || D.hal === 'carx') { if (!disk.style.transform) disk.style.transform = `rotate(${bucaq}deg)`; return; }
    if (c.no === sonNo && disk.style.transform) return;
    const a = 360 / c.l.length, hedef = -((c.i + 0.5) * a + c.kenar * a), az = matchMedia('(prefers-reduced-motion: reduce)').matches, canli = D.hal === 'firlanir' && !az;
    disk.style.transition = 'none'; disk.style.transform = `rotate(${bucaq}deg)`; disk.getBoundingClientRect();
    bucaq += (canli ? 2160 : 0) + ((((hedef - bucaq) % 360) + 360) % 360); sonNo = c.no;
    if (canli) disk.style.transition = 'transform 4500ms cubic-bezier(.12,.7,.08,1)';
    disk.style.transform = `rotate(${bucaq}deg)`;
  }
  function tik() {
    if (!D) { xettYaz(); return; }
    yazCek(); sesIste(); gemi.tik(); if (!sahib() && bag && bag.gonder) etCek(); canli.tik();
    if (ys && ys.hal === 'gedir' && Date.now() - ys.son > 4000) { ys.son = Date.now(); et('tersses', ys.m); } // əmr yolda itibsə
    const ts = $('#tsaat'); if (ts && D.hal === 'ters' && D.tr.hal === 'tap') { const q = Math.max(0, Math.ceil((D.trSon - Date.now()) / 1000)), y = q > TERSVAXT / 2 ? 'İndi tapana 2 xal' : 'İndi tapana 1 xal'; if (ts.textContent !== vaxtYaz(q)) { ts.textContent = vaxtYaz(q); ts.classList.toggle('az', q <= 10); $('#txal').textContent = y; } }
    if (D.hal === 'say') { const r = 3 - Math.min(2, Math.floor((Date.now() - sayT) / 850)); if (r !== sonReqem) { sonReqem = r; const e = $('#oreqem'); if (e) e.textContent = r; SES.cal('saniye'); } }
    const s = $('#saat');
    if (s && ['gedir', 'faul', 'pauza'].includes(D.hal)) {
      const q = D.hal === 'gedir' ? Math.max(0, D.son - Date.now()) : D.qaliq, san = Math.ceil(q / 1000);
      $('#zolaq').style.transform = `scaleX(${Math.min(1, q / (D.vaxt * 1000))})`;
      if (san !== sonSan) { sonSan = san; s.textContent = vaxtYaz(san); s.classList.toggle('az', san <= 10); if (D.hal === 'gedir' && san <= 5 && san > 0) SES.cal('saniye'); }
    }
    const c = $('#odcsaat');
    if (c && D.dcSon) { const q = Math.max(0, Math.ceil((D.dcSon - Date.now()) / 1000)); if (q !== dcSan) { dcSan = q; if (!q) { SES.cal('bitdi'); SES.titre([200, 100, 200]); } } c.textContent = q ? vaxtYaz(q) : 'Vaxt bitdi'; }
    xettYaz();
  }
  function xettYaz() {
    if (!bag) return;
    const t = !xett ? 'Bağlantı qurulur…' : !sahib() && !D && Date.now() - sonHal > 9000 ? 'Belə otaq tapılmadı. Şifrəni yoxlayın, otaq sahibinin ekranı açıq olsun.' : !sahib() && D && Date.now() - sonHal > 13000 ? 'Otaq sahibi ilə əlaqə yoxdur. Onun telefonunda oyun açıq olmalıdır.' : '';
    for (const e of [$('#oxett'), $('#oxettl')]) if (e) { if (e.textContent !== t) e.textContent = t; e.hidden = !t; }
  }

  /* ================= Otağın menyusu ================= */
  const link = () => `${location.origin}${location.pathname.replace(/index\.html$/, '')}#otaq=${kod}`;
  function oyuncularHtml() {
    if (!D) return '<p class="izah">Otağa qoşulur…</p>';
    const kom = komandali(D), s = sahib();
    const setir = (o) => `<li class="${o.on ? '' : 'yoxdur'}">${PR.uz(o.sk, o.ad, 30)}<span>${h(o.ad)}${o.id === men ? ' (sən)' : ''}${svHtml(o)}${o.on ? '' : '<small>əlaqə yoxdur</small>'}</span>${kom ? (s ? `<select data-okecir="${h(o.id)}" aria-label="${h(o.ad)} hansı komandadadır">${D.kom.map((k) => `<option value="${h(k.id)}" ${k.id === o.k ? 'selected' : ''}>${h(k.ad)}</option>`).join('')}</select>` : '') : `<b>${+o.xal}</b>`}${s && o.id !== men ? `<button data-act="o-qov" data-v="${h(o.id)}" aria-label="${h(o.ad)} otaqdan çıxsın">×</button>` : ''}</li>`;
    return `<h2>Otaqdakılar (${D.oy.filter((o) => o.on).length})</h2>${s && D.rejim !== 'cesaret' && !D.oyun ? secim('o-bolgu', D.bolgu, [['tek', 'Hər kəs özü üçün'], ['komanda', 'Komandalar']]) : ''}
      ${kom ? D.kom.map((k) => `<div class="komanda"><div class="kbas">${s ? `<input data-okomad="${h(k.id)}" maxlength="20" value="${h(k.ad)}" aria-label="Komandanın adı">` : `<strong>${h(k.ad)}</strong>`}<b>${+k.xal}</b>${s && D.kom.length > 2 ? `<button data-act="o-komsil" data-v="${h(k.id)}" aria-label="${h(k.ad)} komandasını sil">×</button>` : ''}</div><ul class="oyuncular">${D.oy.filter((o) => o.k === k.id).map(setir).join('')}</ul></div>`).join('') : `<ul class="oyuncular">${D.oy.map(setir).join('')}</ul>`}
      ${s && kom ? `<div class="sira ust10"><button class="d ikinci" data-act="o-qaris">Təsadüfi böl</button>${D.kom.length < 6 ? '<button class="d ikinci" data-act="o-komelave">Komanda əlavə et</button>' : ''}</div>` : ''}
      ${s && [...D.oy, ...D.kom].some((x) => x.xal) ? '<button class="link" data-act="o-xal">Xalları sıfırla</button>' : ''}`;
  }
  const SV = { sade: 'sadə', orta: 'orta', cetin: 'çətin', qarisiq: 'qarışıq' };
  const xulase = () => (D && D.oyun ? `<h2>${OY.ad(D.oyun)}</h2><p>${h((OY.hamisi[D.oyun] || {}).iz || '')}</p><p class="izah">Otaq sahibi oyunu başladanda ekranınız özü dəyişəcək. Telefonu bağlamayın.</p>` : D ? `<h2>${REJIM[D.rejim][0]}</h2><p>${D.rejim === 'cesaret' ? 'Tapşırıq vaxtı' : 'Vaxt'}: ${vaxtYaz(D.vaxt)}${D.rejim === 'sinema' && D.veren === 'proqram' ? `, səviyyə: ${SV[D.sv]}` : ''}</p>${D.rejim === 'cesaret' ? `<p>Sualı və tapşırığı ${D.veren === 'oyuncu' ? 'oyunçular' : 'proqram'} verir</p>` : ozSozlu(D) ? '<p>Sözləri oyunçular yazır</p>' : D.veren === 'oz' ? '<p>Otağı quranın öz sözləri</p>' : ''}<p class="izah">Otaq sahibi oyunu başladanda ekranınız özü dəyişəcək. Telefonu bağlamayın.</p>` : '');
  function lobbiYenile() {
    const f = document.activeElement; if (f && f.dataset && (f.dataset.okomad || f.dataset.okecir)) return; // yazılan sahəni pozma
    deyis($('#onov'), novHtml()); deyis($('#obas'), otaqAd()); deyis($('#ooy'), oyuncularHtml()); deyis($('#oxulase'), xulase()); deyis($('#oayar'), qonaqAyar()); const v = $('#overilen'); if (v) { v.hidden = !D || !ozSozlu(D); if (!v.hidden) deyis($('p[role]', v), verSay() + (sahib() && D.vsay ? ' <button class="link" data-act="o-versil">Hamısını sil</button>' : '')); } yerlesdir(); xettYaz();
  }
  const mikAcar = () => acarHtml('Mikrofon qadağan sözü tutsun', 'mikrofon', S.mikrofon, 'Növbə sizdə olanda sizin telefonunuz dinləyir');
  const basHtml = (ad_ = 'Otaq') => `<header class="bas qurbas"><button data-act="get" data-v="oyun">‹ Oyunlar</button><h1 id="obas">${ad_}</h1></header>`, otaqAd = () => { const x = R || D; return !x ? 'Otaq' : x.acix ? 'Ümumi otaq' : 'Privat otaq'; };
  /* Qonaq öz telefonunun ayarını seçir: hansı oyun seçilibsə, onunku görünür */
  const qonaqAyar = () => { const id = D && secilen(); return id ? (id === 'soz' ? `<section>${mikAcar()}</section>` : '') + d.ayarHtml(id, false) : ''; };
  let kartAc = false; // «Kart oyunları» açılıb, seçim gözləyir
  const oyunSecHtml = () => { const x = secilen(), k = OY.KART.includes(x); return OY.ANA.map((id) => OY.duyme(id, 'o-oyunsec', id === 'kart' ? k : id === x) + (id === 'kart' && (k || kartAc) ? `<div class="kartsec"><p>Hansı kart oyunu?</p><div>${OY.KART.map((q) => OY.duyme(q, 'o-oyunsec', q === x)).join('')}</div></div>` : '')).join(''); };
  /* Otağın başlığı. Ümumi otaqda şifrə yoxdur, dəvət linki yığılıb durur; privat otaqda şifrə və QR kod ortadadır */
  function novHtml() {
    const x = R || D, s = sahib(), cixis = `<button class="d ikinci" data-act="o-cix">${s ? 'Otağı bağla' : 'Çıx'}</button>`, kodHtml = `<p class="kod">${h(kod)}</p>${s ? window.QR.svg(link()) + '<p class="izah">Kameranı QR koda tutun və ya linki göndərin.</p>' : ''}`;
    if (!x) return `<p class="kod">${h(kod)}</p><div class="sira">${cixis}</div>`; const oyun = x.oyun || (s ? S.rejim : x.rejim);
    if (x.acix) return `<div class="onovbas acix">${DUNYA}<h2>Hamıya açıqdır</h2></div><p class="izah">«${OY.ad(oyun)}» oyununda «Ümumi otaq» seçən hər kəs şifrəsiz bura düşür. Tanımadığın adamlar da ola bilər.</p><details class="devet"><summary>Dostunu da çağır</summary>${kodHtml}<button class="d ikinci" data-act="o-paylas">Linki göndər</button>${s ? '<button class="link" data-act="o-gizlet">Otağı privat et</button>' : ''}</details><div class="sira">${cixis}</div>`;
    return `<div class="onovbas">${QIFIL}<h2>Şifrəlidir</h2></div><p class="izah">Yalnız bu şifrəni bilən qoşulur, siyahıda görünmür.</p>${kodHtml}<div class="sira"><button class="d ${s ? 'esas' : 'ikinci'}" data-act="o-paylas">Linki göndər</button>${cixis}</div>`;
  }
  const secilen = () => (R && R.oyun) || (!sahib() && D && D.oyun) || (sahib() || !D ? S.rejim : D.rejim);
  function gorunus() {
    if (!bag) {
      const y = yarimciq(), x = linkKod || (y && !y.yerli) ? null : sonOtaq();
      return `${basHtml()}${linkKod || !y || y.yerli ? '' : qayitHtml()}<div class="tor">
        ${x ? `<section class="genis sonotaq"><h2>${x.rol === 'sahib' ? 'Sizin son otağınız' : 'Son qoşulduğunuz otaq'}</h2><p><b>${h(x.kod)}</b>${x.kim && x.kim.length ? ` <span>${h(x.kim.join(', '))}</span>` : ''}</p><div class="sira"><button class="d esas" data-act="o-qayit">${x.rol === 'sahib' ? 'Yenidən aç' : 'Yenidən gir'}</button><button class="link" data-act="o-unut">Unut</button></div></section>` : ''}
        ${linkKod ? sifreHtml() : ''}${siyahiYeri('')}${linkKod ? '' : sifreHtml()}${yaratHtml('')}
        </div>`;
    }
    const s = sahib(), mini = R ? R.oyun : '';
    return `${basHtml(otaqAd())}<p id="oxettl" role="status" hidden></p>
      <div class="tor"><section class="kodyer"><div id="onov">${novHtml()}</div></section>
      <section id="odanis" hidden></section>
      <section id="oyazyer" hidden></section>
      <section id="overilen" hidden><h2>Oyun üçün söz yazın</h2><p class="izah">Sözünüzü başqaları görmür. O söz çıxanda siz tapmırsınız, qaydaya baxırsınız.</p>${verForm()}<p role="status"></p></section>
      <section id="ooy">${oyuncularHtml()}</section>${s ? '' : `<section id="oxulase">${xulase()}</section>`}</div>
      ${s ? `<section class="oyunsec"><h2>Oyun</h2><div class="oytler">${oyunSecHtml()}</div>${mini ? `<p class="izah ust10">${mini === 'ters' ? 'Ən azı 2 nəfər lazımdır.' : 'Adam çatmasa, yerinə Miray oynayır.'}</p>` : ''}</section>
      ${mini ? `<div class="tor">${d.ayarHtml(mini)}</div>` : `<div class="tor">${d.verenHtml()}${d.vaxtHtml()}${d.menbeHtml(true)}${S.rejim === 'soz' ? `<section>${mikAcar()}</section>` : ''}${d.ayarHtml(S.rejim)}</div>`}
      <footer class="basla">${mini ? '' : d.qalanHtml(d.qalanSay())}<button class="d esas" data-act="o-et" data-v="${mini || 'basla'}">${mini ? `${OY.ad(mini)}: başlat` : 'Oyunu başlat'}</button></footer>`
      : `<div class="tor ust10" id="oayar">${qonaqAyar()}</div>`}`;
  }
  const adla = (fn) => { const a = PR.ad(); if (a) { SES.oyat(); fn(a); } else d.adSor((x) => { SES.oyat(); fn(x); }); }; // ad profildən gəlir, yoxdursa, bir dəfə soruşulur
  const ist = (fn) => (v) => { if (sahib() && R.hal === 'lobbi') { fn(v); yay(); } };
  const act = {
    'o-yazac': () => { if (!D) return; if (yazIcinde()) return yazAc(true); yazPanel.hidden = false; yazYenile(); yazYer(); yazSiyahi.scrollTop = 1e6; }, 'o-smac': () => { const ac = smPanel.hidden; if (ac) $('input', yazPanel).blur(); smAc(ac); }, 'o-yaztekrar': (v) => { const x = yazNovbe.find((y) => y.m === v); if (x) { x.xeta = false; x.say = x.son = 0; x.vaxt = Date.now(); yazCek(); } }, 'o-smtab': (v) => smCiz(+v), 'o-sm': (v) => { yazGonder(v); },
    ...gemi.act, ...ilan.act, ...masa.act, ...canli.act, ...SH.act,
    'o-tersyaz': () => sesYaz('cumle'), 'o-sesyaz': () => sesYaz('cavab'), 'o-tersgonder': tersGonder, 'o-duz': (v) => et('duz', +v),
    'o-terscumle': () => { const k = cumle; while (cumle === k) cumle = TS.CUMLE[tesaduf(TS.CUMLE.length)]; tersYenile(); },
    'o-tersoyna': (v) => { const ctx = SES.kontekst(); if (v === 'ozduz' || v === 'ozters') { if (ys && ys.duz) TS.cal(ctx, v === 'ozduz' ? ys.duz : ys.ters); return; } const s = D && D.tr && D.tr.ses; if (s && sesHazir(s.id)) TS.cal(ctx, v === 'duz' ? TS.cevir(sesPcm(s.id)) : sesPcm(s.id), v === 'yavas' ? 0.7 : 1); },
    'o-sescal': (v) => { if (sesHazir(v)) TS.cal(SES.kontekst(), sesPcm(v)); else bildir(SESLER.has(v) && SESLER.get(v).say < 15 ? 'Səs hələ gəlir, bir az gözləyin.' : 'Bu səs artıq yoxdur.'); },
    'o-yazbas': () => { if (!D) return; if (yazIcinde()) yazAc(yazPanel.classList.contains('bagli')); else act['o-yazbagla'](); },
    'o-yazbagla': () => { smAc(false); yazPanel.hidden = true; if (D) yazYenile(); },
    'o-ac': async (v) => {
      const [nov, id] = v.split(':');
      if (bag) { if (!await sor(sahib() ? `${kod} otağın bağlanacaq, içindəkilər də çıxacaq. Başqa otağa keçirsən?` : `${kod} otağından çıxıb başqa otağa keçirsən?`, 'Keç')) return; if (bag) cix(); if (REJIM[id]) { S.rejim = id; get('qur'); } else d.oynaAc(id); }
      adla((a) => { if (nov === 'acix') return umumiGir(id, a); gir('sahib', kodSec(), a, undefined, { oyun: id && !REJIM[id] ? id : '' }); ciz(true); });
    },
    'o-tek': (v) => { if (bag) return; SES.oyat(); gir('sahib', kodSec(), PR.ad() || 'Oyunçu', undefined, { oyun: v, yerli: true }); if (R && R.hal === 'lobbi') et(v); }, // yerli olanda gir() gözləmir
    'o-umumi': (v) => adla((a) => { gir('qonaq', v, a); ciz(true); }),
    'o-oyunsec': (v) => { if (!sahib() || !R || R.hal !== 'lobbi') return; const y = scrollY, burda = d.gorunus() === 'otaq'; if (v === 'kart') kartAc = !kartAc; else { kartAc = false; if (REJIM[v]) { S.rejim = v; R.oyun = ''; yaz(); } else R.oyun = v; yay(); } if (burda) { ciz(); scrollTo(0, y); } else get('otaq'); },
    'o-gizlet': () => { ist(() => { R.acix = false; })(); ciz(); bildir('Otaq privat oldu, yalnız şifrə ilə qoşulmaq olar'); },
    'o-davam': () => { const e = yarimciq(); if (!e) { kohnelt(oxu()); return get('otaq'); } SES.oyat(); gir(e.rol, e.kod, e.ad, e.R, { yerli: e.yerli }); ciz(true); },
    'o-qayit': () => { const x = sonOtaq(); if (x) adla((a) => { gir(x.rol, x.kod, a, x.R); ciz(true); }); },
    'o-unut': () => { localStorage.removeItem(SONYER); ciz(true); },
    'o-et': (v) => { if ((v === 'hazir' || v === 'davam') && D && D.e === men && D.rejim === 'soz' && S.mikrofon && !danisiqda()) { mikToxunus = Date.now(); mikHal = ''; kulak.basla(v === 'hazir' ? 'Üç, iki, bir' : undefined); } et(v); }, 'o-tapdi': (v) => et('tapdi', v), 'o-faul': (v) => et('faulcavab', v), 'o-dc': (v) => et('dc', v), 'o-duzelt': (v) => et('duzelt', +v),
    /* Oyun ekranındakı «Geri»: otaq sahibi hamını otağın menyusuna qaytarır, qonaq otaqdan, otaqsız oynayan oyundan çıxır */
    'o-geri': async () => { if (!D) return; if (yerli || !sahib()) return act['o-cix'](); const M = D.ms || D.gm || D.il, gedir = ['hazir', 'say', 'gedir', 'faul', 'pauza', 'ters', 'firlanir', 'dc'].includes(D.hal) || (M && ['gedir', 'raund', 'duz', 'hazir'].includes(M.hal)); if (!gedir || await sor('Oyun dayandırılsın? Hamı otağın menyusuna qayıdacaq.', 'Dayandır')) et('lobbi'); },
    'o-cix': async () => { const s = sahib(); if (yerli) { const M = D && (D.ms || D.gm || D.il); if (!M || !['gedir', 'raund'].includes(M.hal) || await sor('Oyun yarımçıq qalsın?', 'Çıx')) cix(); return; } if (await sor(s ? 'Otaq bağlansın? Hamı oyundan çıxacaq.' : 'Otaqdan çıxırsınız?', s ? 'Bağla' : 'Çıx')) cix(); },
    'o-paylas': async () => { const m = { title: d.PAD || 'Vurma başa sal', text: `Otağa qoşul: ${kod}`, url: link() }; try { if (navigator.share) await navigator.share(m); else { await navigator.clipboard.writeText(m.url); bildir('Link kopyalandı.'); } } catch (e) { if (e.name !== 'AbortError') bildir('Link: ' + m.url); } },
    'o-versil': async () => { if (await sor('Yazılan sözlərin hamısı silinsin?', 'Sil') && R) { S.verilen = []; yaz(); yay(); } },
    'o-bolgu': ist((v) => { R.bolgu = v; if (v === 'komanda') komandaDuzelt(); }),
    'o-qaris': ist(() => { const l = [...R.oy]; for (let i = l.length - 1; i > 0; i--) { const j = tesaduf(i + 1); [l[i], l[j]] = [l[j], l[i]]; } l.forEach((o, i) => { o.k = R.kom[i % R.kom.length].id; }); }),
    'o-komelave': ist(() => { R.kom.push({ id: kimlik(), ad: `${R.kom.length + 1}-ci komanda`, xal: 0, son: '' }); }),
    'o-komsil': ist((v) => { R.kom = R.kom.filter((k) => k.id !== v); komandaDuzelt(); }),
    'o-qov': ist((v) => { R.oy = R.oy.filter((o) => o.id !== v); R.qov.push(v); }),
    'o-xal': ist(() => { [...R.oy, ...R.kom].forEach((x) => { x.xal = 0; }); R.mxal = 0; })
  };
  function yazGonder(t) {
    if (!D) return false; const oynanir = D.soz && ['gedir', 'faul', 'pauza'].includes(D.hal), sm = SM.tap(t);
    if (oynanir && D.e === men && D.rejim === 'sinema') return bildir('Göstərən oyunçu növbəsi bitənə qədər yaza bilməz.'), false;
    if (oynanir && (sm || D.e !== men || D.hal !== 'gedir') && rolum() !== 'tapan' && K.yoxla(SM.metn(t, true), D.soz.t, D.soz.kok).length) return bildir(sm ? 'Bu smaylik oynanan sözü açır.' : 'Oynanan sözü yazmaq olmaz.'), false;
    yazNovbe.push({ m: kimlik() + kimlik(), t, say: 0, son: 0, vaxt: Date.now() }); yazCek(); return true;
  }
  function form(adi_, fd, f) {
    if (adi_ === 'sh-yazi') { if (SH.yaz(fd.get('t'))) $('input', f).value = ''; return true; }
    if (adi_ === 'o-yazi') {
      const t = fd.get('t').trim(); if (t && yazGonder(t)) $('input', f).value = '';
      return true;
    }
    if (adi_ === 'o-sozver') { const i = $('input', f), t = fd.get('t').trim(); if (K.acar(t)) { et('sozver', t); i.value = ''; i.focus({ preventScroll: true }); bildir('Söz göndərildi'); } return true; }
    if (adi_ === 'o-dcyaz') { const t = fd.get('t').trim(); if (t) et('dcyaz', t); return true; }
    if (adi_ === 'o-mesaj') { const t = fd.get('t').trim(); if (t) { SES.oyat(); et('mesaj', t); $('input', f).value = ''; } return true; }
    if (adi_ === 'o-qos') {
      const k = fd.get('kod').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (k.length !== 6) { bildir('Şifrə 6 işarədən ibarətdir.'); return true; }
      const x = sonOtaq(), oz = x && x.kod === k && x.rol === 'sahib'; // öz bağladığı otağın kodunu yazıb
      adla((a) => { linkKod = ''; gir(oz ? 'sahib' : 'qonaq', k, a, oz ? x.R : undefined); ciz(true); }); return true;
    }
    return false;
  }
  function deyisdi(t) {
    if (!t.dataset || !(t.dataset.okecir || t.dataset.okomad)) return false;
    ist(() => { if (t.dataset.okecir) tap(R.oy, t.dataset.okecir).k = t.value; else { const k = tap(R.kom, t.dataset.okomad); k.ad = t.value.replace(/\s+/g, ' ').trim() || k.ad; } t.blur(); })();
    return true;
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && bag && bag.oyat) { bag.oyat(); oyaqSaxla(); if (sahib()) yay(); else bag.gonder({ t: 'salam', id: men, ad, sv: PR.sv(), sk: PR.sk() }); } });

  /* Proqram həmişə ana səhifədən açılır, yarımçıq otağa «Otağa qayıt» ilə girilir. Yalnız otağın öz linki birbaşa otağa aparır */
  function acilis() {
    const m = location.hash.match(/^#otaq=([A-Z0-9]{6})$/i), e = oxu();
    if (m) history.replaceState(null, '', location.pathname + location.search);
    const k = m && m[1].toUpperCase();
    const y = yarimciq(); if (y && k === y.kod) { gir(y.rol, y.kod, y.ad, y.R, { yerli: y.yerli }); return true; }
    if (!y) kohnelt(e);
    if (k) { linkKod = k; get('otaq'); return true; }
    return false;
  }
  function kohnelt(e) { // vaxtı keçib: otaq «Son otaq» kimi qalır
    if (e && e.yerli) localStorage.removeItem(YER); else if (e) { const x = sonOtaq(); sonYaz({ ...e, R: e.R && { ...e.R, hal: 'lobbi', faul: null, dc: null, carx: null, tr: null, gm: null, gx: null, il: null, ms: null, mx: null, sd: null } }, e.R ? e.R.oy : e.oy || (x && x.kod === e.kod ? x.kim.map((ad) => ({ ad })) : [])); localStorage.removeItem(YER); }
  }
  window.addEventListener('hashchange', () => { if (!bag && location.hash.startsWith('#otaq=')) acilis(); });
  return { sohbet: SH, act, form, deyisdi, gorunus, oyunOtaq, umumiYoxla, qayitHtml, oyun: () => (R || D || {}).oyun || '', cari: () => (D ? (D.hal === 'lobbi' && D.oyun) || D.rejim : ''), acilis, yerlesdir, mikYenile: () => kulak.yenile(), icinde: () => !!bag, kod: () => kod };
};
