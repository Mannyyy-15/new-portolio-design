const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.glb': 'model/gltf-binary',
  '.hdr': 'application/octet-stream'
};

const NOTES_FILE = process.env.NOTES_FILE || path.join(ROOT, 'notes.json');
const readNotes = () => {
  try {
    if (fs.existsSync(NOTES_FILE)) {
      const data = JSON.parse(fs.readFileSync(NOTES_FILE, 'utf8'));
      if (Array.isArray(data)) return data;
    }
  } catch (_) {}
  return [];
};
const writeNotes = (notes) => {
  fs.mkdirSync(path.dirname(NOTES_FILE), { recursive: true });
  fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2), 'utf8');
};

const server = http.createServer(async (req, res) => {
  let urlPath = req.url.split('?')[0];

  // Normalize nested route asset paths like /work/v2/... -> /v2/...
  const v2Idx = urlPath.indexOf('/v2/');
  if (v2Idx > 0) urlPath = urlPath.slice(v2Idx);

  if (urlPath === '/api/notes') {
    if (req.method === 'POST') {
      let raw = '';
      req.on('data', chunk => { raw += chunk; if (raw.length > 1e6) req.destroy(); });
      req.on('end', () => {
        try {
          const body = JSON.parse(raw || '{}');
          const name = String(body.name || '').trim().slice(0, 40);
          const noteText = String(body.note || '').trim().slice(0, 200);
          if (!name || !noteText) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: 'missing' }));
          }
          const pub = {
            name, note: noteText,
            photo: typeof body.photo === 'string' && body.photo.startsWith('data:image/') ? body.photo.slice(0, 180000) : '',
            avatar: String(body.avatar || '').trim().slice(0, 20),
            at: Number(body.at) || Date.now(),
            ...(String(body.company || '').trim() && { company: String(body.company).trim().slice(0, 40) }),
            ...(String(body.role || '').trim() && { role: String(body.role).trim().slice(0, 40) }),
            ...(body.brand && typeof body.brand === 'object' && { brand: { s: String(body.brand.s || '').slice(0, 60), h: String(body.brand.h || '').slice(0, 6), t: String(body.brand.t || '').slice(0, 60) } })
          };
          const note = { id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), ...pub };
          const notes = [note, ...readNotes()].slice(0, 200);
          writeNotes(notes);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, note }));
        } catch (_) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'invalid' }));
        }
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ notes: readNotes() }));
  }
  if (urlPath === '/api/visits') {
    const VF = process.env.VISITS_FILE || path.join(ROOT, 'visits.json');
    let count = 100;
    try { if (fs.existsSync(VF)) count = Math.max(100, Number(JSON.parse(fs.readFileSync(VF, 'utf8')).count) || 100); } catch (_) {}
    if (req.method === 'POST') {
      count += 1;
      try { fs.mkdirSync(path.dirname(VF), { recursive: true }); fs.writeFileSync(VF, JSON.stringify({ count }), 'utf8'); } catch (_) {}
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, count }));
  }

  let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath) && urlPath.startsWith('/v2/')) {
    const fallback = path.join(ROOT, 'images', path.basename(urlPath));
    if (fs.existsSync(fallback) && fs.statSync(fallback).isFile()) {
      filePath = fallback;
    }
  }

  // SPA fallback for extensionless routes like /work or /work/coupon
  if (!fs.existsSync(filePath) && !path.extname(urlPath)) {
    filePath = path.join(ROOT, 'index.html');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream' };
    if (ext === '.html' || ext === '.css' || ext === '.js') {
      headers['Cache-Control'] = 'no-store';
    }
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
