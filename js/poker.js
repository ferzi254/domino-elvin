/* «Poker» (Texas Hold'em): 2-6 nəfər, 1000 oyun fişkası, pul yoxdur. M.l[i]: x — fişka, el — 2 kart, b — bu dövrədə qoyduğu, t — əldə cəmi qoyduğu, q — atıb, hr — bu dövrədə danışıb, ol — oyundan çıxıb */
(function (g) {
  const { XAL, qaris, deste, r, s, kart } = g.MASA, FISKA = 1000, KOR = 10, ARTIM = 5; // hər 5 əldən bir kiçik və böyük məcburi mərc ikiqat artır
  const ADLAR = ['Böyük kart', 'Bir cüt', 'İki cüt', 'Üçlük', 'Strit', 'Fləş', 'Ful-haus', 'Kare', 'Strit-fləş', 'Fləş-royal'];
  /* 5-7 kartdan ən yaxşı 5-liyin gücü. İlk rəqəm növüdür, qalanı bərabərlikdə müqayisə üçün */
  const strit = (v) => { for (let a = 14; a > 4; a--) { let k = 0; while (k < 5 && v[a - k === 1 ? 14 : a - k]) k++; if (k === 5) return a; } return 0; };
  function guc(l) {
    const say = Array(15).fill(0), is = [[], [], [], []]; for (const c of l) { say[r(c)]++; is[s(c)].push(r(c)); } const yaz = (n, v) => v.concat([0, 0, 0, 0, 0]).slice(0, 5).reduce((a, x) => a * 15 + x, n);
    const f = is.find((x) => x.length > 4); if (f) { const v = Array(15).fill(0); f.forEach((x) => { v[x] = 1; }); const a = strit(v); if (a) return yaz(a === 14 ? 9 : 8, [a]); }
    const q = []; for (let n = 4; n; n--) for (let a = 14; a > 1; a--) if (say[a] === n) q.push([n, a]); const tek = (k, ...x) => { const o = []; for (let a = 14; a > 1 && o.length < k; a--) if (say[a] && !x.includes(a)) o.push(a); return o; };
    if (q[0][0] === 4) return yaz(7, [q[0][1], ...tek(1, q[0][1])]); if (q[0][0] === 3 && q[1] && q[1][0] > 1) return yaz(6, [q[0][1], q[1][1]]); if (f) return yaz(5, f.slice().sort((a, b) => b - a).slice(0, 5));
    const a = strit(say); if (a) return yaz(4, [a]); if (q[0][0] === 3) return yaz(3, [q[0][1], ...tek(2, q[0][1])]); if (q[0][0] === 2 && q[1] && q[1][0] === 2) return yaz(2, [q[0][1], q[1][1], ...tek(1, q[0][1], q[1][1])]); if (q[0][0] === 2) return yaz(1, [q[0][1], ...tek(3, q[0][1])]); return yaz(0, tek(5));
  }
  const nov = (v) => Math.floor(v / 15 ** 5), oynayan = (M) => M.l.flatMap((x, i) => (x.q || x.ol ? [] : [i])), hovuz = (M) => M.l.reduce((a, x) => a + x.t, 0);
  const novbe = (M, i, f) => { for (let k = 1; k <= M.l.length; k++) { const j = (i + k) % M.l.length; if (f(M.l[j])) return j; } return -1; };
  const qoy = (M, i, n) => { const x = M.l[i], y = Math.min(x.x, n); x.x -= y; x.b += y; x.t += y; M.cb = Math.max(M.cb, x.b); };
  function basla(M, X, zer) { M.l.forEach((x) => { x.x = FISKA; }); M.eln = 0; M.db = Math.floor(zer() * M.l.length); raund(M, X, zer); }
  function raund(M, X, zer) {
    const d = qaris(deste(2), zer); M.hal = 'gedir'; M.eln++; M.kor = KOR * 2 ** Math.floor((M.eln - 1) / ARTIM); M.net = null; M.son = null; M.m = []; M.cb = 0; M.art = M.kor * 2;
    M.l.forEach((x) => { x.ol = x.x <= 0; x.q = false; x.hr = false; x.b = x.t = 0; x.sz = ''; x.el = x.ol ? [] : [d.pop(), d.pop()]; }); X.d = d; const var_ = (x) => !x.ol; M.db = novbe(M, M.db, var_);
    const k = oynayan(M).length === 2 ? M.db : novbe(M, M.db, var_), b = novbe(M, k, var_); qoy(M, k, M.kor); qoy(M, b, M.kor * 2); M.cb = M.kor * 2; M.nov = novbe(M, b, (x) => !x.ol && x.x > 0); if (!lazim(M, M.nov)) M.nov = -1;
  }
  const lazim = (M, i) => { if (i < 0) return false; const x = M.l[i]; return !x.ol && !x.q && x.x > 0 && (x.b < M.cb || (!x.hr && M.l.some((y, j) => j !== i && !y.q && !y.ol && y.x > 0))); };
  const odenis = (M, i) => Math.min(M.l[i].x, M.cb - M.l[i].b), enAz = (M, i) => Math.min(M.l[i].b + M.l[i].x, M.cb + M.art), enCox = (M, i) => M.l[i].b + M.l[i].x, artira = (M, i) => enCox(M, i) > M.cb && M.l.some((y, j) => j !== i && !y.q && !y.ol && y.x > 0);
  /* Gediş: ['at'], ['c'] (yoxla və ya bərabərləş), ['r', cəmi] (artır) */
  function et(M, X, i, v) {
    if (i !== M.nov || !Array.isArray(v)) return false; const x = M.l[i], a = v[0], od = odenis(M, i);
    if (a === 'at') { x.q = true; x.sz = 'atdı'; } else if (a === 'c') { x.sz = od ? (od === x.x ? 'hamısı!' : `${od} verdi`) : 'yoxladı'; qoy(M, i, od); }
    else if (a === 'r' && Number.isInteger(v[1]) && artira(M, i) && v[1] >= enAz(M, i) && v[1] <= enCox(M, i)) { M.art = Math.max(M.art, v[1] - M.cb); qoy(M, i, v[1] - x.b); x.sz = x.x ? `artırdı: ${x.b}` : 'hamısı!'; M.l.forEach((y) => { y.hr = false; }); } else return false;
    x.hr = true; M.son = { q: i, n: a, od }; if (oynayan(M).length === 1) { M.nov = -1; return true; } const n = novbe(M, i, (y) => lazim(M, M.l.indexOf(y))); M.nov = n; return true;
  }
  /* Hovuzu bölmək: az fişka ilə hamısını qoyan yalnız öz payına görə udur */
  function bolgu(M) {
    const l = oynayan(M), g_ = l.length > 1 ? new Map(l.map((i) => [i, guc([...M.l[i].el, ...M.m])])) : null, pay = M.l.map(() => 0); let alt = 0;
    for (const h of [...new Set(M.l.map((x) => x.t))].filter(Boolean).sort((a, b) => a - b)) { const c = M.l.reduce((a, x) => a + Math.max(0, Math.min(x.t, h) - alt), 0); let y = l.filter((i) => M.l[i].t >= h); alt = h; if (!y.length) y = l; if (g_) { const en = Math.max(...y.map((i) => g_.get(i))); y = y.filter((i) => g_.get(i) === en); } const b = Math.floor(c / y.length); y.forEach((i, k) => { pay[i] += b + (k < c - b * y.length ? 1 : 0); }); }
    pay.forEach((p, i) => { M.l[i].x += p; }); const ud = pay.flatMap((p, i) => (p > M.l[i].t ? [i] : [])); M.net = { pay, q: ud.length ? ud : pay.flatMap((p, i) => (p ? [i] : [])), ac: !!g_, ad: M.l.map((x, i) => (g_ && g_.has(i) ? ADLAR[nov(g_.get(i))] : '')) };
    M.nov = -1; const qal = M.l.flatMap((x, i) => (x.x > 0 ? [i] : [])); M.hal = 'raund'; if (qal.length < 2 || !qal.some((i) => !M.l[i].bot && !M.l[i].evez)) { M.hal = 'son'; const en = Math.max(...M.l.map((x) => x.x)); M.qalib = M.l.flatMap((x, i) => (x.x === en ? [i] : [])); }
  }
  /* Dövrə bitəndə növbəti kartlar açılır */
  function acilir(M, X) {
    if (oynayan(M).length === 1 || M.m.length === 5) return bolgu(M); M.l.forEach((x) => { x.b = 0; x.hr = false; if (!x.q && x.x) x.sz = ''; }); M.cb = 0; M.art = M.kor * 2; M.son = { q: -1, n: 'ac' };
    M.m = [...M.m, ...Array.from({ length: M.m.length ? 1 : 3 }, () => X.d.pop())]; M.nov = novbe(M, M.db, (y) => lazim(M, M.l.indexOf(y)));
  }
  const oz = (M, X) => (M.nov < 0 ? { k: `ac${M.m.length}`, ms: oynayan(M).length === 1 ? 900 : 1300, et: () => acilir(M, X) } : null), kim = (M) => (M.nov < 0 ? [] : [M.nov]);

  /* Miray: öz kartları və açıq kartlarla udmaq ehtimalını sınaqla tapır, başqasının kartına baxmır */
  function sans(el, m, n, zer, say = 160) {
    const q = deste(2).filter((c) => !el.includes(c) && !m.includes(c)); let u = 0; for (let k = 0; k < say; k++) { const lz = 5 - m.length + 2 * n; for (let i = 0; i < lz; i++) { const j = i + Math.floor(zer() * (q.length - i)); [q[i], q[j]] = [q[j], q[i]]; } const o = [...m, ...q.slice(2 * n, lz)], a = guc([...el, ...o]); let en = 1; for (let i = 0; i < n && en; i++) { const b = guc([q[2 * i], q[2 * i + 1], ...o]); if (b > a) en = 0; else if (b === a) en = 0.5; } u += en; } return u / say;
  }
  function bot(M, X, i, zer = Math.random) {
    if (M.nov !== i) return null; const n = oynayan(M).length - 1, p = sans(M.l[i].el, M.m, n, zer) + (zer() - 0.5) * 0.08, od = odenis(M, i), h = hovuz(M), haq = od / (h + od || 1), orta = 1 / (n + 1), blef = zer() < 0.07;
    if (artira(M, i) && (p > orta + 0.2 || blef) && zer() < (od ? 0.45 : 0.7)) { const c = Math.max(enAz(M, i), Math.min(enCox(M, i), M.cb + Math.round((h * (p > orta + 0.35 ? 0.8 : 0.5)) / 10) * 10)); if (p > 0.75 || c - M.l[i].b < M.l[i].x * 0.6) return ['r', c]; }
    return !od || p > haq + (od > M.l[i].x * 0.5 ? 0.1 : 0.02) ? ['c'] : ['at'];
  }

  /* ---- Ekran ---- */
  function ekran(M, i, U) {
    const nov_ = i >= 0 && M.nov === i, x = i >= 0 ? M.l[i] : null, od = nov_ ? odenis(M, i) : 0, hv = hovuz(M), acac = nov_ && artira(M, i); if (!acac) U.L.s = null; const canli = x && !x.q && !x.ol, ad = canli ? ADLAR[nov(guc([...x.el, ...M.m]))] : '';
    const az = acac ? enAz(M, i) : 0, cox = acac ? enCox(M, i) : 0, sec = acac ? [[az, 'Ən az'], [M.cb + Math.round((hv + od) / 20) * 10, 'Yarı hovuz'], [M.cb + hv + od, 'Hovuz qədər'], [cox, 'Hamısı']].filter(([n], k, l) => n >= az && n <= cox && l.findIndex((y) => y[0] === n) === k) : [];
    return { xeber: M.nov < 0 ? (oynayan(M).length === 1 ? 'Qalanlar atdı…' : M.m.length === 5 ? 'Kartlar açılır…' : 'Növbəti kart…') : !nov_ ? `${U.ad(M.nov)} fikirləşir…` : od ? `Sənin növbən: qalmaq üçün ${od} lazımdır.` : 'Sənin növbən.',
      sonuk: (k) => M.l[k].q || M.l[k].ol, kicik: (y, k) => (y.ol ? 'çıxdı' : y.sz || (k === M.db ? 'paylayır' : 'gözləyir')), xal: (y) => y.x,
      meydan: `<div class="pmasa"><p>Hovuz <b>${hv}</b></p><div class="pkart">${[0, 1, 2, 3, 4].map((k) => (M.m[k] ? kart(M.m[k]) : '<i></i>')).join('')}</div><p class="pad">${ad ? `Səndə: <b>${ad}</b>` : x && x.ol ? 'Fişkan qurtardı.' : x && x.q ? 'Bu əli atdın.' : ''}</p><small>Məcburi mərc ${M.kor}/${M.kor * 2}, ${M.eln}-ci əl</small></div>`,
      el: canli ? `<div class="pel">${x.el.map((c) => kart(c)).join('')}</div>` : '',
      alt: !nov_ ? '' : U.L.s === 'r' ? `<div class="partir">${sec.map(([n, a]) => `<button class="d ikinci" data-act="o-m" data-v="r${n}"><b>${n}</b><small>${a}</small></button>`).join('')}</div><button class="link" data-act="o-m" data-v="legv">Geri</button>` : `<div class="pduyme">${od ? '<button class="d ikinci" data-act="o-m" data-v="at">At</button>' : ''}<button class="d esas" data-act="o-m" data-v="c">${od ? (od === x.x ? `Hamısı ${od}` : `Ver ${od}`) : 'Yoxla'}</button>${acac ? '<button class="d ikinci" data-act="o-m" data-v="artir">Artır</button>' : ''}</div>` };
  }
  function bas(v, M, i, U) { if (M.nov !== i) return; if (v === 'artir' || v === 'legv') { U.L.s = v === 'artir' ? 'r' : null; return U.yenile(); } if (v === 'at' || v === 'c') return U.et([v]); if (v[0] === 'r') U.et(['r', +v.slice(1)]); }
  function netice(M, i, U) {
    const N = M.net, bit = M.hal === 'son', q = N.q, p = q.length === 1 ? N.pay[q[0]] : 0, kim_ = M.l.map((x, k) => k).filter((k) => M.l[k].el.length).sort((a, b) => N.pay[b] - N.pay[a]);
    return { bas: bit ? (M.qalib.includes(i) ? `Oyunu uddun! +${XAL}` : `${U.ad(M.qalib[0])} oyunu uddu!`) : q.length > 1 ? 'Hovuz bölündü' : q[0] === i ? `Uddun! +${p}` : `${U.ad(q[0])} uddu: ${p}`, iz: N.ac ? `${ADLAR.includes(N.ad[q[0]]) ? `${N.ad[q[0]]}.` : ''}` : 'Qalanlar kartlarını atdı.',
      ic: `${M.m.length ? `<div class="pkart">${M.m.map((c) => kart(c)).join('')}</div>` : ''}<div class="mnetice">${kim_.map((k) => `<div class="${q.includes(k) ? 'udan' : ''}"><b>${U.ozad(k)}</b><span>${(N.ac && !M.l[k].q) || k === i ? M.l[k].el.map((c) => kart(c)).join('') : ''}<small>${M.l[k].q ? 'atdı' : N.ad[k]}</small></span><i>${M.l[k].x}</i></div>`).join('')}</div>` };
  }
  const sesi = (e, M) => (!M.son ? '' : M.son.n === 'ac' ? 'kart' : M.son.n === 'at' ? 'kec' : M.son.n === 'r' || M.son.od ? 'fiska' : 'das');
  g.MASA.OYUN.poker = { avtosuz: true, /* otaqda gecikənin yerinə proqram oynamır: başqasının fişkası ilə mərc olmaz */ ad: 'Poker', iz: 'Texas Hold\'em, 2-6 nəfər, oyun fişkası ilə', SAY: [2, 3, 4, 5, 6], davam: 'Növbəti əl', qayda: `Hərəyə 2 gizli kart, ortada 5 açıq kart. 7 kartdan ən güclü 5-liyi yığan hovuzu götürür. Hamıda ${FISKA} oyun fişkası var, pul yoxdur. Fişkası qalan axırıncı oyunçu udur.<br>Güc: ${ADLAR.slice(1, 9).map((x) => x.toLocaleLowerCase('az')).join(', ')}.`, basla, raund, et, kim, oz, bot, ekran, bas, netice, sesi };
  g.POKER = { ADLAR, guc, nov, bolgu, sans };
})(typeof window !== 'undefined' ? window : globalThis);
