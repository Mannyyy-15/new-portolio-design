// Visit counter. Persists with Vercel Blob (private store supported) or KV/Upstash REST.
const BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN || '';
const BLOB_PATH = 'visits.json';
const KV_URL = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const KEY = 'manthan:visits';
let mem = 0;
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

const blobRead = async () => {
  const { list } = getBlob();
  const listed = await list({ prefix: BLOB_PATH, limit: 10, token: BLOB_TOKEN });
  const hit = (listed.blobs || []).find(b => b.pathname === BLOB_PATH) || (listed.blobs || [])[0];
  if (!hit) return 0;
  const r = await fetch(hit.downloadUrl || hit.url, { headers: { authorization: `Bearer ${BLOB_TOKEN}` }, cache: 'no-store' });
  if (!r.ok) throw new Error('blob read ' + r.status);
  const d = await r.json();
  return Number(d.count) || 0;
};
const blobWrite = async (count) => {
  const { put } = getBlob();
  await put(BLOB_PATH, JSON.stringify({ count }), {
    access: 'private', addRandomSuffix: false, allowOverwrite: true,
    contentType: 'application/json', cacheControlMaxAge: 0, token: BLOB_TOKEN
  });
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
