/* Səs effektləri, vibrasiya və mikrofonla qadağan söz nəzarəti */
(function (g) {
  let ctx = null, dinleyen = null; // dinleyen — hazırda mikrofonu açıq olan dinləyici
  // iPhone, iPad və Mac Safari: dinləmə bir dəfə zorla kəsilsə, sonrakılar kar açılır, Azərbaycan dili də yoxdur
  const ALMA = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Apple/.test(navigator.vendor || '') && /Safari/.test(navigator.userAgent));
  const oyat = () => { if (ALMA && dinleyen) return; sesAc(); };
  /* Səs kanalını açır və ya oyadır. Telefon onu öz-özünə yatırır (ekran sönəndə, zəng gələndə, başqa proqrama keçəndə; iPhone-da hal «interrupted» olur), bağlananı isə təzədən qurmaq lazımdır.
     Oyanma bir an çəkir, ona görə vəd qaytarır */
  const sesAc = () => { try { if (ctx && ctx.state === 'closed') ctx = null; ctx = ctx || new (g.AudioContext || g.webkitAudioContext)(); if (ctx.state !== 'running') return ctx.resume(); } catch {} return null; };
  /* Yatmış kanalı yalnız toxunuş oyadır, oyun səsləri isə çox vaxt toxunuşsuz gəlir (rəqibin gedişi). Ona görə hər toxunuşda və səhifəyə qayıdanda kanal yoxlanır: səs gah gəlib, gah itməsin */
  const oyadan = () => { if (!(ALMA && dinleyen) && (!ctx || ctx.state !== 'running')) sesAc(); };
  if (g.addEventListener) for (const ad of ['pointerdown', 'touchend', 'keydown']) g.addEventListener(ad, oyadan, { capture: true, passive: true });
  if (g.document && g.document.addEventListener) g.document.addEventListener('visibilitychange', () => { if (!g.document.hidden && ctx) oyadan(); });
  function ton(tezlik, bas, muddet, tip = 'sine', guc = 0.2) {
    if (!ctx) return;
    const o = ctx.createOscillator(), q = ctx.createGain(), t = ctx.currentTime + bas;
    o.type = tip; o.frequency.value = tezlik;
    q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(guc, t + 0.01); q.gain.exponentialRampToValueAtTime(0.0001, t + muddet);
    o.connect(q).connect(ctx.destination); o.start(t); o.stop(t + muddet + 0.02);
  }
  function kuy(muddet, guc, tezlik = 1800) { // partlayış, kart və daş səsi: sönən küy
    if (!ctx) return; const n = Math.floor(ctx.sampleRate * muddet), b = ctx.createBuffer(1, n, ctx.sampleRate), l = b.getChannelData(0); for (let i = 0; i < n; i++) l[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), q = ctx.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(tezlik, ctx.currentTime); f.frequency.exponentialRampToValueAtTime(tezlik / 15, ctx.currentTime + muddet); q.gain.value = guc; s.connect(f).connect(q).connect(ctx.destination); s.start();
  }
  const EFFEKT = {
    faul() { for (let i = 0; i < 3; i++) { ton(150, i * 0.22, 0.18, 'sawtooth', 0.45); ton(158, i * 0.22, 0.18, 'square', 0.3); } },
    tapdi() { ton(660, 0, 0.12, 'triangle', 0.3); ton(990, 0.1, 0.22, 'triangle', 0.3); },
    kec() { ton(330, 0, 0.1, 'triangle', 0.2); },
    saniye() { ton(880, 0, 0.06, 'square', 0.08); },
    bitdi() { [523, 415, 330, 262].forEach((f, i) => ton(f, i * 0.16, 0.3, 'square', 0.18)); },
    su() { ton(420, 0, 0.09, 'sine', 0.2); ton(240, 0.07, 0.22, 'sine', 0.22); },
    deydi() { kuy(0.3, 0.5); ton(120, 0, 0.25, 'square', 0.22); },
    partlayis() { kuy(0.95, 0.8); ton(90, 0, 0.5, 'sawtooth', 0.35); ton(55, 0.1, 0.7, 'square', 0.25); },
    /* Daş, kart və zər səsi telefonun balaca dinamikində də eşidilsin deyə orta tezlikdədir */
    das() { kuy(0.06, 0.55, 3000); ton(900, 0, 0.05, 'triangle', 0.3); ton(430, 0.02, 0.07, 'square', 0.14); },
    kart() { kuy(0.14, 0.55, 3600); ton(1300, 0, 0.03, 'triangle', 0.14); },
    fiska() { ton(2100, 0, 0.04, 'triangle', 0.16); ton(2500, 0.06, 0.05, 'triangle', 0.16); },
    zer() { kuy(0.5, 0.28, 2600); for (let i = 0; i < 7; i++) ton(520 + (i % 3) * 190, i * 0.07, 0.045, 'square', 0.15); ton(260, 0.55, 0.08, 'triangle', 0.3); },
    tiq() { ton(1500, 0, 0.025, 'square', 0.07); },
    qalib() { [523, 659, 784, 1047].forEach((f, i) => ton(f, i * 0.1, 0.25, 'triangle', 0.28)); }
  };

  const SR = g.SpeechRecognition || g.webkitSpeechRecognition;
  // Azərbaycan dili dəstəklənmirsə, ən yaxın dil — türkcə ilə dinlə. Apple cihazlarında birbaşa türkcədən başla
  // Hər sətir bir açılma yoludur: dil, fasiləsiz dinləmə, səs kanalını tam bağlamaq. Biri alınmasa, növbətisi yoxlanır, işləyən yol yadda qalır
  const YOLLAR = ALMA ? [['tr-TR', true, false], ['tr-TR', false, true], [navigator.language || 'en-US', false, true], ['az-AZ', false, true]] : [['az-AZ', true, false], ['tr-TR', true, false]];
  const YADDA = ALMA ? 'basa-sal-mik-a' : 'basa-sal-mik';
  let dilNo = Math.min(YOLLAR.length - 1, Math.max(0, +localStorage.getItem(YADDA) || 0)), esidib = false;
  const qeydler = []; let q0 = 0; // yoxlama pəncərəsi üçün: mikrofonda nə baş verdi
  const qeyd = (t) => { qeydler.push(`${((Date.now() - q0) / 1000).toFixed(1)} ${t}`); if (qeydler.length > 24) qeydler.shift(); if (g.SES.izle) g.SES.izle(); };
  /* Tanınan bütün mətn, hər variant ayrıca. Hissələrin nömrəsi və mətni sonradan dəyişir, ona görə həmişə hamısına baxılır */
  function oxu(results) {
    const hisse = [];
    for (const x of Array.from(results)) {
      const v = Array.from(x, (a) => a.transcript.trim()).filter(Boolean);
      if (!v.length) continue;
      const son = hisse[hisse.length - 1];
      // Android eyni cümləni uzadıb yeni hissə kimi təkrar göndərir
      if (son && g.KOK.acar(v[0]).startsWith(g.KOK.acar(son[0]))) hisse.pop();
      hisse.push(v);
    }
    return hisse.length ? Array.from({ length: Math.max(...hisse.map((v) => v.length)) }, (_, k) => hisse.map((v) => v[k] || v[0]).join(' ')) : null;
  }

  /* Apple üçün bütün oyunda bir ortaq dinləmə. iOS-un səhvi (bugs.webkit.org/show_bug.cgi?id=321436): dinləmə stop/abort ilə kəsilsə,
     sonrakılar «açıldı» deyir, amma heç nə eşitmir. Ona görə heç vaxt kəsilmir: söz dəyişəndə, faulda, pauzada və növbə bitəndə açıq qalır,
     nəticəsi sadəcə sayılmır. Özü bağlananda yenisi telefon qısa söz deyəndən 0,4 s sonra açılır, bu, mikrofonu oyadır */
  const A = { rec: null, acilir: false, no: 0, metn: [], esitdi: false, qisa: 0, kar: 0, gozle: null, nobet: null, sabit: null };
  function dedir(soz) {
    return new Promise((ok) => {
      const s = g.speechSynthesis, U = g.SpeechSynthesisUtterance; if (!s || !U) return ok();
      let bitdi = false; const son = () => { if (!bitdi) { bitdi = true; ok(); } };
      const u = A.nitq = new U(soz); u.lang = 'tr-TR'; u.volume = g.AYAR && !g.AYAR().ses ? 0 : 1; u.onend = u.onerror = son; setTimeout(son, 4000);
      qeyd('deyir: ' + soz); try { s.speak(u); } catch { son(); }
    });
  }
  const almaHal = (k) => { A.son = k; if (dinleyen) dinleyen.hal(k); };
  const almaNobet = (ms) => { clearTimeout(A.nobet); A.nobet = setTimeout(() => { if (!A.rec || !dinleyen) return; qeyd('səs gəlmir'); A.kar++; almaHal(A.kar > 1 ? 'baglaac' : 'susub'); }, ms); };
  function almaAc(soz) {
    if (A.rec || A.acilir) return;
    const no = ++A.no; A.acilir = true;
    const bas = () => { if (no !== A.no) return; A.acilir = false; if (dinleyen) almaBasla(); };
    // İcazə hələ alınmayıbsa, mikrofon toxunuşun içində açılmalıdır
    if (!soz || !localStorage.getItem(YADDA)) return bas();
    dedir(soz).then(() => setTimeout(bas, 400));
  }
  function almaKes() { A.no++; A.acilir = false; clearTimeout(A.gozle); clearTimeout(A.nobet); clearTimeout(A.sabit); const r = A.rec; A.rec = null; if (r) try { r.abort(); } catch {} }
  function almaBasla() {
    const [dil, fasilesiz, bagla] = YOLLAR[dilNo]; qeyd(`yol ${dilNo + 1}: ${dil}`);
    if (ctx) { if (bagla) { ctx.close().catch(() => {}); ctx = null; } else if (ctx.state === 'running') ctx.suspend().catch(() => {}); }
    const r = A.rec = new SR(); let acildi = 0, xeta = false;
    A.metn = []; A.esitdi = false; if (dinleyen) dinleyen.sifir();
    r.lang = dil; r.continuous = fasilesiz; r.interimResults = true; r.maxAlternatives = 5;
    clearTimeout(A.gozle); A.gozle = setTimeout(() => { if (r === A.rec) { qeyd('cavab yoxdur'); almaHal('gec'); } }, 5000);
    r.onstart = r.onaudiostart = () => { if (r !== A.rec || acildi) return; clearTimeout(A.gozle); acildi = Date.now(); qeyd('açıldı'); almaHal('dinleyir'); almaNobet(15000); };
    r.onspeechstart = () => { if (r === A.rec) qeyd('danışıq eşidildi'); };
    r.onresult = (e) => {
      if (r !== A.rec) return;
      clearTimeout(A.gozle); const m = oxu(e.results); if (!m) return;
      if (!A.esitdi) { A.esitdi = true; qeyd('söz tanındı'); }
      A.kar = A.qisa = 0; almaNobet(40000); esidib = true; localStorage.setItem(YADDA, dilNo); A.metn = m;
      const bitib = e.results[e.results.length - 1].isFinal;
      clearTimeout(A.sabit); if (dinleyen) dinleyen.esit(m, !bitib);
      if (!bitib) A.sabit = setTimeout(() => { if (r === A.rec && dinleyen) dinleyen.esit(m, false); }, 550);
    };
    r.onerror = (e) => {
      if (r !== A.rec) return;
      const x = e.error; qeyd('xəta: ' + x);
      const k = { 'service-not-allowed': 'xidmet', 'not-allowed': 'icaze', 'audio-capture': 'mikrofon', 'language-not-supported': 'dil' }[x];
      if (x === 'language-not-supported' && dilNo < YOLLAR.length - 1) dilNo++; else if (k) { xeta = true; almaHal(k); } else if (x === 'network') almaHal('internet');
    };
    r.onend = () => {
      if (r !== A.rec) return;
      clearTimeout(A.gozle); clearTimeout(A.nobet); A.rec = null; qeyd('bağlandı');
      A.qisa = !acildi || Date.now() - acildi < 1500 ? A.qisa + 1 : 0;
      if (!dinleyen || xeta) return;
      if (A.qisa > 3) { A.qisa = 0; return almaHal('gec'); }
      almaAc('Davam');
    };
    try { r.start(); } catch { A.rec = null; almaHal('icaze'); }
  }
  function almaDinleyici(esit, veziyyet) {
    let kesik = [];
    const ozum = {
      hal: veziyyet, sifir() { kesik = []; }, esit(m, yarimciq) { esit(m, kesik, !YOLLAR[dilNo][0].startsWith('az'), yarimciq); },
      basla(soz = 'Davam') {
        if (!SR) return veziyyet('yoxdur');
        if (dinleyen !== ozum) { dinleyen = ozum; if (!A.rec) q0 = Date.now(); kesik = A.metn; }
        if (!A.rec) return almaAc(soz);
        veziyyet('dinleyir'); if (!A.esitdi) almaNobet(15000);
      },
      dayan() { if (dinleyen !== ozum) return; dinleyen = null; clearTimeout(A.nobet); clearTimeout(A.sabit); },
      /* Yalnız istifadəçi toxunanda: dinləmə açılmayıbsa, növbəti yolu yoxla; icazə istənirsə, birbaşa toxunuşun içində aç */
      yenile(basqa) { almaKes(); dinleyen = ozum; if (basqa || A.son === 'gec') dilNo = (dilNo + 1) % YOLLAR.length; almaAc(A.son === 'icaze' ? '' : 'Davam'); },
      kes() { kesik = A.metn; }
    };
    return ozum;
  }

  /* Dinləyici: `esit(variantlar, kohne, turkce)` — tanınan mətnin bütün variantları və kart açılanda artıq deyilmiş mətn;
     `veziyyet(kod)` — mikrofonun halı */
  function dinleyici(esit, veziyyet) {
    if (ALMA) return almaDinleyici(esit, veziyyet);
    let rec = null, istenir = false, metn = [], kesik = [], qisa = 0, basladi = 0, gozle = null, sabit = null;
    let nobet = null, bos = 0, sakit = false, acNo = 0, bitme = Promise.resolve(); // bos — dalbadal neçə dinləmə heç nə eşitməyib
    const at = () => {
      clearTimeout(gozle); clearTimeout(sabit); clearTimeout(nobet); const r = rec; rec = null; acNo++; if (!r) return;
      bitme = new Promise((ok) => { r.onend = ok; setTimeout(ok, 600); }); // növbəti dinləmə əvvəlki tam bağlanandan sonra açılsın
      try { r.abort(); } catch {}
    };
    /* Təzə dinləmə aç: Android bəzən xəta vermədən susur. Hər yeni sözdə, ifadə bitəndə və uzun sükutda təzələnir */
    function tezele(sebeb, sus = false) {
      if (!istenir) return;
      qeyd(sebeb); at(); sakit = sus; const no = acNo;
      bitme.then(() => {
        if (istenir && !rec && no === acNo) { basladi = 0; ac(); }
      });
    }
    function ac() {
      const [dil, fasilesiz] = YOLLAR[dilNo]; qeyd(`yol ${dilNo + 1}: ${dil}`);
      const r = rec = new SR();
      // Brauzer nə açır, nə də xəta verirsə, istifadəçi bunu görsün və toxunub yenidən açsın
      clearTimeout(gozle); gozle = setTimeout(() => { if (r !== rec || !istenir) return; qeyd('cavab yoxdur'); if (esidib && bos < 3) { bos++; tezele('yenidən açılır'); } else veziyyet('gec'); }, esidib ? 2500 : 5000);
      const nobetci = (vaxt, sus) => { clearTimeout(nobet); nobet = setTimeout(() => { if (r !== rec || !istenir) return; if (!sus) bos++; tezele(sus ? 'ifadə bitdi' : 'səs gəlmir', sus); }, vaxt); };
      r.lang = dil; r.continuous = fasilesiz; r.interimResults = true; r.maxAlternatives = 5;
      metn = []; kesik = [];
      r.onstart = r.onaudiostart = () => { if (r !== rec) return; clearTimeout(gozle); if (basladi) return; basladi = Date.now(); qeyd('açıldı'); nobetci(Math.min(14000, 9000 + bos * 2000), false); if (!sakit) veziyyet(bos > 2 ? 'susub' : 'dinleyir'); sakit = false; };
      r.onresult = (e) => {
        if (r !== rec) return;
        clearTimeout(gozle);
        const yeni = oxu(e.results); if (!yeni) return;
        const sonuncu = e.results[e.results.length - 1].isFinal; bos = 0; nobetci(sonuncu ? 1500 : 5000, true);
        if (!esidib) { esidib = true; qeyd('söz tanındı'); localStorage.setItem(YADDA, dilNo); }
        metn = yeni;
        // Son söz hələ deyilə bilər: oxşarlıqla müqayisəni danışıq bir az dayananda bütün mətnə tətbiq et
        const turkce = !dil.startsWith('az'), bitib = sonuncu;
        clearTimeout(sabit); esit(metn, kesik, turkce, !bitib);
        if (turkce && !bitib) sabit = setTimeout(() => { if (r === rec) esit(metn, kesik, turkce, false); }, 550);
      };
      r.onerror = (e) => {
        if (r !== rec) return;
        clearTimeout(gozle);
        const x = e.error; qeyd('xəta: ' + x);
        if ((x === 'language-not-supported' || x === 'service-not-allowed') && dilNo < YOLLAR.length - 1) dilNo++; // onend yeni dillə açacaq
        else if (x === 'not-allowed' || x === 'service-not-allowed') { istenir = false; veziyyet('icaze'); }
        else if (x === 'language-not-supported') { istenir = false; veziyyet('dil'); }
        else if (x === 'audio-capture') { istenir = false; veziyyet('mikrofon'); }
        else if (x === 'network') veziyyet('internet');
      };
      // Brauzer dinləməni özü kəsir — dərhal davam etdir, yalnız dalbadal alınmayanda aranı aç
      r.onend = () => {
        if (r !== rec) return;
        clearTimeout(gozle); clearTimeout(nobet); rec = null; qeyd('bağlandı');
        if (!istenir) return;
        qisa = !basladi || Date.now() - basladi < 700 ? qisa + 1 : 0; basladi = 0;
        setTimeout(() => { if (istenir && !rec) ac(); }, qisa > 2 ? Math.min(4000, qisa * 500) : 60);
      };
      try { r.start(); } catch { rec = null; veziyyet('icaze'); }
    }
    const ozum = {
      basla() { if (!SR) return veziyyet('yoxdur'); istenir = true; dinleyen = ozum; bos = 0; sakit = false; q0 = Date.now(); if (!rec) { basladi = 0; ac(); } },
      dayan() { istenir = false; if (dinleyen === ozum) dinleyen = null; at(); },
      /* İstifadəçi toxunub yenidən açır; indiyədək heç söz tanımayıbsa, növbəti yolu yoxla */
      yenile() {
        at(); if (!esidib) dilNo = (dilNo + 1) % YOLLAR.length; ozum.basla();
      },
      /* Yeni kart: indiyə qədər deyilənlər artıq sayılmır */
      kes() { kesik = metn; if (rec && metn.length) tezele('yeni söz'); }
    };
    return ozum;
  }

  /* Hansı söz ekranda olanda mikrofon nə yazdı: yoxlama pəncərəsində göstərilir, yalnız bu telefonda qalır */
  const eslik = new Map();
  const yazildi = (soz, metn) => { eslik.delete(soz); eslik.set(soz, metn.slice(-70)); if (eslik.size > 12) eslik.delete(eslik.keys().next().value); };

  g.SES = {
    yazildi, yazilanlar: () => [...eslik].map(([a, b]) => `${a} → ${b}`),
    kontekst() { sesAc(); return ctx; }, oyat, dinleyici, varmi: !!SR, ALMA, qeydler, yol: () => `${dilNo + 1}/${YOLLAR.length}`,
    cal(ad) { if (g.AYAR && !g.AYAR().ses) return;
      if (ALMA && dinleyen && !['faul', 'bitdi', 'qalib'].includes(ad)) return; // dinləyəndə xırda siqnallar lazım deyil
      const p = sesAc(), cal_ = () => { try { EFFEKT[ad](); } catch {} }, t = Date.now(); if (!ctx) return; if (ctx.state === 'running') return cal_();
      if (p && p.then) p.then(() => { if (ctx && ctx.state === 'running' && Date.now() - t < 700) cal_(); }, () => {}); // kanal yatmışdı: oyanan kimi çalınır, gec oyananda köhnə səslər yığılıb birdən çalınmır
    },
    titre(n) { if (g.AYAR && !g.AYAR().vib) return; try { navigator.vibrate && navigator.vibrate(n); } catch {} }
  };
})(window);
