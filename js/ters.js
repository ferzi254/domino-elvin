/* «Tərs səs» mini oyunu: mikrofondan qısa cümlə yazmaq, tərsinə çevirmək, kiçildib otağa göndərmək və çalmaq */
(function (g) {
  const TEZLIK = 16000, MAX = 6; // saniyədə nümunə, ən uzun yazı (saniyə)
  /* IMA ADPCM: hər nümunə 4 bit, yəni saniyəsi 8 KB. Bütün telefonlarda eyni açılır, brauzerin səs formatından asılı deyil */
  const ADDIM = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
  const IND = [-1, -1, -1, -1, 2, 4, 6, 8];
  function ac1(s, k) { // bir 4 bitlik kodu aç, vəziyyəti irəli apar
    const a = ADDIM[s.i]; let f = a >> 3; if (k & 4) f += a; if (k & 2) f += a >> 1; if (k & 1) f += a >> 2;
    s.v = Math.max(-32768, Math.min(32767, s.v + (k & 8 ? -f : f))); s.i = Math.max(0, Math.min(88, s.i + IND[k & 7])); return s.v;
  }
  function kicilt(pcm) {
    const s = { v: 0, i: 0 }, y = new Uint8Array(Math.ceil(pcm.length / 2));
    for (let n = 0; n < pcm.length; n++) {
      const a = ADDIM[s.i]; let f = Math.round(pcm[n] * 32767) - s.v, k = 0; if (f < 0) { k = 8; f = -f; }
      if (f >= a) { k |= 4; f -= a; } if (f >= a >> 1) { k |= 2; f -= a >> 1; } if (f >= a >> 2) k |= 1;
      ac1(s, k); y[n >> 1] |= n & 1 ? k << 4 : k;
    }
    return y;
  }
  function boyut(y) { const s = { v: 0, i: 0 }, p = new Float32Array(y.length * 2); for (let n = 0; n < p.length; n++) p[n] = ac1(s, n & 1 ? y[n >> 1] >> 4 : y[n >> 1] & 15) / 32768; return p; }
  const b64 = (y) => { let s = ''; for (let i = 0; i < y.length; i += 4096) s += String.fromCharCode(...y.subarray(i, i + 4096)); return btoa(s); };
  const b64ac = (t) => Uint8Array.from(atob(t), (x) => x.charCodeAt(0));
  const cevir = (p) => Float32Array.from(p).reverse();

  /* Səsi 16 kHz-ə endir, əvvəl və axırdakı sükutu at, səsi gücləndir */
  function duzelt(kanal, tezlik) {
    const nis = tezlik / TEZLIK, n = Math.floor(kanal.length / nis), p = new Float32Array(n);
    for (let i = 0; i < n; i++) { const a = Math.floor(i * nis), b = Math.max(a + 1, Math.floor((i + 1) * nis)); let c = 0; for (let j = a; j < b; j++) c += kanal[j]; p[i] = c / (b - a); }
    const h = TEZLIK / 50, guc = []; for (let i = 0; i + h <= n; i += h) { let c = 0; for (let j = i; j < i + h; j++) c += p[j] * p[j]; guc.push(Math.sqrt(c / h)); }
    const zirve = Math.max(0, ...guc); if (zirve < 0.004) return null; // heç nə deyilməyib
    const hed = Math.max(0.003, zirve * 0.06), a = guc.findIndex((x) => x > hed), b = guc.length - 1 - [...guc].reverse().findIndex((x) => x > hed);
    const q = p.slice(Math.max(0, (a - 5) * h), Math.min(n, (b + 6) * h)); let en = 0; for (const x of q) en = Math.max(en, Math.abs(x));
    return q.map((x) => x * Math.min(8, 0.9 / (en || 1)));
  }

  /* Mikrofon: `yaz` toxunuşun içində çağırılmalıdır. `dayan` yazını bitirir, `soz` hazır səsi verir (səs yoxdursa, null) */
  let yazan = null;
  async function yaz(ctx, kecen) {
    if (yazan) yazan.legv();
    if (!g.MediaRecorder || !navigator.mediaDevices) throw Object.assign(new Error('yoxdur'), { name: 'NotSupportedError' });
    let legv = false; const oz = yazan = { legv() { legv = true; }, dayan() {} };
    const suret = g.CANLI && g.CANLI.axinVer(), axin = suret ? suret.axin : await navigator.mediaDevices.getUserMedia({ audio: true }), bagla = () => { if (suret) suret.son(); axin.getTracks().forEach((x) => x.stop()); if (yazan === oz) yazan = null; };
    if (legv) { bagla(); throw Object.assign(new Error('legv'), { name: 'AbortError' }); }
    const r = new MediaRecorder(axin), hisse = [], bas = Date.now(); let t = 0;
    r.ondataavailable = (e) => { if (e.data.size) hisse.push(e.data); };
    oz.dayan = () => { if (r.state !== 'inactive') r.stop(); };
    oz.legv = () => { legv = true; oz.dayan(); };
    oz.soz = new Promise((ok, yox) => {
      r.onerror = () => { clearInterval(t); bagla(); yox(new Error('yazılmadı')); };
      r.onstop = async () => {
        clearInterval(t); bagla(); if (legv) return ok(null);
        try { const b = await ctx.decodeAudioData(await new Blob(hisse, { type: r.mimeType }).arrayBuffer()); ok(duzelt(b.getChannelData(0), b.sampleRate)); } catch (e) { yox(e); }
      };
    });
    r.start(); kecen(0); t = setInterval(() => { const s = (Date.now() - bas) / 1000; kecen(s); if (s >= MAX) oz.dayan(); }, 100);
    return oz;
  }

  let calan = null;
  function cal(ctx, pcm, suret = 1) {
    if (calan) try { calan.stop(); } catch {}
    const b = ctx.createBuffer(1, pcm.length * 2, TEZLIK * 2), k = b.getChannelData(0); // köhnə Safari aşağı tezliyi qəbul etmir, ona görə iki dəfə sıxlaşdırılır
    for (let i = 0; i < pcm.length; i++) { k[i * 2] = pcm[i]; k[i * 2 + 1] = (pcm[i] + (pcm[i + 1] || 0)) / 2; }
    const s = calan = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = suret; s.connect(ctx.destination); s.start();
    return new Promise((ok) => { s.onended = ok; });
  }

  const CUMLE = `Pişik mənim corabımı oğurlayıb
Dolma soyudu, siz hələ gəlirsiniz
Nənəm TikTok-da məşhur oldu
Kim mənim kababımı yedi
Qonşunun xoruzu yenə yatmayıb
Bu gün hava lap keflidir
Mən pəhrizə sabah başlayacağam
Samovar bizim ailənin üzvüdür
Balıq da su içmək istəyir
Dayım yenə yeni maşın alıb
Çay iç, sonra danışarıq
Eşşək eşşəyə dedi ki, uzunqulaq
Toyda ən çox mən oynadım
Yastığım məndən inciyib
Limonu görəndə üzüm turşuyur
Müəllim, it dəftərimi yedi
Bizim lift yenə xarab olub
Plovun qazmağı mənimdir
Telefonum suya düşdü, üzə bilmədi
Bakıda külək papağımı apardı
Qutab isti-isti yeyilər
Ay balam, bir az yavaş sür
Soyuducuda işıq kimə lazımdır
Dovşan kökü sevmir, mən bilirəm
Dişim ağrıyır, amma halva yeyirəm
Paxlava mənə göz vurdu
Bibim mənə yenə kitab bağışladı
Tısbağa bu gün tələsir
Kartof çimərliyə getmək istəyir
Oğlum, papağını qoy başına
Dəvə yağışda çətir axtarır
Bir manatın var, borc ver
Hamı yatıb, soyuducu oyaqdır
Qarpız ağır idi, çanta cırıldı
Siçan pişiyi şahmatda uddu
Mənim gülüşüm qapı kimi cırıldayır
Ayranı kim çalxaladı
Bazarda pomidor mənə güldü
Səhər tezdən kim zəng edir
Fil balaca velosiped sürür
Üç dənə yumurta, bir dənə tava
Kələm geyinib soyuna bilmir
Mən yatmamışam, gözümü dincəldirəm
Bu çorbada milçək üzür
Göbələk yağışı çox sevir
Ördək suya girəndə papağını çıxarır
Xalam telefonu tərs tutub
Ay işığında kartof soyurdum
Bozbaş bişənə qədər səbir et
İtim məndən ağıllıdır
Banan sürüşdü, mən ayaqdayam
Dondurma əridi, ürəyim də əridi
Qayınana gəlir, evi yığışdır
Göydən üç alma düşdü
Çətir açıldı, yağış kəsdi
Mən uduzmamışam, sadəcə yorulmuşam
Şəkər çayı görüb əridi
Bu gün işə corabsız getdim
Alma ağacdan düşüb yatır
Zurna çalan yuxuya gedib`.split('\n');

  const xeta = (x) => (x.name === 'NotAllowedError' ? 'Mikrofona icazə verilməyib. Brauzerin ayarlarında icazə verin.' : x.name === 'NotFoundError' ? 'Mikrofon tapılmadı.' : x.name === 'NotSupportedError' ? 'Bu brauzer səs yaza bilmir.' : 'Səs yazılmadı. Bir də yoxlayın.');
  /* Bir telefonda, otaqsız: biri cümlə deyir, telefon onu tərsinə səsləndirir, qalanlar əslini tapır */
  function tek({ O, h, SES, bildir, tapildi, cixdi }) {
    let hal = 'yaz', cumle = '', duz = null, trs = null, y = null, no = 0, tap = 0, cem = 0, var_ = false; const basqa = () => { const k = cumle; while (cumle === k) cumle = CUMLE[Math.floor(Math.random() * CUMLE.length)]; };
    const d = (v, ad, sinif = 'ikinci') => `<button class="d ${sinif}" data-act="ters-et" data-v="${v}">${ad}</button>`, link = (v, ad) => `<button class="link" data-act="ters-et" data-v="${v}">${ad}</button>`;
    function ciz() {
      const ic = hal === 'hazir' ? `<h1>Hazırdır</h1><p class="qayda">Yoxla, sonra telefonu ortaya qoy.</p><div class="ikili">${d('duz', 'Düz dinlə')}${d('ters', 'Tərs dinlə')}</div>${d('ver', 'Hamıya səsləndir', 'esas')}${link('yeniden', 'Yenidən yaz')}`
        : hal === 'tap' ? `<h1>Nə dedi?</h1><div class="tdinle">${d('ters', 'Tərs səsi dinlə', 'esas')}${d('yavas', 'Yavaş')}</div><p class="qayda">Tapan əslini ucadan desin.</p><div class="ikili">${d('tapdi', 'Tapdılar')}${d('yox', 'Tapan olmadı')}</div>`
        : hal === 'son' ? `<p>${cem} cümlədən ${tap} tapılıb</p><h1>${var_ ? 'Düz tapdınız!' : 'Tapan olmadı'}</h1><div class="ikili">${d('duz', 'Əslini dinlə')}${d('ters', 'Tərsini dinlə')}</div>${d('yeni', 'Növbəti cümlə', 'esas')}`
        : `<h1>Bir cümlə de</h1><p class="tcumle">${h(cumle)}</p>${hal === 'yaz' ? link('basqa', 'Başqa cümlə') : ''}<p class="qayda">Telefonu bir nəfər götürsün. Bunu və ya öz cümləsini desin, ən çox ${MAX} saniyə. Qalanlar eşitməsin.</p><button class="d ${hal === 'yaz' ? 'esas' : 'faul'}" data-act="ters-et" data-v="yaz" ${hal === 'acilir' ? 'disabled' : ''}>${hal === 'yazir' ? 'Dayandır <span id="tsan">0.0 s</span>' : hal === 'acilir' ? 'Mikrofon açılır…' : 'Danışmağa başla'}</button>`;
      O.innerHTML = `<div class="ters">${ic}${link('cix', 'Oyundan çıx')}</div>`;
    }
    const cl = (p, s) => { const c = SES.kontekst(); if (p && c) cal(c, p, s); };
    async function basla() {
      if (hal === 'yazir') return y && y.dayan(); if (hal !== 'yaz') return; const oz = ++no; hal = 'acilir'; ciz();
      try {
        y = await yaz(SES.kontekst(), (s) => { if (oz !== no) return; if (hal === 'acilir') { hal = 'yazir'; ciz(); } const e = O.querySelector('#tsan'); if (e) e.textContent = `${Math.min(MAX, s).toFixed(1)} s`; });
        const p = await y.soz; if (oz !== no) return; if (p) { duz = p; trs = cevir(p); hal = 'hazir'; } else { hal = 'yaz'; bildir('Səs eşidilmədi. Mikrofona yaxın danışın.'); }
      } catch (x) { if (oz !== no) return; hal = 'yaz'; bildir(xeta(x)); }
      ciz();
    }
    const bitdi = (t) => { if (hal !== 'tap') return; cem++; var_ = t; if (t) { tap++; tapildi(); } hal = 'son'; ciz(); cl(duz); }, yeni = () => { duz = trs = null; hal = 'yaz'; basqa(); ciz(); };
    const ET = { yaz: basla, basqa: () => { basqa(); ciz(); }, duz: () => cl(duz), ters: () => cl(trs), yavas: () => cl(trs, 0.7), ver: () => { hal = 'tap'; ciz(); cl(trs); }, yeniden: () => { hal = 'yaz'; ciz(); }, tapdi: () => bitdi(true), yox: () => bitdi(false), yeni, cix: () => { no++; if (yazan) yazan.legv(); if (calan) try { calan.stop(); } catch {} cixdi(); } };
    yeni(); return (v) => { if (Object.hasOwn(ET, v)) ET[v](); };
  }

  g.TERS = { xeta, tek, MAX, TEZLIK, CUMLE, kicilt, boyut, b64, b64ac, cevir, duzelt, yaz, cal, legv: () => yazan && yazan.legv() };
})(typeof window !== 'undefined' ? window : globalThis);
