let memoryNotes = [];

export default function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { email, ...pub } = body;
      const note = {
        id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        ...pub,
        at: body.at || Date.now()
      };
      memoryNotes = [note, ...memoryNotes].slice(0, 200);
      return res.status(200).json({ ok: true, note });
    } catch (_) {
      return res.status(400).json({ error: 'invalid' });
    }
  }
  return res.status(200).json({ notes: memoryNotes });
}
