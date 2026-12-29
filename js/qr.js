/* Kiçik QR kod (versiya 4-L, 78 bayta qədər mətn) → SVG */
(function (g) {
  const E = new Uint8Array(512), L = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) { E[i] = E[i + 255] = x; L[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
  const vur = (a, b) => (a && b ? E[L[a] + L[b]] : 0);
  function duzelis(d, n) {
    let p = [1];
    for (let i = 0; i < n; i++) { const y = new Array(p.length + 1).fill(0); p.forEach((c, j) => { y[j] ^= c; y[j + 1] ^= vur(c, E[i]); }); p = y; }
    const r = [...d, ...new Array(n).fill(0)];
    for (let i = 0; i < d.length; i++) { const c = r[i]; if (c) p.forEach((q, j) => { r[i + j] ^= vur(q, c); }); }
    return r.slice(d.length);
  }
  function matris(metn) {
    const b = [...new TextEncoder().encode(metn)], N = 33;
    if (b.length > 78) return null;
    let bit = '0100' + b.length.toString(2).padStart(8, '0') + b.map((x) => x.toString(2).padStart(8, '0')).join('') + '0000';
    bit = bit.slice(0, 640); while (bit.length % 8) bit += '0';
    const d = bit.match(/.{8}/g).map((x) => parseInt(x, 2));
    for (let i = 0; d.length < 80; i++) d.push(i % 2 ? 0x11 : 0xec);
    const axin = [...d, ...duzelis(d, 20)].map((x) => x.toString(2).padStart(8, '0')).join('') + '0000000';
    const m = Array.from({ length: N }, () => new Array(N).fill(0)), f = Array.from({ length: N }, () => new Array(N).fill(false));
    const qoy = (y, x, v) => { if (y >= 0 && x >= 0 && y < N && x < N) { m[y][x] = v ? 1 : 0; f[y][x] = true; } };
    for (const [cy, cx] of [[3, 3], [3, N - 4], [N - 4, 3]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = Math.max(Math.abs(y), Math.abs(x)); qoy(cy + y, cx + x, r !== 2 && r !== 4); }
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) qoy(26 + y, 26 + x, Math.max(Math.abs(y), Math.abs(x)) !== 1);
    for (let i = 8; i < N - 8; i++) { qoy(6, i, i % 2 === 0); qoy(i, 6, i % 2 === 0); }
    const format = (M, mask) => {
      let v = (1 << 3) | mask, r = v << 10;
      for (let i = 14; i >= 10; i--) if ((r >> i) & 1) r ^= 0x537 << (i - 10);
      v = ((v << 10) | r) ^ 0x5412;
      const q = (y, x, i) => { M[y][x] = (v >> i) & 1; f[y][x] = true; };
      for (let i = 0; i <= 5; i++) q(i, 8, i);
      q(7, 8, 6); q(8, 8, 7); q(8, 7, 8);
      for (let i = 9; i < 15; i++) q(8, 14 - i, i);
      for (let i = 0; i < 8; i++) q(8, N - 1 - i, i);
      for (let i = 8; i < 15; i++) q(N - 15 + i, 8, i);
      M[N - 8][8] = 1; f[N - 8][8] = true;
    };
    format(m, 0);
    let k = 0;
    for (let s = N - 1; s > 0; s -= 2) {
      if (s === 6) s = 5;
      const yuxari = ((s + 1) & 2) === 0;
      for (let t = 0; t < N; t++) for (const x of [s, s - 1]) { const y = yuxari ? N - 1 - t : t; if (!f[y][x]) m[y][x] = +axin[k++]; }
    }
    // Skanerlər istənilən maskanı oxuyur: ən balanslısını seç
    const MASK = [(y, x) => (y + x) % 2, (y) => y % 2, (y, x) => x % 3, (y, x) => (y + x) % 3, (y, x) => ((y >> 1) + Math.floor(x / 3)) % 2, (y, x) => (y * x) % 2 + (y * x) % 3, (y, x) => ((y * x) % 2 + (y * x) % 3) % 2, (y, x) => ((y + x) % 2 + (y * x) % 3) % 2];
    let en = null, enC = Infinity;
    MASK.forEach((fn, i) => {
      const M = m.map((r, y) => r.map((v, x) => (f[y][x] ? v : v ^ (fn(y, x) === 0 ? 1 : 0)))); format(M, i);
      let c = 0, tund = 0;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        tund += M[y][x];
        if (y && x && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) c += 3;
        if (x > 3 && [1, 2, 3, 4].every((q) => M[y][x - q] === M[y][x])) c++;
        if (y > 3 && [1, 2, 3, 4].every((q) => M[y - q][x] === M[y][x])) c++;
      }
      c += Math.abs(tund / (N * N) - 0.5) * 200;
      if (c < enC) { enC = c; en = M; }
    });
    return en;
  }
  g.QR = {
    matris,
    svg(metn) {
      const m = matris(metn); if (!m) return '';
      const n = m.length + 8;
      return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="Otağa qoşulmaq üçün QR kod" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${m.map((r, y) => r.map((v, x) => (v ? `M${x + 4} ${y + 4}h1v1h-1z` : '')).join('')).join('')}" fill="#000"/></svg>`;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
