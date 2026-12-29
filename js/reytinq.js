/* Ümumi reytinq: oyunçular xal qazandıqca adı, rəngi və xalı özü ortaq bazaya yazılır, istəməyən özünü gizlədir (Firebase, js/unvan.js). Qaydalar baza/qaydalar.json-dadır.
   sirr/<id>: heç kim oxuya bilmir, sahibi açarı (a) ilə yazır; xalın artımını baza özü yoxlayır. siyahi/<id>: hamıya görünən sətir, yalnız sirr ilə eyni olanda qəbul edilir */
(function (g) {
  const YER = 'basa-sal-reytinq', GUNDE = 1500, SAY = 100, U = String(g.REYTINQ_UNVAN || '').trim().replace(/\/+$/, ''), PR = g.PROFIL, L = g.localStorage;
  const herfler = (n) => [...g.crypto.getRandomValues(new Uint8Array(n))].map((x) => 'abcdefghijklmnopqrstuvwxyz012345'[x & 31]).join('');
  const hefte = (t) => Math.floor((t - 331200000) / 604800000), gun = (t) => Math.floor((t + 14400000) / 86400000); // Bakı vaxtı, həftə bazar ertəsi başlayır
  const tam = (x) => Number.isInteger(x) && x >= 0; let ferq = 0, gedir = false, birde = false, tm = null, yazSay = 0;
  const yaddas = new Map(); // nov → {t, l}
  let xeber = () => {};
  const indi = () => Date.now() + ferq;
  /* Hər profilin öz yeri var. İki vərəq açıq ola bilər, ona görə hər dəfə yaddaşdan oxunur. tut: bazada bizim olan nikneym, dolu: başqasının tutduğu nikneym */
  const yeri = () => YER + (PR.no() === 2 ? '-2' : '');
  function oxu(k) {
    let o = null; try { o = JSON.parse(L.getItem(k) || 'null'); } catch {}
    return o && /^[a-z0-9]{20}$/.test(o.id) && /^[a-z0-9]{40}$/.test(o.a) ? o : { id: herfler(20), a: herfler(40), qos: true, hal: null, son: '', goz: null, tut: '', dolu: '' };
  }
  let Yer = yeri(), Y = oxu(Yer); const ac = () => { Yer = yeri(); Y = oxu(Yer); }, saxla = () => { try { L.setItem(Yer, JSON.stringify(Y)); } catch {} };
  const indiki = () => (Yer === yeri() ? Y : oxu(yeri())); // ekranda: seçilmiş profilin halı
  const acar = (y) => JSON.stringify(y.gor ? [y.ad, y.r, y.x] : ['', y.ad]), adYolu = (k) => `adlar/${encodeURIComponent(k)}.json`;

  async function sorgu(yol, metod = 'GET', govde, gozle = 12000) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), gozle);
    try {
      const r = await g.fetch(`${U}/${yol}`, { method: metod, signal: c.signal, cache: 'no-store', ...(govde ? { body: JSON.stringify(govde), headers: { 'Content-Type': 'application/json' } } : {}) });
      if (r.status === 401 || r.status === 403) return false; if (!r.ok) throw new Error('baza ' + r.status); return metod === 'GET' ? await r.json() : true;
    } finally { clearTimeout(t); }
  }
  /* Bazaya yazılacaq növbəti hal: gündə ən çox 1500 xal, qalanı sonrakı günlərə keçir */
  function yeni(p) { // p: işin əvvəlindəki profil, ortada profil dəyişsə də qarışmasın
    const t = indi(), h = hefte(t), n = gun(t), k = Y.hal || { x: 0, h, hx: 0, g: n, gx: 0 }, gx = k.g === n ? k.gx : 0, hx = k.h === h ? k.hx : 0, d = Y.qos ? Math.max(0, Math.min(p.xal - k.x, GUNDE - gx)) : 0;
    return { gor: Y.qos, ad: p.ad, r: p.r, x: k.x + d, h, hx: hx + d, g: n, gx: gx + d, s: h * 1e6 + hx + d };
  }
  /* İkinci addım: nikneymi tutmaq və görünən sətir. Baza onları yalnız birinci addım çatıbsa qəbul edir, ona görə yolda itən cavab da burada bilinir (deqiq: birinci addım mütləq çatıb) */
  async function tesdiq(deqiq) {
    const y = Y.goz, k = PR.acar(y.ad), yol = `siyahi/${Y.id}.json?print=silent`, hal = () => { Y.hal = { x: y.x, h: y.h, hx: y.hx, g: y.g, gx: y.gx }; }; if (deqiq) { hal(); Y.son = ''; saxla(); }
    if (k !== Y.tut) {
      if (!await sorgu(adYolu(k) + '?print=silent', 'PUT', Y.id)) { Y.goz = null; if (deqiq) Y.dolu = y.ad; saxla(); return false; }
      const kohne = Y.tut; Y.tut = k; Y.dolu = ''; saxla(); if (kohne) sorgu(adYolu(kohne) + '?print=silent', 'DELETE').catch(() => {});
    }
    const ok = !y.gor ? await sorgu(yol, 'DELETE') : y.x ? await sorgu(yol, 'PUT', { ad: y.ad, r: y.r, x: y.x, s: y.s }) : true;
    if (ok) { hal(); Y.son = acar(y); yazSay++; yaddas.clear(); } Y.goz = null; saxla(); return ok;
  }
  async function saat() { // telefonun saatı səhvdirsə, saytın öz vaxtı götürülür
    try { const v = Date.parse((await g.fetch('./', { method: 'HEAD', cache: 'no-store' })).headers.get('date')); if (v && Math.abs(v - indi()) > 60000) { ferq = v - Date.now(); return true; } } catch {} return false;
  }
  async function yaz(p) {
    if (Y.goz) await tesdiq(); if (!p.ad) return true; // nikneym yoxdursa, heç nə göndərilmir
    if (PR.acar(p.ad) !== Y.tut) { const s = await sorgu(adYolu(PR.acar(p.ad))); if (typeof s === 'string' && s !== Y.id) { Y.dolu = p.ad; saxla(); return false; } }
    for (let i = 0; i < 2; i++) {
      const y = yeni(p); if (acar(y) === Y.son) return true;
      const n = Date.now().toString(36) + herfler(6); Y.goz = y; saxla();
      if (await sorgu(`sirr/${Y.id}.json?print=silent`, 'PUT', { ...y, a: Y.a, n, k: Y.a + n })) return tesdiq(true);
      Y.goz = null; saxla(); if (i || !await saat()) return false;
    }
  }
  async function sinx() {
    if (!U) return false; if (gedir) { birde = true; return false; } gedir = true; ac(); const p = { ad: PR.ad(), r: PR.reng(), xal: PR.xal() }; let ok = false;
    try { ok = await yaz(p); } catch (e) { console.warn('reytinq', e.message); } finally { gedir = false; }
    if (birde) { birde = false; return sinx(); } return ok;
  }
  const deyisdi = () => { if (!U) return; clearTimeout(tm); tm = setTimeout(sinx, 1500); };
  async function qosul(q) { while (gedir) await new Promise((r) => setTimeout(r, 40)); ac(); Y.qos = !!q; saxla(); const ok = await sinx(); yaddas.clear(); return ok; }

  /* Profil ləğv ediləndə (PROFIL.sil()-dən əvvəl çağırılır): reytinqdə gizlədilir, bu telefondakı açarı atılır. O biri profilin açarı onun yerinə keçir */
  async function sil() { const ikinci = PR.no() === 2; if (U) try { await qosul(false); } catch {} try { L.removeItem(yeri()); if (!ikinci) { const v = L.getItem(YER + '-2'); if (v) { L.setItem(YER, v); L.removeItem(YER + '-2'); } } } catch {} yaddas.clear(); }
  const dolu = () => { const d = U ? indiki().dolu : ''; return d && d === PR.ad() ? d : ''; };
  /* Yazılan nikneym başqasındadırmı. İnternet yoxdursa, yox sayılır, sonra sinx() yoxlayır */
  async function tutulub(ad) { if (!U) return false; const y = indiki(), k = PR.acar(ad); if (k === y.tut) return false; try { const s = await sorgu(adYolu(k), 'GET', undefined, 4000); return typeof s === 'string' && s !== y.id; } catch { return false; } }
  async function siyahi(nov) { // 'h' bu həftə, 'x' bütün vaxtlar
    const y = yaddas.get(nov); if (y && Date.now() - y.t < 20000) return y.l; const b = hefte(indi()) * 1e6, q = nov === 'h' ? `orderBy=%22s%22&startAt=${b + 1}` : 'orderBy=%22x%22';
    const o = await sorgu(`siyahi.json?${q}&limitToLast=${SAY}`); if (o === false) throw new Error('icazə yoxdur');
    const l = Object.entries(o || {}).filter(([, v]) => v && typeof v.ad === 'string' && tam(v.x) && tam(v.s)).map(([id, v]) => ({ id, ad: v.ad.slice(0, 20), r: tam(v.r) ? v.r : 0, sv: PR.seviyye(v.x), xal: nov === 'h' ? v.s - b : v.x })).filter((v) => v.xal > 0).sort((a, c) => c.xal - a.xal);
    l.forEach((v, i) => { v.yer = i && l[i - 1].xal === v.xal ? l[i - 1].yer : i + 1; }); yaddas.set(nov, { t: Date.now(), l }); return l;
  }

  /* ---- Səhifə ---- */
  let nov = 'h', l = null, xeta = false;
  function icHtml(h) {
    const Y = indiki();
    if (xeta) return '<p class="izah">Reytinq açılmadı. İnterneti yoxlayıb bir də sına.</p><button class="d ikinci" data-act="ry-nov" data-v="' + nov + '">Yenidən yoxla</button>'; if (!l) return '<p class="izah">Yüklənir…</p>';
    const m = l.find((v) => v.id === Y.id), k = Y.hal, bu = !k ? 0 : nov === 'x' ? k.x : k.h === hefte(indi()) ? k.hx : 0;
    const oz = !Y.qos || !PR.ad() || dolu() ? '' : m ? `Sən ${m.yer}-ci yerdəsən.` : l.length >= SAY ? `İlk ${SAY}-ə düşmək üçün ${l[l.length - 1].xal - bu + 1} xal lazımdır.` : 'Siyahıya düşmək üçün bir oyun bitir.', qaliq = Y.qos && k && PR.xal() > k.x && k.g === gun(indi()) && k.gx >= GUNDE;
    return `${oz ? `<p class="ryoz">${oz.replace(/(\d+)-ci/, (_, n) => n + '-' + sekilci(+n))}</p>` : ''}${qaliq ? `<p class="izah">Gündə ən çox ${GUNDE} xal yazılır, qalanı sabah əlavə olunacaq.</p>` : ''}${l.length ? `<ol class="ryl">${l.map((v) => `<li class="${v.id === Y.id ? 'oz' : ''}"><i>${v.yer}</i>${PR.nisan(36, v.ad, v.r)}<span>${h(v.ad)} <em class="svn" title="Səviyyə">${v.sv}</em></span><b>${v.xal}</b></li>`).join('')}</ol>` : `<p class="izah">${nov === 'h' ? 'Bu həftə hələ heç kim xal yığmayıb.' : 'Hələ heç kim yoxdur.'} Birinci sən ol!</p>`}`;
  }
  const sekilci = (n) => { const s = n % 10, o = n % 100; return s ? ['', 'ci', 'ci', 'cü', 'cü', 'ci', 'cı', 'ci', 'ci', 'cu'][s] : o ? ['', 'cu', 'ci', 'cu', 'cı', 'ci', 'cı', 'ci', 'ci', 'cı'][o / 10] : n % 1000 ? 'cü' : 'ci'; }; // 1-ci, 3-cü, 6-cı, 9-cu, 40-cı, 100-cü
  const bolme = (bas, metn, act, duyme, esas) => `<section class="genis"><h2>${bas}</h2><p class="izah">${metn}</p><button class="d ${esas ? 'esas' : 'ikinci'}" data-act="${act}">${duyme}</button></section>`;
  const sehife = (h, Y = indiki()) => `<header class="bas qurbas"><button data-act="get" data-v="oyun">‹ Oyunlar</button><h1>Reytinq</h1></header><div class="tor">
      ${!PR.ad() ? bolme('Nikneym yaz və qoşul', 'Oynadıqca xalın reytinqə özü yazılacaq.', 'pr-ac', 'Nikneym yaz', true) : dolu() ? bolme(`«${h(dolu())}» başqasındadır`, 'Hər nikneym bir nəfərindir. Başqasını yaz ki, xalın reytinqə düşsün.', 'pr-ac', 'Başqasını yaz', true) : !Y.qos ? bolme('Reytinqdə görünmürsən', 'Nikneymini və xalını başqaları görmür.', 'ry-qosul', 'Məni göstər') : ''}
      <section class="genis"><div class="secim">${[['h', 'Bu həftə'], ['x', 'Bütün vaxtlar']].map(([k, a]) => `<button data-act="ry-nov" data-v="${k}" aria-pressed="${k === nov}">${a}</button>`).join('')}</div><div id="ryic" class="ust10">${icHtml(h)}</div></section>
      ${Y.qos && PR.ad() ? '<section class="genis"><p class="izah">Oynadıqca xalın burada özü artır. Nikneymini və rəngini profildə dəyişə bilərsən.</p><button class="link" data-act="ry-cix">Məni reytinqdə göstərmə</button></section>' : ''}</div>`;
  async function yukle(yer, sakit) { // yer(): siyahının elementi və h; səhifə bağlanıbsa, null. sakit: açıq səhifənin öz-özünə yenilənməsi
    if (!sakit) { l = null; xeta = false; const s = yazSay; sinx().then(() => { if (yazSay !== s) yukle(yer, true); }); } const n = nov, qoy = () => { const y = yer(); if (y && n === nov) y.el.innerHTML = icHtml(y.h); };
    try { const c = await siyahi(n); if (n !== nov) return; l = c; xeta = false; } catch (e) { if (n !== nov || sakit) return; xeta = true; console.warn('reytinq', e.message); } qoy();
  }
  if (U && g.addEventListener) g.addEventListener('online', deyisdi); if (U) setTimeout(deyisdi, 2000);
  g.REYTINQ = { varmi: !!U, qosulub: () => indiki().qos, dolu, tutulub, qosul, sil, sinx, deyisdi, siyahi, sehife, yukle, novSec: (n) => { nov = n === 'x' ? 'x' : 'h'; l = null; xeta = false; }, hefte, gun, sekilci, GUNDE };
})(typeof window !== 'undefined' ? window : globalThis);
