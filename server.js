'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 8888);
const HOME = os.homedir();
const MODELS_FILE = process.env.CUSTOM_MODELS_FILE || path.join(HOME, '.gemini', 'antigravity', 'custom_models.json');
const HTML_FILE = path.join(__dirname, 'public', 'index.html');

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://${HOST}:${PORT}`);
  const pathname = urlObj.pathname;

  if ((pathname === '/' || pathname === '/agy-models' || pathname === '/agy-models/') && req.method === 'GET') {
    if (!fs.existsSync(HTML_FILE)) {
      res.writeHead(404);
      res.end('public/index.html not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(fs.readFileSync(HTML_FILE, 'utf8'));
    return;
  }

  if (pathname === '/__api/agy-models' && req.method === 'GET') {
    try {
      let list = [];
      if (fs.existsSync(MODELS_FILE)) {
        const raw = fs.readFileSync(MODELS_FILE, 'utf8').replace(/^\uFEFF/, '');
        const parsed = JSON.parse(raw);
        list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.models) ? parsed.models : []);
      }
      const safeList = list.map((m) => {
        const copy = Object.assign({}, m);
        const hasKey = Boolean(copy.apiKey && copy.apiKey !== 'none');
        copy.hasApiKey = hasKey;
        copy.maskedApiKey = hasKey
          ? (copy.encrypted ? '🔒 Đã mã hóa (giữ nguyên)' : String(copy.apiKey).slice(0, 7) + '••••••' + String(copy.apiKey).slice(-4))
          : '';
        copy.apiKey = hasKey ? '__KEEP__' : '';
        return copy;
      });
      sendJson(res, 200, { ok: true, file: MODELS_FILE, count: safeList.length, models: safeList });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: String(err.message || err) });
    }
    return;
  }

  if (pathname === '/__api/agy-models/save' && req.method === 'POST') {
    try {
      const rawBody = await readBody(req);
      const payload = JSON.parse(rawBody.toString('utf8'));
      const incoming = Array.isArray(payload.models) ? payload.models : [];

      let existingList = [];
      if (fs.existsSync(MODELS_FILE)) {
        try {
          const oldRaw = fs.readFileSync(MODELS_FILE, 'utf8').replace(/^\uFEFF/, '');
          const oldParsed = JSON.parse(oldRaw);
          existingList = Array.isArray(oldParsed) ? oldParsed : (Array.isArray(oldParsed.models) ? oldParsed.models : []);
        } catch {}
      }
      const existingMap = new Map();
      for (const item of existingList) {
        if (item && item.name) existingMap.set(item.name, item);
      }

      const finalModels = incoming.map((m) => {
        const clean = Object.assign({}, m);
        const lookupName = clean._originalName || clean.name;
        const prev = existingMap.get(lookupName) || existingMap.get(clean.name);
        delete clean._originalName;
        delete clean.hasApiKey;
        delete clean.maskedApiKey;

        if (!clean.name || !String(clean.name).startsWith('models/')) {
          clean.name = 'models/' + String(clean.name || 'custom-model').replace(/^models\//, '');
        }
        const keyInput = typeof clean.apiKey === 'string' ? clean.apiKey.trim() : '';
        if (!keyInput || keyInput === '__KEEP__' || keyInput === '********') {
          if (prev && prev.apiKey) {
            clean.apiKey = prev.apiKey;
            clean.encrypted = Boolean(prev.encrypted);
          } else {
            clean.apiKey = '';
            clean.encrypted = false;
          }
        } else {
          clean.apiKey = keyInput;
          clean.encrypted = false;
        }
        return clean;
      });

      fs.mkdirSync(path.dirname(MODELS_FILE), { recursive: true });
      const tmpFile = MODELS_FILE + '.' + Date.now() + '.tmp';
      fs.writeFileSync(tmpFile, JSON.stringify({ models: finalModels }, null, 2) + '\n', 'utf8');
      fs.renameSync(tmpFile, MODELS_FILE);

      sendJson(res, 200, { ok: true, count: finalModels.length, proxyCount: null });
    } catch (err) {
      sendJson(res, 400, { ok: false, error: String(err.message || err) });
    }
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, HOST, () => {
  console.log(`Design Model listening on http://${HOST}:${PORT}`);
});
