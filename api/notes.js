// Vercel serverless notes store. Uses Vercel Blob when BLOB_READ_WRITE_TOKEN is set
// (Vercel dashboard -> Storage -> Blob -> Create), otherwise falls back to memory.
let memoryNotes = [];
const TOKEN = process.env.BLOB_READ_WRITE_TOKEN || '';
const STORE = TOKEN.split('_')[3];
const BLOB = TOKEN && STORE ? `https://${STORE}.public.blob.vercel-storage.com/notes.json` : '';

const readNotes = async () => {
  if (!BLOB) return memoryNotes;
  try {
    const r = await fetch(BLOB + '?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return memoryNotes;
    const d = await r.json();
    return Array.isArray(d.notes) ? d.notes : [];
  } catch (_) { return memoryNotes; }
};
// shortcut: last write wins if two notes arrive at once; move to a KV store if the wall gets busy
const writeNotes = async notes => {
  if (!BLOB) { memoryNotes = notes; return true; }
  try {
    const r = await fetch(BLOB, {
      method: 'PUT',
      headers: {
        authorization: `Bearer ${TOKEN}`,
        'x-content-type': 'application/json',
        'x-add-random-suffix': '0',
        'x-allow-overwrite': '1',
        'x-cache-control-max-age': '0'
      },
      body: JSON.stringify({ notes })
    });
    return r.ok;
  } catch (_) { return false; }
};

module.exports = async (req, res) => {
  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { email, ...pub } = body;
      const note = {
        id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        ...pub,
        at: body.at || Date.now()
      };
      const ok = await writeNotes([note, ...(await readNotes())].slice(0, 200));
      if (!ok) return res.status(500).json({ error: 'storage' });
      return res.status(200).json({ ok: true, note });
    } catch (_) {
      return res.status(400).json({ error: 'invalid' });
    }
  }
  return res.status(200).json({ notes: await readNotes() });
};
