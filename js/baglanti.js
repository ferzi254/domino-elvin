/* Telefonlar arasında əlaqə. Mesajlar iki açıq MQTT serverindən eyni vaxtda keçir (biri düşsə, o biri qalır).
   Məzmun otaq kodundan alınan açarla şifrələnir (AES-GCM): server yalnız şifrəli bayt görür. */
(function (g) {
  const SERVERLER = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const enc = new TextEncoder(), dec = new TextDecoder();
  const metn = (s) => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  function paket(tip, govde) {
    const u = []; let n = govde.length;
    do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; u.push(b); } while (n);
    const p = new Uint8Array(1 + u.length + govde.length); p[0] = tip; p.set(u, 1); p.set(govde, 1 + u.length); return p;
  }

  function mqtt(unvan, dinle, gelen, hal) {
    let ws = null, hazir = false, bagli = false, son = 0, nov = 0, tm = null, puls = null, buf = new Uint8Array(0);
    function ac() {
      clearTimeout(tm); if (bagli) return;
      buf = new Uint8Array(0); son = Date.now();
      let w; try { w = ws = new WebSocket(unvan, 'mqtt'); } catch { return tekrar(); }
      w.binaryType = 'arraybuffer';
      w.onopen = () => { if (w === ws) w.send(paket(0x10, [...metn('MQTT'), 4, 2, 0, 60, ...metn('bs' + g.crypto.randomUUID().replace(/-/g, '').slice(0, 18))])); };
      w.onmessage = (e) => {
        if (w !== ws) return;
        son = Date.now();
        const y = new Uint8Array(e.data), c = new Uint8Array(buf.length + y.length); c.set(buf); c.set(y, buf.length); buf = c;
        for (;;) {
          let n = 0, v = 1, i = 1, tam = false;
          while (i < buf.length && i < 5) { const b = buf[i++]; n += (b & 127) * v; v *= 128; if (!(b & 128)) { tam = true; break; } }
          if (!tam || buf.length < i + n) break;
          const tip = buf[0] >> 4, q = buf.slice(i, i + n); buf = buf.slice(i + n);
          if (tip === 2) { if (q[1] === 0) w.send(paket(0x82, [0, 1, ...metn(dinle), 0])); else w.close(); }
          else if (tip === 9) { hazir = true; nov = 0; hal(); }
          else if (tip === 3) gelen(q.slice(2 + (q[0] << 8 | q[1])));
        }
      };
      w.onclose = w.onerror = () => { if (w === ws) { ws = null; hazir = false; hal(); tekrar(); } };
    }
    function tekrar() { clearTimeout(tm); if (!bagli) tm = setTimeout(ac, Math.min(8000, 500 * 2 ** nov++)); }
    puls = setInterval(() => {
      if (!ws) return;
      if (Date.now() - son > 45000) { const w = ws; ws = null; hazir = false; try { w.close(); } catch {} hal(); tekrar(); }
      else if (hazir && Date.now() - son > 15000) ws.send(new Uint8Array([0xc0, 0]));
    }, 5000);
    ac();
    return {
      hazir: () => hazir,
      gonder(movzu, yuk) { if (!hazir || ws.readyState !== 1) return false; const m = metn(movzu), b = new Uint8Array(m.length + yuk.length); b.set(m); b.set(yuk, m.length); ws.send(paket(0x30, b)); return true; },
      oyat() { if (!ws) { nov = 0; ac(); } },
      bagla() { bagli = true; clearTimeout(tm); clearInterval(puls); const w = ws; ws = null; hazir = false; if (w) try { w.close(); } catch {} }
    };
  }

  /* rol: 'sahib' oyunçuları dinləyir, 'qonaq' otaq sahibini dinləyir, 'meydan' — sahibsiz otaq, hamı hamını dinləyir (öz mesajı da qayıdır) */
  async function qos(kod, rol, gelen, hal) {
    const xam = await crypto.subtle.importKey('raw', enc.encode(kod), 'PBKDF2', false, ['deriveBits']);
    const bit = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('basa-sal-otaq-1'), iterations: 150000 }, xam, 384));
    const acar = await crypto.subtle.importKey('raw', bit.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const ad = 'basasal/' + [...bit.slice(32)].map((x) => x.toString(16).padStart(2, '0')).join('');
    const oz = ad + { sahib: '/o', qonaq: '/s', meydan: '/m' }[rol], qarsi = ad + { sahib: '/s', qonaq: '/o', meydan: '/m' }[rol];
    const gorulen = new Set();
    let qebul = Promise.resolve();                         // şifrə açılışı növbə ilə, mesajlar bir-birini ötməsin
    const al = (y) => { qebul = qebul.then(() => ac(y)); };
    const ac = async (y) => {
      try {
        const id = [...y.slice(0, 12)].join();            // iki serverdən gələn eyni mesaj bir dəfə sayılır
        if (gorulen.has(id)) return; gorulen.add(id);
        if (gorulen.size > 600) gorulen.delete(gorulen.values().next().value);
        gelen(JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: y.slice(0, 12) }, acar, y.slice(12)))));
      } catch (e) { if (e.name !== 'OperationError') console.error(e); }
    };
    const xetler = SERVERLER.map((u) => mqtt(u, oz, al, () => hal(xetler.some((x) => x.hazir()))));
    let sira = Promise.resolve();
    return {
      gonder(o) {
        sira = sira.then(async () => {
          const iv = crypto.getRandomValues(new Uint8Array(12)), s = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, acar, enc.encode(JSON.stringify(o))));
          const y = new Uint8Array(12 + s.length); y.set(iv); y.set(s, 12);
          xetler.forEach((x) => x.gonder(qarsi, y));
        }).catch((e) => console.error(e));
        return sira;
      },
      hazir: () => xetler.some((x) => x.hazir()),
      oyat: () => xetler.forEach((x) => x.oyat()),
      bagla: () => xetler.forEach((x) => x.bagla())
    };
  }
  g.BAGLANTI = { qos, varmi: !!(g.crypto && g.crypto.subtle && g.WebSocket) };
})(typeof window !== 'undefined' ? window : globalThis);
