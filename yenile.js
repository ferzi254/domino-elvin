/* «Domino Elvin»: oyunların kodu qonşu «Elvin soz oyun» qovluğu ilə ortaqdır. Bu skript oradakı faylları bura köçürür, proqramın adını və yaddaş adını dəyişir.
   Oyunlarda düzəliş «Elvin soz oyun»da edilir, sonra burada işlədilir:  node yenile.js
   Yalnız bu qovluğa aid olanlar (köçürülmür): js/marka.js, icon.svg, ikon-*.png, yenile.js */
const fs = require('fs'), path = require('path'), M = path.join(__dirname, '..', 'Elvin soz oyun'), B = __dirname, AD = 'Domino Elvin';
const oxu = (f) => fs.readFileSync(path.join(M, f), 'utf8'), yaz = (f, t) => fs.writeFileSync(path.join(B, f), t);
const deyis = (f, t, a, b) => { if (!t.includes(a)) throw new Error(`${f}: «${a}» tapılmadı, skripti düzəlt`); return t.split(a).join(b); };
fs.mkdirSync(path.join(B, 'js'), { recursive: true });
let say = 0; for (const f of fs.readdirSync(path.join(M, 'js'))) if (f.endsWith('.js')) { fs.copyFileSync(path.join(M, 'js', f), path.join(B, 'js', f)); say++; }
for (const f of ['style.css', '.nojekyll', 'Oyunu-baslat.bat', '.gitignore']) fs.copyFileSync(path.join(M, f), path.join(B, f));
yaz('server.js', deyis('server.js', oxu('server.js'), '5178', '5179')); // iki proqram eyni vaxtda açıla bilsin
let h = oxu('index.html'); h = deyis('index.html', h, 'Vurma başa sal', AD); h = deyis('index.html', h, '<script src="js/sozler.js"></script>', '<script src="js/marka.js"></script>\n<script src="js/sozler.js"></script>'); yaz('index.html', h);
for (const f of ['manifest.webmanifest', 'manifest-ios.webmanifest']) yaz(f, deyis(f, oxu(f), 'Vurma başa sal', AD));
let s = oxu('sw.js'); s = deyis('sw.js', s, "'basasal-", "'dominoelvin-"); s = deyis('sw.js', s, "'js/sozler.js'", "'js/marka.js', 'js/sozler.js'"); yaz('sw.js', s);
for (const f of ['js/marka.js', 'icon.svg', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png']) if (!fs.existsSync(path.join(B, f))) throw new Error(`${f} yoxdur`);
console.log(`${AD}: ${say} skript və səhifələr yeniləndi (${(s.match(/dominoelvin-\d+/) || [''])[0]}).`);
