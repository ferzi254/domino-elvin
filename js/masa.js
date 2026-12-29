/* Masa oyunlarının ümumi hissəsi: «Domino», «Nərd», «Bura», «Durak», «Poker». Forma və oyunçu seçimi, boş yerlərdə Miray və dostları, növbə, xal, kartların şəkli.
   Hər oyun OYUN-a öz qaydasını yazır: basla, raund, et (gediş), kim (növbəsi olanlar), oz (öz-özünə baş verən), bot, ekran, bas (toxunuş), netice, sesi,
   sur və burax (daşı, kartı barmaqla sürüşdürüb qoymaq), avto (öz-özünə edilən gediş), SECIM (əlavə seçimlər), dairevi (oyunçular masanın dövrəsində oturur).
   R.ms hamıya göndərilir, R.mx (qarışdırılmış dəstə, bazar) yalnız otağı quran telefonda qalır */
(function (g) {
  const XAL = 3, AVTO = 10000, OYUN = Object.create(null), BOT = ['Miray', 'Sona', 'Adəm', 'Nuray', 'Tuncay'], BOTSK = ['q1', 'q4', 'k2', 'q7', 'k6']; // AVTO: otaqda növbəsi çatan bu qədər ms gözlənir
  const qaris = (l, zer = Math.random) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(zer() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

  /* Kart bir ədəddir: işarə * 20 + dəyər (6-10, 11 valet, 12 dama, 13 karol, 14 tuz) */
  const deste = (alt) => { const l = []; for (let s = 0; s < 4; s++) for (let r = alt; r < 15; r++) l.push(s * 20 + r); return l; }, r_ = (c) => c % 20, s_ = (c) => Math.floor(c / 20);
  const vurur = (kz, h, v) => (s_(h) === s_(v) ? r_(v) > r_(h) : s_(v) === kz), duz = (kz) => (a, b) => (s_(a) === kz) - (s_(b) === kz) || s_(a) - s_(b) || r_(a) - r_(b);
  const ISARE = ['M12 2C9 6 3 9.500 3 14a4.500 4.500 0 0 0 7.800 3C10.600 19.500 9.800 21 8.500 22h7c-1.300-1-2.100-2.500-2.300-5A4.500 4.500 0 0 0 21 14c0-4.500-6-8-9-12z', 'M12 21.300l-1.400-1.300C5.400 15.400 2 12.300 2 8.500 2 5.400 4.400 3 7.500 3c1.700 0 3.400.8 4.500 2.100C13.100 3.800 14.800 3 16.500 3 19.600 3 22 5.400 22 8.500c0 3.800-3.400 6.900-8.600 11.500z', 'M12 1.500l8.500 10.500L12 22.500 3.500 12z', 'M12 2a4.500 4.500 0 0 0-3.900 6.750A4.500 4.500 0 1 0 10.800 16.200C10.600 19 9.800 21 8.500 22h7c-1.300-1-2.100-3-2.300-5.800a4.500 4.500 0 1 0 2.700-7.450A4.500 4.500 0 0 0 12 2z'];
  /* Şəkilli kartların hərfi: valet V, dama D, karol K */
  const HERF = { 11: 'V', 12: 'D', 13: 'K', 14: 'A' }, SOZ = { 11: 'valet', 12: 'dama', 13: 'karol', 14: 'tuz' }, IAD = ['pika', 'ürək', 'kərpic', 'xaç'], reng = (s) => (s === 1 || s === 2 ? '#d81f2a' : '#10292c');
  const kartAd = (c) => `${IAD[s_(c)]} ${SOZ[r_(c)] || r_(c)}`, isare = (s, sinif = 'isr') => `<svg class="${sinif}" viewBox="0 0 24 24" role="img" aria-label="${IAD[s]}"><path d="${ISARE[s]}" fill="${reng(s)}"/></svg>`;
  /* Dəstə: üstündə kozır, altında qalan kartlar. Dəstə bitəndə yalnız kozırın işarəsi qalır */
  const desteHtml = (kx, b) => `<div class="kdeste">${b ? `<div>${b > 1 ? kart(0, 'alt') : ''}${kart(kx)}</div>` : isare(s_(kx), 'isr boyuk')}<small>kozır${b ? `<br>dəstədə ${b}` : ''}</small></div>`;
  const kart = (c, sinif = '') => (c > 0 ? `<svg class="kk ${sinif}" viewBox="0 0 60 84" role="img" aria-label="${kartAd(c)}"><rect x=".75" y=".75" width="58.5" height="82.5" rx="8" fill="#fff" stroke="#9fb0b3" stroke-width="1.5"/><text x="${r_(c) === 10 ? 4 : 7}" y="25" font-size="24" font-weight="800" letter-spacing="${r_(c) === 10 ? -2.5 : 0}" fill="${reng(s_(c))}">${HERF[r_(c)] || r_(c)}</text><path transform="translate(6 29) scale(.72)" d="${ISARE[s_(c)]}" fill="${reng(s_(c))}"/><path transform="translate(19 41) scale(1.55)" d="${ISARE[s_(c)]}" fill="${reng(s_(c))}"/></svg>`
    : `<svg class="kk ${sinif}" viewBox="0 0 60 84" role="img" aria-label="Bağlı kart"><rect x=".75" y=".75" width="58.5" height="82.5" rx="8" fill="#fff" stroke="#9fb0b3" stroke-width="1.5"/><rect x="6" y="6" width="48" height="72" rx="5" fill="#b3283a"/><path d="M30 14l16 28-16 28-16-28z" fill="none" stroke="#ffd9a0" stroke-width="3"/><path d="M30 28l8 14-8 14-8-14z" fill="#ffc02e"/></svg>`);

  /* Formanın oyunçu sayları («Pajar» yalnız 4 nəfərlikdir) */
  const saylar = (G, f) => (G.FORMA && G.FORMA[f].say) || G.SAY;
  /* Oyunun əlavə seçimləri: G.SECIM = [{ k, ad, l: [[dəyər, ad], …], say: yalnız bu oyunçu sayında }]. Yaramayan seçim birinciyə qayıdır */
  const secimler = (G, say, s) => { const y = {}; for (const x of G.SECIM || []) y[x.k] = (!x.say || x.say.includes(say)) && s && x.l.some((q) => q[0] === s[x.k]) ? s[x.k] : x.l[0][0]; return y; };

  /* ---- Otağı quran telefon ---- */
  function deyisdi(R) { const M = R.ms; M.n++; if (M.hal === 'son' && !M.yz) { M.yz = true; M.qalib.forEach((i) => { const o = R.oy.find((y) => y.id === M.l[i].id); if (o) o.xal += XAL; }); } return true; }
  function qurulur(R, f, l, zer, hed, s) { R.msno = (R.msno || 0) + 1; R.mx = {}; R.ms = { oyun: R.ms.oyun, hal: 'gedir', no: R.msno, n: 0, f, nov: 0, qalib: [], l, ...(hed ? { hed } : {}), ...(s ? { s } : {}) }; OYUN[R.ms.oyun].basla(R.ms, R.mx, zer); return deyisdi(R); }
  const sk = (o) => (o.sk ? { sk: o.sk } : {});
  /* Əmrlər. true — vəziyyət dəyişib */
  function emr(R, id, a, v, { sah, on }, zer = Math.random) {
    if (OYUN[a]) { if (!sah || R.hal !== 'lobbi') return false; R.rejim = a; R.hal = 'masa'; R.faul = null; R.mx = null; R.ms = { oyun: a, hal: 'sec', no: R.msno || 0, n: 0 }; return true; }
    const M = R.ms; if (R.hal !== 'masa' || !M) return false; const G = OYUN[M.oyun], i = M.l ? M.l.findIndex((x) => x.id === id) : -1;
    if (a === 'mqur' && sah && M.hal === 'sec' && v && (!G.FORMA || G.FORMA[v.f]) && saylar(G, v.f).includes(v.say) && (v.hed === undefined || (G.HED && G.HED.includes(v.hed))) && Array.isArray(v.l) && v.l.length && v.l.length <= v.say && new Set(v.l).size === v.l.length) {
      const l = v.l.map((x) => on.find((o) => o.id === x)); if (!l.every(Boolean)) return false;
      return qurulur(R, G.FORMA ? v.f : '', [...l.map((o) => ({ id: o.id, ad: o.ad, x: 0, ...sk(o) })), ...BOT.slice(0, v.say - l.length).map((ad, k) => ({ id: `miray${k}`, ad, bot: true, x: 0, sk: BOTSK[k] }))], zer, G.HED && (v.hed || G.FORMA[v.f].hed), G.SECIM && secimler(G, v.say, v.s && typeof v.s === 'object' ? v.s : null));
    }
    if (a === 'msec' && sah && M.hal !== 'sec') { R.ms = { oyun: M.oyun, hal: 'sec', no: M.no, n: 0 }; R.mx = null; return true; }
    if (a === 'mdavam' && M.hal === 'raund' && (sah || i >= 0)) { G.raund(M, R.mx, zer); return deyisdi(R); }
    if (a === 'myeni' && M.hal === 'son' && (sah || i >= 0)) return qurulur(R, M.f, M.l.map((x) => ({ id: x.id, ad: x.ad, bot: x.bot, evez: x.evez, x: 0, ...sk(x) })), zer, M.hed, M.s);
    if (a === 'mevez' && sah && M.l && M.l[v] && !M.l[v].bot && !on.some((o) => o.id === M.l[v].id)) { M.l[v].evez = true; return deyisdi(R); }
    if (a === 'mg' && M.hal === 'gedir' && i >= 0) return G.et(M, R.mx, i, v, zer) ? deyisdi(R) : false;
    return false;
  }
  /* Otaqda (onlayn) növbəsi çatan adam avto ms ərzində oynamasa, gedişi onun yerinə proqram edir. «Poker»də yoxdur: başqasının fişkası ilə oynamaq olmaz */
  function gecikir(R, t, E, zer, avto, kimler) {
    const M = R.ms, G = OYUN[M.oyun]; if (!avto || G.avtosuz || !kimler.length) { E.mv = null; return false; }
    const k = `${M.no}/${M.n}`; if (!E.mv || E.mv.k !== k) { E.mv = { k, t: t + avto }; return false; } if (t < E.mv.t) return false; E.mv = null;
    for (const q of kimler) { const y = G.bot(M, R.mx, q, zer); if (y != null && G.et(M, R.mx, q, y, zer)) return deyisdi(R); } E.mv = { k, t: t + 4000 }; return false;
  }
  /* 200 ms-dən bir: öz-özünə baş verənlər, sonra Mirayın gedişi (bir az fikirləşir). avto: gecikən adamın yerinə neçə ms-dən sonra oynanır (0 — heç vaxt). true — vəziyyət dəyişib */
  function tik(R, t, E, zer = Math.random, avto = 0) {
    const M = R.ms; if (R.hal !== 'masa' || !M || M.hal !== 'gedir') { E.ms = E.mv = null; return false; } let d = false;
    M.l.forEach((x) => { if (x.evez && R.oy.some((o) => o.id === x.id && o.on)) { x.evez = false; d = true; } }); // yerinə oynanan qayıtdı
    const G = OYUN[M.oyun], oz = G.oz && G.oz(M, R.mx, zer), kimler = oz ? [] : G.kim(M), i = oz ? -1 : kimler.find((k) => M.l[k].bot || M.l[k].evez); if (i === undefined) { E.ms = null; return gecikir(R, t, E, zer, avto, kimler) || d; }
    E.mv = null; const k = `${M.no}/${M.n}/${oz ? oz.k : i}`; if (!E.ms || E.ms.k !== k) { E.ms = { k, t: t + (oz ? oz.ms : 900 + zer() * 1100) }; return d; } if (t < E.ms.t) return d; E.ms = null;
    if (oz) oz.et(); else { const y = G.bot(M, R.mx, i, zer); if (y == null || !G.et(M, R.mx, i, y, zer)) { E.ms = { k, t: t + 4000 }; return d; } } return deyisdi(R);
  }

  /* ---- Ekran ---- */
  /* Dairəvi oturuş: sən aşağıda, səndən sonrakı solda, qarşındakı yuxarıda, səndən əvvəlki sağda */
  const YER = { 2: ['alt', 'ust'], 3: ['alt', 'sol', 'sag'], 4: ['alt', 'sol', 'ust', 'sag'] }, YAD = { ust: 'Qarşında', sol: 'Səndən sonra', sag: 'Səndən əvvəl', alt: '' };
  function qur(d) {
    const { $, h, SES } = d, L = { no: -1, s: null, t0: Date.now() }, secim = {}; let gozle = 0, sur = null, surSon = 0;
    const alt = () => d.menyu(), avto = (G) => (d.avto && !G.avtosuz ? d.avto() : 0);
    const yenile = () => { if (sur && sur.k) return; const D = d.D(); if (D && D.hal === 'masa' && $('#osehne')) { d.deyis($('#osehne'), ekran(D)); ozu(D); } };
    const yolla = (a, v) => { if (Date.now() - gozle < 1500) return; gozle = Date.now(); L.s = null; SES.oyat(); d.et(a, v); };
    const varmi = (D, x) => x.bot || D.oy.some((o) => o.id === x.id && o.on);
    function U(D) {
      const M = D.ms, i = M.l ? M.l.findIndex((x) => x.id === d.men) : -1;
      return { h, i, L, kart, bildir: d.bildir, yenile, teze: Date.now() - L.t0 < 900, et: (v) => yolla('mg', v), ad: (k) => h(M.l[k].ad), ozad: (k) => (k === i ? 'Sən' : h(M.l[k].ad)),
        /* Əldəki kartlar: sığmayanda bir-birinin üstünə düşür, 9-dan çox olanda iki sıra olur. sur: kartı barmaqla sürüşdürüb atmaq olar */
        el: (l, { sec = [], olar = null, sur: sr = null } = {}) => { const s = l.length > 9 ? Math.ceil(l.length / 2) : l.length, c = (x) => `<button data-act="o-m" data-v="${x}" ${sr && sr(x) ? `data-sur="${x}"` : ''} class="${sec.includes(x) ? 'secili' : ''} ${olar && olar(x) ? 'olar' : ''}" aria-pressed="${sec.includes(x)}" ${olar && !olar(x) ? 'aria-disabled="true"' : ''}>${kart(x)}</button>`, sira = (y) => (y.length ? `<div class="mel" style="grid-template-columns:${y.length > 1 ? `repeat(${y.length - 1}, minmax(0, 68px)) ` : ''}62px">${y.map(c).join('')}</div>` : ''); return sira(l.slice(0, s)) + sira(l.slice(s)); } };
    }
    function secimEkran(D) {
      const M = D.ms, G = OYUN[M.oyun]; if (!d.sahib()) return `<div class="gemiler"><h1>${G.ad}</h1><p class="qayda">Otaq sahibi oyunu qurur…</p>${alt()}</div>`;
      const on = D.oy.filter((o) => o.on), q = secim[M.oyun] = secim[M.oyun] || { f: G.FORMA ? Object.keys(G.FORMA)[0] : '', say: G.SAY.includes(on.length) ? on.length : on.length < G.SAY[0] ? G.SAY[0] : G.SAY[G.SAY.length - 1], l: [], yox: [], hed: {}, s: {} }, SAY = saylar(G, q.f), say = SAY.includes(q.say) ? q.say : SAY[SAY.length - 1], hed = G.HED && (q.hed[q.f] || G.FORMA[q.f].hed), sc = secimler(G, say, q.s);
      q.l = q.l.filter((x) => on.some((o) => o.id === x)); on.forEach((o) => { if (q.l.length < say && !q.l.includes(o.id) && !q.yox.includes(o.id)) q.l.push(o.id); }); q.l = q.l.slice(0, say); const bos = say - q.l.length, b = BOT.slice(0, bos);
      return `<div class="gemiler msecim"><h1>${G.ad}</h1>${G.FORMA ? `<div class="mforma" role="group" aria-label="Oyunun forması">${Object.entries(G.FORMA).map(([k, f]) => `<button data-act="o-mforma" data-v="${k}" aria-pressed="${k === q.f}"><b>${f.ad}</b><small>${f.iz}</small></button>`).join('')}</div>` : `<p class="qayda mqayda">${G.qayda}</p>`}
        ${(G.SECIM || []).map((x) => `<div class="msay" role="group" aria-label="${x.ad}">${x.l.map(([k, ad, iz]) => `<button data-act="o-msecim" data-v="${x.k}:${k}" aria-pressed="${k === sc[x.k]}">${ad}${iz ? `<small>${iz}</small>` : ''}</button>`).join('')}</div>`).join('')}
        ${G.HED ? `<div class="msay" role="group" aria-label="Neçə xala qədər">${G.HED.map((n) => `<button data-act="o-mhed" data-v="${n}" aria-pressed="${n === hed}">${n}<small>xal</small></button>`).join('')}</div>` : ''}
        ${SAY.length > 1 ? `<div class="msay" role="group" aria-label="Neçə nəfər">${SAY.map((n) => `<button data-act="o-msay" data-v="${n}" aria-pressed="${n === say}">${n}${SAY.length < 4 ? ' nəfər' : ''}</button>`).join('')}</div>` : ''}
        ${on.length > say || q.yox.length ? `<p class="qayda">Kim oynayır?</p><div class="gkim">${on.map((o) => `<button class="d ikinci" data-act="o-mkim" data-v="${h(o.id)}" aria-pressed="${q.l.includes(o.id)}">${h(o.ad)}</button>`).join('')}</div>` : ''}
        ${bos ? `<p class="qayda">Boş yer${bos > 1 ? 'lər' : ''}də ${b.length > 1 ? `${b.slice(0, -1).join(', ')} və ${b[b.length - 1]}` : b[0]} oynayacaq.</p>` : ''}<button class="d esas" data-act="o-mbasla" ${q.l.length ? '' : 'disabled'}>Başla</button>${alt()}</div>`;
    }
    function ekran(D) {
      const M = D.ms, G = OYUN[M.oyun]; if (M.hal === 'sec') return secimEkran(D); if (L.no !== M.no) { L.no = M.no; L.s = null; } const u = U(D), sah = d.sahib(), kim = M.hal === 'gedir' ? G.kim(M) : [], yox = kim.find((k) => !M.l[k].evez && !varmi(D, M.l[k]));
      if (M.hal !== 'gedir') {
        const n = G.netice(M, u.i, u), bit = M.hal === 'son', uddu = bit && u.i >= 0 && M.qalib.includes(u.i);
        return `<div class="gemiler mson${uddu ? ' uddu' : ''}">${uddu ? `<div class="konfet" aria-hidden="true">${Array.from({ length: 18 }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</div>` : ''}<h1>${n.bas}</h1>${n.iz ? `<p class="qayda" role="status">${n.iz}</p>` : ''}${n.ic || ''}${u.i >= 0 || sah ? `<button class="d esas" data-act="o-et" data-v="${bit ? 'myeni' : 'mdavam'}">${bit ? 'Yenidən oyna' : G.davam || 'Növbəti raund'}</button>` : ''}${sah ? `<button class="d ikinci" data-act="o-et" data-v="msec">${G.FORMA ? 'Forma və oyunçuları dəyiş' : 'Oyunçuları dəyiş'}</button>` : ''}${bit ? `<div class="oxal">${d.xallar()}</div>` : ''}${alt()}</div>`;
      }
      const e = G.ekran(M, u.i, u), st = yox === undefined ? e.xeber : `${u.ad(yox)} otaqda deyil.`, n = M.l.length, dv = G.dairevi && n <= 4, men = u.i < 0 ? 0 : u.i, av = avto(G);
      /* Otaqda adamın növbəsidirsə, qalan vaxt zolaqla göstərilir: bitəndə gedişi proqram edir */
      const saat = av && yox === undefined && kim.some((k) => !M.l[k].bot && !M.l[k].evez) ? `<i class="msaat" data-son="${L.t0 + av}" data-uz="${av}" ${kim.includes(u.i) ? 'data-men="1"' : ''} aria-hidden="true"><b></b></i>` : '';
      const uz = (x) => (g.PROFIL && g.PROFIL.uz ? g.PROFIL.uz(x.sk, x.ad, 34) : ''), sinif = (k) => `${kim.includes(k) ? 'nov' : ''} ${e.sonuk && e.sonuk(k) ? 'sonuk' : ''}`;
      const cip = (x, k) => { const yer = YER[n][(k - men + n) % n], et = (e.yer && e.yer(k)) || (u.i < 0 || n === 2 ? '' : YAD[yer]), xl = e.xal ? e.xal(x, k) : ''; return `<span class="myer y-${yer} ${sinif(k)}">${uz(x)}<span>${et ? `<em>${et}</em>` : ''}<b>${u.ozad(k)}</b><small>${e.kicik(x, k)}</small></span>${xl ? `<i>${xl}</i>` : ''}</span>`; };
      const orta = dv ? `<div class="mdaire say${n}">${M.l.map((x, k) => (k === men ? '' : cip(x, k))).join('')}<div class="mmeydan">${e.meydan}</div>${cip(M.l[men], men)}</div>`
        : `<div class="moyuncu say${n}">${M.l.map((x, k) => `<span class="${sinif(k)}"><b>${u.ozad(k)}</b><small>${e.kicik(x, k)}</small>${e.xal ? `<i>${e.xal(x, k)}</i>` : ''}</span>`).join('')}</div><div class="mmeydan">${e.meydan}</div>`;
      return `<div class="masa m-${M.oyun}${dv ? ' dv' : ''}${kim.includes(u.i) ? ' novbem' : ''}"><p class="mxeber" role="status">${st}${saat}</p>
        ${orta}${yox !== undefined && sah ? `<button class="d ikinci" data-act="o-mevez" data-v="${yox}">Yerinə Miray oynasın</button>` : ''}${e.el || ''}<div class="malt">${e.alt || ''}${alt()}</div></div>`;
    }
    /* Öz-özünə edilən gediş (nərddə «Avto» zər): oyun G.avto ilə deyir, bir vəziyyətdə bir dəfə göndərilir */
    function ozu(D) {
      const M = D.ms, G = M && OYUN[M.oyun]; if (!M || M.hal !== 'gedir' || !G.avto) return; const i = M.l.findIndex((x) => x.id === d.men), v = i >= 0 ? G.avto(M, i) : null, k = `${M.no}/${M.n}`; if (v == null || L.oz === k) return; L.oz = k;
      setTimeout(() => { const D2 = d.D(), M2 = D2 && D2.hal === 'masa' && D2.ms; if (M2 && M2.no === M.no && M2.n === M.n && M2.hal === 'gedir') { SES.oyat(); d.et('mg', v); } }, 650);
    }
    function geldi(evvel, D) {
      const M = D.ms, e = evvel && evvel.hal === 'masa' && evvel.ms && evvel.ms.no === M.no && evvel.ms.l ? evvel.ms : null; if (!e || e.n !== M.n) { gozle = 0; L.t0 = Date.now(); L.bip = ''; } if (!M.l || (e && e.n === M.n)) return; const G = OYUN[M.oyun], i = M.l.findIndex((x) => x.id === d.men);
      if (e && e.hal === 'gedir' && M.hal !== 'gedir') { L.s = null; setTimeout(() => SES.cal(M.hal === 'son' ? (i < 0 || M.qalib.includes(i) ? 'qalib' : 'bitdi') : 'tapdi'), 300); return; }
      if (e && G.sesi) { const s = G.sesi(e, M, i); if (s) SES.cal(s); } if (M.hal === 'gedir' && G.kim(M).includes(i) && !(e && e.hal === 'gedir' && G.kim(e).includes(i))) SES.titre([60, 50, 60]);
    }
    const secSay = () => { const o = d.D().ms.oyun, q = secim[o], l = saylar(OYUN[o], q.f); return l.includes(q.say) ? q.say : l[l.length - 1]; };
    const act = {
      'o-mforma': (v) => { secim[d.D().ms.oyun].f = v; yenile(); }, 'o-msay': (v) => { const q = secim[d.D().ms.oyun]; q.say = +v; q.yox = []; yenile(); }, 'o-mhed': (v) => { const q = secim[d.D().ms.oyun]; q.hed[q.f] = +v; yenile(); }, 'o-mevez': (v) => d.et('mevez', +v),
      /* Seçim yalnız müəyyən sayda oyunçu ilə olursa (qrup oyunu 4 nəfərlikdir), say da ona uyğunlaşır */
      'o-msecim': (v) => { const o = d.D().ms.oyun, q = secim[o], [k, y] = v.split(':'), x = (OYUN[o].SECIM || []).find((z) => z.k === k); if (!x) return; q.s[k] = y; if (x.say && y !== x.l[0][0] && !x.say.includes(secSay())) { q.say = x.say[0]; q.yox = []; } yenile(); },
      'o-mkim': (v) => { const q = secim[d.D().ms.oyun]; if (q.l.includes(v)) { q.l = q.l.filter((x) => x !== v); q.yox.push(v); } else { q.yox = q.yox.filter((x) => x !== v); if (q.l.length >= secSay()) q.yox.push(q.l.pop()); q.l.push(v); } yenile(); },
      'o-mbasla': () => { const o = d.D().ms.oyun, q = secim[o], G = OYUN[o]; yolla('mqur', { f: q.f, say: secSay(), l: q.l, ...(G.HED ? { hed: q.hed[q.f] || G.FORMA[q.f].hed } : {}), ...(G.SECIM ? { s: q.s } : {}) }); },
      'o-m': (v) => { const D = d.D(), M = D && D.ms; if (!M || M.hal !== 'gedir') return; const u = U(D); if (u.i >= 0) OYUN[M.oyun].bas(v, M, u.i, u); }
    };

    /* ---- Sürüşdürmə: [data-sur] olan daş, kart və ya nərd daşı barmaqla götürülür və [data-hed] olan yerə buraxılır.
       Oyun G.sur ilə hazırlaşır (hədəfləri göstərir; öz şəklini qaytara bilər), G.burax ilə gedişi edir. Toxunub seçmək əvvəlki kimi işləyir ---- */
    const meydanCiz = (D) => { const s = $('#osehne'), m = s && s.querySelector('.mmeydan'), u = U(D); if (m) { m.innerHTML = OYUN[D.ms.oyun].ekran(D.ms, u.i, u).meydan; s._h = null; } };
    function hedefTap(x, y, G) {
      const s = $('#osehne'), m = s && s.querySelector('.mmeydan'); let en = null, enU = Infinity, ic = null, icS = Infinity; if (!s) return null;
      for (const el of s.querySelectorAll('[data-hed]')) { const r = el.getBoundingClientRect(); if (!r.width) continue; if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && r.width * r.height < icS) { icS = r.width * r.height; ic = el; } const u = Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2); if (u < enU) { enU = u; en = el; } }
      if (ic || !en) return ic; const r = m && m.getBoundingClientRect(); return enU < 58 || (G.surYaxin && r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) ? en : null; // dominoda meydanın hər yerinə buraxmaq olur: ən yaxın uca düşür
    }
    function surBit(e, legv) {
      if (!sur || e.pointerId !== sur.id) return; const s = sur; sur = null; if (!s.k) return; s.k.remove(); surSon = Date.now(); if (s.hed) s.hed.classList.remove('hedyaxin'); if (s.b.isConnected) s.b.classList.remove('surulur'); try { $('#osehne').releasePointerCapture(s.id); } catch {}
      const D = d.D(), M = D && D.hal === 'masa' && D.ms; if (M && M.hal === 'gedir' && !legv) { const u = U(D), G = OYUN[M.oyun]; if (u.i >= 0 && G.burax) G.burax(s.v, s.hed ? s.hed.dataset.hed : null, M, u.i, u); } yenile();
    }
    if (g.document && document.addEventListener) {
      document.addEventListener('pointerdown', (e) => { if (sur || e.button > 0 || e.isPrimary === false || !e.target.closest) return; const b = e.target.closest('#osehne [data-sur]'); if (b) sur = { id: e.pointerId, b, v: b.dataset.sur, x: e.clientX, y: e.clientY, sican: e.pointerType === 'mouse' }; });
      document.addEventListener('pointermove', (e) => {
        if (!sur || e.pointerId !== sur.id) return; const D = d.D(), M = D && D.hal === 'masa' && D.ms; if (!M || M.hal !== 'gedir') { if (sur.k) surBit(e, true); sur = null; return; } const G = OYUN[M.oyun];
        if (!sur.k) { // 9 piksel tərpənəndə başlayır, ona qədər adi toxunuşdur
          if (Math.hypot(e.clientX - sur.x, e.clientY - sur.y) < 9) return; const u = U(D), r = sur.b.getBoundingClientRect(), y = u.i >= 0 && G.sur ? G.sur(sur.v, M, u.i, u) : null; if (!y) { sur = null; return; }
          const k = sur.k = document.createElement('div'); k.className = 'mkolge'; k.style.width = r.width + 'px'; const hun = typeof y === 'string' ? r.width : r.height; k.style.height = hun + 'px'; k.innerHTML = typeof y === 'string' ? y : sur.b.innerHTML; document.body.append(k); sur.en = r.width; sur.hun = hun; // oyun öz şəklini veribsə (nərd daşı), kvadratdır
          try { $('#osehne').setPointerCapture(sur.id); } catch {} meydanCiz(D); if (sur.b.isConnected) sur.b.classList.add('surulur'); SES.oyat();
        }
        const x = e.clientX, y = e.clientY - (sur.sican ? 0 : sur.hun * 0.6); sur.k.style.transform = `translate(${x - sur.en / 2}px, ${y - sur.hun / 2}px)`; // barmaq daşı örtməsin deyə daş bir az yuxarıda gedir
        const hed = hedefTap(x, y, G); if (hed !== sur.hed) { if (sur.hed) sur.hed.classList.remove('hedyaxin'); if (hed) hed.classList.add('hedyaxin'); sur.hed = hed; }
      });
      document.addEventListener('pointerup', (e) => surBit(e, false)); document.addEventListener('pointercancel', (e) => surBit(e, true));
      document.addEventListener('click', (e) => { if (Date.now() - surSon < 400) { e.stopPropagation(); e.preventDefault(); } }, true); // sürüşdürmənin axırındakı toxunuş ayrıca gediş sayılmasın
      /* Qalan vaxtın zolağı. Öz növbəndə son 3 saniyədə xəbərdarlıq səsi gəlir */
      setInterval(() => { const s = $('.msaat'); if (!s) return; const q = Math.max(0, +s.dataset.son - Date.now()), b = s.firstElementChild; b.style.transform = `scaleX(${Math.min(1, q / +s.dataset.uz)})`; s.classList.toggle('az', q < 3500); if (s.dataset.men && q > 0 && q < 3200 && L.bip !== s.dataset.son) { L.bip = s.dataset.son; SES.cal('saniye'); SES.titre(40); } }, 200);
    }
    return { yenile, geldi, act };
  }
  g.MASA = { XAL, AVTO, OYUN, ISARE, BOT, qaris, deste, r: r_, s: s_, vurur, duz, kart, kartAd, desteHtml, emr, tik, qur };
})(typeof window !== 'undefined' ? window : globalThis);
