let count = 1;

export default function handler(req, res) {
  if (req.method === 'POST') count += 1;
  return res.status(200).json({ ok: true, count });
}
