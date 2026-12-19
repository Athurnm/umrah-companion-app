import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function loadLocalEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  try {
    if (!fs.existsSync(envPath)) return;
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let value = trimmed.slice(eqIdx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!(key in process.env)) {
        process.env[key] = value;
      }
    }
  } catch {
    // Ignore missing/unreadable .env in container runtime
  }
}

loadLocalEnv();

const PORT = Number(process.env.PORT || 80);
const ROUTERPLEX_API_KEY = process.env.ROUTERPLEX_API_KEY || '';
const ROUTERPLEX_BASE_URL = (process.env.ROUTERPLEX_BASE_URL || 'https://api.routerplex.com/v1').replace(/\/+$/, '');
const ROUTERPLEX_MODEL = process.env.ROUTERPLEX_MODEL || 'deepseek-v4.1-flash';

const VALID_TARGETS = new Set(['auto', 'dua-titipan', 'oleh-oleh', 'packing']);
const VALID_PACKING_CATEGORIES = new Set([
  'pre-departure',
  'already-bought',
  'uniforms-ihram',
  'sling-bag',
  'cabin-bag',
  'checked-bag'
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.otf': 'font/otf',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8'
};

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        req.destroy();
        reject(new Error('PAYLOAD_TOO_LARGE'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(text));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function buildSystemPrompt(target) {
  const targetInstruction =
    target === 'dua-titipan'
      ? 'Extract ONLY duaTitipan entries. Return empty arrays for titipan and packing.'
      : target === 'oleh-oleh'
        ? 'Extract ONLY titipan (souvenir/oleh-oleh) entries. Return empty arrays for duaTitipan and packing.'
        : target === 'packing'
          ? 'Extract ONLY packing entries. Return empty arrays for duaTitipan and titipan.'
          : 'Auto-detect and split items across duaTitipan (prayer requests from family/friends), titipan (oleh-oleh/souvenirs requested by people), and packing (items to pack or prepare for the Umrah trip).';

  return `You extract structured Umrah trip notes (Indonesian, English, or mixed) into strict JSON.
${targetInstruction}

Return ONLY a valid JSON object matching this exact schema (no markdown fences, no prose):
{
  "duaTitipan": [
    { "requester": "string", "duaText": "string", "notes": "optional string" }
  ],
  "titipan": [
    { "requester": "string", "item": "string", "qty": "string", "notes": "optional string" }
  ],
  "packing": [
    { "category": "pre-departure" | "already-bought" | "uniforms-ihram" | "sling-bag" | "cabin-bag" | "checked-bag", "label": "string", "note": "optional string" }
  ]
}

Rules:
- Keep the original language of the note (Indonesian stays Indonesian, English stays English).
- Never invent items or people that are not in the note.
- For duaTitipan: if a sender has multiple prayer points, keep them grouped in one entry and preserve formatting using lightweight Markdown: **bold** for emphasis, "- " for bullet lists, or "1. " for numbered lists. If no sender name is given, use "Catatan Pribadi" or "Unknown".
- For titipan (oleh-oleh): default qty to "1" if unspecified. If no requester name is given, use "General".
- For packing: choose the best category from:
  - "pre-departure": errands, meds to buy, documents/permits before leaving
  - "already-bought": items explicitly marked bought/ready
  - "uniforms-ihram": ihram cloth, batik/white uniforms, belts, prayer clothes
  - "sling-bag": items needed in-hand at mosque/airport (mini zamzam, prayer mat, small SAR, passport pouch)
  - "cabin-bag": carry-on electronics, flight meds, toiletries <=100ml, change of clothes
  - "checked-bag": large toiletries, scissors/clippers, backup clothes, extra tote/souvenir bag
- Omit empty optional fields or set them to "".`;
}

function stripCodeFences(raw) {
  const trimmed = raw.trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  return trimmed;
}

function sanitizeString(value, maxLen = 4000) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function normalizeParsedPayload(raw, target) {
  const obj = raw && typeof raw === 'object' ? raw : {};

  const duaTitipan =
    target === 'auto' || target === 'dua-titipan'
      ? (Array.isArray(obj.duaTitipan) ? obj.duaTitipan : [])
          .map((entry) => {
            if (!entry || typeof entry !== 'object') return null;
            const requester = sanitizeString(entry.requester, 120) || 'General';
            const duaText = sanitizeString(entry.duaText, 4000);
            const notes = sanitizeString(entry.notes, 300);
            if (!duaText) return null;
            return notes ? { requester, duaText, notes } : { requester, duaText };
          })
          .filter(Boolean)
      : [];

  const titipan =
    target === 'auto' || target === 'oleh-oleh'
      ? (Array.isArray(obj.titipan) ? obj.titipan : [])
          .map((entry) => {
            if (!entry || typeof entry !== 'object') return null;
            const requester = sanitizeString(entry.requester, 120) || 'General';
            const item = sanitizeString(entry.item, 200);
            const qty = sanitizeString(entry.qty, 40) || '1';
            const notes = sanitizeString(entry.notes, 300);
            if (!item) return null;
            return notes ? { requester, item, qty, notes } : { requester, item, qty };
          })
          .filter(Boolean)
      : [];

  const packing =
    target === 'auto' || target === 'packing'
      ? (Array.isArray(obj.packing) ? obj.packing : [])
          .map((entry) => {
            if (!entry || typeof entry !== 'object') return null;
            const label = sanitizeString(entry.label, 200);
            const rawCat = sanitizeString(entry.category, 40);
            const category = VALID_PACKING_CATEGORIES.has(rawCat) ? rawCat : 'cabin-bag';
            const note = sanitizeString(entry.note, 300);
            if (!label) return null;
            return note ? { category, label, note } : { category, label };
          })
          .filter(Boolean)
      : [];

  return { duaTitipan, titipan, packing };
}

async function handleParseNotes(req, res) {
  if (!ROUTERPLEX_API_KEY) {
    sendJson(res, 503, {
      error: 'ROUTERPLEX_API_KEY is not configured on the server yet.'
    });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const code = err && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    sendJson(res, code, {
      error: code === 413 ? 'Note text is too large.' : 'Invalid JSON request body.'
    });
    return;
  }

  const text = typeof body?.text === 'string' ? body.text.trim() : '';
  const target = typeof body?.target === 'string' && VALID_TARGETS.has(body.target) ? body.target : 'auto';

  if (!text) {
    sendJson(res, 400, { error: 'Paste some note text before parsing.' });
    return;
  }
  if (text.length > 12000) {
    sendJson(res, 400, { error: 'Note text exceeds the 12,000 character limit.' });
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 35_000);

  try {
    const upstreamRes = await fetch(`${ROUTERPLEX_BASE_URL}/chat/completions`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ROUTERPLEX_API_KEY}`
      },
      body: JSON.stringify({
        model: ROUTERPLEX_MODEL,
        temperature: 0.1,
        messages: [
          { role: 'system', content: buildSystemPrompt(target) },
          { role: 'user', content: text }
        ]
      })
    });

    const rawBody = await upstreamRes.text();
    if (!upstreamRes.ok) {
      let detail = `RouterPlex returned HTTP ${upstreamRes.status}.`;
      try {
        const parsedErr = JSON.parse(rawBody);
        const msg = parsedErr?.error?.message || parsedErr?.message;
        if (typeof msg === 'string' && msg.trim()) {
          detail = `RouterPlex error (${upstreamRes.status}): ${msg.trim().slice(0, 220)}`;
        }
      } catch {
        // Keep generic detail
      }
      sendJson(res, 502, { error: detail });
      return;
    }

    const data = JSON.parse(rawBody);
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== 'string' || !content.trim()) {
      sendJson(res, 502, { error: 'RouterPlex returned an empty response.' });
      return;
    }

    const cleaned = stripCodeFences(content);
    let parsedJson;
    try {
      parsedJson = JSON.parse(cleaned);
    } catch {
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start >= 0 && end > start) {
        parsedJson = JSON.parse(cleaned.slice(start, end + 1));
      } else {
        throw new Error('UNPARSEABLE_MODEL_JSON');
      }
    }

    sendJson(res, 200, normalizeParsedPayload(parsedJson, target));
  } catch (err) {
    if (err && err.name === 'AbortError') {
      sendJson(res, 504, { error: 'Parsing timed out. Try a shorter note or retry.' });
      return;
    }
    sendJson(res, 502, { error: 'Could not parse the RouterPlex response into valid items.' });
  } finally {
    clearTimeout(timeoutId);
  }
}

function serveStatic(req, res, pathname) {
  let safePath;
  try {
    safePath = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  if (safePath === '/') {
    safePath = '/index.html';
  }

  const candidate = path.resolve(DIST_DIR, `.${safePath}`);
  if (!candidate.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let targetFile = candidate;
  if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
    targetFile = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(targetFile)) {
    res.writeHead(404);
    res.end('Build not found. Run npm run build first.');
    return;
  }

  const rel = path.relative(DIST_DIR, targetFile).split(path.sep).join('/');
  const ext = path.extname(targetFile).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  const headers = { 'Content-Type': contentType };
  if (rel === 'index.html' || rel === 'sw.js' || rel === 'manifest.webmanifest') {
    headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
    headers.Expires = '0';
  } else if (rel.startsWith('assets/')) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else {
    headers['Cache-Control'] = 'public, max-age=86400';
  }

  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(targetFile).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const { pathname } = url;

  if (pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      llmConfigured: Boolean(ROUTERPLEX_API_KEY),
      model: ROUTERPLEX_MODEL
    });
    return;
  }

  if (pathname === '/api/parse-notes' && req.method === 'POST') {
    void handleParseNotes(req, res);
    return;
  }

  if (pathname.startsWith('/api/')) {
    sendJson(res, 404, { error: 'API route not found.' });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405);
    res.end('Method Not Allowed');
    return;
  }

  serveStatic(req, res, pathname);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Umrah Companion server listening on http://0.0.0.0:${PORT}`);
  console.log(
    `RouterPlex configured: ${ROUTERPLEX_API_KEY ? 'yes' : 'no'} | model: ${ROUTERPLEX_MODEL}`
  );
});
