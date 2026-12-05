// Visit counter. Persists with Vercel Blob (BLOB_READ_WRITE_TOKEN) or KV/Upstash REST.
// Falls back to memory (resets on cold start) but never breaks the UI.
const BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN || '';
const BLOB_API = 'https://blob.vercel-storage.com';
const BLOB_PATH = 'visits.json';
const STORE = BLOB_TOKEN.split('_')[3];
const BLOB_PUBLIC = BLOB_TOKEN && STORE ? `https://${STORE}.public.blob.vercel-storage.com/${BLOB_PATH}` : '';
const KV_URL = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const KEY = 'manthan:visits';
let mem = 0;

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
const blobRead = async () => {
  const listed = await blobList();
  const hit = (listed.blobs || []).find(b => b.pathname === BLOB_PATH) || (listed.blobs || [])[0];
  if (hit) {
    const r = await fetch(hit.downloadUrl || hit.url, { headers: { authorization: `Bearer ${BLOB_TOKEN}` }, cache: 'no-store' });
    if (r.ok) { const d = await r.json(); return Number(d.count) || 0; }
  }
  if (BLOB_PUBLIC) {
    const r = await fetch(BLOB_PUBLIC + '?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) { const d = await r.json(); return Number(d.count) || 0; }
  }
  return 0;
};
const blobWrite = async (count) => {
  const r = await fetch(`${BLOB_API}/${BLOB_PATH}`, {
    method: 'PUT',
    headers: { authorization: `Bearer ${BLOB_TOKEN}`, 'x-api-version': '7', 'x-content-type': 'application/json', 'x-add-random-suffix': '0', 'x-allow-overwrite': '1', 'x-cache-control-max-age': '0' },
    body: JSON.stringify({ count })
  });
  if (r.ok) return true;
  if (BLOB_PUBLIC) {
    const r2 = await fetch(BLOB_PUBLIC, { method: 'PUT', headers: { authorization: `Bearer ${BLOB_TOKEN}`, 'x-content-type': 'application/json', 'x-add-random-suffix': '0', 'x-allow-overwrite': '1', 'x-cache-control-max-age': '0' }, body: JSON.stringify({ count }) });
    return r2.ok;
  }
  return false;
};

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    if (BLOB_TOKEN) {
      let count = await blobRead();
      if (req.method === 'POST') count += 1;
      count = Math.max(100, count);
      await blobWrite(count);
      return res.status(200).json({ ok: true, count });
    }
    if (KV_URL && KV_TOKEN) {
      if (req.method !== 'POST') {
        const d = await kv(['GET', KEY]); const n = Number(d && d.result);
        if (!Number.isFinite(n) || n < 100) { await kv(['SET', KEY, '100']); return res.status(200).json({ ok: true, count: 100 }); }
        return res.status(200).json({ ok: true, count: Math.max(100, n) });
      }
      const d = await kv(['INCR', KEY]); const n = Number(d && d.result);
      const count = Math.max(100, Number.isFinite(n) ? n : 100);
      if (count === 100) await kv(['SET', KEY, '100']);
      return res.status(200).json({ ok: true, count });
    }
  } catch (_) { /* fall back to memory */ }
  if (req.method === 'POST') mem += 1;
  return res.status(200).json({ ok: true, count: Math.max(100, mem) });
};
