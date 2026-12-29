/* Canlı danışıq: səs telefondan telefona birbaşa gedir (WebRTC), otağın əlaqəsi yalnız tanışlıq üçündür. R.sd: danışanlar [{id, k, s}] (k: qoşulma nişanı, s: mikrofon bağlıdır) */
(function (g) {
  const COX = 8, YOX = 20000, BUZ = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  const varmi = !!(g.RTCPeerConnection && g.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  /* Sahibin telefonunda. true — vəziyyət dəyişib */
  function emr(R, id, v) {
    const l = R.sd || [], x = l.find((y) => y.id === id);
    if (!v || typeof v !== 'object') { if (!x) return false; R.sd = l.filter((y) => y !== x); return true; }
    if (typeof v.k !== 'string' || !v.k || v.k.length > 40 || (!x && l.length >= COX) || (x && x.k === v.k && x.s === !!v.s)) return false;
    R.sd = [...l.filter((y) => y !== x), { id, k: v.k, s: !!v.s }]; return true;
  }
  function qur(d) {
    const { $, h } = d; let axin = null, k = '', sus = false, qosulur = false, sonEt = 0, acilib = false; const L = new Map(); // id → əlaqə
    const canli = () => !!axin, indi = () => Date.now(), trek = () => axin && axin.getAudioTracks()[0];
    document.body.insertAdjacentHTML('beforeend', `<button id="danduyme" data-act="o-danac" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zm-7 9a7 7 0 0 0 6 6.900V22h2v-4.100A7 7 0 0 0 19 11h-2a5 5 0 0 1-10 0z"/><path class="xett" d="M4 3l17 17"/></svg><b hidden></b></button><div id="danpanel" role="dialog" aria-label="Canlı danışıq" hidden></div><div id="danses" hidden></div>`);
    const duyme = $('#danduyme'), panel = $('#danpanel'), sesler = $('#danses');
    const yolla = (kime, x) => d.gonder({ t: 'rtc', id: d.men, kime, ...x });

    function bagla(p) { if (p.pc) { p.pc.ontrack = p.pc.onconnectionstatechange = null; p.pc.close(); p.pc = null; } }
    function sil(id) { const p = L.get(id); if (p) { bagla(p); p.au.remove(); L.delete(id); } }
    function pc(p) {
      bagla(p); const c = p.pc = new RTCPeerConnection({ iceServers: BUZ }); p.bas = indi(); p.pozuldu = 0;
      c.ontrack = (e) => { p.au.srcObject = e.streams[0] || new MediaStream([e.track]); cal(p); };
      c.onconnectionstatechange = () => { if (p.pc !== c) return; const s = c.connectionState; if (s === 'connected') { p.var_ = true; p.pozuldu = 0; p.cehd = 0; cal(p); } else if (s === 'failed' || s === 'disconnected') { p.pozuldu = p.pozuldu || indi(); p.var_ = false; } ciz(); };
      c.addTrack(trek(), axin); return c;
    }
    const cal = (p) => { const s = p.au.play(); if (s) s.catch(() => {}); };
    /* Ünvanlar tək-tək yox, bir dəfəyə göndərilir: yolda itən hissə qalmasın */
    const yig = (c) => new Promise((ok) => { if (c.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 2500); c.addEventListener('icegatheringstatechange', () => { if (c.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); });
    async function teklif(p) {
      const n = p.n = Math.max(p.n + 1, Math.floor(indi() / 1000)); // səhifədə əlaqə yenidən qurulanda da köhnədən böyük olsun
      p.sdp = ''; p.cavab = false; const c = pc(p);
      try { await c.setLocalDescription(await c.createOffer()); await yig(c); if (p.pc !== c) return; p.sdp = c.localDescription.sdp; p.son = indi(); yolla(p.id, { n, k, q: p.k, o: p.sdp }); } catch (e) { console.warn('danışıq', e.message); }
    }
    async function geldi(m) { // m: {id, n, k (onun nişanı), q (mənim nişanım), o | c}
      if (!canli() || m.q !== k || typeof m.id !== 'string' || !Number.isInteger(m.n)) return; const p = L.get(m.id); if (!p || p.k !== m.k) return;
      try {
        if (typeof m.o === 'string' && !p.men_) {
          if (m.n === p.n) { if (p.sdp) yolla(p.id, { n: p.n, k, q: p.k, c: p.sdp }); return; } if (m.n < p.n) return;
          p.n = m.n; p.sdp = ''; const c = pc(p); await c.setRemoteDescription({ type: 'offer', sdp: m.o }); await c.setLocalDescription(await c.createAnswer()); await yig(c); if (p.pc !== c) return; p.sdp = c.localDescription.sdp; yolla(p.id, { n: p.n, k, q: p.k, c: p.sdp });
        } else if (typeof m.c === 'string' && p.men_ && m.n === p.n && !p.cavab && p.pc && p.pc.signalingState === 'have-local-offer') { p.cavab = true; await p.pc.setRemoteDescription({ type: 'answer', sdp: m.c }); }
      } catch (e) { console.warn('danışıq', e.message); }
    }
    /* Otağın vəziyyəti ilə tutuşdur: yeni danışana qoşul, çıxanı bağla */
    function uygun() {
      const D = d.D(); if (!D) return; const l = D.sd || [], oz = l.find((x) => x.id === d.men);
      if (canli() ? !oz || oz.k !== k || oz.s !== sus : oz && !qosulur) { if (indi() - sonEt > 3000) { sonEt = indi(); d.et('danis', canli() ? { k, s: sus } : null); } }
      if (!canli()) { for (const id of [...L.keys()]) sil(id); return; }
      for (const x of l) if (x.id !== d.men) {
        let p = L.get(x.id); if (p && p.k !== x.k) { sil(x.id); p = null; }
        if (!p) { const au = document.createElement('audio'); au.autoplay = true; au.setAttribute('playsinline', ''); sesler.append(au); p = { id: x.id, k: x.k, n: 0, pc: null, au, men_: d.men < x.id, sdp: '', cavab: false, son: 0, bas: indi(), pozuldu: 0, cehd: 0, var_: false, itib: 0 }; L.set(x.id, p); if (p.men_) teklif(p); }
        p.itib = 0; p.au.muted = false;
      }
      for (const [id, p] of L) if (!l.some((x) => x.id === id)) { p.itib = p.itib || indi(); p.au.muted = !!oz; if (indi() - p.itib > 8000) sil(id); } // sahib səhifəni yeniləyəndə siyahı boşalıb tədricən dolur, səs kəsilməsin
    }
    let say = 0;
    function tik() {
      if (++say % 5) return; uygun(); // saniyədə bir
      for (const p of L.values()) {
        if (p.men_ && !p.var_) { if (p.sdp && !p.cavab && indi() - p.son > 2000) { p.son = indi(); yolla(p.id, { n: p.n, k, q: p.k, o: p.sdp }); } const ns = p.pozuldu ? indi() - p.pozuldu > 5000 : indi() - p.bas > YOX; if (ns) { p.cehd++; teklif(p); } }
        else if (!p.men_ && !p.var_ && indi() - p.bas > YOX) { p.cehd++; p.bas = indi(); }
        const r = p.pc && p.pc.getReceivers && p.pc.getReceivers()[0], sm = r && r.getSynchronizationSources ? r.getSynchronizationSources()[0] : null; p.danisir = !!sm && sm.audioLevel > 0.02;
      }
      ciz();
    }
    async function qosul() {
      if (canli() || qosulur) return; const D = d.D(); if (!D) return; if (!varmi) return d.bildir('Bu brauzerdə canlı danışıq işləmir.'); if ((D.sd || []).length >= COX) return d.bildir(`Danışıqda ən çox ${COX} nəfər ola bilər.`);
      qosulur = true; d.evvel(); ciz();
      try {
        const a = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
        if (!d.D()) { a.getTracks().forEach((x) => x.stop()); return; }
        axin = a; sus = false; k = d.kimlik(); sonEt = indi(); trek().onended = () => { if (axin === a) { cix(); d.bildir('Mikrofon kəsildi. Danışığa yenidən qoşulun.'); } }; d.et('danis', { k, s: false }); uygun();
      } catch (e) { d.bildir(e.name === 'NotAllowedError' ? 'Mikrofona icazə verilməyib. Brauzerin ayarlarında icazə verin.' : e.name === 'NotFoundError' ? 'Mikrofon tapılmadı.' : 'Mikrofon açılmadı. Bir də yoxlayın.'); } finally { qosulur = false; ciz(); d.deyisdi(); }
    }
    function cix(xeber = true) { if (axin) { const a = axin; axin = null; a.getTracks().forEach((x) => { x.onended = null; x.stop(); }); } for (const id of [...L.keys()]) sil(id); if (xeber && d.D()) { sonEt = indi(); d.et('danis', null); } ciz(); d.deyisdi(); }
    function sessiz(s) { if (!canli()) return; sus = s; trek().enabled = !s && !muveqqeti; sonEt = indi(); d.et('danis', { k, s }); ciz(); }
    /* «Tərs səs» cümləsi yazılanda başqaları onu canlı eşitməsin; ikinci mikrofon açılmır, axının surəti verilir */
    let muveqqeti = false;
    function axinVer() { if (!canli()) return null; const t = trek().clone(); t.enabled = true; muveqqeti = true; trek().enabled = false; return { axin: new MediaStream([t]), son() { muveqqeti = false; if (canli()) trek().enabled = !sus; } }; }

    function ic(D) {
      const l = D.sd || [], ad = (x) => { const p = L.get(x.id), oz = x.id === d.men, hal = oz ? (sus ? 'mikrofon bağlıdır' : '') : x.s ? 'mikrofon bağlıdır' : !canli() ? '' : p && p.var_ ? '' : p && p.cehd > 0 ? 'qoşulmur: internet birbaşa səsə icazə vermir' : 'qoşulur…'; return `<li class="${p && p.danisir ? 'danisir' : ''}"><span>${d.adi(x.id)}${oz ? ' (sən)' : ''}</span>${hal ? `<small>${hal}</small>` : ''}</li>`; };
      return `${l.length ? `<ul class="danlar">${l.map(ad).join('')}</ul>` : ''}${canli() ? `<div class="ikili"><button class="d ${sus ? 'esas' : 'ikinci'}" data-act="o-dansus">${sus ? 'Mikrofonu aç' : 'Mikrofonu bağla'}</button><button class="d ikinci" data-act="o-dancix">Danışıqdan çıx</button></div>`
        : `<button class="d ${l.length ? 'esas' : 'ikinci'}" data-act="o-danqosul" ${qosulur ? 'disabled' : ''}>${qosulur ? 'Mikrofon açılır…' : 'Danışığa qoşul'}</button><p class="izah">Uzaqda olanlar üçündür. Yan-yana oturanda səs cingildəyir.</p>`}`;
    }
    function ciz() {
      const D = d.D(); if (!D) { duyme.hidden = panel.hidden = true; acilib = false; const y0 = $('#odanis'); if (y0) y0.hidden = true; return; }
      const lobbi = D.hal === 'lobbi', l = D.sd || [], y = $('#odanis'), q = $('#tercanli'); duyme.hidden = lobbi || !!q; /* «Tərs səs»də düymə aşağıdakı zolaqdadır */ if (lobbi) acilib = false; panel.hidden = !acilib;
      duyme.className = `${canli() ? (sus ? 'sus' : 'canli') : ''} ${['gedir', 'faul', 'pauza'].includes(D.hal) ? 'kartda' : ''}`; duyme.setAttribute('aria-label', canli() ? (sus ? 'Canlı danışıq, mikrofon bağlıdır' : 'Canlı danışıq açıqdır') : 'Canlı danışıq'); duyme.setAttribute('aria-expanded', acilib); const b = $('b', duyme); b.hidden = !l.length; b.textContent = l.length;
      const yaz = (el, html) => { if (el._h !== html) { el.innerHTML = html; el._h = html; } };
      if (q) { q.dataset.act = canli() ? 'o-danac' : 'o-danqosul'; q.disabled = qosulur; q.className = `d ikinci ${canli() ? (sus ? 'sus' : 'canli') : ''}`; yaz(q, (qosulur ? 'Mikrofon açılır…' : !canli() ? 'Canlı danışığa qoşul' : sus ? 'Mikrofon bağlıdır' : 'Canlı danışıq') + (l.length && !qosulur ? ` (${l.length})` : '')); }
      if (acilib) yaz(panel, `<header><h2>Canlı danışıq</h2><button data-act="o-danac" aria-label="Bağla">×</button></header>${ic(D)}`); if (y && lobbi) { y.hidden = false; yaz(y, `<h2>Canlı danışıq</h2>${ic(D)}`); }
    }
    addEventListener('pointerup', () => { for (const p of L.values()) if (p.au.srcObject && p.au.paused) cal(p); }); // brauzer səsi saxlayıbsa, toxunuş açır
    addEventListener('pointerdown', (e) => { if (acilib && e.target.closest && !e.target.closest('#danpanel, #danduyme, #tercanli')) { acilib = false; ciz(); } });
    addEventListener('pagehide', () => { if (axin) cix(); });
    const act = { 'o-danac': () => { acilib = !acilib; ciz(); }, 'o-danqosul': qosul, 'o-dancix': () => cix(), 'o-dansus': () => sessiz(!sus) };
    return { act, tik, ciz, geldi, uygun, cix, canli, axinVer, baglar: L };
  }
  g.DANISIQ = { emr, qur, COX, varmi };
})(typeof window !== 'undefined' ? window : globalThis);
