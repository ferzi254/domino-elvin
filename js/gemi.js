/* «Gəmi döyüşü» mini oyunu. Qaydaları otağı quran telefon yoxlayır; gəmilərin yeri (R.gx) başqa telefonlara göndərilmir */
(function (g) {
  const N = 8, FILO = [3, 3, 2, 2, 1, 1, 1], XAL = 3, BOS = '.'.repeat(N * N);
  const qonsu = (x) => { const s = Math.floor(x / N), u = x % N, l = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (s + a >= 0 && s + a < N && u + b >= 0 && u + b < N) l.push((s + a) * N + u + b); return l; };
  /* Gəminin xanaları: başlanğıc, uzunluq, istiqamət. Lövhədən çıxırsa, null */
  const xanalar = (x, n, dik) => { const s = Math.floor(x / N), u = x % N; return x < 0 || x >= N * N || (dik ? s : u) + n > N ? null : Array.from({ length: n }, (_, i) => x + i * (dik ? N : 1)); };
  const sigir = (gemi, basqa) => { const dolu = new Set(basqa.filter(Boolean).flat()); return !!gemi && !gemi.some((x) => qonsu(x).some((y) => dolu.has(y))); };
  /* Düzülüş qaydaya uyğundurmu: sayı, ölçüsü düz, xanaları ardıcıl, gəmilər bir-birinə toxunmur */
  function duzgun(l) {
    if (!Array.isArray(l) || l.length !== FILO.length) return false;
    return l.every((k, i) => Array.isArray(k) && k.length === FILO[i] && Number.isInteger(k[0]) && k[0] >= 0 && [false, true].some((d) => { const y = xanalar(k[0], FILO[i], d); return y && y.every((x, j) => x === k[j]); }) && sigir(k, l.filter((_, j) => j !== i).filter(Array.isArray)));
  }
  function tesadufi() {
    for (;;) { const l = []; for (const n of FILO) { const ola = []; for (let x = 0; x < N * N; x++) for (const d of n > 1 ? [false, true] : [false]) { const k = xanalar(x, n, d); if (sigir(k, l)) ola.push(k); } if (!ola.length) break; l.push(ola[Math.floor(Math.random() * ola.length)]); } if (l.length === FILO.length) return l; }
  }
  /* Barmaqla çəkilən gəmi: du sağa, dv aşağı xana sayı. Lövhədən çıxmır, ok: başqa gəmiyə toxunmur */
  function surusdur(l, i, du, dv) {
    const k = l[i], n = k.length, dik = n > 1 && k[1] - k[0] === N, ic = (x, son) => Math.max(0, Math.min(son, x)), y = xanalar(ic(Math.floor(k[0] / N) + dv, N - (dik ? n : 1)) * N + ic(k[0] % N + du, N - (dik ? 1 : n)), n, dik);
    return { k: y, ok: sigir(y, l.filter((_, j) => j !== i)) };
  }
  /* Gəmini çevir: ən yaxın uyğun yer. Heç yerdə sığmırsa, null */
  function cevrilmis(l, i) {
    const k = l[i], n = k.length, dik = !(k[1] - k[0] === N), orta = (y) => [y.reduce((c, x) => c + Math.floor(x / N), 0) / n, y.reduce((c, x) => c + x % N, 0) / n], [s, u] = orta(k), basqa = l.filter((_, j) => j !== i); let en = null, uz = 99;
    if (n > 1) for (let x = 0; x < N * N; x++) { const y = xanalar(x, n, dik); if (!sigir(y, basqa)) continue; const [a, b] = orta(y), m = Math.hypot(a - s, b - u); if (m < uz) { uz = m; en = y; } }
    return en;
  }
  /* Bir atış: v — lövhənin açıq hissəsi (. naməlum, o boş, x yaralı, # batmış) */
  function vur(gemiler, v, x) {
    const a = v.split(''), k = gemiler.find((l) => l.includes(x)); if (!k) { a[x] = 'o'; return { v: a.join(''), n: 'bos', g: [x] }; }
    a[x] = 'x'; if (!k.every((y) => a[y] === 'x')) return { v: a.join(''), n: 'vur', g: [x] };
    k.forEach((y) => qonsu(y).forEach((z) => { if (a[z] === '.') a[z] = 'o'; })); k.forEach((y) => { a[y] = '#'; }); // batan geminin ətrafı boşdur
    return { v: a.join(''), n: 'bat', g: k };
  }
  /* Mirayın atışı: yalnız lövhənin açıq hissəsinə baxır. Qalan gəmilərin sığa biləcəyi yerləri sayır, yaralı gəminin ardını axtarır.
     Hər dəfə ən yaxşısını seçmir ki, udmaq mümkün olsun */
  function agil(v, bat, zer = Math.random) {
    const q = FILO.slice(); bat.forEach((n) => q.splice(q.indexOf(n), 1)); const yara = [...v].flatMap((c, x) => (c === 'x' ? [x] : [])), say = Array(N * N).fill(0);
    for (const n of q) for (let x = 0; x < N * N; x++) for (const d of n > 1 ? [false, true] : [false]) { const k = xanalar(x, n, d); if (k && k.every((y) => v[y] === '.' || v[y] === 'x') && yara.every((y) => k.includes(y))) k.forEach((y) => { if (v[y] === '.') say[y]++; }); }
    const yan = (x) => !yara.length || yara.some((y) => Math.abs(y - x) === N || Math.abs(y - x) === 1), l = say.flatMap((s, x) => (s && yan(x) ? [x] : [])).sort((a, b) => say[b] - say[a]); if (!l.length) return v.indexOf('.');
    const ust = l.filter((x) => say[x] === say[l[0]]); return yara.length || zer() < 0.5 ? ust[Math.floor(zer() * ust.length)] : l[Math.floor(zer() * l.length)];
  }
  const batan = (gemiler, v) => gemiler.filter((k) => v[k[0]] === '#').map((k) => k.length);

  /* Sahibin telefonunda əmrlər. true qaytarırsa, vəziyyət dəyişib */
  function emr(R, id, a, v, { sah, on, bildir }) {
    const M = R.gm, i = M && M.l ? M.l.findIndex((x) => x.id === id) : -1, var_ = (y) => on.some((o) => o.id === y);
    const bas = (l, nov) => { R.gno = (R.gno || 0) + 1; R.rejim = R.hal = 'gemi'; R.faul = null; R.gx = [null, null]; R.gm = { hal: 'duz', no: R.gno, l: l.map((y) => ({ id: y, hazir: false, v: BOS, bat: [] })), nov, son: null, qalib: -1 }; return true; };
    if (a === 'gemi' && sah && R.hal === 'lobbi') {
      if (on.length < 2) { bildir('Oyun üçün ən azı 2 nəfər qoşulmalıdır.'); return false; }
      if (on.length === 2) return bas(on.map((o) => o.id), Math.floor(Math.random() * 2));
      R.rejim = R.hal = 'gemi'; R.gm = { hal: 'kim', no: 0 }; return true;
    }
    if (R.hal !== 'gemi' || !M) return false;
    if (a === 'gemikim' && sah && M.hal === 'kim' && Array.isArray(v) && v.length === 2 && v[0] !== v[1] && v.every(var_)) return bas(v, Math.floor(Math.random() * 2));
    if (a === 'gemibasqa' && sah && M.hal !== 'kim') { R.gm = { hal: 'kim', no: M.no }; R.gx = null; return true; }
    if (a === 'gemihazir' && i >= 0 && M.hal === 'duz' && duzgun(v)) { R.gx[i] = v.map((k) => k.slice()); M.l[i].hazir = true; if (M.l.every((x) => x.hazir)) M.hal = 'gedir'; return true; }
    if (a === 'gemideyis' && i >= 0 && M.hal === 'duz' && M.l[i].hazir) { M.l[i].hazir = false; R.gx[i] = null; return true; }
    const bitir = (q) => { M.hal = 'son'; M.qalib = q; M.l.forEach((x, k) => { x.g = R.gx[k]; }); const o = R.oy.find((x) => x.id === M.l[q].id); if (o) o.xal += XAL; return true; };
    if (a === 'gemivur' && M.hal === 'gedir' && i === M.nov && Number.isInteger(v)) {
      const q = 1 - i, y = M.l[q]; if (y.v[v] !== '.') return false;
      const s = vur(R.gx[q], y.v, v), z = M.l[i]; y.v = s.v; z.at = (z.at || 0) + 1; z.dy = (z.dy || 0) + (s.n !== 'bos'); y.bat = batan(R.gx[q], s.v); M.son = { no: ((M.son && M.son.no) || 0) + 1, q, x: v, n: s.n, g: s.g };
      if (y.bat.length === FILO.length) return bitir(i);
      if (s.n === 'bos') M.nov = q; return true;
    }
    if (a === 'gemiteslim' && M.hal === 'gedir' && i >= 0) { M.teslim = true; return bitir(1 - i); }
    if (a === 'gemiyeni' && M.hal === 'son' && (sah || i >= 0)) { if (!M.l.every((x) => var_(x.id))) { if (sah) bildir('Oyunçulardan biri otaqda deyil.'); return false; } return bas(M.l.map((x) => x.id), 1 - M.qalib); } // uduzan başlayır
    return false;
  }

  /* Gəmilərin yuxarıdan görünüşü, burnu sağa: 1 kater, 2 gözətçi gəmisi, 3 kreyser. Bir xana 100 vahiddir */
  const X_ = 'stroke="#14242f" stroke-width="5" stroke-linejoin="round"', top_ = (x, r) => `<path d="M${x} 50h${r * 2.6}" stroke="#14242f" stroke-width="9" stroke-linecap="round"/><circle cx="${x}" cy="50" r="${r}" fill="#51626f" ${X_}/>`;
  const govde = (e, r, y) => `<path d="M10 ${50 - y}Q3 50 10 ${50 + y}L${e - 46} ${52 + y}Q${e - 18} ${46 + y} ${e - 3} 50Q${e - 18} ${54 - y} ${e - 46} ${48 - y}Z" fill="${r}" ${X_}/>`;
  const SEKIL = {
    1: govde(100, '#fff', 27) + '<path d="M19 34Q15 50 19 66L56 68Q74 63 84 50Q74 37 56 32Z" fill="#d99a55"/><rect x="0" y="40" width="13" height="20" rx="4" fill="#d81f2a" ' + X_ + '/><rect x="27" y="35" width="25" height="30" rx="6" fill="#ffc02e" ' + X_ + '/><path d="M52 37q12 13 0 26z" fill="#4fb3ff" ' + X_ + '/>',
    2: govde(200, '#e9eff3', 29) + '<path d="M20 33Q16 50 20 67L152 69Q174 63 186 50Q174 37 152 31Z" fill="#9db0bd"/><rect x="66" y="31" width="42" height="38" rx="7" fill="#fff" ' + X_ + '/><path d="M96 37v26" stroke="#4fb3ff" stroke-width="9" stroke-linecap="round"/><circle cx="44" cy="50" r="11" fill="#d81f2a" ' + X_ + '/>' + top_(136, 14),
    3: govde(300, '#d3dde4', 32) + '<path d="M20 30Q16 50 20 70L250 72Q273 65 286 50Q273 35 250 28Z" fill="#8398a7"/><circle cx="54" cy="50" r="19" fill="#5f7685" stroke="#fff" stroke-width="4"/><path d="M47 42v16M61 42v16M47 50h14" stroke="#fff" stroke-width="4"/><rect x="112" y="27" width="54" height="46" rx="8" fill="#fff" ' + X_ + '/><path d="M154 35v30" stroke="#4fb3ff" stroke-width="9" stroke-linecap="round"/><circle cx="130" cy="50" r="10" fill="#d81f2a" ' + X_ + '/><circle cx="92" cy="50" r="9" fill="#51626f" ' + X_ + '/>' + top_(190, 14) + top_(234, 13)
  };
  const sekil = (n, dik, sinif = '') => `<svg class="gsek${dik ? ' dik' : ''}${sinif}" style="--n:${n}" viewBox="0 0 ${dik ? 100 : n * 100} ${dik ? n * 100 : 100}" aria-hidden="true">${dik ? `<g transform="translate(0 ${n * 100}) rotate(-90)">${SEKIL[n]}</g>` : SEKIL[n]}</svg>`;
  /* Batan gəmilər açıq lövhədən tapılır: gəmilər toxunmur, ona görə yan-yana olan # xanaları bir gəmidir */
  const batanlar = (v) => [...v].flatMap((c, x) => { if (c !== '#' || (x % N && v[x - 1] === '#') || (x >= N && v[x - N] === '#')) return []; const ad = v[x + N] === '#' ? N : 1, k = [x]; while ((ad === N || k[k.length - 1] % N < N - 1) && v[k[k.length - 1] + ad] === '#') k.push(k[k.length - 1] + ad); return [k]; });

  /* Ekran: hamıda. d — otağın köməkçiləri */
  function qur(d) {
    const YER = 'basa-sal-gemi', { $, h, SES } = d;
    let duz = null, gozle = null, secilen = []; // duz: öz düzülüşüm; gozle: göndərilən atış
    let nis = null, atildi = 0, tut = null, suruldu = 0; // nis: nişan alan barmaq; tut: çəkilən gəmi
    const oxu = () => { try { return JSON.parse(localStorage.getItem(YER) || 'null'); } catch { return null; } };
    const yadda = () => { try { localStorage.setItem(YER, JSON.stringify(duz)); } catch {} };
    const acar = (D) => `${D.ep}/${D.gm.no}`;
    function hazirla(D) { if (duz && duz.acar === acar(D)) return; const x = oxu(); duz = x && x.acar === acar(D) && duzgun(x.g) ? x : { acar: acar(D), g: tesadufi() }; gozle = tut = nis = null; yadda(); }
    const dikdir = (k) => k.length > 1 && k[1] - k[0] === N;
    function lovha(v, gemiler, { act = '', son = null, sinif = '', ad = '' } = {}) {
      const yer = new Map(); (gemiler || batanlar(v)).forEach((k) => k.forEach((x, j) => yer.set(x, { j, n: k.length, dik: dikdir(k) })));
      const bir = (x) => {
        const y = yer.get(x), c = v[x], yeni = son && son.g.includes(x); let s = '';
        if (y) s += ' gemi'; const gemi_ = y && !y.j ? sekil(y.n, y.dik, `${c === '#' ? ' batib' : ''}${gemiler ? '' : ' tapilan'}`) : '';
        s += c === 'o' ? ' bosh' : c === 'x' ? ' vur' : c === '#' ? ' bat' : ''; if (yeni) s += ` yeni ${son.n}`; const mermi = son && son.x === x ? '<em></em>' : '';
        const ad_ = `${'ABCDEFGH'[x % N]}${Math.floor(x / N) + 1}${c === 'o' ? ', boş' : c === 'x' ? ', yaralı' : c === '#' ? ', batıb' : ''}${act === 'o-gemicevir' ? ', gəmini çevir' : ''}`;
        return act && (act !== 'o-gemicevir' || y) ? `<button class="x${s}" data-act="${act}" data-v="${x}" aria-label="${ad_}" ${c !== '.' ? 'aria-disabled="true"' : ''}>${gemi_}<i></i>${mermi}</button>` : `<span class="x${s}">${gemi_}<i></i>${mermi}</span>`;
      };
      return `<div class="lovha ${sinif}" ${act ? 'role="group"' : 'role="img"'} aria-label="${h(ad)}">${Array.from({ length: N * N }, (_, x) => bir(x)).join('')}</div>`;
    }
    const filo = (bat, ad) => { const q = [...bat]; return `<div class="filo" role="img" aria-label="${ad}: ${FILO.length - bat.length} gəmi qalıb">${FILO.map((n) => { const i = q.indexOf(n); if (i >= 0) q.splice(i, 1); return sekil(n, false, i >= 0 ? ' batib' : ''); }).join('')}</div>`; };
    const alt = () => d.menyu();

    function ekran(D) {
      const M = D.gm, i = M.l ? M.l.findIndex((x) => x.id === d.men) : -1, adi = (k) => d.adi(M.l[k].id); let ic;
      if (M.hal === 'kim') {
        const on = D.oy.filter((o) => o.on && !o.bot); secilen = secilen.filter((x) => on.some((o) => o.id === x));
        ic = d.sahib() ? `<h1>Kim döyüşür?</h1><p class="qayda">İki nəfər seçin, qalanlar izləyəcək.</p><div class="gkim">${on.map((o) => `<button class="d ikinci" data-act="o-gemisec" data-v="${h(o.id)}" aria-pressed="${secilen.includes(o.id)}">${h(o.ad)}</button>`).join('')}</div><button class="d esas" data-act="o-gemibasla" ${secilen.length === 2 ? '' : 'disabled'}>Başla</button>` : '<h1>Gəmi döyüşü</h1><p class="qayda">Otaq sahibi iki oyunçu seçir…</p>';
        return `<div class="gemiler">${ic}${alt()}</div>`;
      }
      if (M.hal === 'duz' && i < 0) ic = `<h1>Gəmilər düzülür</h1><p class="qayda">${M.l.map((x, k) => `${adi(k)}: ${x.hazir ? 'hazırdır' : 'düzür…'}`).join('<br>')}</p>`;
      else if (M.hal === 'duz') {
        hazirla(D); const hazir = M.l[i].hazir;
        if (hazir) ic = `<h1>Gəmilərin hazırdır</h1><p class="qayda">${adi(1 - i)} hələ düzür…</p>${lovha(BOS, duz.g, { ad: 'Mənim gəmilərim' })}<button class="link" data-act="o-et" data-v="gemideyis">Yerlərini dəyiş</button>`;
        else ic = `<h1>Gəmilərini düz</h1><p class="qayda">Gəmini barmağınla çək. Çevirmək üçün üstünə toxun.</p>
          ${lovha(BOS, duz.g, { act: 'o-gemicevir', sinif: 'duzen', ad: 'Mənim gəmilərim' })}
          <div class="gduyme"><button class="d ikinci" data-act="o-gemitesaduf">Qarışdır</button><button class="d esas" data-act="o-gemihazir">Hazıram</button></div>`;
      } else if (i < 0) { // izləyən: iki lövhə, gəmilərin yeri göstərilmir
        ic = `<h1>${M.hal === 'son' ? `${adi(M.qalib)} uddu!` : `${adi(M.nov)} vurur`}</h1><div class="gizle">${M.l.map((x, k) => `<div><p>${adi(k)}</p>${lovha(x.v, x.g, { son: M.son && M.son.q === k ? M.son : null, ad: adi(k) })}${filo(x.bat, adi(k))}</div>`).join('')}</div>`;
      } else {
        hazirla(D); const q = 1 - i, men_ = M.l[i], o = M.l[q], novbem = M.hal === 'gedir' && M.nov === i, s = M.son, bit = M.hal === 'son';
        const yox = !bit && !D.oy.some((x) => x.id === o.id && x.on);
        const xeber = yox ? `${adi(q)} otaqda deyil. Qayıdanda oyun davam edəcək.` : bit ? (M.teslim ? (M.qalib === i ? `${adi(q)} təslim oldu.` : 'Təslim oldun.') : M.qalib === i ? 'Bütün gəmilərini batırdın.' : 'Bütün gəmilərin batdı.')
          : !s ? (novbem ? 'Barmağını lövhədə gəzdir, buraxanda atəş açılır.' : 'Birinci o başlayır.') : s.q === q ? (s.n === 'bat' ? 'Batırdın! Davam et.' : s.n === 'vur' ? 'Dəydi! Gəminin qalanını tap.' : 'Boşa getdi, növbə keçdi.') : s.n === 'bat' ? 'Bir gəmini batırdı.' : s.n === 'vur' ? 'Gəmin yaralandı.' : 'O boşa atdı.';
        ic = `<h1>${bit ? (M.qalib === i ? `Uddun! +${XAL}` : 'Uduzdun') : novbem ? 'Sənin növbən: vur!' : `${adi(M.nov)} vurur…`}</h1><p class="qayda" role="status">${xeber}</p>
          <div class="gbas"><b>${adi(q)}</b>${filo(o.bat, adi(q))}</div>${lovha(o.v, o.g, { act: bit ? '' : 'o-gemivur', son: s && s.q === q ? s : null, sinif: novbem ? 'nisanli' : bit ? '' : 'gozleyir', ad: `${adi(q)} lövhəsi` })}
          <div class="gbas"><b>Gəmilərim</b>${filo(men_.bat, 'Mənim')}</div>${lovha(men_.v, duz.g, { son: s && s.q === i ? s : null, sinif: `kicik${s && s.q === i && s.n !== 'bos' ? ' silkele' : ''}`, ad: 'Mənim gəmilərim' })}`;
      }
      if (M.hal === 'son') { const duyme = `${i >= 0 || d.sahib() ? '<button class="d esas" data-act="o-et" data-v="gemiyeni">Yenidən oyna</button>' : ''}${d.sahib() && D.oy.filter((o) => o.on).length > 2 ? '<button class="d ikinci" data-act="o-et" data-v="gemibasqa">Başqa oyunçular</button>' : ''}`; ic = (i < 0 ? ic.replace('</h1>', '</h1>' + duyme) : ic.replace('</p>', '</p>' + duyme)) + (M.l.some((x) => x.at) ? `<p class="qayda gsay">${M.l.map((x, k) => `<span>${k === i ? 'Sən' : adi(k)}: ${x.at || 0} atış, ${x.at ? Math.round(100 * x.dy / x.at) : 0}% dəqiq</span>`).join('')}</p>` : '') + `<div class="oxal">${d.xallar()}</div>`; }
      return `<div class="gemiler">${ic}${M.hal === 'gedir' && i >= 0 ? '<button class="link" data-act="o-gemiteslim">Təslim ol</button>' : ''}${alt()}</div>`;
    }
    const yenile = () => { const D = d.D(); if (D && D.hal === 'gemi' && $('#osehne')) d.deyis($('#osehne'), ekran(D)); };
    /* Yeni atışın səsi və vibrasiyası */
    function geldi(evvel, D) {
      const M = D.gm, e = evvel && evvel.hal === 'gemi' && evvel.gm && evvel.gm.no === M.no ? evvel.gm : null; if (gozle && (!e || M.hal !== 'gedir' || (M.son && M.son.no !== gozle.no))) gozle = null;
      if (!e) return; const s = M.son, i = M.l ? M.l.findIndex((x) => x.id === d.men) : -1;
      if (s && (!e.son || e.son.no !== s.no)) { setTimeout(() => { SES.cal({ bos: 'su', vur: 'deydi', bat: 'partlayis' }[s.n]); if (s.n !== 'bos') SES.titre(s.n === 'bat' ? [120, 60, 260] : 90); }, 380); } // mərmi düşəndə
      if (M.hal === 'son' && e.hal !== 'son') setTimeout(() => SES.cal(i >= 0 && M.qalib !== i ? 'bitdi' : 'qalib'), 1100);
      else if (M.hal === 'gedir' && M.nov === i && (e.hal !== 'gedir' || e.nov !== i)) SES.titre([60, 50, 60]);
    }
    function vurGonder() { gozle.vaxt = Date.now(); d.et('gemivur', gozle.x); }
    function tik() { const D = d.D(); if (gozle && D && D.hal === 'gemi' && Date.now() - gozle.vaxt > 2500) vurGonder(); } // yolda itən atış
    function cevir(x) {
      const i = duz.g.findIndex((k) => k.includes(x)); if (i < 0 || duz.g[i].length < 2 || Date.now() - suruldu < 350) return;
      const y = cevrilmis(duz.g, i); if (!y) return d.bildir('Burada çevrilmir, yer yoxdur.'); duz.g[i] = y; yadda(); yenile();
    }
    /* Nişan: barmağın altındakı xananın sətri və sütunu işıqlanır, buraxanda atəş açılır, lövhədən kənarda buraxanda yox */
    const altda = (e) => { const b = document.elementFromPoint(e.clientX, e.clientY); return b && b.closest('.nisanli .x'); };
    function nisanla(b) { const l = $('.nisanli'); if (!l) return; const x = b ? [...l.children].indexOf(b) : -1; [...l.children].forEach((c, y) => { c.classList.toggle('xett', x >= 0 && x !== y && (y % N === x % N || Math.floor(y / N) === Math.floor(x / N))); c.classList.toggle('hedef', x === y); }); }
    function ates(x) {
      const D = d.D(), M = D && D.gm; if (!M || M.hal !== 'gedir' || gozle) return; if (M.l[M.nov].id !== d.men) return d.bildir('İndi növbə qarşı tərəfdədir.'); if (M.l[1 - M.nov].v[x] !== '.') return;
      SES.oyat(); SES.cal('kec'); nisanla(null); const b = $(`#osehne [data-act=o-gemivur][data-v="${x}"]`); gozle = { x, no: M.son ? M.son.no : 0 }; if (b) b.classList.add('atilir'); vurGonder();
    }
    /* Gəmini çəkmək: yeri xana-xana göstərilir, uyğun deyilsə, gəmi əvvəlki yerinə qayıdır */
    function cekildi(e) {
      const dx = e.clientX - tut.x, dy = e.clientY - tut.y; if (!tut.r && Math.hypot(dx, dy) < 7) return;
      tut.r = surusdur(duz.g, tut.i, Math.round(dx / tut.en), Math.round(dy / tut.en)); tut.l.style.setProperty('--dx', dx + 'px'); tut.l.style.setProperty('--dy', dy + 'px');
      [...tut.l.children].forEach((c, x) => { c.classList.toggle('tutulur', duz.g[tut.i].includes(x)); c.classList.toggle('ola', tut.r.ok && tut.r.k.includes(x)); c.classList.toggle('olmaz', !tut.r.ok && tut.r.k.includes(x)); });
    }
    function buraxildi(qoy) {
      const t = tut; tut = null; if (!t.r) return; suruldu = Date.now(); [...t.l.children].forEach((c) => c.classList.remove('tutulur', 'ola', 'olmaz'));
      if (!qoy) return; if (!t.r.ok) return d.bildir('Gəmilər bir-birinə toxunmasın.'); duz.g[t.i] = t.r.k; yadda(); yenile();
    }
    addEventListener('pointerdown', (e) => {
      const b = !e.button && e.target.closest && e.target.closest('.lovha .x'), l = b && b.parentNode; if (!b || nis !== null || tut) return;
      if (l.classList.contains('nisanli')) { nis = e.pointerId; nisanla(b); }
      else if (l.classList.contains('duzen') && duz) { const x = [...l.children].indexOf(b), i = duz.g.findIndex((k) => k.includes(x)); if (i >= 0) tut = { i, l, id: e.pointerId, x: e.clientX, y: e.clientY, en: l.children[1].offsetLeft - l.children[0].offsetLeft, r: null }; }
    });
    addEventListener('pointermove', (e) => { if (tut && e.pointerId === tut.id) cekildi(e); else if (nis === e.pointerId || (nis === null && e.pointerType === 'mouse' && $('.nisanli'))) nisanla(altda(e)); });
    addEventListener('pointerup', (e) => { if (tut && e.pointerId === tut.id) buraxildi(true); else if (nis === e.pointerId) { const b = altda(e); nis = null; nisanla(null); atildi = Date.now(); if (b) ates(+b.dataset.v); } });
    addEventListener('pointercancel', (e) => { if (tut && e.pointerId === tut.id) buraxildi(false); else if (nis === e.pointerId) { nis = null; nisanla(null); } });
    const act = {
      'o-gemisec': (v) => { secilen = secilen.includes(v) ? secilen.filter((x) => x !== v) : [...secilen, v].slice(-2); yenile(); }, 'o-gemibasla': () => d.et('gemikim', secilen),
      'o-gemicevir': (v) => cevir(+v),
      'o-gemitesaduf': () => { duz.g = tesadufi(); yadda(); yenile(); }, 'o-gemihazir': () => { SES.oyat(); if (duzgun(duz.g)) d.et('gemihazir', duz.g); },
      'o-gemivur': (v) => { if (Date.now() - atildi > 400) ates(+v); }, // klaviatura; barmaq və siçan yuxarıda atəş açır
      'o-gemiteslim': async () => { if (await d.sor('Təslim olursunuz? Qarşı tərəf udacaq.', 'Təslim ol')) d.et('gemiteslim'); }
    };
    return { yenile, geldi, tik, act };
  }
  g.GEMI = { N, FILO, XAL, BOS, duzgun, tesadufi, vur, agil, batanlar, sekil, xanalar, sigir, surusdur, cevrilmis, emr, qur };
})(typeof window !== 'undefined' ? window : globalThis);
