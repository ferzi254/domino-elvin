/* Əl yazısını oxutma: şəkil Claude-a (Anthropic) göndərilir. İstifadəçinin öz API açarı lazımdır, açar yalnız bu cihazda qalır.
   Nəticə SEKIL.oxu ilə eyni formadadır: sətirlər → [{t, e}] */
window.ELYAZI = (() => {
  const YER = 'basa-sal-acar', UNVAN = 'https://api.anthropic.com/v1/messages', MODEL = 'claude-opus-5-6';
  const GOSTERIS = 'Şəkildəki bütün sözləri və söz birləşmələrini oxu. Bu, söz oyunu üçün siyahıdır, çox vaxt əl yazısı ilə, Azərbaycan dilində yazılıb (başqa dildə də ola bilər).\n'
    + '- Hər bəndi ayrıca ver, şəkildəki ardıcıllıqla. Bir sətirdə vergüllə və ya aralı yazılmış ayrı sözləri böl, bir ifadəni (məsələn «diş həkimi») bölmə.\n'
    + '- Azərbaycan hərflərini düzgün yaz: ə, ı, i, ö, ü, ğ, ş, ç. Tələsik yazıda nöqtə və quyruq buraxılıbsa, mənaya uyğun sözü yaz.\n'
    + '- Sıra nömrəsini, işarələri, üstündən xətt çəkilmiş sözləri yazma. Şəkildə olmayan söz əlavə etmə.';
  const SXEM = { type: 'object', additionalProperties: false, required: ['sozler'], properties: { sozler: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['soz', 'emin'], properties: { soz: { type: 'string' }, emin: { type: 'boolean', description: 'Oxunuşa əminsənsə true, təxmindirsə false' } } } } } };
  const acar = () => localStorage.getItem(YER) || '';
  const xeta = (metn) => Object.assign(new Error(metn), { izah: metn });

  async function jpeg(fayl) {
    const b = await createImageBitmap(fayl), m = Math.min(1, 2000 / Math.max(b.width, b.height)), k = document.createElement('canvas');
    k.width = Math.round(b.width * m); k.height = Math.round(b.height * m);
    const c = k.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, k.width, k.height); c.imageSmoothingQuality = 'high'; c.drawImage(b, 0, 0, k.width, k.height); b.close();
    return k.toDataURL('image/jpeg', 0.9).split(',')[1];
  }
  async function sorgu(data) {
    let r;
    try {
      r = await fetch(UNVAN, { method: 'POST', signal: AbortSignal.timeout(120000),
        headers: { 'content-type': 'application/json', 'x-api-key': acar(), 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: MODEL, max_tokens: 16000, fallbacks: 'default', output_config: { effort: 'medium', format: { type: 'json_schema', schema: SXEM } },
          messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } }, { type: 'text', text: GOSTERIS }] }] }) });
    } catch (e) { throw xeta(e.name === 'TimeoutError' ? 'Cavab çox gecikdi.' : 'Claude-a qoşulmaq olmadı, interneti yoxlayın.'); }
    const j = await r.json().catch(() => ({}));
    if (r.ok) return j;
    const m = String((j.error && j.error.message) || '');
    throw xeta(/credit balance/i.test(m) ? 'Claude hesabında balans bitib.' : r.status === 401 ? 'Claude açarı qəbul olunmadı, onu yoxlayın.' : r.status === 429 ? 'Claude limiti dolub, bir az sonra yoxlayın.' : r.status >= 500 ? 'Claude indi məşğuldur, bir az sonra yoxlayın.' : `Claude şəkli qəbul etmədi (${r.status}).`);
  }
  async function oxu(fayl) {
    const data = await jpeg(fayl);
    for (let i = 0; i < 2; i++) {
      const j = await sorgu(data);
      if (j.stop_reason === 'schema_enforcement_failed') continue; // təkrar göndərmək kömək edə bilər
      if (j.stop_reason !== 'end_turn') throw xeta('Claude bu şəkli oxumadı.');
      const metn = (j.content || []).filter((x) => x.type === 'text').pop();
      let s; try { s = JSON.parse(metn.text).sozler; } catch { throw xeta('Claude-un cavabı anlaşılmadı.'); }
      return s.map((x) => String(x.soz).trim().split(/\s+/).filter(Boolean).map((t) => ({ t, e: x.emin ? 97 : 55 }))).filter((x) => x.length);
    }
    throw xeta('Claude-un cavabı anlaşılmadı.');
  }
  return { oxu, acar, GOSTERIS, yaz: (v) => { v ? localStorage.setItem(YER, v) : localStorage.removeItem(YER); } };
})();
