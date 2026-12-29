// Sadə yerli server: node server.js  → http://localhost:5179
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const PORT = process.env.PORT || 5179;
const TIP = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const ICAZE = /^(index\.html|style\.css|sw\.js|icon\.svg|ikon-\d+\.png|manifest(-ios)?\.webmanifest|js\/[a-z]+\.js)$/;
const ac = () => process.argv.includes('--ac') && require('child_process').exec(`start "" http://localhost:${PORT}`);
http.createServer((q, c) => {
  let y = 'index.html';
  try { y = decodeURIComponent(q.url.split('?')[0]).slice(1) || y; } catch { y = ''; }
  if (!ICAZE.test(y)) { c.writeHead(404); return c.end('Tapılmadı'); }
  fs.readFile(path.join(__dirname, y), (x, d) => {
    if (x) { c.writeHead(404); return c.end(); }
    c.writeHead(200, { 'Content-Type': TIP[path.extname(y)] + '; charset=utf-8', 'Cache-Control': 'no-cache' }); c.end(d);
  });
}).on('error', (x) => { if (x.code === 'EADDRINUSE') ac(); console.log(x.code === 'EADDRINUSE' ? 'Oyun artıq işləyir.' : x.message); setTimeout(() => process.exit(1), 1500); })
  .listen(PORT, () => {
    ac();
    console.log(`\n  Bu kompüterdə:  http://localhost:${PORT}`);
    for (const l of Object.values(os.networkInterfaces())) for (const a of l) if (a.family === 'IPv4' && !a.internal) console.log(`  Telefonda (eyni Wi-Fi):  http://${a.address}:${PORT}`);
    console.log('\n  Oyunu bağlamaq üçün bu pəncərəni bağlayın.\n');
  });
