(function () {
  'use strict';
  const VERSIYA = 17; // sw.js-dəki AD ilə birlikdə artır
  const { KATEQORIYALAR, SINEMA } = window.SOZLER, KART = window.SOZLER.KARTLAR.map((t) => ({ t })), K = window.KOK, SES = window.SES, PR = window.PROFIL, RY = window.REYTINQ;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tesaduf = (n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
  const kimlik = () => Date.now().toString(36) + tesaduf(1e6).toString(36);

  /* ---------- Yaddaş ---------- */
  const ACAR = 'basa-sal-1';
  const ILKIN = {
    rejim: 'soz', sozler: [], islenen: [], oyuncular: [], bolgu: 'tek', komandalar: [], novbe: { e: '', g: '' }, elave: { dogru: [], cesaret: [] },
    vaxt: { soz: 60, sinema: 90, cesaret: 60 }, menbe: { oz: true, oxsar: true, baza: true }, kateq: KATEQORIYALAR.map((k) => k.id),
    seviyye: 'sade', sinemaOz: false, mikrofon: true, mikYeni: false, ifadeYeni: false, ozYeni: false, veren: { soz: 'proqram', sinema: 'proqram', cesaret: 'proqram' }, verilen: [], ses: true, vib: true, cerime: 'minus', ayar: {}, teklif: true, dil: 'aze',
    carx: { say: 8, elave: [] }
  };
  // Üz icon.svg-nin özüdür, göz bəbəkləri style.css-də sola-sağa baxır
  /* Oyunun adı: hər hərf ayrıca əyilir və növbə ilə hoppanır. Ekran oxuyan adı bütöv oxuyur */
  const MARKA = window.MARKA || null, PAD = MARKA ? MARKA.ad : 'Vurma başa sal'; // «Domino Elvin» qovluğunda proqramın adı və üzü başqadır (js/marka.js)
  const OYUNADI = `<h1 class="oyunadi" aria-label="${PAD}">${(MARKA ? MARKA.setir : ['Vurma', 'başa sal']).map((s, i) => `<span class="adsetir" aria-hidden="true">${[...s].map((x, j) => (x === ' ' ? ' ' : `<b style="--n:${i * 5 + j}">${x}</b>`)).join('')}</span>`).join(' ')}</h1>`;
  /* Üzə basanda acıqlı baxır, dalbadal vuranda özündən gedir, sonra ayılır. Hallar (acig, bayil, ayil) style.css-dədir */
  const LOQO = MARKA ? `<span class="loqo dloqo" aria-hidden="true">${window.OYUNLAR.hamisi.domino.sekil}</span>` : `<button class="loqo" data-act="loqo" aria-label="Üz: toxunanda acıqlanır"><svg aria-hidden="true" viewBox="0 0 512 512"><g class="uz"><path class="govde" d="M168 108h176a66 66 0 0 1 66 66v122a66 66 0 0 1-66 66h-78l-72 62c-7 6-17 1-17-8v-54h-9a66 66 0 0 1-66-66V174a66 66 0 0 1 66-66z"/>
    <ellipse cx="200" cy="186" rx="35" ry="41" fill="#fff"/><ellipse cx="312" cy="186" rx="35" ry="41" fill="#fff"/><g class="bebek"><circle cx="214" cy="192" r="19" fill="#10292c"/><circle cx="326" cy="192" r="19" fill="#10292c"/></g>
    <g class="qapaq"><path d="M158 140h84v46h-84zM270 140h84v46h-84z"/></g><path class="xgoz" d="M181 166l38 40M219 166l-38 40M293 166l38 40M331 166l-38 40"/><path class="qas" d="M156 132l84 40M356 132l-84 40"/>
    <g class="xagiz" fill="#d81f2a"><rect x="188" y="277" width="136" height="32" rx="8" transform="rotate(32 256 293)"/><rect x="188" y="277" width="136" height="32" rx="8" transform="rotate(-32 256 293)"/></g>
    <g class="dis"><rect x="188" y="264" width="136" height="54" rx="18" fill="#fff" stroke="#10292c" stroke-width="10"/><path d="M222 266v50M256 266v50M290 266v50M190 291h132" stroke="#10292c" stroke-width="6"/></g>
    <g class="dil"><ellipse cx="256" cy="286" rx="34" ry="24" fill="#7a1420"/><path d="M252 288h42v44a21 21 0 0 1-42 0z" fill="#ff8fa3" stroke="#10292c" stroke-width="6"/></g></g>
    <g class="ulduzlar"><g>${[0, 120, 240].map((a) => `<path transform="rotate(${a}) translate(120 0) scale(1 2.4)" d="M0-24L7-7 24 0 7 7 0 24-7 7-24 0-7-7z"/>`).join('')}</g></g></svg></button>`;
  const uz = { say: 0, son: 0, t: 0 }, BAYILMA = 5; // neçə dalbadal vuruşdan sonra özündən gedir
  function uzVur(b) {
    const indi = Date.now(), hal = (x) => { b.classList.remove('acig', 'bayil', 'ayil', 'silkin'); if (x) b.classList.add(x); }; if (b.classList.contains('bayil')) return; // özündə deyil
    uz.say = indi - uz.son < 900 ? uz.say + 1 : 1; uz.son = indi; clearTimeout(uz.t); SES.oyat();
    if (uz.say >= BAYILMA) { uz.say = 0; hal('bayil'); SES.cal('bitdi'); SES.titre([80, 60, 220]); uz.t = setTimeout(() => { hal('ayil'); uz.t = setTimeout(() => hal(''), 1300); }, 3800); return; }
    hal('acig'); b.style.setProperty('--q', uz.say); void b.offsetWidth; b.classList.add('silkin'); SES.cal('deydi'); SES.titre(30); uz.t = setTimeout(() => hal(''), 1900);
  }
  let S = structuredClone(ILKIN);
  try {
    const o = JSON.parse(localStorage.getItem(ACAR) || '{}');
    for (const k in ILKIN) if (k in o) S[k] = (ILKIN[k] && typeof ILKIN[k] === 'object' && !Array.isArray(ILKIN[k])) ? { ...ILKIN[k], ...o[k] } : o[k];
  } catch {}
  // Əvvəlki versiyada mikrofon ilkin söndürülü idi: bir dəfə yandır, sonra istifadəçinin seçimi qalır
  if (!S.mikYeni) { S.mikrofon = true; S.mikYeni = true; }
  // Söz birləşmələri mövzusu sonradan əlavə olunub: əvvəlki seçimi olan telefonlarda bir dəfə yandır
  if (!S.ifadeYeni) { if (!S.kateq.includes('ifade')) S.kateq = ['ifade', ...S.kateq]; S.ifadeYeni = true; }
  // Öz sözləri əvvəl mənbə açarı idi, indi ayrıca seçimdir
  if (!S.ozYeni) { if (S.menbe.oz && !S.menbe.baza) S.veren.soz = 'oz'; S.menbe.oxsar = false; S.ozYeni = true; }
  if (!SES.varmi) S.mikrofon = false;
  let islenen = new Set(S.islenen);
  const yaz = () => { S.islenen = [...islenen]; try { localStorage.setItem(ACAR, JSON.stringify(S)); } catch { bildir('Yaddaş doludur, dəyişiklik saxlanmadı.'); } };
  /* Səs, vibrasiya və faul cəzası hər oyunda ayrıca saxlanır (S.ayar). Oyunda dəyişdirilməyibsə, köhnə ümumi seçim keçərlidir */
  const ayar = (id, k) => { const a = S.ayar[id]; return a && k in a ? a[k] : S[k]; }, ayarQoy = (id, k, v) => { S.ayar[id] = { ...S.ayar[id], [k]: v }; yaz(); };
  const cariOyun = () => G ? S.rejim : OTAQ.icinde() && (gorunus === 'otaq' || document.body.classList.contains('oyunda')) ? OTAQ.cari() || S.rejim : gorunus === 'oyna' ? oynaId : gorunus === 'oyun' ? '' : S.rejim;
  window.AYAR = () => { const id = cariOyun(); return { ses: ayar(id, 'ses'), vib: ayar(id, 'vib') }; };

  let gorunus = 'oyun', oynaId = 'domino', axtaris = '', bildirT;
  function bildir(t) { const b = $('#bildiris'); b.textContent = t; b.classList.add('ac'); clearTimeout(bildirT); bildirT = setTimeout(() => b.classList.remove('ac'), 2800); }

  /* ---------- Pəncərə ---------- */
  const P = $('#pencere');
  function pencere(html, sinif = '') { P.className = sinif; P.innerHTML = html; if (!P.open) P.showModal(); }
  const bagla = () => P.open && P.close();
  function sor(metn, duyme) {
    return new Promise((ok) => {
      pencere(`<h2>${h(metn)}</h2><div class="sira"><button class="d ikinci" data-c="0">Ləğv et</button><button class="d qirmizi" data-c="1">${h(duyme)}</button></div>`);
      const bitir = (v) => { P.onclick = P.oncancel = null; bagla(); ok(v); };
      P.onclick = (e) => { const b = e.target.closest('[data-c]'); if (b) { e.stopPropagation(); bitir(b.dataset.c === '1'); } };
      P.oncancel = () => bitir(false);
    });
  }

  /* ---------- Sözlər ---------- */
  const A = K.acar;
  function sozElave(siyahi) {
    const var_ = new Set(S.sozler.map((w) => A(w.t))); let n = 0;
    for (let t of siyahi) { t = t.replace(/\s+/g, ' ').trim(); const a = A(t); if (!a || var_.has(a)) continue; var_.add(a); S.sozler.push({ t }); n++; }
    yaz(); return n;
  }
  const kokSet = (t) => new Set(K.kokler(t).map((x) => x.k));
  const KAT_KOK = KATEQORIYALAR.map((k) => ({ id: k.id, tam: new Set(k.sozler.map(A)), kok: new Set(k.ifade ? [] : k.sozler.flatMap((s) => [...kokSet(s)])) }));
  /* Sözün mövzusu: əvvəl tam uyğunluq, sonra kök */
  function movzu(t) {
    const a = A(t), x = KAT_KOK.filter((k) => k.tam.has(a));
    if (x.length) return x.map((k) => k.id);
    const ks = [...kokSet(t)];
    const y = KAT_KOK.filter((k) => ks.some((q) => k.kok.has(q))).map((k) => k.id);
    return K.parcala(t).length > 1 ? ['ifade', ...y] : y; // istifadəçinin öz birləşməsinə birləşmələr də təklif olunur
  }
  function oxsarlar(menbe = S.sozler.map((w) => w.t)) {
    const say = {};
    menbe.forEach((t) => movzu(t).forEach((id) => { say[id] = (say[id] || 0) + 1; }));
    const oz = new Set(S.sozler.map((w) => A(w.t)));
    return Object.keys(say).sort((a, b) => say[b] - say[a]).map((id) => { const k = KATEQORIYALAR.find((q) => q.id === id); return { ad: k.ad, sozler: k.sozler.filter((s) => !oz.has(A(s))) }; });
  }
  const seviyyeTap = (w) => { if (w.sv) return w.sv; const p = K.parcala(w.t); return p.length >= 3 ? 'cetin' : p.length === 2 || /m[aə][qk]$/.test(p[0] || '') ? 'orta' : 'sade'; };

  /* «Öz sözlərim»: istifadəçinin sonradan əlavə etdikləri və kartlardan oxunanlar bir bazada (təkrarsız) */
  function ozSozler() {
    const g = new Set(); return [...S.sozler, ...KART].filter((w) => { const a = A(w.t); return a && !g.has(a) && g.add(a); });
  }
  const ozSay = () => ozSozler().length;
  /* Oyuna düşə bilən bütün sözlər (təkrarsız) */
  function verilenler() {
    novbeDuzelt();
    const { e, g } = S.novbe, x = oyuncu(e), l = S.verilen.filter((v) => !v.kim || v.kim === e || (komandada() ? !x || (oyuncu(v.kim) || {}).k !== x.k : v.kim !== g)), b = l.filter((v) => v.kim !== e);
    return (b.length ? b : l).map((v) => ({ a: A(v.t), t: v.t, v })); // öz yazdığı söz yalnız başqası qalmayanda
  }
  function hovuz(hamisi) {
    if (S.rejim !== 'cesaret' && ozVerir()) return hamisi ? S.verilen : verilenler();
    const x = new Map(), qoy = (t, kok) => { const a = A(t); if (a && !x.has(a)) x.set(a, { t, kok }); };
    if (S.rejim !== 'cesaret' && S.veren[S.rejim] === 'oz') {
      ozSozler().forEach((w) => qoy(w.t, w.k));
      if (S.rejim === 'soz' && S.menbe.oxsar) oxsarlar().forEach((k) => k.sozler.forEach((t) => qoy(t)));
    } else if (S.rejim === 'sinema') {
      if (S.sinemaOz) ozSozler().forEach((w) => { if (S.seviyye === 'qarisiq' || seviyyeTap(w) === S.seviyye) qoy(w.t); });
      (S.seviyye === 'qarisiq' ? ['sade', 'orta', 'cetin'] : [S.seviyye]).forEach((k) => SINEMA[k].forEach((t) => qoy(t)));
    } else {
      KATEQORIYALAR.forEach((k) => S.kateq.includes(k.id) && k.sozler.forEach((t) => qoy(t)));
    }
    return [...x].filter(([a]) => hamisi || !islenen.has(a)).map(([a, v]) => ({ a, ...v }));
  }
  const cesaretHovuz = (nov, hamisi) => [...new Set([...S.elave[nov], ...window.CESARET[nov]])].map((t) => ({ t, a: nov + ':' + A(t) })).filter((x) => hamisi || !islenen.has(x.a));

  /* ---------- Oyunçular ---------- */
  const oyuncu = (id) => S.oyuncular.find((o) => o.id === id);
  const komandada = () => S.bolgu === 'komanda' && S.rejim !== 'cesaret'; // çarx oyununda komanda yoxdur
  const komanda = (id) => S.komandalar.find((k) => k.id === id);
  const uzvler = (id) => S.oyuncular.filter((o) => o.k === id);
  function komandaDuzelt() {
    while (S.komandalar.length < 2) S.komandalar.push({ id: kimlik(), ad: `${S.komandalar.length + 1}-ci komanda`, xal: 0, son: '' });
    // Komandası olmayan oyunçu ən az adamlı komandaya düşür
    S.oyuncular.forEach((o) => { if (!komanda(o.k)) o.k = [...S.komandalar].sort((a, b) => uzvler(a.id).length - uzvler(b.id).length)[0].id; });
  }
  function qarisdir() {
    komandaDuzelt(); const l = [...S.oyuncular];
    for (let i = l.length - 1; i > 0; i--) { const j = tesaduf(i + 1); [l[i], l[j]] = [l[j], l[i]]; }
    l.forEach((o, i) => { o.k = S.komandalar[i % S.komandalar.length].id; });
  }
  function novbeDuzelt() {
    const o = S.oyuncular, n = S.novbe;
    if (komandada()) komandaDuzelt();
    if (!oyuncu(n.e)) n.e = o[0] ? o[0].id : '';
    if (n.g && (!oyuncu(n.g) || n.g === n.e)) n.g = '';
    if (!n.g && o.length > 1) n.g = o[(o.findIndex((x) => x.id === n.e) + 1) % o.length].id;
  }
  function novbeti() {
    const o = S.oyuncular; if (!o.length) return;
    let e;
    if (komandada()) {
      // Növbə komandadan-komandaya keçir, komandanın içində də hamı sıra ilə izah edir
      komandaDuzelt();
      const ks = S.komandalar, indi = oyuncu(S.novbe.e), ki = indi ? ks.findIndex((k) => k.id === indi.k) : -1;
      if (ki >= 0) ks[ki].son = indi.id;
      for (let a = 1; a <= ks.length && !e; a++) {
        const k = ks[(ki + a + ks.length) % ks.length], u = uzvler(k.id);
        if (u.length) e = u[(u.findIndex((x) => x.id === k.son) + 1) % u.length].id;
      }
    } else e = o[(o.findIndex((x) => x.id === S.novbe.e) + 1) % o.length].id;
    S.novbe = { e, g: '' }; novbeDuzelt();
  }
  /* Xal kimə yazılır: komanda rejimində komandaya, yoxsa oyunçunun özünə */
  const xalYeri = (id) => { const o = oyuncu(id); return o && komandada() ? komanda(o.k) : o; };

  /* ---------- Görünüşlər ---------- */
  const OY = window.OYUNLAR, REJIM = Object.fromEntries(OY.SIRA.filter((id) => !OY.hamisi[id].mini).map((id) => [id, [OY.hamisi[id].ad, OY.hamisi[id].iz]]));
  const vaxtYaz = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const acarHtml = (ad, act, aciq, izah, v = '') => `<button class="acar" role="switch" aria-checked="${!!aciq}" data-act="${act}" data-v="${v}"><span><b>${ad}</b>${izah ? `<small>${izah}</small>` : ''}</span><i></i></button>`;
  const secim = (act, cari, secenek) => `<div class="secim" role="group">${secenek.map(([v, ad]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${v === cari}">${ad}</button>`).join('')}</div>`;

  function vaxtHtml() {
    const s = S.vaxt[S.rejim];
    const xana = (ad, v, b) => `<div class="xana"><button data-act="vaxt" data-v="-${b}" aria-label="${ad} azalt">−</button><label><input inputmode="numeric" data-vaxt="${b}" value="${String(v).padStart(2, '0')}" maxlength="2" aria-label="${ad}"><small>${ad}</small></label><button data-act="vaxt" data-v="${b}" aria-label="${ad} artır">+</button></div>`;
    return `<section><h2>${S.rejim === 'cesaret' ? 'Tapşırıq üçün vaxt' : 'Vaxt'}</h2><div class="vaxtlar">${xana('dəqiqə', Math.floor(s / 60), 60)}<em>:</em>${xana('saniyə', s % 60, 5)}</div></section>`;
  }
  /* adlar: yalnız ad siyahısı (çarx üçün), komanda və növbə seçimi olmadan */
  function oyuncuHtml(adlar = S.rejim === 'cesaret') {
    novbeDuzelt();
    const o = S.oyuncular, kom = !adlar && komandada();
    const op = (l, sec) => l.map((x) => `<option value="${x.id}" ${x.id === sec ? 'selected' : ''}>${h(x.ad)}</option>`).join('');
    const setir = (x) => `<li><span>${h(x.ad)}</span>${kom ? `<select data-kecir="${x.id}" aria-label="${h(x.ad)} hansı komandadadır">${op(S.komandalar, x.k)}</select>` : komandada() ? '' : `<b>${x.xal}</b>`}<button data-act="oyuncu-sil" data-v="${x.id}" aria-label="${h(x.ad)} adını sil">×</button></li>`;
    const izahEden = S.rejim === 'sinema' ? 'Göstərən' : 'İzah edən';
    return `<section><h2>Oyunçular</h2>
      ${adlar ? '' : secim('bolgu', S.bolgu, [['tek', 'Hər kəs özü üçün'], ['komanda', 'Komandalar']])}
      <form class="sira ad-forma" data-form="oyuncu"><input name="ad" maxlength="20" placeholder="Oyunçunun adı" aria-label="Oyunçunun adı" autocomplete="off"><button class="d ikinci">Əlavə et</button></form>
      ${kom ? `${S.komandalar.map((k) => { const u = uzvler(k.id); return `<div class="komanda"><div class="kbas"><input data-komad="${k.id}" maxlength="20" value="${h(k.ad)}" aria-label="Komandanın adı"><b>${k.xal}</b>${S.komandalar.length > 2 ? `<button data-act="komanda-sil" data-v="${k.id}" aria-label="${h(k.ad)} komandasını sil">×</button>` : ''}</div>${u.length ? `<ul class="oyuncular">${u.map(setir).join('')}</ul>` : ''}${u.length < 2 ? `<p class="izah">${u.length ? 'Tapan olsun deyə daha bir nəfər lazımdır.' : 'Hələ oyunçu yoxdur.'}</p>` : ''}</div>`; }).join('')}
        <div class="sira"><button class="d ikinci" data-act="qarisdir" ${o.length < 2 ? 'disabled' : ''}>Təsadüfi böl</button>${S.komandalar.length < 6 ? '<button class="d ikinci" data-act="komanda-elave">Komanda əlavə et</button>' : ''}</div>`
      : o.length ? `<ul class="oyuncular">${o.map(setir).join('')}</ul>` : '<p class="izah">Ad yazmasanız da oynamaq olar, onda xal hesablanmır.</p>'}
      ${o.length > 1 && !adlar ? `<div class="kimler"><label>${izahEden}<select data-novbe="e">${kom ? S.komandalar.map((k) => `<optgroup label="${h(k.ad)}">${op(uzvler(k.id), S.novbe.e)}</optgroup>`).join('') : op(o, S.novbe.e)}</select></label>${kom ? `<p>Tapan<b>${h(xalYeri(S.novbe.e).ad)}</b></p>` : `<label>Tapan<select data-novbe="g">${op(o, S.novbe.g)}</select></label>`}</div>` : ''}
      ${(kom ? S.komandalar : o).some((x) => x.xal) ? '<button class="link" data-act="xal-sifir">Xalları sıfırla</button>' : ''}</section>`;
  }
  /* Sözü (sualı) proqram, yoxsa oyunçular verir: hər oyun üçün ayrıca seçilir */
  const ozVerir = () => S.veren[S.rejim] === 'oyuncu';
  const verenHtml = () => {
    const c = S.rejim === 'cesaret', oz = ozVerir();
    return `<section><h2>${c ? 'Sualı və tapşırığı' : 'Sözü'} kim versin</h2>${secim('veren', S.veren[S.rejim], c ? [['proqram', 'Proqram'], ['oyuncu', 'Oyunçular']] : [['proqram', 'Proqram'], ['oz', 'Öz sözlərim'], ['oyuncu', 'Oyunçular']])}
      <p class="izah ust10">${c ? 'Çarx adamı seçir, sualı və ya tapşırığı ' + (oz ? 'siz özünüz fikirləşirsiniz.' : 'proqram göstərir.') : oz ? 'Sözləri özünüz yazırsınız, proqramın sözləri çıxmır.' : S.veren[S.rejim] === 'oz' ? `Yalnız sizin verdiyiniz ${ozSay()} söz çıxır: kartlardakılar və sonradan əlavə etdikləriniz.` : 'Sözləri proqram öz bazasından seçir.'}</p></section>`;
  };
  const qalanHtml = ([q, c]) => ozVerir() ? '' : `<p>${S.rejim === 'cesaret' ? 'Qalan sual və tapşırıq' : 'Qalan söz'}: <b>${q}</b> / ${c} ${q < c ? '<button class="link" data-act="islenen-sifir">Sıfırla</button>' : ''}</p>`;
  /* Oyunçuların yazdığı sözlər: ekranda yalnız sayı görünür */
  const verilenSay = () => S.verilen.length ? `Hazır söz: <b>${S.verilen.length}</b> <button type="button" class="link" data-act="verilen-sil">Hamısını sil</button>` : 'Hələ söz yazılmayıb.';
  const verilenHtml = () => `<h2>Sözləri yazın</h2><p class="izah">Telefonu növbə ilə bir-birinizə verin. Yazılan söz gizlənir${S.oyuncular.length > 1 ? ', yazan adam öz sözünü tapan olmur' : ''}.</p>
      <form data-form="verilen">${S.oyuncular.length > 1 ? `<div class="sira"><label class="yazan">Kim yazır <select name="kim">${S.oyuncular.map((o) => `<option value="${h(o.id)}">${h(o.ad)}</option>`).join('')}</select></label></div>` : ''}<div class="sira"><input name="t" maxlength="60" placeholder="Söz və ya söz birləşməsi" aria-label="Söz" autocomplete="off" enterkeyhint="done"><button class="d ikinci">Əlavə et</button></div></form><p class="verilensay" role="status">${verilenSay()}</p>`;
  const SOZDUYME = '<button class="d ikinci" data-act="get" data-v="sozler">Söz əlavə et</button>';
  function menbeHtml(otaqda) {
    if (ozVerir()) return S.rejim === 'cesaret' || otaqda ? '' : `<section>${verilenHtml()}</section>`;
    if (S.rejim === 'sinema') return S.veren.sinema === 'oz' ? `<section><h2>Öz sözlərim</h2>${SOZDUYME}</section>` : `<section><h2>Çətinlik</h2>${secim('seviyye', S.seviyye, [['sade', 'Sadə'], ['orta', 'Orta'], ['cetin', 'Çətin'], ['qarisiq', 'Qarışıq']])}
      ${acarHtml('Öz sözlərimi də qat', 'sinemaOz', S.sinemaOz, 'Səviyyəni proqram özü təyin edir, «Öz sözlərim»də dəyişmək olar')}</section>`;
    if (S.rejim === 'cesaret') return `<section><h2>Öz sual və tapşırığın</h2>
      <form data-form="cesaret"><div class="sira"><select name="nov" aria-label="Növ"><option value="dogru">Doğru (sual)</option><option value="cesaret">Cəsarət (tapşırıq)</option></select></div><div class="sira"><input name="t" maxlength="200" placeholder="Mətni yazın" aria-label="Sual və ya tapşırıq" autocomplete="off"><button class="d ikinci">Əlavə et</button></div></form>
      ${['dogru', 'cesaret'].flatMap((n) => S.elave[n].map((t, i) => `<div class="ozsetir"><span><b>${n === 'dogru' ? 'Doğru' : 'Cəsarət'}:</b> ${h(t)}</span><button data-act="elave-sil" data-v="${n}:${i}" aria-label="Sil">×</button></div>`)).join('')}</section>`;
    if (S.veren.soz === 'oz') return `<section><h2>Öz sözlərim</h2>${acarHtml('Oxşar sözləri də qat', 'menbe', S.menbe.oxsar, 'Proqram əlavə etdiyiniz sözlərə bənzəyənləri özü seçir', 'oxsar')}${SOZDUYME}</section>`;
    return `<section><h2>Mövzular</h2><div class="cipler">${KATEQORIYALAR.map((k) => `<button data-act="kateq" data-v="${k.id}" aria-pressed="${S.kateq.includes(k.id)}">${k.ad}</button>`).join('')}</div></section>`;
  }
  const qalanSay = () => S.rejim === 'cesaret' ? [cesaretHovuz('dogru').length + cesaretHovuz('cesaret').length, cesaretHovuz('dogru', 1).length + cesaretHovuz('cesaret', 1).length] : [hovuz().length, hovuz(true).length];

  /* Oyunu proqram kimi quraşdırmaq: düymə yalnız brauzer quraşdırmağa icazə verəndə görünür və birbaşa onun təsdiq pəncərəsini açır */
  const qurOlar = () => !!window.QURASDIR && !matchMedia('(display-mode: standalone)').matches;
  const qurYenile = () => { const x = $('.qurasdir'); if (x) x.hidden = !qurOlar(); };
  window.addEventListener('beforeinstallprompt', qurYenile);
  window.addEventListener('appinstalled', () => { window.QURASDIR = null; qurYenile(); bildir(`Quraşdırıldı. Proqramlar menyusunda «${PAD}» proqramını açın.`); });
  async function qurasdir() {
    const t = window.QURASDIR; window.QURASDIR = null; qurYenile(); // bir təklif bir dəfə işləyir, imtina ediləndə brauzer yenisini göndərir
    if (t) try { await t.prompt(); } catch {}
  }
  /* Oyunun öz ayarları: söz oyunlarında faul cəzası da var (otaqda onu yalnız otaq sahibi seçir) */
  function ayarHtml(id, cerimeli = true) {
    const [sesIz, vibIz] = OY.hamisi[id].ayar, sozlu = id === 'soz' || id === 'sinema';
    return `${sozlu && cerimeli ? `<section><h2>${id === 'sinema' ? 'Göstərən danışsa' : 'Qadağan söz deyilsə'}</h2>${secim('cerime', ayar(id, 'cerime'), [['minus', '−1 xal, növbəti söz'], ['novbeti', 'Növbəti söz'], ['xeber', 'Yalnız xəbərdarlıq']]).replace(/data-act="cerime" data-v="/g, `$&${id}:`)}</section>` : ''}
      <section><h2>Səs və vibrasiya</h2>${acarHtml('Səs', 'ses', ayar(id, 'ses'), sesIz, id)}${acarHtml('Vibrasiya', 'vib', ayar(id, 'vib'), vibIz + (navigator.vibrate ? '' : '. Bu cihazda vibrasiya işləmir'), id)}${sozlu ? '<button class="d ikinci" data-act="sina">Faul xəbərdarlığını sına</button>' : ''}</section>`;
  }
  /* «Sözlər» bölməsindəki iki siyahı: proqramın birləşmələri və istifadəçinin öz sözləri */
  let acikSiyahi = '';
  const siyahiSozleri = (v) => (v === 'oz' ? ozSozler().map((w) => w.t) : KATEQORIYALAR.find((k) => k.id === 'ifade').sozler);
  const ifadeHtml = (v, x) => { const q = K.sade(K.kicik(x.trim())), l = siyahiSozleri(v).filter((t) => K.sade(K.kicik(t)).includes(q)); return l.length ? l.map((t) => `<li>${h(t)}</li>`).join('') : '<li>Tapılmadı</li>'; };
  // Sözlər açıq görünmür ki, oyunçular əvvəlcədən oxumasın: siyahı yalnız düymə ilə açılır
  const acDuyme = (v, ad = 'Siyahıya bax', bagla = 'Siyahını bağla') => `<button class="d ikinci" data-act="baza-ac" data-v="${v}" aria-expanded="${acikSiyahi === v}">${acikSiyahi === v ? bagla : ad}</button>`;
  const bazaHtml = (v, ad, izah) => { const ac = acikSiyahi === v; return `<section class="genis" id="baza-${v}"><h2>${ad} (${siyahiSozleri(v).length})</h2><p class="izah">${izah}</p>
        <div class="sira"><button class="d esas" data-act="baza-oyna" data-v="${v}">Bunlarla oyna</button>${acDuyme(v)}</div>
        ${ac ? `<input class="ust10" data-ifaxtar="${v}" placeholder="Siyahıda axtar" aria-label="Siyahıda axtar" autocomplete="off"><ul class="ifadeler">${ifadeHtml(v, '')}</ul>` : ''}</section>`; };
  const kartdir = () => OY.KART.includes(oynaId);
  const V = {
    otaq: () => OTAQ.gorunus(),
    profil: () => PR.sehife(h, OY, OTAQ.icinde()),
    reytinq: () => RY.sehife(h),
    sohbet: () => (OTAQ.icinde() ? '<header class="bas qurbas"><button data-act="get" data-v="oyun">‹ Oyunlar</button><h1>Söhbət otağı</h1></header><section><p>İndi bir otaqdasan. Söhbət otağına girmək üçün əvvəl otaqdan çıx.</p><button class="d esas ust10" data-act="get" data-v="otaq">Otağa qayıt</button></section>' : OTAQ.sohbet.gorunus()),
    oyun() {
      return `<header class="bas loqolu">${LOQO}<div>${OYUNADI}<p class="muellif">Powered by Elvin</p></div></header>
      <button class="d qurasdir" data-act="qurasdir" ${qurOlar() ? '' : 'hidden'}>Telefona quraşdır</button>
      ${OTAQ.qayitHtml()}
      <button class="otaqac" data-act="get" data-v="otaq"><span><b>${OTAQ.icinde() ? `Otağa qayıt: ${OTAQ.kod()}` : 'Otağa qoşul'}</b><small>${OTAQ.icinde() ? 'Otaq açıqdır' : 'Şifrə ilə və ya ümumi otaqların siyahısından'}</small></span><i>›</i></button>
      <button class="otaqac sohbetac" data-act="get" data-v="sohbet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v2h10V8zm0 4v2h7v-2z"/></svg><span><b>Söhbət otağı</b><small>Hamı ilə yazış, Miray və Sona da oradadır</small></span><i>›</i></button>
      ${RY.varmi ? '<button class="otaqac" data-act="get" data-v="reytinq"><span><b>Reytinq</b><small>Bütün oyunçular</small></span><i>›</i></button>' : ''}
      <div class="oyunlar">${OY.ANA.map((id) => OY.duyme(id, 'oyunac')).join('')}</div><p class="versiya">Versiya ${VERSIYA}</p>`;
    },
    kart: () => `<header class="bas qurbas"><button data-act="get" data-v="oyun">‹ Oyunlar</button><h1>Kart oyunları</h1></header><div class="oyunlar">${OY.KART.map((id) => OY.duyme(id, 'oyunac')).join('')}</div>`,
    /* Mini oyunun səhifəsi: otaqsız dərhal oynamaq, ümumi və ya privat otaq */
    oyna: () => `<header class="bas qurbas"><button data-act="get" data-v="${kartdir() ? 'kart' : 'oyun'}">‹ ${kartdir() ? 'Kart oyunları' : 'Oyunlar'}</button><h1>${OY.ad(oynaId)}</h1></header><div class="oynabas"><span class="oyts">${OY.hamisi[oynaId].sekil}</span><p>${OY.hamisi[oynaId].iz}</p></div>${OTAQ.oyunOtaq(oynaId)}<div class="tor ust10">${ayarHtml(oynaId)}</div>`,
    qur() {
      return `<header class="bas qurbas"><button data-act="get" data-v="oyun">‹ Oyunlar</button><h1>${REJIM[S.rejim][0]}</h1></header>
      <h2 class="bolme">Hər kəs öz telefonunda</h2>${OTAQ.oyunOtaq(S.rejim)}<h2 class="bolme">Hamı bir telefonda</h2>
      <div class="tor">${verenHtml()}${vaxtHtml()}${oyuncuHtml()}${menbeHtml()}
      ${S.rejim === 'soz' ? `<section><h2>Səsli nəzarət</h2>${acarHtml('Mikrofon qadağan sözü tutsun', 'mikrofon', S.mikrofon, 'Söz və ya kökü deyilsə, ekran qızarır. Chrome və ya Edge, internet lazımdır; səs tanınmaq üçün brauzerin serverinə gedir')}
        <button class="d ikinci" data-act="mik-sina">Mikrofonu sına</button><p id="miksina" class="izah" role="status"></p><p id="mikdiaq" class="diaq" hidden></p></section>` : ''}${ayarHtml(S.rejim)}</div>
      <footer class="basla">${qalanHtml(qalanSay())}
      <button class="d esas" data-act="basla">${S.rejim === 'cesaret' ? 'Çarxa keç' : 'Bir telefonda başla'}</button></footer>`;
    },
    sozler() {
      const tk = S.teklif ? teklifHtml() : '';
      return `<header class="bas qurbas"><button data-act="soz-geri">‹ Geri</button><h1>Sözlər</h1></header><div class="tor">
      ${bazaHtml('oz', 'Öz sözlərim', 'Göndərdiyiniz kartlardakı sözlər və aşağıda əlavə etdikləriniz.')}
      ${bazaHtml('ifade', 'Söz birləşmələri', 'Proqramın öz təklifləri.')}
      <section id="at"><h2>Şəkildən oxut</h2><p class="izah">${window.ELYAZI.acar() ? 'Şəkli Claude oxuyur, əl yazısını da. Şəkil bunun üçün Anthropic-ə göndərilir.' : 'İndi yalnız çap yazısını yaxşı oxuyur. Əl yazısı üçün Claude-u qoşun.'}</p>
        <div class="sira"><button class="d esas" data-act="sekil">Şəkil seç</button><button class="d ikinci" data-act="kamera">Kamera</button></div>
        <button class="link" data-act="elyazi">${window.ELYAZI.acar() ? 'Claude qoşulub, ayarla' : 'Əl yazısını oxutmaq'}</button>
        <label class="yan">Şəkildəki dil <select data-dil>${[['aze', 'Azərbaycanca'], ['aze+eng', 'Azərbaycanca + ingiliscə'], ['aze+rus', 'Azərbaycanca + rusca'], ['tur', 'Türkcə']].map(([v, a]) => `<option value="${v}" ${v === S.dil ? 'selected' : ''}>${a}</option>`).join('')}</select></label></section>
      <section><h2>Klaviatura ilə yaz</h2><form data-form="soz"><textarea name="t" rows="4" placeholder="Hər sətirdə bir söz, ya da vergüllə ayırın" aria-label="Yeni sözlər"></textarea><button class="d ikinci">Əlavə et</button></form>
        ${acarHtml('Oxşar söz təklif et', 'teklif', S.teklif, 'Söz əlavə edəndə proqram ona bənzərlərini göstərir')}</section>
      ${tk}
      <section class="genis"><h2>Əlavə etdikləriniz (${S.sozler.length})</h2>${S.sozler.length ? '<p class="izah">Bunlar «Öz sözlərim»ə daxildir. Dəyişmək və ya silmək üçün siyahını açıb sözə toxunun.</p>' : ''}
      ${S.sozler.length ? `<div class="sira">${acDuyme('elave')}</div>${acikSiyahi !== 'elave' ? '' : `<div class="sira ust10"><input data-axtar placeholder="Axtar" aria-label="Sözlərdə axtar" value="${h(axtaris)}"><button class="d ikinci" data-act="kopya">Hamısını kopyala</button><button class="d ikinci" data-act="hamisini-sil">Hamısını sil</button></div><div class="cipler" id="siyahi">${siyahiHtml()}</div>`}` : '<p class="izah">Hələ söz yoxdur. Şəkil göndərin və ya yazın.</p>'}</section></div>`;
    },
    carx() {
      const n = dilimler().length;
      return `<header class="bas qurbas"><button data-act="get" data-v="qur">‹ Geri</button><h1>Çarx</h1></header><div class="carxyer">
      <div class="carx"><svg viewBox="-104 -104 208 208" role="img" aria-label="${n} dilimli çarx"><g id="disk" style="transform:rotate(${bucaq}deg)">${carxHtml()}</g><circle r="13" fill="#fff"/></svg><i class="ox"></i></div>
      <button class="d esas" data-act="firlat">Çarxı fırlat</button></div>
      <div class="tor">${oyuncuHtml(true)}<section><h2>Dilimlər (${n})</h2>
      ${S.oyuncular.length ? '<p class="izah">Dilim sayı oyunçu sayına bərabərdir, hər ad bir dəfə yazılır.</p>' : `<div class="vaxtlar"><div class="xana"><button data-act="dilim" data-v="-1" aria-label="Dilimi azalt">−</button><label><input inputmode="numeric" data-dilim value="${S.carx.say}" maxlength="2" aria-label="Dilim sayı"><small>dilim</small></label><button data-act="dilim" data-v="1" aria-label="Dilimi artır">+</button></div></div><p class="izah">Oyunçu əlavə edəndə rəqəmlərin yerinə adlar yazılacaq.</p>`}
      <form class="sira" data-form="dilim"><input name="t" maxlength="24" placeholder="Əlavə dilim, məsələn «Hamı rəqs etsin»" aria-label="Əlavə dilimin yazısı" autocomplete="off"><button class="d ikinci">Əlavə et</button></form>
      ${S.carx.elave.map((t, i) => `<div class="ozsetir"><span>${h(t)}</span><button data-act="dilim-sil" data-v="${i}" aria-label="${h(t)} dilimini sil">×</button></div>`).join('')}</section></div>`;
    }
  };
  function siyahiHtml() {
    const f = A(axtaris);
    return S.sozler.map((w, i) => ({ w, i })).filter(({ w }) => !f || A(w.t).includes(f)).map(({ w, i }) => `<button data-act="soz-ac" data-v="${i}" class="${islenen.has(A(w.t)) ? 'islenib' : ''}">${h(w.t)}</button>`).join('') || '<p class="izah">Tapılmadı.</p>';
  }
  let teklifNov = 0, teklifTeze = null;
  function teklifHtml() {
    if (!S.sozler.length) return '';
    let q = oxsarlar(teklifTeze || undefined); if (!q.length) q = oxsarlar();
    const tapilmadi = !q.some((k) => k.sozler.length);
    if (tapilmadi) { const oz = new Set(S.sozler.map((w) => A(w.t))); q = KATEQORIYALAR.map((k) => ({ ad: k.ad, sozler: k.sozler.filter((s) => !oz.has(A(s))) })); }
    const hamisi = []; for (let i = 0; hamisi.length < 200 && i < 200; i++) q.slice(0, 14).forEach((k) => k.sozler[i] && !hamisi.includes(k.sozler[i]) && hamisi.push(k.sozler[i]));
    if (!hamisi.length) return '';
    const bas = (teklifNov * 14) % hamisi.length, goster = [...hamisi, ...hamisi].slice(bas, bas + Math.min(14, hamisi.length));
    if (acikSiyahi !== 'teklif') return `<section class="genis"><h2>Proqramın təklifləri</h2><p class="izah">Əlavə etdiyiniz sözlərə bənzəyən sözlər.</p>${acDuyme('teklif', 'Təkliflərə bax')}</section>`;
    return `<section class="genis"><h2>Proqramın təklifləri</h2><p class="izah">${tapilmadi ? 'Sözlərinizin mövzusunu tanımadım, ümumi təkliflərdir.' : 'Sözlərinizə bənzəyənlər: ' + q.slice(0, 3).map((k) => k.ad.toLowerCase()).join(', ') + '.'} Əlavə etmək üçün toxunun.</p>
      <div class="cipler teklif">${goster.map((t) => `<button data-act="teklif-al" data-v="${h(t)}">+ ${h(t)}</button>`).join('')}</div>
      <div class="sira"><button class="d ikinci" data-act="teklif-hamisi">Hamısını əlavə et</button><button class="d ikinci" data-act="teklif-basqa">Başqalarını göstər</button>${acDuyme('teklif', '', 'Təklifləri bağla')}</div></section>`;
  }
  function ciz(yuxari) {
    document.body.dataset.rejim = ['oyun', 'profil', 'reytinq', 'sohbet'].includes(gorunus) ? 'soz' : gorunus === 'oyna' ? oynaId : gorunus === 'kart' ? 'bura' : (gorunus === 'otaq' && OTAQ.oyun()) || S.rejim;
    $('#ekran').className = 'v-' + gorunus; $('#ekran').innerHTML = V[gorunus](); OTAQ.yerlesdir(); OTAQ.umumiYoxla();
    if (gorunus === 'reytinq') RY.yukle(ryYer); else if (gorunus === 'sohbet' && !OTAQ.icinde()) OTAQ.sohbet.ac();
    prCiz(); if (yuxari) scrollTo(0, 0);
  }
  /* Sağ yuxarıdakı kompakt profil düyməsi (js/profil.js): şəkil və ya hərf, küncündə səviyyə. Ana səhifədə də odur */
  document.body.insertAdjacentHTML('beforeend', '<button id="prduyme" data-act="pr-ac" aria-label="Profil"></button>'); const prDuyme = $('#prduyme');
  const prCiz = () => { prDuyme.innerHTML = PR.nisan(44) + (PR.ad() ? `<b title="Səviyyə">${PR.sv()}</b>` : ''); prDuyme.setAttribute('aria-label', PR.ad() ? `Profil: ${PR.ad()}, səviyyə ${PR.sv()}` : 'Profil: nikneym yaz'); };
  /* «Sözlər» səhifəsi oyunun və ya otağın içindən açılır, geri düyməsi ora qaytarır */
  let sozdenGeri = 'oyun';
  const get = (v) => { sinaqDayan(); if (v === 'sozler' && gorunus !== v) { sozdenGeri = gorunus; acikSiyahi = ''; history.pushState({ soz: 1 }, ''); } if (gorunus === 'sohbet' && v !== 'sohbet') OTAQ.sohbet.cix(); gorunus = v; ciz(true); };

  /* ---------- Çarx ---------- */
  let bucaq = 0, firlanir = false;
  const RENG = ['#ffc02e', '#ffffff', '#ff8a5c', '#a7e3d0', '#ffd98a', '#9cc9f5'];
  /* Dilimlər: hər oyunçu bir dəfə (oyunçu yoxdursa rəqəmlər), sonra əlavə etdiyiniz yazılar. Boş dilim yoxdur. */
  const dilimler = () => [...(S.oyuncular.length ? S.oyuncular : Array.from({ length: S.carx.say }, (_, i) => ({ ad: String(i + 1) }))), ...S.carx.elave.map((ad) => ({ ad }))];
  function carxHtml(ds = dilimler()) {
    const n = ds.length, a = 360 / n, nq = (d, r) => { const x = (d - 90) * Math.PI / 180; return `${(r * Math.cos(x)).toFixed(2)} ${(r * Math.sin(x)).toFixed(2)}`; };
    if (n === 1) return `<circle r="100" fill="${RENG[0]}"/><text y="-50" text-anchor="middle" font-size="16">${h(ds[0].ad)}</text>`;
    return Array.from({ length: n }, (_, i) => {
      let r = i % 6; if (i === n - 1 && r === 0 && n > 1) r = 3;
      const ad = ds[i].ad, qisa = ad.length > 13 ? ad.slice(0, 12) + '…' : ad;
      const olcu = Math.min(13, 118 / Math.max(5, qisa.length), a * 0.95);
      return `<path d="M0 0L${nq(i * a, 100)}A100 100 0 ${a > 180 ? 1 : 0} 1 ${nq((i + 1) * a, 100)}Z" fill="${RENG[r]}"/><text transform="rotate(${(i + 0.5) * a - 90}) translate(94 0)" text-anchor="end" dominant-baseline="central" font-size="${olcu.toFixed(1)}">${h(qisa)}</text>`;
    }).join('');
  }
  function dilimQoy(n) { S.carx.say = Math.max(2, Math.min(24, n || 2)); yaz(); }
  function firlat() {
    if (firlanir) return;
    if (dilimler().length < 2) { bagla(); return bildir('Çarx üçün ən azı 2 oyunçu əlavə edin.'); }
    firlanir = true; SES.oyat(); bagla();
    const n = dilimler().length, a = 360 / n, i = tesaduf(n), kenar = (tesaduf(700) / 1000 - 0.35) * a;
    const hedef = -((i + 0.5) * a + kenar), az = matchMedia('(prefers-reduced-motion: reduce)').matches, muddet = az ? 600 : 4600;
    bucaq += (az ? 0 : 360 * 6) + ((((hedef - bucaq) % 360) + 360) % 360);
    const d = $('#disk'); $('[data-act=firlat]').disabled = true;
    d.style.transition = `transform ${muddet}ms cubic-bezier(.12,.7,.08,1)`; d.getBoundingClientRect(); d.style.transform = `rotate(${bucaq}deg)`;
    let sonDilim = null;
    const izle = () => { if (!firlanir || !d.isConnected) return; const m = new DOMMatrix(getComputedStyle(d).transform), q = Math.floor((((Math.atan2(m.b, m.a) * 180 / Math.PI) % 360) + 360) % 360 / a); if (sonDilim !== null && q !== sonDilim) SES.cal('tiq'); sonDilim = q; requestAnimationFrame(izle); };
    izle();
    setTimeout(() => { firlanir = false; const b = $('[data-act=firlat]'); if (b) b.disabled = false; if (gorunus === 'carx') carxNetice(i); }, muddet + 80);
  }
  let carxOyuncu = null;
  function carxNetice(i) {
    const x = dilimler()[i], ad = x.ad; SES.cal('qalib'); SES.titre(80);
    carxOyuncu = x;
    const o = carxOyuncu.id;
    pencere(`<p class="ust">Çarx seçdi</p><h2 class="boyuk">${h(ad)}</h2>${S.rejim === 'cesaret'
      ? '<div class="ikili"><button class="d dogru" data-act="dc" data-v="dogru">Doğru</button><button class="d cesaret" data-act="dc" data-v="cesaret">Cəsarət</button></div>'
      : o ? `<div class="sutun"><button class="d esas" data-act="carx-e">${S.rejim === 'sinema' ? 'Göstərsin' : 'İzah etsin'}, oyuna başla</button>${S.oyuncular.length > 1 && !komandada() ? '<button class="d ikinci" data-act="carx-g">Tapan olsun</button>' : ''}</div>` : ''}
      <div class="sira"><button class="link" data-act="firlat">Yenidən fırlat</button><button class="link" data-act="bagla">Bağla</button></div>`, 'netice');
  }

  /* ---------- Doğru / cəsarət ---------- */
  let dcVaxt = null;
  function dcVer(nov) {
    clearInterval(dcVaxt); dcVaxt = null;
    const ozu = ozVerir(), hv = ozu ? [] : cesaretHovuz(nov);
    if (!ozu && !hv.length) return pencere(`<h2>${nov === 'dogru' ? 'Suallar' : 'Tapşırıqlar'} bitdi</h2><p class="izah">Hamısı işlənib. Sıfırlasanız, yenidən çıxacaq.</p><div class="sutun"><button class="d esas" data-act="dc-sifir" data-v="${nov}">Sıfırla və davam et</button><button class="link" data-act="bagla">Bağla</button></div>`, 'netice');
    const x = ozu ? { t: nov === 'dogru' ? 'Sualı siz verin' : 'Tapşırığı siz verin' } : hv[tesaduf(hv.length)];
    if (!ozu) { islenen.add(x.a); yaz(); }
    pencere(`<p class="ust">${h(carxOyuncu.ad)}: ${nov === 'dogru' ? 'doğru' : 'cəsarət'}</p><h2 class="tapsiriq">${h(window.CESARET_METN(x.t, S.oyuncular.filter((o) => o.id !== carxOyuncu.id).map((o) => o.ad)))}</h2>${ozu ? `<p class="izah">${nov === 'dogru' ? 'Fikirləşin və ucadan soruşun.' : 'Nə edəcəyini fikirləşin və ucadan deyin.'}</p>` : ''}
      ${nov === 'cesaret' ? `<button class="d ikinci saat" data-act="dc-vaxt">Vaxtı başlat (${vaxtYaz(S.vaxt.cesaret)})</button>` : ''}
      <div class="sutun"><button class="d esas" data-act="dc-oldu">${nov === 'dogru' ? 'Cavab verdi' : 'Yerinə yetirdi'}${carxOyuncu.id ? ' (+1)' : ''}</button><div class="sira">${ozu ? '' : `<button class="link" data-act="dc" data-v="${nov}">Başqasını ver</button>`}<button class="link" data-act="dc-imtina">İmtina etdi</button></div></div>`, 'netice ' + nov);
  }
  function dcSaat(b) {
    if (dcVaxt) return; const son = Date.now() + S.vaxt.cesaret * 1000; let evvel = -1; b.disabled = true;
    dcVaxt = setInterval(() => {
      const q = Math.max(0, Math.ceil((son - Date.now()) / 1000));
      if (!b.isConnected || !P.open) { clearInterval(dcVaxt); dcVaxt = null; return; }
      if (q === evvel) return; evvel = q; b.textContent = q ? vaxtYaz(q) : 'Vaxt bitdi';
      if (q && q <= 5) SES.cal('saniye');
      if (!q) { clearInterval(dcVaxt); dcVaxt = null; SES.cal('bitdi'); SES.titre([200, 100, 200]); }
    }, 100);
  }

  /* ---------- Oyun gedişi ---------- */
  const O = $('#oyunsahesi');
  let G = null, saatT = null, oyaq = null;
  const MIK = { dinleyir: 'Mikrofon dinləyir', icaze: 'Mikrofona icazə verilməyib, «Faul» düyməsini işlədin', dil: 'Brauzer Azərbaycan dilini tanımır, «Faul» düyməsini işlədin', mikrofon: 'Mikrofon tapılmadı, «Faul» düyməsini işlədin', internet: 'Mikrofon üçün internet lazımdır', yoxdur: 'Bu brauzer səsi tanımır, «Faul» düyməsini işlədin',
    susub: 'Səs eşidilmir.', baglaac: 'Telefon səsi vermir. Safari-ni tam bağlayıb oyunu yenidən açın.', gec: navigator.standalone ? 'Ana ekran tətbiqində mikrofon açılmır, oyunu Safari-də açın.' : 'Mikrofon açılmadı.', xidmet: 'iPhone-da diktə söndürülüb. Ayarlar → Ümumi → Klaviatura → Diktə (Dictation) yandırın.' };
  const mikGoster = (m, k) => { if (!m || !k) return; m.textContent = MIK[k] + ' '; m.className = k === 'dinleyir' ? 'isleyir' : 'xeta'; if (['susub', 'gec', 'xidmet', 'icaze', 'mikrofon'].includes(k)) m.insertAdjacentHTML('beforeend', '<button class="link" data-act="mik-yeniden">Toxun, yenidən aç</button>'); };
  let mikHal = '';
  const mikYaz = () => mikGoster($('#mik'), mikHal);
  const kulak = SES.dinleyici(esitdi, (k) => { mikHal = k; mikYaz(); });
  function esitdi(variantlar, kohne, turkce, yarimciq) {
    if (!G || G.hal !== 'gedir') return;
    const m = $('#mik'); if (m) { m.className = 'isleyir'; m.textContent = 'Eşitdim: ' + K.parcala(variantlar[0]).slice(-6).join(' '); }
    SES.yazildi(G.soz.t, variantlar[0]);
    // Birinci variant əsasdır, qalanlarında oxşarlıq daha sərt yoxlanır
    const tap = (t, i) => K.yoxla(t, G.soz.t, G.soz.kok, turkce ? (i ? 0.7 : 1) : 0, yarimciq);
    const evvel = Math.max(0, ...kohne.map((t, i) => tap(t, i).length));
    for (const [i, t] of variantlar.entries()) { const x = tap(t, i); if (x.length > evvel) return faul(x[x.length - 1]); }
  }
  /* Oyunun səhifəsindəki sınaq: mikrofonun nə eşitdiyini göstərir */
  let sinaqT = null, sinaqIcaze = '', sinaqEsitdi = false;
  const sinaqYaz = (t, duyme) => { const p = $('#miksina'); if (p) p.innerHTML = h(t) + (duyme ? ' <button class="link" data-act="mik-basqa">Başqa yolla yoxla</button>' : ''); diaqYaz(); };
  const diaqYaz = () => {
    const p = $('#mikdiaq'); if (!p) return;
    const u = navigator.userAgent, b = (u.match(/(CriOS|FxiOS|EdgiOS|EdgA?|SamsungBrowser|OPR|Chrome|Version)\/[\d.]+/) || ['naməlum'])[0], os = (u.match(/iPhone OS [\d_]+|Android [\d.]+|Mac OS X [\d_]+|Windows/) || [''])[0].replace(/_/g, '.');
    p.textContent = `Versiya ${VERSIYA}, ${os}, ${b}${navigator.standalone ? ', ana ekran tətbiqi' : ''}. Yol ${SES.yol()}. ${sinaqIcaze}\n${SES.qeydler.join('\n')}${SES.yazilanlar().length ? '\nSon oyunda söz → mikrofonun yazdığı:\n' + SES.yazilanlar().join('\n') : ''}`;
  };
  /* Səs tanıma açılmırsa, günahın mikrofon icazəsində olub-olmadığını ayır */
  async function icazeYoxla() {
    try { const a = await navigator.mediaDevices.getUserMedia({ audio: true }); a.getTracks().forEach((x) => x.stop()); sinaqIcaze = 'Mikrofon icazəsi var.'; } catch (e) { sinaqIcaze = `Mikrofon icazəsi yoxdur (${e.name}).`; }
    diaqYaz();
  }
  const sinaqci = SES.dinleyici((v) => { sinaqEsitdi = true; sinaqYaz('Eşitdim: ' + v[0] + '. Mikrofon işləyir.'); }, (k) => {
    if (sinaqEsitdi && ['dinleyir', 'susub'].includes(k)) return; // tanınan mətn ekranda qalsın
    if (k === 'dinleyir') return sinaqYaz('Danışın, eşitdiyimi burada yazacağam…', !SES.ALMA);
    sinaqYaz(MIK[k] + (SES.ALMA && ['gec', 'xidmet'].includes(k) ? ' Linki WhatsApp və ya başqa tətbiqdən açmısınızsa, onu Safari-nin özündə açın.' : ''), k !== 'yoxdur');
    if (k === 'gec' && !sinaqIcaze) icazeYoxla();
  });
  SES.izle = diaqYaz;
  function sinaqDayan() { clearTimeout(sinaqT); sinaqT = null; sinaqci.dayan(); }
  const sinaqVaxt = () => { clearTimeout(sinaqT); sinaqT = setTimeout(sinaqDayan, 30000); };
  function mikSina() { sinaqDayan(); sinaqIcaze = ''; sinaqEsitdi = false; $('#mikdiaq').hidden = false; sinaqYaz('Mikrofon açılır…'); sinaqci.basla('Danışın'); sinaqVaxt(); }
  function mikBasqa() { sinaqYaz('Başqa yolla açılır…'); sinaqci.yenile(true); sinaqVaxt(); }
  const qalan = () => G.hal === 'gedir' ? Math.max(0, G.son - Date.now()) : G.qaliq;
  function dondur(hal) { if (G.hal === 'gedir') G.qaliq = qalan(); G.hal = hal; }
  function davam() { G.son = Date.now() + G.qaliq; G.hal = 'gedir'; }

  function basla() {
    if (ozVerir() && !hovuz().length) return pencere(`${S.verilen.length ? '<p class="ust">Qalan sözləri tapan özü yazıb. Başqası söz yazsın.</p>' : ''}${verilenHtml()}<div class="sutun ust10"><button class="d esas" data-act="basla">Oyuna başla</button><button class="link" data-act="bagla">Bağla</button></div>`);
    if (!hovuz().length) {
      const c = hovuz(true).length;
      return pencere(`<h2>${c ? 'Sözlər bitdi' : 'Söz seçilməyib'}</h2><p class="izah">${c ? 'Bütün sözlər işlənib. Sıfırlasanız, yenidən çıxacaq.' : 'Ən azı bir mövzu seçin.'}</p><div class="sutun">${c ? '<button class="d esas" data-act="sifirla-basla">Sıfırla və başla</button>' : ''}<button class="d ikinci" data-act="soz-elave">Söz əlavə et</button><button class="link" data-act="bagla">Bağla</button></div>`);
    }
    sinaqDayan(); novbeDuzelt(); SES.oyat(); bagla();
    G = { hal: 'hazir', e: S.novbe.e, g: !komandada() && S.oyuncular.length > 1 ? S.novbe.g : '', netice: [], qaliq: S.vaxt[S.rejim] * 1000, sin: S.rejim === 'sinema' };
    O.hidden = false; O.className = ''; document.body.classList.add('oyunda');
    const e = oyuncu(G.e), g = e && komandada() ? komanda(e.k) : oyuncu(G.g);
    O.innerHTML = `<div class="hazir"><p>${e ? (G.sin ? 'Göstərir' : 'İzah edir') : 'Hazır olun'}</p><h1>${e ? h(e.ad) : (G.sin ? 'Səssiz sinema' : 'Sözlə başa sal')}</h1>${g ? `<p>Tapır: <b>${h(g.ad)}</b></p>` : ''}
      <p class="qayda">${G.sin ? 'Danışma, səs çıxarma. Yalnız hərəkətlə göstər.' : 'Sözün özünü və kökünü demə. Ekranı qarşındakı görməsin.' + (S.mikrofon ? '<br>Mikrofon səni dinləyəcək, icazə istəsə, «İcazə ver» seç.' : '')}</p><button class="d esas" data-act="hazir">Hazıram</button><button class="link" data-act="cix">Geri</button></div>`;
  }
  function say3() {
    mikHal = ''; if (S.mikrofon && !G.sin) kulak.basla('Üç, iki, bir');
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then((l) => { if (G) oyaq = l; else l.release(); }).catch(() => {});
    const oz = G; let n = 3; G.hal = 'say';
    const addim = () => { if (G !== oz) return; if (!n) return meydan(); O.innerHTML = `<div class="hazir"><h1 class="reqem">${n--}</h1></div>`; SES.cal('saniye'); setTimeout(addim, 800); };
    addim();
  }
  function meydan() {
    O.innerHTML = `<div class="meydan"><header><button class="link" data-act="pauza">Pauza</button><div id="saat" role="timer"></div><div class="hesab"><b id="hesab">0</b> tapıldı</div></header>
      <div class="zolaq"><i id="zolaq"></i></div>
      <div class="kart"><h1 id="soz"></h1><p id="kok"></p></div>
      ${G.sin ? '' : S.mikrofon ? '<p id="mik">Mikrofon açılır…</p>' : '<p id="mik" class="xeta"><button class="link" data-act="mik-yandir">Mikrofon söndürülüb. Yandır</button></p>'}
      <div class="duymeler"><button class="d faul" data-act="faul">${G.sin ? 'Danışdı' : 'Faul'}</button><button class="d ikinci" data-act="kec">Keç</button><button class="d esas" data-act="tapdi">Tapdı</button></div></div>`;
    mikYaz(); davam(); saatT = setInterval(tik, 100); novbetiSoz(); tik();
  }
  let sonSan = -1;
  function tik() {
    if (!G || !$('#saat')) return;
    const q = qalan(), s = Math.ceil(q / 1000);
    $('#zolaq').style.transform = `scaleX(${q / (S.vaxt[S.rejim] * 1000)})`;
    if (s !== sonSan) { sonSan = s; $('#saat').textContent = vaxtYaz(s); $('#saat').classList.toggle('az', s <= 10); if (G.hal === 'gedir' && s <= 5 && s > 0) SES.cal('saniye'); }
    if (G.hal === 'gedir' && q <= 0) { G.netice.push({ ...G.soz, n: 'vaxt' }); bitir('Vaxt bitdi'); }
  }
  const sozOlcu = (el, t) => el.style.setProperty('--u', Math.max(...t.split(' ').map((x) => x.length), Math.sqrt(t.length) * 2.1, 5).toFixed(1));
  function novbetiSoz() {
    const hv = hovuz(); if (!hv.length) return bitir('Sözlər bitdi');
    G.soz = hv[tesaduf(hv.length)];
    if (G.soz.v) S.verilen = S.verilen.filter((x) => x !== G.soz.v); else islenen.add(G.soz.a);
    yaz(); kulak.kes();
    const el = $('#soz'); el.textContent = G.soz.t; sozOlcu(el, G.soz.t);
    $('#kok').textContent = G.sin ? '' : 'Demək olmaz: ' + [...new Set(K.kokler(G.soz.t, G.soz.kok).map((x) => x.k))].map((k) => k + '…').join(', ');
    const c = $('.kart'); c.classList.remove('gelir'); void c.offsetWidth; c.classList.add('gelir');
  }
  const deyisXal = (n, isare) => {
    const e = xalYeri(G.e), g = xalYeri(G.g);
    if (n === 'tapdi') { if (e) e.xal += isare; if (g) g.xal += isare; }
    if (n === 'faul-' && e) e.xal -= isare;
  };
  function qeyd(n) { G.netice.push({ ...G.soz, n }); deyisXal(n, 1); $('#hesab').textContent = G.netice.filter((x) => x.n === 'tapdi').length; yaz(); }
  function tapdi() { if (!G || G.hal !== 'gedir') return; SES.cal('tapdi'); SES.titre(40); qeyd('tapdi'); novbetiSoz(); }
  function kec() { if (!G || G.hal !== 'gedir') return; SES.cal('kec'); qeyd('kec'); novbetiSoz(); }
  function qirmizi() { SES.cal('faul'); SES.titre([300, 100, 300, 100, 500]); }
  function faul(tapinti) {
    if (!G || G.hal !== 'gedir') return;
    dondur('faul'); qirmizi();
    const d = document.createElement('div'); d.className = 'olmaz'; d.setAttribute('role', 'alert');
    d.innerHTML = `<div><h1>Olmaz!</h1><p>${G.sin ? 'Səssiz sinemada danışmaq olmaz.' : tapinti ? `«${h(tapinti.deyilen)}» deyildi. Qadağan kök: <b>${h(tapinti.kok)}</b>` : 'Sözün özü və ya kökü deyildi.'}</p>
      ${tapinti ? `<div class="sutun"><button class="d ag" data-act="faul-e">İzah edən dedi</button><button class="d ag" data-act="faul-g">Qarşıdakı tapdı</button><button class="link" data-act="faul-s">Səhv eşitdi, davam et</button></div>` : ''}</div>`;
    O.append(d);
    if (!tapinti) { const oz = G; setTimeout(() => { if (G === oz && G.hal === 'faul') faulBitir('e'); }, 1700); }
  }
  function faulBitir(kim) {
    if (!G || G.hal !== 'faul') return;
    const d = $('.olmaz'); if (d) d.remove(); davam(); kulak.kes();
    if (kim === 'g') return tapdi();
    const cz = ayar(S.rejim, 'cerime'); if (kim === 's' || cz === 'xeber') return;
    qeyd(cz === 'minus' ? 'faul-' : 'faul'); novbetiSoz();
  }
  function pauza() {
    if (!G || G.hal !== 'gedir') return; dondur('pauza'); kulak.dayan();
    const d = document.createElement('div'); d.className = 'pauza';
    d.innerHTML = '<div><h1>Pauza</h1><div class="sutun"><button class="d esas" data-act="davam">Davam et</button><button class="d ikinci" data-act="bitir">Növbəni bitir</button></div></div>';
    O.append(d);
  }
  function dayandir() { clearInterval(saatT); saatT = null; sonSan = -1; kulak.dayan(); if (oyaq) { oyaq.release().catch(() => {}); oyaq = null; } }
  function bitir(basliq) { dayandir(); G.hal = 'son'; SES.cal('bitdi'); SES.titre([200, 100, 200, 100, 400]); G.basliq = basliq; sonHtml(); PR.soz(S.rejim, G.netice.filter((x) => x.n === 'tapdi').length); }
  const AD = { tapdi: 'Tapıldı', kec: 'Keçildi', faul: 'Faul', 'faul-': 'Faul, −1', vaxt: 'Vaxt bitdi' };
  function sonHtml() {
    const o = [...(komandada() && S.oyuncular.length ? S.komandalar : S.oyuncular)].sort((a, b) => b.xal - a.xal), n = G.netice.filter((x) => x.n === 'tapdi').length;
    O.innerHTML = `<div class="son"><p>${h(G.basliq)}</p><h1>${n} söz tapıldı</h1><div class="tor">
      <section><h2>Bu növbə</h2>${G.netice.length ? `<p class="izah">Səhv yazılıbsa, sözə toxunub düzəldin.</p><ul class="neticeler">${G.netice.map((x, i) => `<li><button data-act="duzelt" data-v="${i}" class="${x.n === 'tapdi' ? 'ok' : ''}"><span>${h(x.t)}</span><em>${AD[x.n]}</em></button></li>`).join('')}</ul>` : '<p class="izah">Heç bir söz oynanmadı.</p>'}</section>
      ${o.length ? `<section><h2>Xallar</h2><ol class="xallar">${o.map((x) => `<li><span>${h(x.ad)}</span><b>${x.xal}</b></li>`).join('')}</ol></section>` : ''}</div>
      <div class="sutun"><button class="d esas" data-act="son-novbeti">${o.length > 1 ? (komandada() ? 'Növbəti komanda' : 'Növbəti oyunçu') : 'Yenidən oyna'}</button><button class="d ikinci" data-act="son-carx">Çarxı fırlat</button><button class="link" data-act="cix">Menyuya qayıt</button></div></div>`;
  }
  function cix() { dayandir(); G = null; O.hidden = true; O.innerHTML = ''; document.body.classList.remove('oyunda'); yaz(); ciz(true); }

  /* ---------- Şəkil ---------- */
  let oxunan = null;
  async function sekiller(fayllar) {
    fayllar = [...fayllar].filter((f) => f.type.startsWith('image/')); if (!fayllar.length) return;
    oxunan = null; const setirler = []; let xeta = '', qeyd2 = '', legv = false;
    P.oncancel = () => { legv = true; };
    pencere('<h2>Şəkil oxunur</h2><p id="oxhal">Hazırlanır…</p><progress id="oxp" max="1" value="0"></progress>');
    for (let i = 0; i < fayllar.length && !legv; i++) {
      if (window.ELYAZI.acar()) {
        $('#oxhal').textContent = `Claude oxuyur, şəkil ${i + 1} / ${fayllar.length}. Yarım dəqiqə çəkə bilər.`; $('#oxp').removeAttribute('value');
        try { setirler.push(...await window.ELYAZI.oxu(fayllar[i])); continue; } catch (e) { console.warn(e); qeyd2 = (e.izah || 'Claude şəkli oxuya bilmədi.') + ' Şəkli telefonun öz oxuyucusu oxudu, əl yazısında səhvlər ola bilər.'; }
        if (legv) break;
      }
      try {
        setirler.push(...await window.SEKIL.oxu(fayllar[i], S.dil, (mer, p) => { const a = $('#oxhal'), b = $('#oxp'); if (a) { a.textContent = mer === 'oxu' ? `Şəkil ${i + 1} / ${fayllar.length}` : 'Oxuma mühərriki yüklənir (yalnız ilk dəfə)'; b.value = p; } }));
      } catch (e) { console.error(e); xeta = e.message === 'internet' || !navigator.onLine ? 'Oxuma mühərriki yüklənmədi. Bir dəfə internetə qoşulub yenidən yoxlayın.' : 'Bu şəkli oxumaq alınmadı. Başqa şəkil yoxlayın.'; }
    }
    P.oncancel = null; if (legv) return;
    oxunan = { setirler, rejim: window.ELYAZI.acar() && !qeyd2 ? 'setir' : window.SEKIL.rejimTap(setirler), qeyd: qeyd2 };
    if (!window.SEKIL.sozler(setirler, 'soz').length) { oxunan = null; return pencere(`<h2>Söz tapılmadı</h2><p class="izah">${xeta || 'Şəkildə aydın yazı görünmədi. Daha yaxından və işıqlı çəkin.'}</p><button class="d ikinci" data-act="bagla">Bağla</button>`); }
    yoxlaHtml();
  }
  function yoxlaHtml() {
    const x = window.SEKIL.sozler(oxunan.setirler, oxunan.rejim);
    pencere(`<h2>${x.length} söz tapıldı</h2><p class="izah">Səhv oxunanı düzəldin, lazımsızın işarəsini götürün. Sarı olanlara proqram əmin deyil.</p>${oxunan.qeyd ? `<p class="izah"><b>${h(oxunan.qeyd)}</b></p>` : ''}
      ${secim('ox-rejim', oxunan.rejim, [['setir', 'Hər sətir bir ifadə'], ['soz', 'Hər söz ayrıca']])}
      <div class="yoxla">${x.map((w) => `<label class="${w.e < 70 ? 'subheli' : ''}"><input type="checkbox" ${w.sec ? 'checked' : ''} aria-label="Seç"><input type="text" value="${h(w.t)}" aria-label="Söz"></label>`).join('')}</div>
      <div class="sira"><button class="d ikinci" data-act="bagla">Ləğv et</button><button class="d esas" data-act="ox-saxla">Yadda saxla</button></div>`, 'genis');
  }

  function elyaziHtml() {
    const var_ = window.ELYAZI.acar();
    pencere(`<h2>Əl yazısını oxutmaq</h2>
      <h3>Açarla, oyunun içində</h3><p class="izah">Şəkli Claude oxuyur. Bunun üçün öz Claude API hesabınız və balansınız lazımdır, bir şəkil təxminən 2–5 sent tutur.</p>
      <ol class="addim"><li><a href="https://platform.claude.com" target="_blank" rel="noopener">platform.claude.com</a> saytında hesab açın, balans artırın və aylıq xərc limiti qoyun.</li><li>«API keys» bölməsində açar yaradıb bura yapışdırın.</li></ol>
      <form data-form="acar"><div class="sira"><input name="k" type="password" autocomplete="off" placeholder="${var_ ? 'Açar yazılıb, dəyişmək üçün yenisini yazın' : 'sk-ant-…'}" aria-label="Claude API açarı"><button class="d esas">Qoş</button></div></form>
      <p class="izah">Açar yalnız bu telefonda saxlanır, başqa oyunçulara getmir. Başqasının telefonuna yazmayın.</p>${var_ ? '<button class="link" data-act="acar-sil">Açarı bu telefondan sil</button>' : ''}
      <h3>Açarsız, Claude tətbiqi ilə</h3><p class="izah">Göstərişi kopyalayın, şəkillə birlikdə Claude tətbiqinə göndərin. Gələn siyahını «Klaviatura ilə yaz» xanasına yapışdırın.</p>
      <div class="sira"><button class="d ikinci" data-act="gosteris">Göstərişi kopyala</button><button class="d ikinci" data-act="bagla">Bağla</button></div>`, 'genis');
  }
  function sozAc(i) {
    const w = S.sozler[i]; if (!w) return;
    pencere(`<h2>Sözü düzəlt</h2><form data-form="duzelis" data-i="${i}"><label>Söz<input name="t" value="${h(w.t)}" maxlength="60" autocomplete="off"></label>
      <label>Qadağan köklər<input name="k" value="${h(w.k || '')}" placeholder="${h([...new Set(K.kokler(w.t).map((x) => x.k))].join(', '))}" autocomplete="off"><small>Boş qalsa, proqram özü tapır.</small></label>
      <label>Səssiz sinemada səviyyə<select name="sv">${[['', 'Avtomatik'], ['sade', 'Sadə'], ['orta', 'Orta'], ['cetin', 'Çətin']].map(([v, a]) => `<option value="${v}" ${v === (w.sv || '') ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
      <div class="sira"><button type="button" class="d ikinci" data-act="soz-sil" data-v="${i}">Sil</button><button class="d esas">Yadda saxla</button></div><button type="button" class="link" data-act="bagla">Bağla</button></form>`);
  }
  const elaveOldu = (n, teze) => { teklifTeze = n ? teze : null; teklifNov = 0; get('sozler'); bildir(n ? `${n} söz əlavə olundu` : 'Bu sözlər artıq siyahıdadır'); };
  const cevir = (k) => { S[k] = !S[k]; yaz(); ciz(); };

  /* Profil: ad bir dəfə soruşulur (otaq yaradanda və ya qoşulanda), qazanılan xal ekranda yazılır */
  let adSon = null;
  const adForma = (bas, izah, forma, duyme) => pencere(`<h2>${bas}</h2><p class="izah">${izah}</p><form class="sira" data-form="${forma}"><input name="ad" maxlength="20" placeholder="Nikneym" aria-label="Nikneym" autocomplete="off" autofocus><button class="d esas">${duyme}</button></form><p class="adxeta" role="alert" hidden></p><button class="link" data-act="bagla">Ləğv et</button>`);
  function adSor(fn) { adSon = fn; const x = RY.dolu(); adForma(x ? `«${h(x)}» başqasındadır` : 'Nikneym yaz və qoşul', x ? 'Hər nikneym bir nəfərindir. Başqasını yaz.' : `Digər oyunçular bu adı görəcək${RY.varmi ? ', reytinqdə də. Hər nikneym bir nəfərindir' : ''}.`, 'ad-sor', 'Qoşul'); }
  /* Yazılan nikneymi yoxlayır: olarsa, onu qaytarır, olmazsa, səbəbini formanın altında yazır */
  async function adYoxla(f, t, teze) {
    if (f.dataset.gedir) return ''; const p = f.nextElementSibling, x = (m) => { p.textContent = m; p.hidden = !m; return ''; }, a = PR.sade(t); if (!a) return x('Nikneym yaz.'); x('');
    const s = PR.tutulub(a, teze); if (s) return x(s === 'bot' ? `${a} proqramın öz oyunçusudur, başqasını yaz.` : 'Bu nikneym o biri profilindədir, başqasını yaz.');
    f.dataset.gedir = 1; const dolu = await RY.tutulub(a); delete f.dataset.gedir; return dolu ? x('Bu nikneym tutulub, başqasını yaz.') : f.isConnected ? a : '';
  }
  const adYazildi = () => RY.sinx().then(() => { if (RY.dolu()) bildir(`«${RY.dolu()}» tutulub, başqasını yaz`); });
  const prPencere = () => pencere(`<h2>Profil</h2>${PR.profiller(h, OTAQ.icinde())}<div class="sutun ust10">${document.body.classList.contains('oyunda') ? '' : '<button class="d ikinci" data-act="pr-bax">Profil səhifəsi: şəkil, ad, nəticələr</button>'}<button class="link" data-act="bagla">Bağla</button></div>`);
  const ryYer = () => ($('#ryic') ? { el: $('#ryic'), h } : null); if (RY.varmi) setInterval(() => { if (gorunus === 'reytinq' && !document.hidden) RY.yukle(ryYer, true); }, 10000); // açıq cədvəl özü yenilənir
  PR.dinle(({ xal, s, artdi }) => { bildir(artdi ? `Səviyyə ${s}${PR.unvan(s) === PR.unvan(s - 1) ? '' : ': ' + PR.unvan(s)}! +${xal} xal` : `+${xal} xal`); RY.deyisdi(); });
  /* «Tərs səs» bir telefonda, otaqsız: js/ters.js */
  let tersT = null;
  function tersAc() {
    if (OTAQ.icinde()) return; SES.oyat(); O.hidden = false; O.className = ''; document.body.classList.add('oyunda');
    tersT = window.TERS.tek({ O, h, SES, bildir, tapildi: () => PR.soz('ters', 1), cixdi: () => { tersT = null; O.hidden = true; O.innerHTML = ''; document.body.classList.remove('oyunda'); ciz(true); } });
  }

  const OTAQ = window.OTAQ_QUR({ PAD, adSor, oynaAc: (id) => { oynaId = id; get('oyna'); }, S, $, $$, h, K, SES, O, yaz, ciz, get, bildir, sor, secim, acarHtml, ayar, ayarHtml, vaxtHtml, menbeHtml, verenHtml, qalanHtml, vaxtYaz, tesaduf, kimlik, REJIM, mikGoster, hovuz, cesaretHovuz, qalanSay, carxHtml, sozOlcu, islenen: () => islenen, gorunus: () => gorunus, pencere: () => P });

  /* ---------- Hadisələr ---------- */
  const ACT = {
    get: (v) => { if (firlanir) return; if (['otaq', 'profil', 'reytinq', 'sohbet'].includes(v) && gorunus === 'oyun') history.pushState({ qur: 1 }, ''); get(v); }, bagla,
    rejim: (v) => { S.rejim = v; yaz(); ciz(); },
    oyunac: (v) => { history.pushState({ qur: 1 }, ''); if (REJIM[v]) { S.rejim = v; yaz(); get('qur'); } else if (v === 'kart') get('kart'); else { oynaId = v; get('oyna'); } },
    vaxt: (v) => { const m = S.rejim; S.vaxt[m] = Math.max(5, Math.min(3600, S.vaxt[m] + +v)); yaz(); ciz(); },
    seviyye: (v) => { S.seviyye = v; yaz(); ciz(); }, sinemaOz: () => cevir('sinemaOz'),
    menbe: (v) => { S.menbe[v] = !S.menbe[v]; yaz(); ciz(); },
    kateq: (v) => { S.kateq = S.kateq.includes(v) ? S.kateq.filter((x) => x !== v) : [...S.kateq, v]; yaz(); ciz(); },
    'mik-sina': mikSina, 'mik-basqa': mikBasqa,
    'mik-yeniden': () => { const m = $('#mik'); if (m) { m.className = ''; m.textContent = 'Mikrofon açılır…'; } G ? kulak.yenile() : OTAQ.mikYenile(); },
    'mik-yandir': () => { if (!SES.varmi) return bildir(MIK.yoxdur); S.mikrofon = true; yaz(); $('#mik').textContent = 'Mikrofon açılır…'; kulak.basla(); },
    mikrofon: () => { sinaqDayan(); if (!S.mikrofon && !SES.varmi) return bildir('Bu brauzer səsi tanımır. Chrome və ya Edge ilə açın.'); cevir('mikrofon'); },
    ses: (id) => { const v = !ayar(id, 'ses'); ayarQoy(id, 'ses', v); ciz(); if (v) { SES.oyat(); SES.cal(OY.hamisi[id].ayar[2]); } },
    vib: (id) => { const v = !ayar(id, 'vib'); ayarQoy(id, 'vib', v); ciz(); if (v) SES.titre(80); },
    cerime: (v) => { const [id, c] = v.split(':'); ayarQoy(id, 'cerime', c); ciz(); }, teklif: () => cevir('teklif'),
    sina: () => { SES.oyat(); qirmizi(); document.body.classList.add('sinaq'); setTimeout(() => document.body.classList.remove('sinaq'), 1200); },
    bolgu: (v) => { S.bolgu = v; novbeDuzelt(); yaz(); ciz(); },
    qarisdir: () => { qarisdir(); yaz(); ciz(); bildir('Komandalar təsadüfi bölündü'); },
    loqo: (_, b) => uzVur(b),
    'komanda-elave': () => { S.komandalar.push({ id: kimlik(), ad: `${S.komandalar.length + 1}-ci komanda`, xal: 0, son: '' }); yaz(); ciz(); },
    'komanda-sil': (v) => { S.komandalar = S.komandalar.filter((k) => k.id !== v); novbeDuzelt(); yaz(); ciz(); },
    'oyuncu-sil': (v) => { if (firlanir) return; S.oyuncular = S.oyuncular.filter((o) => o.id !== v); novbeDuzelt(); yaz(); ciz(); },
    'xal-sifir': async () => { if (await sor('Bütün xallar sıfırlansın?', 'Sıfırla')) { [...S.oyuncular, ...S.komandalar].forEach((o) => { o.xal = 0; }); yaz(); ciz(); } },
    'islenen-sifir': async () => { const c = S.rejim === 'cesaret'; if (await sor(`Bu oyunda çıxmış ${c ? 'suallar' : 'sözlər'} sıfırlansın? Hamısı yenidən çıxa biləcək.`, 'Sıfırla')) { (c ? [...cesaretHovuz('dogru', true), ...cesaretHovuz('cesaret', true)] : hovuz(true)).forEach((x) => islenen.delete(x.a)); yaz(); ciz(); bildir('Sıfırlandı'); } },
    'elave-sil': (v) => { const [n, i] = v.split(':'); S.elave[n].splice(+i, 1); yaz(); ciz(); },
    basla: () => S.rejim === 'cesaret' ? get('carx') : basla(),
    'sifirla-basla': () => { hovuz(true).forEach((x) => islenen.delete(x.a)); yaz(); basla(); },
    'soz-elave': () => { bagla(); get('sozler'); },
    hazir: say3, tapdi, kec, faul: () => faul(), pauza, cix,
    davam: () => { $('.pauza').remove(); davam(); if (S.mikrofon && !G.sin) kulak.basla(); },
    bitir: () => { $('.pauza').remove(); G.netice.push({ ...G.soz, n: 'kec' }); bitir('Növbə bitdi'); },
    'faul-e': () => faulBitir('e'), 'faul-g': () => faulBitir('g'), 'faul-s': () => faulBitir('s'),
    duzelt: (v) => { const x = G.netice[v]; deyisXal(x.n, -1); x.n = x.n === 'tapdi' ? 'kec' : 'tapdi'; deyisXal(x.n, 1); yaz(); sonHtml(); },
    'son-novbeti': () => { novbeti(); yaz(); basla(); }, 'son-carx': () => { novbeti(); cix(); get('carx'); },
    dilim: (v) => { if (firlanir) return; dilimQoy(S.carx.say + +v); ciz(); },
    'dilim-sil': (v) => { if (firlanir) return; S.carx.elave.splice(+v, 1); yaz(); ciz(); }, firlat,
    'carx-e': () => { S.novbe.e = carxOyuncu.id; if (S.novbe.g === S.novbe.e) S.novbe.g = ''; yaz(); basla(); },
    'carx-g': () => { S.novbe.g = carxOyuncu.id; if (S.novbe.e === S.novbe.g) S.novbe.e = S.oyuncular.find((o) => o.id !== carxOyuncu.id).id; yaz(); bagla(); ciz(); bildir(`${carxOyuncu.ad} tapacaq. İzah edəni də fırladın.`); },
    qurasdir,
    'baza-ac': (v) => { acikSiyahi = acikSiyahi === v ? '' : v; ciz(); },
    'baza-oyna': (v) => { // seçimi qurub gəldiyi səhifəyə (oyuna və ya otağa) qayıdır
      if (v === 'oz') { if (S.rejim === 'cesaret') S.rejim = 'soz'; S.veren[S.rejim] = 'oz'; } else { S.rejim = 'soz'; S.veren.soz = 'proqram'; S.kateq = ['ifade']; }
      if (sozdenGeri !== 'otaq') sozdenGeri = 'qur'; yaz(); history.back(); bildir(v === 'oz' ? 'Öz sözləriniz seçildi' : 'Yalnız söz birləşmələri seçildi');
    },
    'soz-geri': () => history.back(),
    veren: (v) => { S.veren[S.rejim] = v; yaz(); ciz(); }, dc: dcVer,
    'verilen-sil': async () => { const acik = P.open; if (await sor('Yazılan sözlərin hamısı silinsin?', 'Sil')) { S.verilen = []; yaz(); } if (acik) basla(); else ciz(); }, 'dc-vaxt': (v, b) => dcSaat(b), 'dc-imtina': () => { bagla(); ciz(); },
    'dc-oldu': () => { const x = xalYeri(carxOyuncu.id); if (x) { x.xal++; yaz(); } SES.cal('tapdi'); bagla(); ciz(); PR.soz('cesaret', 1); },
    'pr-ac': () => { if (!PR.ad() || RY.dolu()) adSor(() => { ciz(); bildir('Profilin hazırdır'); }); else prPencere(); },
    'pr-bax': () => { bagla(); get('profil'); },
    'pr-kec': (v) => { if (OTAQ.icinde()) return; RY.sinx(); if (!PR.kec(+v)) return; bagla(); ciz(); bildir(PR.ad() ? `${PR.ad()} profilinə keçdin` : 'Profil dəyişdi'); RY.deyisdi(); },
    'pr-yeni': () => adForma('İkinci profil', 'Xalı və səviyyəsi ayrıca yığılır. İstədiyin vaxt o birinə keçə bilərsən.', 'pr-yeni', 'Əlavə et'),
    'profil-reng': (v) => { PR.rengYaz(+v); ciz(); RY.deyisdi(); },
    'profil-cins': (v) => { const y = scrollY; PR.cinsYaz(v); ciz(); scrollTo(0, y); }, 'profil-sekil': (v) => { const y = scrollY; PR.sekilYaz(v); ciz(); scrollTo(0, y); bildir(v ? 'Şəklin seçildi' : 'Şəkil götürüldü'); },
    'pr-sil': async () => { if (OTAQ.icinde()) return bildir('Əvvəl otaqdan çıx.'); const a = PR.ad(); if (!await sor(`${a ? `«${a}» profili` : 'Bu profil'} silinsin? Nikneym, şəkil, xal və nəticələr geri qayıtmayacaq.`, 'Sil')) return; await RY.sil(); PR.sil(); get('oyun'); bildir('Profil silindi'); },
    'ry-nov': (v) => { RY.novSec(v); ciz(); },
    'ry-qosul': async () => { const ok = await RY.qosul(true); if (gorunus === 'reytinq') ciz(); bildir(ok ? 'Reytinqdə görünürsən' : 'İnternet olanda görünəcəksən'); },
    'ry-cix': async () => { if (!await sor('Nikneymin və xalın reytinqdən silinsin?', 'Sil')) return; const ok = await RY.qosul(false); if (gorunus === 'reytinq') ciz(); bildir(ok ? 'Reytinqdən silindin' : 'İnternet olanda siyahıdan silinəcəksən'); },
    'ters-tek': tersAc, 'ters-et': (v) => { if (tersT) tersT(v); },
    'dc-sifir': (v) => { cesaretHovuz(v, true).forEach((x) => islenen.delete(x.a)); yaz(); dcVer(v); },
    sekil: () => $('#fayl').click(), kamera: () => $('#kamera').click(),
    'ox-rejim': (v) => { oxunan.rejim = v; yoxlaHtml(); },
    'ox-saxla': () => { const t = $$('.yoxla label').filter((l) => $('[type=checkbox]', l).checked).map((l) => $('[type=text]', l).value); bagla(); elaveOldu(sozElave(t), t); },
    elyazi: elyaziHtml, 'acar-sil': () => { window.ELYAZI.yaz(''); bagla(); ciz(); bildir('Açar silindi.'); },
    gosteris: async () => { const t = window.ELYAZI.GOSTERIS + '\n- Cavabda yalnız siyahını ver: hər sətirdə bir bənd, başqa heç nə.'; try { await navigator.clipboard.writeText(t); bildir('Göstəriş kopyalandı.'); } catch { bildir('Kopyalamaq alınmadı.'); } },
    'soz-ac': (v) => sozAc(+v), 'soz-sil': (v) => { S.sozler.splice(+v, 1); yaz(); bagla(); ciz(); },
    'teklif-al': (v) => { sozElave([v]); ciz(); }, 'teklif-basqa': () => { teklifNov++; ciz(); },
    'teklif-hamisi': () => { const n = sozElave($$('.teklif button').map((b) => b.dataset.v)); ciz(); bildir(`${n} söz əlavə olundu`); },
    kopya: () => navigator.clipboard.writeText(S.sozler.map((w) => w.t).join('\n')).then(() => bildir('Kopyalandı. Başqa cihazda «Klaviatura ilə yaz» xanasına yapışdırın.'), () => bildir('Kopyalamaq alınmadı.')),
    'hamisini-sil': async () => { if (await sor(`${S.sozler.length} sözün hamısı silinsin?`, 'Sil')) { S.sozler = []; yaz(); ciz(); } }
  };
  Object.assign(ACT, OTAQ.act);
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && !b.disabled && ACT[b.dataset.act]) ACT[b.dataset.act](b.dataset.v, b); });
  // Telefonun «geri» hərəkəti seçimlərdən oyun siyahısına qaytarsın
  addEventListener('popstate', () => {
    if (G || document.body.classList.contains('oyunda')) return;
    if (gorunus === 'sozler') { bagla(); get(sozdenGeri); } else if (gorunus === 'carx') { bagla(); history.pushState({ qur: 1 }, ''); get('qur'); } else if (gorunus === 'oyna' && kartdir()) get('kart'); else if (['qur', 'oyna', 'kart', 'otaq', 'profil', 'reytinq', 'sohbet'].includes(gorunus)) get('oyun');
  });
  document.addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target, d = new FormData(f), ad = f.dataset.form;
    if (ad === 'profil-ad') { const x = await adYoxla(f, d.get('ad')); if (x) { PR.adYaz(x); ciz(); bildir('Saxlandı'); adYazildi(); } return; }
    if (ad === 'ad-sor') { SES.oyat(); const x = await adYoxla(f, d.get('ad')), fn = adSon; if (!x) return; PR.adYaz(x); adSon = null; bagla(); prCiz(); adYazildi(); if (fn) fn(x); return; }
    if (ad === 'pr-yeni') { const x = await adYoxla(f, d.get('ad'), true); if (!x || OTAQ.icinde()) return; RY.sinx(); if (!PR.elave(x)) return; bagla(); ciz(); bildir(`${x} profili hazırdır`); adYazildi(); return; }
    if (OTAQ.form(ad, d, f)) return;
    if (ad === 'acar') { const k = d.get('k').trim(); if (!/^sk-ant-\S{10,}$/.test(k)) return bildir('Açar «sk-ant-» ilə başlamalıdır.'); window.ELYAZI.yaz(k); bagla(); ciz(); return bildir('Claude qoşuldu. İndi şəkil seçin.'); }
    if (ad === 'oyuncu') {
      const t = d.get('ad').replace(/\s+/g, ' ').trim(); if (!t) return;
      if (S.oyuncular.some((o) => K.kicik(o.ad) === K.kicik(t))) return bildir('Bu ad artıq var.');
      if (firlanir) return;
      S.oyuncular.push({ id: kimlik(), ad: t, xal: 0 });
      yaz(); ciz(); const i = $('[data-form=oyuncu] input'); if (i) i.focus({ preventScroll: true });
    }
    if (ad === 'verilen') {
      const i = f.querySelector('input'), t = d.get('t').replace(/\s+/g, ' ').trim(); if (!A(t)) return;
      if (S.verilen.some((x) => A(x.t) === A(t))) bildir('Bu söz artıq yazılıb.'); else { S.verilen.push({ t, kim: d.get('kim') || '' }); yaz(); bildir('Söz əlavə olundu'); }
      i.value = ''; i.focus({ preventScroll: true }); $$('.verilensay').forEach((x) => { x.innerHTML = verilenSay(); });
    }
    if (ad === 'dilim') { const t = d.get('t').replace(/\s+/g, ' ').trim(); if (t && !firlanir) { S.carx.elave.push(t); yaz(); ciz(); } }
    if (ad === 'soz') { const t = d.get('t').split(/[\n,;]+/).filter((x) => x.trim()); if (t.length) elaveOldu(sozElave(t), t); }
    if (ad === 'cesaret') { const t = d.get('t').trim(); if (t) { S.elave[d.get('nov')].push(t); yaz(); ciz(); bildir('Əlavə olundu'); } }
    if (ad === 'duzelis') {
      const i = +f.dataset.i, t = d.get('t').trim(); if (!A(t)) return bildir('Söz boş ola bilməz.');
      if (S.sozler.some((w, j) => j !== i && A(w.t) === A(t))) return bildir('Bu söz artıq var.');
      const w = { t }; if (d.get('k').trim()) w.k = d.get('k').trim(); if (d.get('sv')) w.sv = d.get('sv');
      S.sozler[i] = w; yaz(); bagla(); ciz();
    }
  });
  document.addEventListener('change', (e) => {
    const t = e.target, r = (x) => parseInt(x, 10) || 0;
    if (OTAQ.deyisdi(t)) return;
    if (t.dataset.kecir) { oyuncu(t.dataset.kecir).k = t.value; yaz(); ciz(); }
    else if (t.dataset.komad) { const k = komanda(t.dataset.komad); k.ad = t.value.replace(/\s+/g, ' ').trim() || k.ad; yaz(); ciz(); }
    else if (t.dataset.vaxt) { const b = $$('[data-vaxt]').map((x) => r(x.value)); S.vaxt[S.rejim] = Math.max(5, Math.min(3600, b[0] * 60 + Math.min(59, b[1]))); yaz(); ciz(); }
    else if (t.dataset.novbe) { const k = t.dataset.novbe, d = k === 'e' ? 'g' : 'e'; if (S.novbe[d] === t.value) S.novbe[d] = S.novbe[k]; S.novbe[k] = t.value; yaz(); ciz(); }
    else if ('dil' in t.dataset) { S.dil = t.value; yaz(); }
    else if ('dilim' in t.dataset) { if (!firlanir) dilimQoy(r(t.value)); ciz(); }
    else if (t.type === 'file') { sekiller(t.files); t.value = ''; }
  });
  document.addEventListener('input', (e) => { if ('axtar' in e.target.dataset) { axtaris = e.target.value; $('#siyahi').innerHTML = siyahiHtml(); } else if ('ifaxtar' in e.target.dataset) $('.ifadeler').innerHTML = ifadeHtml(e.target.dataset.ifaxtar, e.target.value); });
  document.addEventListener('focusin', (e) => { if (e.target.matches('[data-vaxt],[data-dilim]')) e.target.select(); });
  document.addEventListener('paste', (e) => { if (gorunus === 'sozler' && !G && e.clipboardData.files.length) { e.preventDefault(); sekiller(e.clipboardData.files); } });
  document.addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); if (gorunus !== 'sozler' && !G) get('sozler'); } });
  document.addEventListener('drop', (e) => { if (e.dataTransfer.files.length) { e.preventDefault(); if (!G) sekiller(e.dataTransfer.files); } });
  document.addEventListener('keydown', (e) => {
    if (!G || P.open) return;
    const f = { ' ': tapdi, ArrowRight: kec, f: faul, F: faul, Escape: () => G.hal === 'pauza' ? ACT.davam() : pauza() }[e.key];
    if (!f || !['gedir', 'pauza'].includes(G.hal) || (G.hal === 'pauza' && e.key !== 'Escape')) return;
    e.preventDefault(); if (!e.repeat) f();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G && G.hal === 'gedir') pauza(); });
  if ('serviceWorker' in navigator && isSecureContext && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').then((r) => {
      // Oyun arxa fonda qalıb qayıdanda yeni versiyanı yoxla (oyun və ya otaq gedirsə, toxunma)
      document.addEventListener('visibilitychange', () => { if (!document.hidden && !G && !OTAQ.icinde()) r.update().catch(() => {}); });
    }).catch(() => {});
  }
  if (!OTAQ.acilis()) ciz();
})();
