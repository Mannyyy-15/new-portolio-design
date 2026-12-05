// Notes store. Uses Vercel Blob (@vercel/blob, works with private stores when
// BLOB_READ_WRITE_TOKEN is connected). Falls back to KV/Upstash REST if configured.
const BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN || '';
const BLOB_PATH = 'notes.json';
const KV_URL = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const KEY = 'manthan:notes';
const mem = { notes: [] };
const persistent = !!(BLOB_TOKEN || (KV_URL && KV_TOKEN));

let blob;
const getBlob = () => { if (!blob) blob = require('@vercel/blob'); return blob; };

const kv = async (cmd) => {
  const r = await fetch(KV_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd)
  });
  if (!r.ok) throw new Error('kv ' + r.status);
  return r.json();
};

const readNotes = async () => {
  if (BLOB_TOKEN) {
    const { list } = getBlob();
    const listed = await list({ prefix: BLOB_PATH, limit: 10, token: BLOB_TOKEN });
    const hit = (listed.blobs || []).find(b => b.pathname === BLOB_PATH) || (listed.blobs || [])[0];
    if (!hit) return [];
    const r = await fetch(hit.downloadUrl || hit.url, { headers: { authorization: `Bearer ${BLOB_TOKEN}` }, cache: 'no-store' });
    if (!r.ok) throw new Error('blob read ' + r.status);
    const d = await r.json();
    return Array.isArray(d.notes) ? d.notes : [];
  }
  if (KV_URL && KV_TOKEN) {
    const d = await kv(['GET', KEY]);
    const v = d && d.result;
    const notes = typeof v === 'string' ? JSON.parse(v) : v;
    return Array.isArray(notes) ? notes : [];
  }
  return mem.notes;
};

// shortcut: last write wins if two notes arrive at once; fine for a low-traffic wall
const writeNotes = async (notes) => {
  if (BLOB_TOKEN) {
    const { put } = getBlob();
    await put(BLOB_PATH, JSON.stringify({ notes }), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 0,
      token: BLOB_TOKEN
    });
    return true;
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
  if (req.method === 'GET') {
    try { return res.status(200).json({ notes: await readNotes() }); }
    catch (e) { return res.status(500).json({ error: 'read_failed', detail: String(e && e.message || e) }); }
  }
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
      const notes = [item, ...(await readNotes())].slice(0, 200);
      await writeNotes(notes);
      return res.status(200).json({ ok: true, note: item, stored: persistent ? 'persistent' : 'memory' });
    } catch (e) {
      return res.status(500).json({ error: 'save_failed', detail: String(e && e.message || e) });
    }
  }
  return res.status(405).json({ error: 'method' });
};
