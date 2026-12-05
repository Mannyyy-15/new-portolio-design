// Notes store. Persists with Vercel Blob (BLOB_READ_WRITE_TOKEN) or KV/Upstash REST
// (KV_REST_API_URL+KV_REST_API_TOKEN or UPSTASH_REDIS_REST_URL+UPSTASH_REDIS_REST_TOKEN).
// On Vercel with no persistent store configured, POST returns 503 so the UI can warn.
const BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN || '';
const BLOB_API = 'https://blob.vercel-storage.com';
const BLOB_PATH = 'notes.json';
// legacy public-URL fallback (older public stores)
const STORE = BLOB_TOKEN.split('_')[3];
const BLOB_PUBLIC = BLOB_TOKEN && STORE ? `https://${STORE}.public.blob.vercel-storage.com/${BLOB_PATH}` : '';

const KV_URL = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const KEY = 'manthan:notes';
const mem = { notes: [] };
const persistent = !!(BLOB_TOKEN || (KV_URL && KV_TOKEN));

const kv = async (cmd) => {
  const r = await fetch(KV_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd)
  });
  if (!r.ok) throw new Error('kv ' + r.status);
  return r.json();
};

const blobList = async () => {
  const r = await fetch(`${BLOB_API}?prefix=${encodeURIComponent(BLOB_PATH)}&limit=10`, {
    headers: { authorization: `Bearer ${BLOB_TOKEN}`, 'x-api-version': '7' }
  });
  if (!r.ok) throw new Error('blob list ' + r.status);
  return r.json();
};

const readNotes = async () => {
  if (BLOB_TOKEN) {
    try {
      const listed = await blobList();
      const hit = (listed.blobs || []).find(b => b.pathname === BLOB_PATH) || (listed.blobs || [])[0];
      if (hit) {
        const r = await fetch(hit.downloadUrl || hit.url, {
          headers: { authorization: `Bearer ${BLOB_TOKEN}` },
          cache: 'no-store'
        });
        if (r.ok) {
          const d = await r.json();
          return Array.isArray(d.notes) ? d.notes : [];
        }
      }
      // fallback: try legacy public URL (public stores)
      if (BLOB_PUBLIC) {
        const r = await fetch(BLOB_PUBLIC + '?t=' + Date.now(), { cache: 'no-store' });
        if (r.ok) { const d = await r.json(); return Array.isArray(d.notes) ? d.notes : []; }
      }
      return mem.notes;
    } catch (_) { return mem.notes; }
  }
  if (KV_URL && KV_TOKEN) {
    try {
      const d = await kv(['GET', KEY]);
      const v = d && d.result;
      const notes = typeof v === 'string' ? JSON.parse(v) : v;
      return Array.isArray(notes) ? notes : [];
    } catch (_) { return mem.notes; }
  }
  return mem.notes;
};

// shortcut: last write wins if two notes arrive at once; fine for a low-traffic wall
const writeNotes = async (notes) => {
  if (BLOB_TOKEN) {
    const r = await fetch(`${BLOB_API}/${BLOB_PATH}`, {
      method: 'PUT',
      headers: {
        authorization: `Bearer ${BLOB_TOKEN}`,
        'x-api-version': '7',
        'x-content-type': 'application/json',
        'x-add-random-suffix': '0',
        'x-allow-overwrite': '1',
        'x-cache-control-max-age': '0'
      },
      body: JSON.stringify({ notes })
    });
    if (r.ok) return true;
    // fallback: legacy public-store PUT
    if (BLOB_PUBLIC) {
      const r2 = await fetch(BLOB_PUBLIC, {
        method: 'PUT',
        headers: {
          authorization: `Bearer ${BLOB_TOKEN}`,
          'x-content-type': 'application/json',
          'x-add-random-suffix': '0',
          'x-allow-overwrite': '1',
          'x-cache-control-max-age': '0'
        },
        body: JSON.stringify({ notes })
      });
      return r2.ok;
    }
    return false;
  }
  if (KV_URL && KV_TOKEN) {
    await kv(['SET', KEY, JSON.stringify(notes)]);
    return true;
  }
  mem.notes = notes;
  return !process.env.VERCEL; // false on Vercel = not durable
};

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim());
const clean = (v, n) => String(v || '').trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const name = clean(body.name, 40);
      const note = clean(body.note, 200);
      const email = clean(body.email, 120);
      if (!name || !note) return res.status(400).json({ error: 'missing' });
      if (email && !emailOk(email)) return res.status(400).json({ error: 'email' });
      if (!persistent && process.env.VERCEL) return res.status(503).json({ error: 'storage_not_configured' });
      const pub = {
        name, note,
        photo: typeof body.photo === 'string' && body.photo.startsWith('data:image/') ? body.photo.slice(0, 180000) : '',
        avatar: clean(body.avatar, 20),
        at: Number(body.at) || Date.now(),
        ...(clean(body.company, 40) && { company: clean(body.company, 40) }),
        ...(clean(body.role, 40) && { role: clean(body.role, 40) }),
        ...(body.brand && typeof body.brand === 'object' && { brand: { s: clean(body.brand.s, 60), h: clean(body.brand.h, 6), t: clean(body.brand.t, 60) } })
      };
      const item = { id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), ...pub };
      const ok = await writeNotes([item, ...(await readNotes())].slice(0, 200));
      if (!ok) return res.status(500).json({ error: 'storage' });
      return res.status(200).json({ ok: true, note: item, stored: persistent ? 'persistent' : 'memory' });
    } catch (e) {
      return res.status(400).json({ error: 'invalid' });
    }
  }
  return res.status(200).json({ notes: await readNotes() });
};
