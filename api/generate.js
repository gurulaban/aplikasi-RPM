module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Gunakan POST' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(401).json({ error: 'GEMINI_API_KEY belum diatur' });
  const { model, payload } = req.body || {};
  if (!/^gemini-[a-z0-9.-]+$/i.test(model || '') || !payload) return res.status(400).json({ error: 'Permintaan tidak valid' });
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(payload)
    });
    res.status(r.status).json(await r.json());
  } catch (e) {
    res.status(502).json({ error: 'Gagal menghubungi Gemini' });
  }
};
