/* «Bura»: 2-4 nəfər, 6-dan tuza 36 kart, hərəyə 3 kart. Güc sırası: tuz, 10, karol, dama, valet, 9, 8, 7, 6.
   Atılan kartların hamısını vuran onları götürür. Birini belə vura bilməyən (və ya vurmaq istəməyən) o qədər kartı üzü bağlı verir, hamısını atan götürür.
   3 eyni işarə «Bura»dır: üçünü birdən və ya tək-tək atmaq olar, qarşıdakı onu da vura bilər. Yığılan xallar oyunun sonuna qədər heç kimə görünmür */
(function (g) {
  const { XAL, qaris, deste, r, s, kart, desteHtml } = g.MASA, EL = 3, XALI = { 14: 11, 10: 10, 13: 4, 12: 3, 11: 2 };
  const guc = (c) => ({ 14: 15, 10: 14 }[r(c)] || r(c)), xal = (c) => XALI[r(c)] || 0, cem = (l) => l.reduce((a, c) => a + xal(c), 0), vurur = (kz, h, v) => (s(h) === s(v) ? guc(v) > guc(h) : s(v) === kz), birIsare = (l) => l.every((c) => s(c) === s(l[0]));
  const duz = (kz) => (a, b) => (s(a) === kz) - (s(b) === kz) || s(a) - s(b) || guc(a) - guc(b), novbe = (M, i) => { for (let k = 1; k <= M.l.length; k++) { const j = (i + k) % M.l.length; if (M.l[j].el.length) return j; } return i; };
  const deyis = (l) => (l.length < 2 ? [l] : l.flatMap((c, i) => deyis([...l.slice(0, i), ...l.slice(i + 1)]).map((y) => [c, ...y])));
  /* Atılan kartlara cavab: ən çox kart vuran, sonra ən çox xal gətirən düzülüş. [cavab kartları sıra ilə, vurulanlar] */
  function uygun(kz, m, v) { let en = -1, sec = null; for (const y of deyis(v)) { const w = y.map((c, k) => vurur(kz, m[k], c)), b = w.reduce((a, x, k) => a + (x ? 1000 + xal(m[k]) + xal(y[k]) : 0), 0); if (b > en) { en = b; sec = [y, w]; } } return sec; }

  /* Rəng seçimi: q — hələ yarışanlar, s — hərənin seçdiyi ('q' qırmızı, 'a' qara), k — açılan kart (0: hələ açılmayıb), t — neçənci dəfə */
  const rengSec = (M, q) => { M.rs = { q, s: M.l.map(() => null), k: 0, t: M.rs ? M.rs.t + 1 : 1 }; }, reng = (c) => (s(c) === 1 || s(c) === 2 ? 'q' : 'a'), tapan = (M) => M.rs.q.filter((i) => M.rs.s[i] === reng(M.rs.k)), RAD = { q: 'Qırmızı', a: 'Qara' };
  function rengBit(M) { const l = tapan(M); if (l.length === 1) { M.hu = l[0]; M.mu = novbe(M, M.hu); M.rs = null; } else rengSec(M, l.length ? l : M.rs.q); }

  function basla(M, X, zer) {
    const d = qaris(deste(6), zer); M.l.forEach((x, i) => { x.el = d.slice(i * EL, i * EL + EL); x.say = 0; }); X.d = d.slice(M.l.length * EL); M.kx = X.d[0]; M.kz = s(M.kx); M.b = X.d.length; M.l.forEach((x) => x.el.sort(duz(M.kz)));
    // Ən kiçik kozırı olan başlayır. Heç kimdə kozır yoxdursa, hərə rəng seçir (M.rs), dəstədən açılan kartın rəngini tək tapan başlayır
    M.m = []; M.c = M.rs = null; const kozir = M.l.flatMap((x, i) => x.el.filter((c) => s(c) === M.kz).map((c) => [guc(c), i])).sort((a, b) => a[0] - b[0]); M.hu = kozir.length ? kozir[0][1] : 0; M.mu = novbe(M, M.hu); if (!kozir.length) rengSec(M, M.l.map((x, i) => i));
  }
  const gotur = (M, i, l) => { M.l[i].x += cem(l); M.l[i].say += l.length; }, at = (M, i, l) => { M.l[i].el = M.l[i].el.filter((c) => !l.includes(c)); };
  const olar = (M, i, l) => Array.isArray(l) && l.length > 0 && new Set(l).size === l.length && l.every((c) => M.l[i].el.includes(c));
  const kim = (M) => (M.c ? [] : M.rs ? (M.rs.k ? [] : M.rs.q.filter((i) => !M.rs.s[i])) : [M.m.length ? M.mu : M.hu]), burasi = (M, i) => M.l[i].el.length === EL && birIsare(M.l[i].el) && M.l[M.mu].el.length === EL;
  /* Gediş: kartların siyahısı (atmaq, yaxud cavab vermək). Cavabın əvvəlində 'ver' varsa, oyunçu vura bilsə də vurmur, kartları verir */
  function et(M, X, i, v, zer = Math.random) {
    if (!kim(M).includes(i)) return false; const ver = Array.isArray(v) && v[0] === 'ver'; if (ver) v = v.slice(1);
    if (M.rs) { if (!RAD[v]) return false; M.rs.s[i] = v; if (!kim(M).length) M.rs.k = X.d[1 + Math.floor(zer() * (X.d.length - 1))]; return true; } // kozır kartından başqa istənilən kart açılır, dəstədə qalır
    if (!olar(M, i, v)) return false;
    if (!M.m.length) { if (ver || !birIsare(v) || v.length > M.l[M.mu].el.length) return false; M.m = v.slice(); at(M, i, v); return true; }
    if (v.length !== M.m.length) return false; const [y, w] = uygun(M.kz, M.m, v), vurdu = !ver && w.every(Boolean); at(M, i, v); gotur(M, vurdu ? i : M.hu, [...M.m, ...y]);
    M.c = { q: i, h: M.hu, m: M.m, v: vurdu ? y : y.map(() => 0), w: y.map(() => vurdu) }; M.m = []; return true; // verilən kartlar üzü bağlıdır: nə olduqlarını heç kim görmür
  }
  /* Masadakı kartlar bir az görünür, sonra yığılır, hərə 3 karta qədər çəkir. Hamısını vuran başlayır, vura bilməyənin növbəsi keçir */
  function yig(M, X) {
    const c = M.c, bas = c.w.every(Boolean) ? c.q : (c.q + 1) % M.l.length, n = M.l.length; M.c = null; for (let var_ = true; X.d.length && var_;) { var_ = false; for (let k = 0; k < n; k++) { const x = M.l[(bas + k) % n]; if (x.el.length < EL && X.d.length) { x.el = [...x.el, X.d.pop()]; var_ = true; } } }
    M.b = X.d.length; M.l.forEach((x) => { x.el = x.el.slice().sort(duz(M.kz)); }); const l = M.l.filter((x) => x.el.length);
    if (l.length < 2) { l.forEach((x) => { gotur(M, M.l.indexOf(x), x.el); x.el = []; }); const x = M.l.map((y) => y.x), en = Math.max(...x); M.qalib = x.flatMap((y, i) => (y === en ? [i] : [])); M.hal = 'son'; return; }
    M.hu = M.l[bas].el.length ? bas : novbe(M, bas); M.mu = novbe(M, M.hu);
  }
  const oz = (M, X) => (M.rs && M.rs.k ? { k: 'reng', ms: 3200, et: () => rengBit(M) } : M.c ? { k: 'yig', ms: M.c.m.length === EL ? 3000 : 2400, et: () => yig(M, X) } : null);

  /* Miray: yalnız öz kartlarına baxır */
  const altlar = (l) => l.reduce((a, c) => [...a, ...a.map((y) => [...y, c])], [[]]).filter((y) => y.length);
  function bot(M, X, i, zer = Math.random) {
    if (M.rs) { const b = M.rs.q.map((j) => M.rs.s[j]).filter(Boolean); return M.rs.q.length === 2 && b.length === 1 ? (b[0] === 'q' ? 'a' : 'q') : zer() < 0.5 ? 'q' : 'a'; } // iki nəfər qalıbsa, o biri rəngi götürür ki, seçim uzanmasın
    const el = M.l[i].el, kz = M.kz; let en = -Infinity, sec = null;
    if (!M.m.length) { const hed = Math.min(EL, M.l[M.mu].el.length); for (const y of altlar(el)) { if (!birIsare(y) || y.length > hed) continue; const b = y.reduce((a, c) => { const p = (s(c) === kz ? (15 - guc(c)) * 0.035 : 0.28 + (15 - guc(c)) * 0.045) * [1, 1, 0.85, 0.65][y.length], d = xal(c) + 3; return a + (1 - p) * d - p * d * 1.2 - (s(c) === kz ? 2.5 : 0); }, 0) + (y.length === EL ? 3 : 0) + zer() * 1.5; if (b > en) { en = b; sec = y; } } return sec; }
    for (const y of altlar(el)) { // ya hamısını vurur, ya da ən dəyərsiz kartlarını verir
      if (y.length !== M.m.length) continue; const [v, w] = uygun(kz, M.m, y), xerc = v.reduce((a, c) => a + (s(c) === kz ? 2 + guc(c) * 0.15 : guc(c) * 0.05), 0);
      const b = (w.every(Boolean) ? cem(M.m) + cem(v) + M.m.length + 2 : -cem(M.m) - cem(v) - M.m.length) - xerc + zer(); if (b > en) { en = b; sec = y; }
    }
    return sec;
  }

  /* ---- Ekran ---- */
  function rengEkran(M, i, U) {
    const R = M.rs, sec = R.q.includes(i) && !R.s[i] && !R.k, l = R.k ? tapan(M) : [], ad = (x) => x.map((k) => U.ozad(k)).join(', '), gozl = R.q.filter((k) => !R.s[k]);
    const xeber = R.k ? `<b>${RAD[reng(R.k)]} çıxdı!</b> ${l.length === 1 ? (l[0] === i ? 'Tapdın, sən başlayırsan.' : `${U.ad(l[0])} tapdı və başlayır.`) : l.length ? `Tapanlar: ${ad(l)}. Yenidən seçilir.` : 'Heç kim tapmadı, yenidən seçilir.'}` : sec ? `${R.t > 1 ? 'Yenidən seç' : 'Heç kimdə kozır yoxdur. Rəng seç'}: tapan başlayır.` : `${ad(gozl)} rəng seçir…`;
    return { xeber, kicik: (x, j) => (R.s[j] ? (R.k || j === i ? RAD[R.s[j]] : 'seçdi') : R.q.includes(j) ? 'seçir…' : 'gözləyir'), meydan: `<div class="kmasa">${desteHtml(M.kx, M.b)}<div class="kcut"><div>${kart(R.k || -1)}</div></div></div>`, el: i >= 0 ? U.el(M.l[i].el) : '',
      alt: sec ? '<div class="rsec"><button class="d qirm" data-act="o-m" data-v="q">Qırmızı</button><button class="d qara" data-act="o-m" data-v="a">Qara</button></div>' : '' };
  }
  function ekran(M, i, U) {
    if (M.rs) return rengEkran(M, i, U);
    const k = kim(M)[0], nov = k === i, c = M.c, m = c ? c.m : M.m, el = i >= 0 ? M.l[i].el : [], sec = U.L.s = (Array.isArray(U.L.s) ? U.L.s : []).filter((x) => el.includes(x)), cavab = nov && M.m.length > 0, hazir = cavab ? sec.length === M.m.length : sec.length > 0, bur = m.length === EL && !c ? `<b>${U.ozad(M.hu)}: Bura!</b> ` : '', cox = M.m.length > 1;
    let xeber = '', duyme = '';
    if (c) { const v = c.w[0], q = U.ozad(c.q), n = c.m.length; const oz = c.q === i; xeber = `<b>${oz ? '' : `${q} `}${v ? (oz ? 'Vurdun' : 'vurdu') : `${oz ? 'Vurmadın' : 'vurmadı'}, ${n > 1 ? `${n} kartı` : 'kartı'} bağlı ${oz ? 'verdin' : 'verdi'}`}.</b>`; }
    else if (!nov) xeber = `${bur}${U.ad(k)} fikirləşir…`; else if (cavab) xeber = `${bur}${cox ? `${M.m.length} kart seç: hamısını vurmasan, hamısı gedir.` : 'Vur, ya da bir kartını bağlı ver.'}`; else xeber = burasi(M, i) ? 'Əlin «Bura»dır! Üçünü də at, ya da tək-tək oyna.' : 'Sənin növbən: eyni işarəli kartları at.';
    if (nov && hazir) { // vura bilsə də, vermək seçimi var; verilən kart üzü bağlı gedir
      if (cavab) { const v = uygun(M.kz, M.m, sec)[1].every(Boolean), ver = `<button class="d ikinci" data-act="o-m" data-v="ver">${v ? `Vurmuram, ${cox ? 'kartları' : 'kartı'} bağlı ver` : `${cox ? 'Kartları' : 'Kartı'} bağlı ver`}</button>`; duyme = v ? `<button class="d esas" data-act="o-m" data-v="vur">Vur</button>${ver}` : ver; }
      else duyme = `<button class="d esas" data-act="o-m" data-v="at">${sec.length === EL ? 'Bura! Üçünü at' : sec.length > 1 ? `${sec.length} kart at` : 'At'}</button>`;
    }
    const cut = m.map((x, j) => [x, c ? c.v[j] : 0, c ? c.w[j] : false]);
    return { xeber, kicik: (x) => `yığıb ${x.say} kart`, // xallar oyunun sonuna qədər heç kimə görünmür
      meydan: `<div class="kmasa" ${nov ? 'data-hed="at"' : ''}>${desteHtml(M.kx, M.b)}<div class="kcut${U.teze ? ' teze' : ''}">${cut.length ? cut.map(([a, b, w]) => `<div class="${c ? (w ? 'vuruldu' : 'verildi') : ''}">${kart(a)}${c ? kart(w ? b : 0) : ''}</div>`).join('') : '<p>Masa boşdur</p>'}</div></div>`,
      el: i >= 0 ? U.el(el, { sec, olar: nov && !cavab && sec.length ? (x) => s(x) === s(sec[0]) : null, sur: nov ? () => true : null }) : '', alt: duyme };
  }
  function bas(v, M, i, U) {
    if (!kim(M).includes(i)) return U.bildir(M.rs ? (M.rs.k ? 'Kart açıldı.' : 'O birilər seçir.') : M.c ? 'Kartlar yığılır.' : 'İndi növbə səndə deyil.'); if (M.rs) return RAD[v] ? U.et(v) : U.bildir('Əvvəl rəng seç.'); if (v === 'at' || v === 'vur' || v === 'ver') return gonder(M, U, v === 'ver');
    sec(+v, M, U, true); U.yenile();
  }
  /* Kartı seçmək. cixar: seçilmiş karta bir də toxunanda seçimdən çıxır */
  function sec(c, M, U, cixar) {
    const l = U.L.s || [], hed = M.m.length || EL; if (l.includes(c)) { if (cixar) U.L.s = l.filter((x) => x !== c); } else if (!M.m.length && l.length && s(c) !== s(l[0])) U.L.s = [c]; else if (M.m.length && l.length >= hed) U.L.s = [...l.slice(1), c]; else U.L.s = [...l, c];
    if (!M.m.length && U.L.s.length > M.l[M.mu].el.length) U.L.s = U.L.s.slice(-M.l[M.mu].el.length);
  }
  function gonder(M, U, ver) { const l = U.L.s || []; if (!l.length) return; if (M.m.length && l.length !== M.m.length) return U.bildir(`Daha ${M.m.length - l.length} kart seç.`); U.et(M.m.length && ver ? ['ver', ...l] : l.slice()); }
  /* Kartı barmaqla masaya sürüşdürüb atmaq: seçilmiş kartlar da onunla birlikdə gedir */
  const sur = (v, M, i) => !M.rs && !M.c && kim(M).includes(i);
  function burax(v, hed, M, i, U) { if (!hed || M.rs || !kim(M).includes(i)) return; sec(+v, M, U, false); gonder(M, U, false); }
  function netice(M, i, U) { const q = M.qalib, sira = M.l.map((x, k) => k).sort((a, b) => M.l[b].x - M.l[a].x); return { bas: q.length > 1 ? 'Heç-heçə!' : q[0] === i ? `Uddun! +${XAL}` : `${U.ad(q[0])} uddu!`, iz: 'Kartlar qurtardı, yığılan xallar sayıldı.', ic: `<div class="mnetice">${sira.map((k) => `<div class="${q.includes(k) ? 'udan' : ''}"><b>${U.ozad(k)}</b><span><small>${M.l[k].say} kart</small></span><i>${M.l[k].x}</i></div>`).join('')}</div>` }; }
  const sesi = (e, M) => (e.rs ? (!M.rs ? 'tapdi' : M.rs.k && !e.rs.k ? 'kart' : '') : M.c && !e.c ? (M.c.w.every(Boolean) ? 'kart' : 'kec') : M.m.length === EL && !e.m.length ? 'tapdi' : 'kart');
  g.MASA.OYUN.bura = { ad: 'Bura', iz: 'Hərəyə 3 kart, 2-4 nəfər. Ən çox xal yığan udur', SAY: [2, 3, 4], qayda: 'Əlində ən kiçik kozır olan başlayır, heç kimdə kozır yoxdursa, hərə «Qırmızı» və ya «Qara» deyir, dəstədən açılan kartın rəngini tapan başlayır. Eyni işarəli kartları birdən atmaq olar. Sonrakı oyunçu atılan kartların hamısını üst kartla və ya kozırla vurub götürür. Birini belə vura bilmirsə, ya da vurmaq istəmirsə, o qədər kartını üzü bağlı verir və hamısını atan götürür. Kartı toxunub seçmək də, barmaqla masaya sürüşdürmək də olur. 3 eyni işarə «Bura»dır: üçünü birdən ata bilərsən, qarşıdakı vura bilsə, vurur.<br>Güc: A, 10, K, D, V, 9, 8, 7, 6. Xal: A 11, onluq 10, K (karol) 4, D (dama) 3, V (valet) 2, qalanları 0. Xallar oyunun sonunda açılır.', basla, et, kim, oz, bot, ekran, bas, sur, burax, dairevi: true, netice, sesi };
  g.BURA = { guc, xal, vurur, uygun };
})(typeof window !== 'undefined' ? window : globalThis);
