/* Azərbaycan dilində kök tapma və «qadağan söz» yoxlaması.
   Sözün kökü şəkilçilər atılaraq tapılır; danışıqda deyilən söz həmin kök + şəkilçi zənciridirsə, qayda pozulub. */
(function (g) {
  const kicik = (t) => String(t).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().normalize('NFC').replace(/̇/g, '');
  const sade = (t) => t.replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u')
    .replace(/ğ/g, 'g').replace(/ş/g, 's').replace(/ç/g, 'c');
  // Türkcə tanıyıcının yazdığı kimi: qapı → kapı, xalça → halça
  const turk = (t) => sade(t).replace(/q/g, 'k').replace(/x/g, 'h');
  const parcala = (t) => kicik(t).match(/\p{L}+/gu) || [];
  const acar = (t) => parcala(t).join(' ');

  const SAIT = /[aəeıioöuü]/;
  const SAITLER = /[aəeıioöuü]/g;

  // A = a/ə, I = ı/i/u/ü
  const AD = 'lAr I nI In nIn A yA nA dA dAn Im m n ImIz mIz InIz nIz sI lI sIz çI cI lI[qğky] dIr kI cA cAsInA cIq cIğaz lA ylA lAş lAn dAş stan xana dar saz kar şünas ydI ymIş ysA yAm Am sAn sInIz Iq yIq pərvər lAmA[qk]'.split(' ');
  const FEIL = 'mA[qkğy] mA mI mAz Ir yIr Ar yAr r dI mIş A[cç]A[qkğy] yAcA[qkğy] Ib yIb An yAn dI[qkğy] ArAq ArA[qk] yArA[qk] Il In Iş dIr t It sIn sInlAr Im yIm Aq A[qk] yA[qk] A yA Am sAn lAr I[qk] IcI yIcI mAlI sA ArkAn IncA yIncA Iş yIş n l ş'.split(' ');
  const yay = (x, sd) => {
    const r = x.replace(/A/g, sd ? '[ae]' : '[aə]').replace(/I/g, sd ? '[iu]' : '[ıiuü]');
    return sd ? sd(r) : r;
  };
  const qur = (sd) => {
    const N = (sd === turk ? [...AD, 'yI'] : AD).map((x) => yay(x, sd)).join('|');
    const V = FEIL.map((x) => yay(x, sd)).join('|');
    return {
      ad: new RegExp(`^(?:${N})*$`),
      hamisi: new RegExp(`^(?:${N}|${V})*$`),
      feil: new RegExp(`^(?:(?:${V})(?:${N}|${V})*)?$`)
    };
  };
  const RX = qur(null), RXS = qur(sade), RXT = qur(turk);

  // Sonluğu şəkilçiyə oxşayan, amma bölünməyən sözlər
  const BOLUNMEZ = new Set('barmaq qaymaq çaxmaq toxmaq qarmaq ilmək oymaq kömək əmək çaqqal kəklik təsəlli sancı xalça dəniz balıq qızıl aslan palto tərcümə zorxana meyxana qardaş tarla qızılbalıq yaylıq qayçı qaranlıq'.split(' '));
  // Fel kökündən yaranan adlar: əlavə qadağan kök
  const FEIL_KOKU = {
    yazıçı: 'yaz', yazı: 'yaz', sürücü: 'sür', satıcı: 'sat', oxucu: 'oxu', qaçış: 'qaç', üzgüçülük: 'üz', üzgüçü: 'üz', oyun: 'oyna',
    oyunçu: 'oyna', soyuducu: 'soyu', paltaryuyan: 'yu', yanğınsöndürən: 'söndür', sevgi: 'sev', qorxu: 'qorx', gələcək: 'gəl', keçmiş: 'keç',
    dayanacaq: 'dayan', gizlənqaç: 'gizlən', uçuş: 'uç', baxış: 'bax', yarış: 'yarış', döyüş: 'döyüş', tapmaca: 'tap', güləş: 'güləş', süpürgə: 'süpür',
    yemək: 'ye', yağış: 'yağ', açar: 'aç', geyim: 'gey', içki: 'iç', satış: 'sat', bilik: 'bil', tozsoran: 'sor', dondurma: 'don'
  };
  // Mürəkkəb sözlərin gizli hissələri
  const HISSE = {
    köpəkbalığı: ['köpək', 'balıq'], qızılbalıq: ['qızıl', 'balıq'], tovuzquşu: ['tovuz', 'quş'], tutuquşu: ['quş'], balqabaq: ['qabaq'], qızılgül: ['gül', 'qızıl'], ayaqqabı: ['ayaq', 'qab'],
    boyunbağı: ['boyun', 'bağ'], çaydan: ['çay'], çayxana: ['çay'], yanğınsöndürən: ['yanğın'], paltaryuyan: ['paltar'], tozsoran: ['toz'],
    gizlənqaç: ['qaç'], içərişəhər: ['içəri', 'şəhər'], kinoteatr: ['kino', 'teatr'], qulaqlıq: ['qulaq'], bağban: ['bağ'], kəndirbaz: ['kəndir'],
    qonaqpərvərlik: ['qonaq'], çilçıraq: ['çıraq'], məlikməmməd: ['məlik', 'məmməd']
  };
  const SAITDUSUMU = new Set('burun ağız boyun alın beyin oğul ağıl çiyin könül qarın sinif şəkil fikir isim ətir ömür sətir eyib nəsil izin səbir qəbir'.split(' '));
  const KOMEKCI = new Set('və ilə və ya üçün bir bu o etmək olmaq da də ki the and of'.split(' '));

  // Birləşmədə başqa söz varsa, bunları demək olar: «canın sağ olsun», «evdə kim var»
  const ZEIFSOZ = new Set('nə mən mənə məni mənim sən sənə onun bizə bizim kim var yox yoxdur yoxdu idi al et edin edir edirik edirəm etmirəm elə eləmə etmə de ol olsun olun olaq olma olmaz olmur olduq olasan kimi görə hər daha'.split(' '));
  const esasSozler = (ps) => { for (const F of [(p) => !KOMEKCI.has(p) && !ZEIFSOZ.has(p), (p) => !KOMEKCI.has(p)]) { const q = ps.filter(F); if (q.length) return q; } return ps; };
  const IFADE_KOK = g.IFADE_KOK || {};

  const LUGET = new Set();
  const doldur = (sozler) => sozler.forEach((x) => parcala(x).forEach((p, i) => { if (!i || !/[ıiuü]$/.test(p)) LUGET.add(p); }));
  if (g.SOZLER) { g.SOZLER.KATEQORIYALAR.forEach((k) => k.ifade || doldur(k.sozler)); doldur(g.SOZLER.UMUMI); }

  const GUCLU = [[/(xana)$/, 3], [/(l[ıiuü][qk])$/, 3], [/(ç[ıiuü])$/, 3], [/(s[ıiuü]z)$/, 3], [/(stan)$/, 3], [/(şünas)$/, 3], [/(l[aə]r)$/, 3], [/(c[ıiuü])$/, 4], [/(m[aə])$/, 5]];
  const ZEIF = /(l[ıiuü]|l[aə]|l[aə]n|l[aə]ş|ç[aə]|c[aə]|c[ıiuü]q|daş|dar|saz|kar)$/;

  function soy(t, birlesme) {
    let a = t;
    // «su qabı», «ad günü»: ikinci sözün mənsubiyyət şəkilçisi
    if (birlesme && !LUGET_TEK.has(a)) {
      const m = a.match(/^(.{2,}[aəeıioöuü])s[ıiuü]$/) || a.match(/^(.{2,}[^aəeıioöuü])[ıiuü]$/);
      if (m) a = m[1].replace(/([aəeıioöuü].*[aəeıioöuü])ğ$/, '$1q').replace(/([aəeıioöuü].*[əeiöü])y$/, '$1k');
    }
    for (let i = 0; i < 4; i++) {
      if (BOLUNMEZ.has(a)) break;
      let yeni = null;
      for (const [rx, n] of GUCLU) { const m = a.match(rx); if (m && a.length - m[1].length >= n) { yeni = a.slice(0, -m[1].length); break; } }
      if (!yeni) { const m = a.match(ZEIF); if (m) { const q = a.slice(0, -m[1].length); if (q.length >= 2 && LUGET.has(q)) yeni = q; } }
      if (!yeni) break;
      a = yeni;
    }
    return a;
  }
  // Bazada təkbaşına söz kimi olanlar (birləşmənin içindən gələnlər yox)
  const LUGET_TEK = new Set();
  if (g.SOZLER) [...g.SOZLER.KATEQORIYALAR.flatMap((k) => (k.ifade ? [] : k.sozler)), ...g.SOZLER.UMUMI].forEach((x) => { const p = parcala(x); if (p.length === 1) LUGET_TEK.add(p[0]); });

  /* Sözün qadağan kökləri: [{k:'kitab', n:'ad'|'feil'}] */
  function kokler(soz, elle) {
    const cavab = [];
    const qoy = (k, n) => { if (k && k.length > 1 && !cavab.some((c) => c.k === k && c.n === n)) cavab.push({ k, n }); };
    if (elle && elle.trim()) { parcala(elle).forEach((k) => qoy(k, k.length > 3 ? 'ad' : 'elle')); return cavab; }
    const ps = esasSozler(parcala(soz));
    const coxlu = parcala(soz).length > 1;
    ps.forEach((p, i) => {
      if (coxlu && Object.hasOwn(IFADE_KOK, p)) { const [, k, f] = IFADE_KOK[p].match(/^(.+?)(!?)$/); return qoy(k, f ? 'feil' : 'ad'); }
      const f = p.match(/^(.{2,})m[aə][qk]$/);
      if (f && !BOLUNMEZ.has(p)) {
        qoy(f[1], 'feil');
        const q = soy(f[1], false);
        if (q !== f[1] && q.length > 2) qoy(q, 'ad');
      } else qoy(soy(p, ps.length > 1 && i > 0), 'ad');
      if (FEIL_KOKU[p]) qoy(FEIL_KOKU[p], 'feil');
      (HISSE[p] || []).forEach((h) => qoy(h, 'ad'));
    });
    return cavab;
  }

  function variantlar(k, n) {
    const v = [[k, false]];
    const heca = (k.match(SAITLER) || []).length;
    if (/q$/.test(k) && heca > 1) v.push([k.slice(0, -1) + 'ğ', true]);
    if (/k$/.test(k) && heca > 1) v.push([k.slice(0, -1) + 'y', true]);
    if (n === 'feil' && /^(get|et|güt)$/.test(k)) v.push([k.slice(0, -1) + 'd', true]);
    if (SAITDUSUMU.has(k)) v.push([k.slice(0, -2) + k.slice(-1), true]);
    return v;
  }
  const uygun = (d, k, n, sd) => {
    const R = sd === turk ? RXT : sd ? RXS : RX;
    const rx = n === 'feil' ? R.feil : (n === 'elle' || k.length > 3) ? R.hamisi : R.ad;
    return variantlar(k, n).some(([v, sait]) => {
      if (sd) v = sd(v);
      if (!d.startsWith(v)) return false;
      const q = d.slice(v.length);
      if (sait && !SAIT.test(q[0] || '')) return false;
      return q.length <= 16 && rx.test(q);
    });
  };

  // Deyilən söz lüğətdəki daha uzun, başqa köklü sözdürsə — günahsızdır («at» ↔ «ata»)
  function basqaSoz(d, k, tip) {
    for (let n = d.length; n > k.length; n--) {
      const b = d.slice(0, n);
      for (const L of [b, b.replace(/ğ$/, 'q'), b.replace(/y$/, 'k')]) {
        if (!LUGET.has(L) || !uygun(d, L, 'ad', null)) continue;
        return !kokler(L).some((x) => x.k === k && (x.n === tip || tip === 'elle'));
      }
    }
    return false;
  }

  /* ---- Səsə görə yaxınlıq (iPhone): Safari Azərbaycan sözünü türk sözü kimi yazır, bəzən ikiyə bölür: göyərçin → güvercin, qarpız → gar pus ---- */
  const CUT = {}; // iki səsin fərqi: 0 eyni, 1 tam başqa
  const cut = (q, x) => q.split(' ').forEach((s) => { CUT[s] = CUT[s[1] + s[0]] = x; });
  cut('əe xh', 0.05); cut('ıi gk qk qg', 0.1); cut('oö uü bp dt cç çj cj', 0.15); cut('əa ıu iü zs ğy ğg ğq ğk', 0.25); cut('ou öü ei əi sş vf xk xq xg ğv ğx', 0.3);
  cut('ae aı ao vb kç gc yg yv mn şç şj üi uı aə', 0.4); cut('hk əı əö ea', 0.45);
  const ferq = (a, b) => a === b ? 0 : CUT[a + b] ?? (SAIT.test(a) && SAIT.test(b) ? 0.6 : 1);
  const artiq = (s, i) => (s[i] === s[i - 1] ? 0.1 : i === 0 && s[i] === 'y' ? 0.2 : /[hğy]/.test(s[i]) ? 0.35 : SAIT.test(s[i]) ? 0.5 : 0.9);
  /* k sözünün d-nin hər başlanğıcına məsafəsi: cavab[j] = d-nin ilk j hərfi ilə */
  function mesafe(k, d) {
    let a = [0]; for (let j = 1; j <= d.length; j++) a[j] = a[j - 1] + artiq(d, j - 1);
    for (let i = 1; i <= k.length; i++) {
      const b = [a[0] + artiq(k, i - 1)];
      for (let j = 1; j <= d.length; j++) b[j] = Math.min(a[j - 1] + ferq(k[i - 1], d[j - 1]), a[j] + artiq(k, i - 1), b[j - 1] + artiq(d, j - 1));
      a = b;
    }
    return a;
  }
  const hedd = (n) => (n < 3 ? 0 : n === 3 ? 0.2 : Math.min(1.5, 0.14 * n));
  /* Kök + şəkilçi kimi ən yaxın oxunuş; hədd aşılırsa Infinity */
  function yaxin(k, n, d, sixliq, ek = 0.05) {
    const h = hedd(k.length) * sixliq; let en = Infinity;
    if (d.length < k.length - 2) return en;
    const m = mesafe(k, d);
    for (let j = Math.max(2, k.length - 2); j <= d.length; j++) {
      const q = d.slice(j); if (m[j] > (q ? h * 0.8 : h) || m[j] >= en) continue;
      if (!q || ((n === 'feil' || k.length > 3) ? RXT.hamisi : RXT.ad).test(turk(q))) en = Math.min(en, m[j] + (q ? ek : 0));
    }
    return en;
  }
  // Danışıqda tez-tez keçən sözlər: qadağan sözə oxşasalar da, xəbərdarlıq verilmir
  const ADI = `ben sen biz siz onlar bunlar şunlar var yok evet hayır hani yani şey şimdi sonra önce daha çok az gibi kadar için ama fakat çünkü eğer belki tamam peki hadi haydi bak bakın söyle söylüyorum diyor diyorum dedi dedim
    gel geldi git gitti gidiyor kal kaldı ver verdi al aldı alıyor yap yaptı yapıyor yapıyoruz et ediyor eder oldu olur oluyor olan olsun ol istiyor biliyor biliyorsun gördü görüyor hangi nasıl neden nerede nereye kim kimse kime kaç bir iki üç dört beş altı yedi sekiz dokuz on yüz bin
    bütün hepsi her herkes hiç bazı böyle öyle şöyle burada orada burası orası içinde üstünde altında yanında üzerinde arasında büyük küçük uzun kısa güzel kötü iyi yeni eski sarı kara beyaz ak kırmızı yeşil mavi siyah sıcak soğuk tatlı acı
    insan adam kadın çocuk kız oğlan hayvan ev yer yol gün gece sabah akşam zaman saat dakika bugün dün yarın şehir ülke dünya para iş okul araba renk ses söz kelime harf başka aynı ilk son yarım tek çift geçti geç bul buldu bildi bilmiyorum bilmirəm
    mən sən biz siz onlar bunlar var yox hə bəli xeyr yəni şey indi sonra əvvəl daha çox az kimi qədər üçün amma çünki əgər bəlkə yaxşı di bax baxın de deyir deyirəm dedim gəl gəldi get getdi gedir qal qaldı ver verdi al aldı alır et edir eləyir elə oldu olur olan olsun istəyir bilir bilirsən gördü görür
    hansı necə niyə harada hara kim heç kəs neçə bütün hamı hər bəzi belə elə burada orada içində üstündə altında yanında böyük kiçik uzun qısa gözəl pis yeni köhnə adam qadın uşaq qız oğlan heyvan ev yer yol gün gecə səhər axşam vaxt zaman şəhər ölkə pul iş rəng səs söz hərf başqa eyni ilk son tək keç tap tapdı düşün işlədirlər işlənir oturur durur olar lazım deyil`.split(/\s+/);
  const ADILER = [...new Set(ADI)].filter((x) => x.length > 1).map((x) => ({ k: x, n: 'ad' }));
  let QONSU = null; // bazadakı bütün sözlər + adi danışıq sözləri
  const qonsular = () => QONSU || (QONSU = [...[...LUGET].filter((x) => x.length > 2).map((k) => ({ k, n: 'ad' })), ...ADILER]);
  const yad = new Map(); // eyni söz saniyədə bir neçə dəfə yoxlanır
  function sesceOxsar(d, ks, acarSoz, sixliq) {
    const ac = acarSoz + '|' + sixliq + '|' + d; if (yad.has(ac)) return yad.get(ac);
    let en = Infinity, tapilan = null;
    for (const x of ks) for (const k of [x.k, ...(/^avto/.test(x.k) ? ['o' + x.k.slice(2)] : []), ...(x.k === 'xəstə' ? ['hastane'] : [])]) { const m = yaxin(k, x.n, d, sixliq); if (m < en) { en = m; tapilan = x; } }
    // Deyilən söz başqa bir sözə daha yaxındırsa, günahsızdır
    if (tapilan) for (const { k, n } of qonsular()) {
      if (Math.abs(k.length - d.length) > 6 || ks.some((x) => k.startsWith(x.k) || x.k.startsWith(k) && k.length > 3) || yaxin(k, n, d, 1, 0.35) > en) continue;
      tapilan = null; break;
    }
    if (yad.size > 4000) yad.clear(); yad.set(ac, tapilan); return tapilan;
  }

  /* Deyilən mətndə qadağan söz varmı? → [{deyilen, kok}]
     turkce: 0 — dəqiq müqayisə; 1 və ya az — türkcə tanıyıcı, rəqəm nə qədər kiçikdirsə, səs oxşarlığı bir o qədər sərtdir
     yarimciq: son söz hələ deyilir, onu yalnız dəqiq müqayisə et */
  const ADISET = new Set(ADI);
  let TLUGET = null;
  /* Türkcə yazılışda başqa, daha uzun söz: «kar» ↔ «kara» */
  function basqaTurk(d, k, ks) {
    TLUGET = TLUGET || new Set([...LUGET, ...ADI].filter((x) => !KOMEKCI.has(x)).map(turk));
    const t = turk(k); if (d === t) return false;
    for (let n = d.length; n > t.length; n--) { const b = d.slice(0, n); if (TLUGET.has(b) && RXT.ad.test(d.slice(n)) && !ks.some((x) => turk(x.k) === b) && ![...LUGET].some((L) => turk(L) === b && kokler(L).some((x) => x.k === k))) return true; }
    return false;
  }
  function yoxla(metn, soz, elle, turkce, yarimciq) {
    const ks = kokler(soz, elle);
    const tam = esasSozler(parcala(soz));
    const tapilan = [];
    const deyilenler = parcala(metn);
    for (const [i, d] of deyilenler.entries()) {
      if (KOMEKCI.has(d) && !tam.includes(d)) continue;
      let h = tam.includes(d) ? { k: d } : null;
      if (!h) h = ks.find(({ k, n }) => uygun(d, k, n, null) && !basqaSoz(d, k, n));
      // diakritikasız yazılmış sözlər («seker» ↔ «şəkər») — yalnız uzun köklərdə
      if (!h) h = ks.find(({ k, n }) => k.length >= 5 && (sade(k) === k || sade(d) === d) && uygun(sade(d), k, n, sade) && !basqaSoz(d, k, n));
      if (!h && turkce) h = ks.find(({ k, n }) => k.length >= 3 && uygun(turk(d), k, n, turk) && !basqaTurk(turk(d), k, ks));
      if (!h && turkce && !(yarimciq && i === deyilenler.length - 1)) {
        h = sesceOxsar(d, ks, ks.map((x) => x.k).join(), +turkce);
        // Tanıyıcı uzun sözü iki-üç yerə bölübsə, birləşdirib bax
        for (let n = 2; !h && n <= 3 && i + n <= deyilenler.length; n++) {
          const b = deyilenler.slice(i, i + n), uzun = [{ k: tam.join(''), n: 'ad' }, ...ks].filter((x) => x.k.length >= 5);
          if (yarimciq && i + n === deyilenler.length || b.every((x) => x.length > 2 && ADISET.has(x))) continue;
          if (uzun.length && sesceOxsar(b.join(''), uzun, 'b' + uzun.map((x) => x.k).join(), +turkce * 0.85)) { tapilan.push({ deyilen: b.join(' '), kok: ks[0].k }); break; }
        }
      }
      if (h) tapilan.push({ deyilen: d, kok: h.k });
    }
    return tapilan;
  }

  g.KOK = { kicik, acar, parcala, sade, kokler, yoxla, KOMEKCI };
})(typeof window !== 'undefined' ? window : globalThis);
