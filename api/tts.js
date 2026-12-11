module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Gunakan metode POST.' });
  }

  const text = String((req.body && req.body.text) || '').trim();
  const lang = String((req.body && req.body.lang) || 'id').slice(0, 5);

  if (!text) {
    return res.status(400).json({ error: 'Teks tidak boleh kosong.' });
  }
  if (text.length > 200) {
    return res.status(400).json({ error: 'Panjang teks maksimal 200 karakter per sintesis.' });
  }

  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${encodeURIComponent(lang)}&client=tw-ob`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const response = await fetch(ttsUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    });
    clearTimeout(timer);

    if (!response.ok) {
      return res.status(502).json({ error: 'Server Google TTS mengembalikan status HTTP ' + response.status });
    }

    const arrayBuf = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuf).toString('base64');

    return res.status(200).json({
      text,
      audio_base64: 'data:audio/mp3;base64,' + base64
    });
  } catch (err) {
    return res.status(502).json({ error: 'Gagal mengambil stream suara dari server TTS.' });
  }
};
