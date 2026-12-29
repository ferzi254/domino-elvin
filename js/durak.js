/* «Durak»: 2-4 nəfər, 36 kart, hərəyə 6. Ötürməsiz və ötürməli forma; hərə özünə və ya qrup oyunu (2-yə 2, tərəfdaşlar qarşı-qarşıya oturur).
   Masa: M.m = [[atılan, vuran və ya 0], ...], hu — hücum edən, mu — müdafiə edən, al — götürür, bt — vurub bitaya göndərir */
(function (g) {
  const { XAL, qaris, deste, r, s, vurur, duz, kart, desteHtml } = g.MASA, EL = 6, FORMA = {
    sade: { ad: 'Ötürməsiz', iz: 'Sənə atılan kartı ya vurursan, ya götürürsən. Başqaları da eyni dəyərli kart ata bilər. Kartı axıra qalan durakdır.' },
    kecirmeli: { ad: 'Ötürməli', iz: 'Sənə atılan kartla eyni rəqəmli və ya hərfli kartın varsa, onu qoyub hücumu səndən sonrakı oyunçuya ötürürsən. O da belə ötürə bilər, ötürə bilməyən vurmalıdır.' }
  }, SECIM = [{ k: 'qrup', ad: 'Kim kimə qarşı', say: [4], l: [['tek', 'Hərə özünə'], ['qrup', 'Qrup: 2-yə 2', '4 nəfər']] }];
  const qrup = (M) => !!M.s && M.s.qrup === 'qrup' && M.l.length === 4, bir = (M, a, b) => qrup(M) && a % 2 === b % 2; // bir: eyni qrupdadırlar (qarşı-qarşıya oturanlar)
  const novbe = (M, i) => { for (let k = 1; k <= M.l.length; k++) { const j = (i + k) % M.l.length; if (M.l[j].el.length) return j; } return i; }, aciq = (M) => M.m.filter((x) => !x[1]).length;
  /* Kimə hücum edilir: sonrakı kartı olan oyunçu, qrup oyununda sonrakı kartı olan rəqib */
  const hedef = (M, i) => { for (let k = 1; k <= M.l.length; k++) { const j = (i + k) % M.l.length; if (M.l[j].el.length && !bir(M, i, j)) return j; } return i; };
  function dovr(M, hu) { M.hu = hu; M.mu = hedef(M, hu); M.m = []; M.kc = []; M.al = M.bt = false; M.hed = Math.min(EL, M.l[M.mu].el.length); }
  function basla(M, X, zer) {
    const d = qaris(deste(6), zer); M.l.forEach((x, i) => { x.el = d.slice(i * EL, i * EL + EL); }); X.d = d.slice(M.l.length * EL); M.kx = X.d[0]; M.kz = s(M.kx); M.b = X.d.length; M.l.forEach((x) => x.el.sort(duz(M.kz))); M.son = null; M.durak = -1; M.uduz = [];
    const k = M.l.map((x, i) => [Math.min(...x.el.filter((c) => s(c) === M.kz).map(r), 99), i]).sort((a, b) => a[0] - b[0])[0]; dovr(M, k[0] < 99 ? k[1] : Math.floor(zer() * M.l.length)); // ən xırda kozırı olan başlayır
  }
  /* Kim ata bilər: müdafiə edəndən (qrup oyununda onun tərəfdaşından da) başqa hamı, masadakı dəyərlərdən */
  const atar = (M, i) => (i !== M.mu && !bir(M, i, M.mu) && M.m.length && M.m.length < M.hed ? M.l[i].el.filter((c) => M.m.some((x) => r(x[0]) === r(c) || (x[1] && r(x[1]) === r(c)))) : []);
  const atanlar = (M) => M.l.flatMap((x, i) => (!M.kc.includes(i) && atar(M, i).length ? [i] : [])), bitib = (M) => M.m.length > 0 && (M.al || M.bt) && !atanlar(M).length;
  /* Gedişlər: ['h', kart] atmaq, ['v', kart, yer] vurmaq, ['k', kart] ötürmək, ['al'] götürmək, ['bt'] vurduqlarını bitaya göndərmək, ['b'] daha atmıram.
     Müdafiə edən hamısını vursa belə, kartları götürə bilər: atan qalmayanda «Bita», yoxsa «Götürürəm» seçir */
  function gedisler(M, i) {
    const el = M.l[i].el, l = []; if (!M.m.length) return i === M.hu ? el.map((c) => ['h', c]) : [];
    if (i !== M.mu) { atar(M, i).forEach((c) => l.push(['h', c])); if (l.length && !M.kc.includes(i) && (M.al || !aciq(M))) l.push(['b']); return l; } if (M.al || M.bt) return l;
    if (!aciq(M)) { if (!atanlar(M).length) l.push(['bt']); l.push(['al']); return l; }
    M.m.forEach((x, j) => { if (!x[1]) el.forEach((c) => { if (vurur(M.kz, x[0], c)) l.push(['v', c, j]); }); });
    if (M.f === 'kecirmeli' && M.m.every((x) => !x[1])) { const t = hedef(M, i); if (t !== i && M.l[t].el.length > M.m.length && M.m.length < EL) el.forEach((c) => { if (r(c) === r(M.m[0][0])) l.push(['k', c]); }); } l.push(['al']); return l;
  }
  const kim = (M) => (!M.m.length ? [M.hu] : !M.al && aciq(M) ? [M.mu] : atanlar(M).length ? atanlar(M) : M.al || M.bt ? [] : [M.mu]);
  function et(M, X, i, v) {
    if (!Array.isArray(v) || !gedisler(M, i).some((x) => x.length === v.length && x.every((y, k) => y === v[k]))) return false; const [n, c, j] = v, o = M.l[i]; M.son = { q: i, n }; if (c) o.el = o.el.filter((x) => x !== c);
    if (n === 'h') { M.m = [...M.m, [c, 0]]; M.kc = []; } else if (n === 'v') { M.m = M.m.map((x, k) => (k === j ? [x[0], c] : x)); M.kc = []; } else if (n === 'al') { M.al = true; M.kc = []; } else if (n === 'bt') M.bt = true; else if (n === 'b') M.kc = [...M.kc, i];
    else { M.m = [...M.m, [c, 0]]; M.kc = []; M.hu = i; M.mu = hedef(M, i); M.hed = Math.min(EL, M.l[M.mu].el.length); } return true;
  }
  function yig(M, X) {
    const n = M.l.length, al = M.al, mu = M.mu, sira = [...Array(n).keys()].map((k) => (M.hu + k) % n).filter((k) => k !== mu); if (al) M.l[mu].el = [...M.l[mu].el, ...M.m.flat().filter(Boolean)]; M.son = { q: mu, n: al ? 'gotur' : 'cixdi' };
    for (const k of [...sira, mu]) { const x = M.l[k]; x.el = x.el.slice(); while (x.el.length < EL && X.d.length) x.el.push(X.d.pop()); x.el.sort(duz(M.kz)); } M.b = X.d.length; M.m = [];
    const l = M.l.flatMap((x, i) => (x.el.length ? [i] : [])), hami = [...Array(n).keys()];
    /* Qrup oyunu: bir qrupun iki oyunçusu da kartını qurtaranda bitir, kartı qalan qrup uduzur */
    if (qrup(M) ? new Set(l.map((k) => k % 2)).size < 2 : l.length < 2) { M.hal = 'son'; M.durak = l.length ? l[0] : -1; M.uduz = l; M.qalib = hami.filter((k) => !l.length || (qrup(M) ? k % 2 !== l[0] % 2 : k !== l[0])); return; }
    dovr(M, al || !M.l[mu].el.length ? novbe(M, mu) : mu);
  }
  const oz = (M, X) => (bitib(M) ? { k: 'yig', ms: 1300, et: () => yig(M, X) } : null);

  /* Miray: xırda kartı əvvəl verir, kozırı saxlayır, çox baha başa gələndə götürür. Hamısını vuranda bitaya göndərir */
  function bot(M, X, i, zer = Math.random) {
    const l = gedisler(M, i), el = M.l[i].el, bah = (c) => r(c) + (s(c) === M.kz ? 11 : 0), ucuz = (y) => y.sort((a, b) => bah(a[1]) - bah(b[1]))[0], son = M.b === 0; if (!l.length) return null;
    if (!M.m.length) return l.map((x) => [x, bah(x[1]) - (el.filter((c) => r(c) === r(x[1])).length - 1) * 2 + zer() * 1.5]).sort((a, b) => a[1] - b[1])[0][0];
    if (i !== M.mu) { const h = ucuz(l.filter((x) => x[0] === 'h')); return h && bah(h[1]) < (M.al ? 11 : son ? 17 : 13) ? h : l.some((x) => x[0] === 'b') ? ['b'] : null; }
    if (!aciq(M)) return l.some((x) => x[0] === 'bt') ? ['bt'] : null;
    const k = ucuz(l.filter((x) => x[0] === 'k')); if (k && bah(k[1]) < 19) return k; const yer = M.m.flatMap((x, j) => (x[1] ? [] : [j])), q = el.slice().sort((a, b) => bah(a) - bah(b)), plan = [];
    for (const j of yer.sort((a, b) => bah(M.m[b][0]) - bah(M.m[a][0]))) { const c = q.find((y) => vurur(M.kz, M.m[j][0], y)); if (!c) return ['al']; plan.push(['v', c, j]); q.splice(q.indexOf(c), 1); }
    return !son && M.b > 4 && plan.some((x) => bah(x[1]) > 22) && zer() < 0.7 ? ['al'] : plan[0];
  }

  /* ---- Ekran: oyunçular masanın dövrəsində oturur (js/masa.js, dairevi) ---- */
  function ekran(M, i, U) {
    const k = kim(M), l = i >= 0 ? gedisler(M, i) : [], el = i >= 0 ? M.l[i].el : [], S = U.L.s && l.some((x) => x[1] === U.L.s) ? (U.L.s = U.L.s) : (U.L.s = null), hed = S ? l.filter((x) => x[1] === S) : [], mu = M.mu === i, sn = M.son, ol = (c) => l.some((x) => x[1] === c), var_ = (n) => l.some((x) => x[0] === n), n = M.l.length;
    const ne = !M.m.length && sn ? (sn.n === 'gotur' ? `${U.ozad(sn.q)} ${sn.q === i ? 'götürdün' : 'götürdü'}. ` : sn.n === 'cixdi' ? 'Kartlar bitaya getdi. ' : '') : sn && sn.n === 'k' ? 'Hücum ötürüldü! ' : ''; let de;
    if (bitib(M)) de = M.al ? `${U.ozad(M.mu)} kartları ${mu ? 'götürürsən' : 'götürür'}…` : 'Kartlar bitaya gedir!'; else if (!M.m.length) de = M.hu === i ? `Sənin hücumun: ${U.ad(M.mu)} üçün kart at.` : `${U.ad(M.hu)} ${mu ? 'sənə' : `${U.ad(M.mu)} üçün`} hücum edir…`;
    else if (S) de = hed.some((x) => x[0] === 'k') ? 'Vur, ya da hücumu ötür.' : 'Hansını vurursan? Kartına toxun.'; else if (mu) de = M.al ? 'Götürürsən, hələ ata bilərlər…' : aciq(M) ? (var_('k') ? 'Vur, ötür, ya da götür.' : 'Vur, ya da götür.') : var_('bt') ? 'Hamısını vurdun! Bitaya getsin, yoxsa götürürsən?' : 'Vurdun! Atan var…';
    else if (ol(el.find(ol))) de = M.al ? `${U.ad(M.mu)} götürür: ata bilərsən.` : aciq(M) ? `${U.ad(M.mu)} vurur, sən də ata bilərsən.` : 'Yenə at, ya da «Bitdi» bas.'; else de = k[0] === M.mu && !aciq(M) ? `${U.ad(M.mu)} seçir: bita, yoxsa götürür…` : `${U.ad(k[0] === undefined ? M.mu : k[0])} fikirləşir…`;
    const alt = `${hed.some((x) => x[0] === 'k') ? '<button class="d esas" data-act="o-m" data-v="k">Növbəti oyunçuya ötür</button>' : ''}${var_('bt') ? '<button class="d esas" data-act="o-m" data-v="bt">Bita</button>' : ''}${var_('al') ? '<button class="d ikinci" data-act="o-m" data-v="al">Götürürəm</button>' : ''}${var_('b') ? '<button class="d esas" data-act="o-m" data-v="b">Bitdi</button>' : ''}`;
    /* Qrup oyununda kimin tərəfdaş, kimin rəqib olduğu yazılır */
    const yer = (j) => { if (!qrup(M) || i < 0 || j === i) return ''; const q = (j - i + n) % n; return q === 2 ? 'Qarşında: tərəfdaşın' : `${q === 1 ? 'Səndən sonra' : 'Səndən əvvəl'}: rəqib`; };
    return { xeber: `${ne ? `<b>${ne}</b>` : ''}${de}`, yer, sonuk: (j) => !M.l[j].el.length && !M.b, kicik: (x, j) => (x.el.length ? `${x.el.length} kart` : M.b ? '0 kart' : 'çıxdı'), xal: (x, j) => (j === M.mu ? 'vurur' : j === M.hu ? 'atır' : ''),
      meydan: `<div class="kmasa" ${l.some((x) => x[1]) ? 'data-hed="at"' : ''}>${desteHtml(M.kx, M.b)}<div class="kcut durakm${U.teze ? ' teze' : ''}">${M.m.length ? M.m.map(([a, b], j) => { const v = hed.some((x) => x[0] === 'v' && x[2] === j), vr = !b && l.some((x) => x[0] === 'v' && x[2] === j); return `<div class="${b ? 'vuruldu' : ''} ${v ? 'hedef' : ''}" ${v ? `data-act="o-m" data-v="y${j}" role="button"` : ''} ${vr ? `data-hed="y${j}"` : ''}>${kart(a)}${b ? kart(b) : ''}</div>`; }).join('') : '<p>Masa boşdur</p>'}</div></div>`,
      el: i >= 0 && el.length ? U.el(el, { sec: S ? [S] : [], olar: l.length ? ol : null, sur: l.length ? ol : null }) : i >= 0 ? '<p class="qayda">Kartın qurtardı, durak deyilsən!</p>' : '', alt };
  }
  function bas(v, M, i, U) {
    const l = gedisler(M, i), S = U.L.s; if (v === 'al' || v === 'b' || v === 'bt') { if (l.some((x) => x[0] === v)) U.et([v]); return; } if (v === 'k') { if (S) U.et(['k', S]); return; } if (v[0] === 'y') { if (S) U.et(['v', S, +v.slice(1)]); return; }
    const c = +v, h = l.filter((x) => x[1] === c); if (!h.length) return U.bildir(M.mu === i && !M.al && aciq(M) ? 'Bu kart vurmur.' : l.length ? 'Yalnız masada olan dəyərdən atmaq olar.' : 'İndi növbə səndə deyil.'); if (h.length === 1) return U.et(h[0]); U.L.s = S === c ? null : c; U.yenile();
  }
  /* Kartı barmaqla sürüşdürmək: masaya buraxanda atılır, vurulacaq kartın üstünə buraxanda onu vurur. Bir neçə seçim olanda kart seçili qalır */
  function sur(v, M, i, U) { const c = +v; if (!gedisler(M, i).some((x) => x[1] === c)) return false; U.L.s = c; return true; }
  function burax(v, hed, M, i, U) {
    const c = +v, h = gedisler(M, i).filter((x) => x[1] === c); U.L.s = null; if (!hed || !h.length) return;
    if (hed[0] === 'y') { const m = h.find((x) => x[0] === 'v' && x[2] === +hed.slice(1)); return m ? U.et(m) : U.bildir('Bu kart onu vurmur.'); }
    const at = h.find((x) => x[0] === 'h'); if (at) return U.et(at); if (h.length === 1) return U.et(h[0]); U.L.s = c; // bir neçə kartı vura bilir və ya ötürə bilir: hansını istədiyini toxunub seçir
  }
  const netice = (M, i, U) => {
    const ud = M.uduz && M.uduz.length ? M.uduz : M.durak < 0 ? [] : [M.durak], qalan = `<div class="kqalan">${ud.flatMap((k) => M.l[k].el).slice(0, 14).map((c) => kart(c)).join('')}</div>`;
    if (M.durak < 0) return { bas: 'Heç-heçə!', iz: 'Hamının kartı birdən qurtardı.', ic: '' };
    if (qrup(M)) { const biz = i >= 0 && bir(M, i, M.durak), adlar = (q) => M.l.flatMap((x, k) => (k % 2 === q ? [U.ozad(k)] : [])).join(' və '); return { bas: i < 0 ? `${adlar(M.durak % 2)} uduzdu!` : biz ? 'Qrupunuz uduzdu!' : `Qrupunuz uddu! +${XAL}`, iz: `${adlar(1 - M.durak % 2)} kartlarını qurtardı, ${ud.map((k) => U.ozad(k)).join(' və ')} kartla qaldı.`, ic: qalan }; }
    return { bas: M.durak === i ? 'Durak oldun!' : i >= 0 && M.l.length === 2 ? `Uddun! +${XAL}` : `${U.ad(M.durak)} durak oldu!`, iz: M.durak === i ? 'Kartların axıra qaldı.' : `Qalanlara +${XAL} xal.`, ic: qalan };
  };
  const sesi = (e, M) => (!M.son ? '' : M.son.n === 'gotur' ? 'kec' : M.son.n === 'cixdi' ? 'su' : 'kart');
  g.MASA.OYUN.durak = { ad: 'Durak', iz: 'Ötürməli və ötürməsiz, hərə özünə və ya qrup, 2-4 nəfər', FORMA, SECIM, SAY: [2, 3, 4], basla, et, kim, oz, bot, ekran, bas, sur, burax, dairevi: true, netice, sesi, sirasiz: (M, i) => atar(M, i).length > 0 };
  g.DURAK = { gedisler, atar, bitib, novbe, hedef, qrup };
})(typeof window !== 'undefined' ? window : globalThis);
