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
  '.webm': 'video/webm'
};

const NOTES_FILE = path.join(ROOT, 'notes.json');
const readNotes = () => {
  try {
    if (fs.existsSync(NOTES_FILE)) {
      const data = JSON.parse(fs.readFileSync(NOTES_FILE, 'utf8'));
      if (Array.isArray(data)) return data;
    }
  } catch (_) {}
  return [];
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
          const { email, ...pub } = body;
          const note = { id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), ...pub, at: body.at || Date.now() };
          const notes = [note, ...readNotes()].slice(0, 200);
          fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2), 'utf8');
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
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, count: 1 }));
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
